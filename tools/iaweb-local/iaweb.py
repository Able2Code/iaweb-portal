#!/usr/bin/env python3
"""IAWeb local evidence collector. Public GET only; no automated compliance verdicts."""
import argparse
import datetime as dt
import hashlib
import http.client
import ipaddress
import json
from html.parser import HTMLParser
from pathlib import Path
import re
import socket
import ssl
import subprocess
import sys
import time
from urllib.parse import urlsplit, urljoin, urlunsplit, quote, unquote

HERE = Path(__file__).resolve().parent
VERSION = '0.16.0'
LIMIT = 2 * 1024 * 1024
IMAGE_LIMIT = 8 * 1024 * 1024
DOI = re.compile(r'\b10\.\d{4,9}/[-._;()/:A-Z0-9]+', re.I)
KEYWORDS = re.compile(r'privacy|datenschutz|privacidad|confidentialit|impressum|legal|mentions[- ]l|contact|kontakt|contatt|contacto|chi[- ]siamo|about|aviso[- ]legal|cookies|cookie|conditions|termini|terms|condiciones', re.I)
SAFE_HEADERS = ('strict-transport-security','content-security-policy','x-content-type-options','x-frame-options','referrer-policy','permissions-policy','server','via','cf-ray','x-cache','content-type','content-encoding')
LANGS = ('it','en','de','fr','es')

class CollectError(Exception):
    pass

def digest(data): return hashlib.sha256(data).hexdigest()
def utc(): return dt.datetime.now(dt.timezone.utc).isoformat(timespec='seconds')
def limited(s, n=300): return str(s)[:n]
def unique(seq): return list(dict.fromkeys(seq))
def write_json(path, obj):
    import os
    with os.fdopen(os.open(path, os.O_WRONLY|os.O_CREAT|os.O_EXCL, 0o600), 'w', encoding='utf-8') as f:
        f.write(json.dumps(obj, ensure_ascii=False, indent=2, allow_nan=False)+'\n')

def domain(s):
    if not isinstance(s, str) or not s or len(s)>253 or s.endswith('.') or '%' in s: raise CollectError('invalid hostname')
    try: h=s.encode('idna').decode('ascii').lower()
    except UnicodeError: raise CollectError('invalid IDNA hostname')
    if len(h)>253 or not all(re.fullmatch(r'[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?', p) for p in h.split('.')): raise CollectError('invalid hostname')
    if '.' not in h or not re.search(r'[a-z]',h.rsplit('.',1)[1]) or h.endswith(('.localhost','.local','.internal','.home.arpa','.onion')): raise CollectError('public DNS hostname required')
    return h

def safe_url(raw):
    if not isinstance(raw,str) or len(raw)>2000 or any(ord(c)<33 or ord(c)==127 for c in raw) or '\\' in raw: raise CollectError('invalid URL')
    try:
        u=urlsplit(raw); port=u.port
    except ValueError: raise CollectError('invalid URL')
    if u.scheme not in ('http','https') or not u.hostname or u.username is not None or u.password is not None or u.query or u.fragment: raise CollectError('HTTP(S) URL without credentials, query or fragment required')
    h=domain(u.hostname)
    if port not in (None, 443 if u.scheme=='https' else 80): raise CollectError('only default HTTP(S) ports allowed')
    if re.search(r'%(?![0-9a-fA-F]{2})', u.path): raise CollectError('invalid URL escape')
    if re.search(r'[\x00-\x1f\x7f\\]',unquote(u.path)): raise CollectError('invalid URL path')
    p=quote(u.path or '/',safe="/%:@!$&'()*+,;=-._~")
    return urlunsplit((u.scheme,h,p,'',''))

def public_ip(s):
    try: a=ipaddress.ip_address(s)
    except ValueError: return False
    if not a.is_global or a.is_multicast or a.is_reserved or a.is_loopback or a.is_link_local or a.is_unspecified: return False
    if a.version==6 and (a.ipv4_mapped or a.sixtofour or a.teredo or any(a in ipaddress.ip_network(n) for n in ('64:ff9b::/96','64:ff9b:1::/48','2001::/23'))): return False
    return True

def resolve(host, port, timeout=5):
    # Separate process so stalled system DNS has a bounded wait.
    code='import socket,json,sys; print(json.dumps(sorted({x[4][0] for x in socket.getaddrinfo(sys.argv[1],int(sys.argv[2]),type=socket.SOCK_STREAM)})))'
    try:
        result=subprocess.run([sys.executable,'-c',code,host,str(port)],capture_output=True,timeout=timeout,check=True,text=True)
        addresses=json.loads(result.stdout)
    except (subprocess.SubprocessError,ValueError,OSError) as exc: raise CollectError('DNS unavailable: '+type(exc).__name__)
    if not addresses or len(addresses)>64 or not all(public_ip(a) for a in addresses): raise CollectError('DNS contains non-public or unsupported address; blocked')
    return sorted(addresses,key=lambda a:(ipaddress.ip_address(a).version,a))

class Transport:
    def __init__(self, budget=18, timeout=6, resolver=resolve):
        self.budget=budget; self.timeout=timeout; self.resolver=resolver; self.requests=[]
    def fetch(self, url, limit=LIMIT, redirects=2, accept='*/*'):
        url=safe_url(url); original=urlsplit(url); chain=[]
        for _ in range(redirects+1):
            if self.budget<=0: raise CollectError('request budget exhausted')
            self.budget-=1
            u=urlsplit(url); port=443 if u.scheme=='https' else 80
            addresses=self.resolver(u.hostname,port,self.timeout)
            if not addresses or not all(public_ip(a) for a in addresses): raise CollectError('non-public DNS destination blocked')
            ip=addresses[0]  # pinned, no second DNS resolution of hostname
            conn=http.client.HTTPConnection(u.hostname,port,timeout=self.timeout)
            conn.auto_open=0  # never reconnect via the hostname
            sock=None; tls=None; started=utc()
            try:
                sock=socket.create_connection((ip,port),timeout=self.timeout)
                if u.scheme=='https':
                    sock=ssl.create_default_context().wrap_socket(sock,server_hostname=u.hostname)
                    cert=sock.getpeercert(); der=sock.getpeercert(binary_form=True)
                    tls={'verified_chain_and_hostname':True,'version':sock.version(),'certificate_sha256':digest(der),'not_after':cert.get('notAfter'),'not_before':cert.get('notBefore')}
                conn.sock=sock
                conn.request('GET',u.path or '/',headers={'User-Agent':'IAWeb-local/0.16 (single-page documentary audit)','Accept':accept,'Accept-Encoding':'identity','Connection':'close'})
                resp=conn.getresponse(); status=resp.status
                observed={'url':url,'started_utc':started,'status':status,'resolved_addresses':addresses,'connected_ip':ip,'tls':tls,
                          'headers_present':{h:resp.getheader(h) is not None for h in SAFE_HEADERS},
                          'content_type':limited(resp.getheader('Content-Type',''),160),
                          'server_hint':limited(resp.getheader('Server',''),100),'via_hint':limited(resp.getheader('Via',''),100)}
                self.requests.append(observed); chain.append(observed)
                if status in (301,302,303,307,308):
                    location=resp.getheader('Location')
                    if not location: raise CollectError('redirect without Location')
                    new=safe_url(urljoin(url,location)); v=urlsplit(new)
                    if v.hostname!=original.hostname or (u.scheme=='https' and v.scheme!='https'): raise CollectError('cross-host redirect or HTTPS downgrade blocked; specify final public URL explicitly')
                    url=new; continue
                if status==429: raise CollectError('rate limited; no retry')
                if resp.getheader('Content-Encoding','identity').lower().strip() not in ('','identity'): raise CollectError('compressed response not processed')
                declared=resp.getheader('Content-Length')
                if declared and (not declared.isdecimal() or int(declared)>limit): raise CollectError('invalid or oversized Content-Length')
                chunks=[]; count=0; deadline=time.monotonic()+max(2,self.timeout*2)
                while True:
                    if time.monotonic()>deadline: raise CollectError('body read time limit exceeded')
                    chunk=resp.read1(min(65536,limit+1-count))
                    if not chunk: break
                    count+=len(chunk)
                    if count>limit: raise CollectError('body size limit exceeded')
                    chunks.append(chunk)
                if declared is not None and count!=int(declared): raise CollectError('incomplete body')
                body=b''.join(chunks); observed.update({'bytes':count,'sha256':digest(body)})
                return {'url':url,'status':status,'body':body,'observations':chain,'content_type':observed['content_type']}
            except (OSError,http.client.HTTPException,ValueError) as exc:
                raise CollectError('HTTP/TLS failed: '+type(exc).__name__) from exc
            finally:
                conn.close()
                if sock is not None: sock.close()
        raise CollectError('redirect limit exceeded')

class PageParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.lang=''; self.title=[]; self.title_open=False; self.headings=[]; self.meta=[]; self.links=[]; self.images=[]; self.anchors=[]; self.anchor=None; self.script_type=None; self.script=[]; self.jsonld=[]; self.style=False; self.text=[]; self.flags=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='html': self.lang=a.get('lang') or ''
        if tag=='title': self.title_open=True
        if tag in ('h1','h2','h3','h4','h5','h6'): self.headings.append(tag)
        if tag=='meta' and len(self.meta)<300: self.meta.append(a)
        if tag=='link' and len(self.links)<300: self.links.append(a)
        if tag=='img': self.images.append({'src':a.get('src') or '', 'alt_state':'missing' if 'alt' not in a else 'empty' if not (a.get('alt') or '').strip() else 'present','has_srcset':bool(a.get('srcset'))})
        if tag=='a':
            self.finish_anchor(); self.anchor={'href':a.get('href') or '', 'label':''}
        if tag=='script': self.script_type=(a.get('type') or '').lower().strip(); self.script=[]
        if tag=='style': self.style=True
    def finish_anchor(self):
        if self.anchor and len(self.anchors)<2000: self.anchors.append(self.anchor)
        self.anchor=None
    def handle_endtag(self,tag):
        if tag=='title': self.title_open=False
        if tag=='a': self.finish_anchor()
        if tag=='script':
            if self.script_type=='application/ld+json' and len(self.jsonld)<100: self.jsonld.append(''.join(self.script))
            self.script_type=None; self.script=[]
        if tag=='style': self.style=False
    def handle_data(self,data):
        if self.script_type is not None:
            if self.script_type=='application/ld+json': self.script.append(data)
            return
        if self.style: return
        if self.title_open: self.title.append(data)
        if self.anchor: self.anchor['label']=limited(self.anchor['label']+data,240)
        self.text.append(data)

def public_reference(base, value):
    # For recording candidates only; never fetch links automatically.
    try:
        u=urlsplit(urljoin(base,value))
        if u.scheme not in ('https','http') or not u.hostname or u.username is not None or u.password is not None: return None
        return limited(safe_url(urlunsplit((u.scheme,u.netloc,u.path,'',''))),500)
    except (CollectError,ValueError): return None

def strict_json(text):
    def duplicate_pairs(pairs):
        d={}
        for k,v in pairs:
            if k in d: raise ValueError('duplicate key')
            d[k]=v
        return d
    def reject(s): raise ValueError('non-finite constant')
    return json.loads(text,object_pairs_hook=duplicate_pairs,parse_constant=reject)

def structured(raw):
    blocks=[]; kinds=[]; field_presence=set()
    for i,s in enumerate(raw):
        try: d=strict_json(s)
        except (ValueError,RecursionError): blocks.append({'block':i+1,'status':'invalid_or_unsupported_json'}); continue
        if not isinstance(d,(dict,list)):
            blocks.append({'block':i+1,'status':'unexpected_top_level'}); continue
        stack=[d]; visited=0
        while stack and visited<10000:
            v=stack.pop(); visited+=1
            if isinstance(v,dict):
                t=v.get('@type',[]); t=[t] if isinstance(t,str) else t if isinstance(t,list) else []
                kinds.extend(limited(x,100) for x in t if isinstance(x,str))
                field_presence.update(k for k in ('legalName','name','address','vatID','taxID','identifier','contactPoint','telephone','email','author','review','aggregateRating','offers','price','sku') if k in v)
                stack.extend(x for x in v.values() if isinstance(x,(dict,list)))
            elif isinstance(v,list): stack.extend(x for x in v if isinstance(x,(dict,list)))
        blocks.append({'block':i+1,'status':'json_parsed','traversal_capped':bool(stack)})
    return {'blocks':blocks,'types':unique(kinds)[:100],'fields_present':sorted(field_presence)}

def inspect_html(data, base, content_type=''):
    # HTMLParser does not execute scripts, evaluate styles or implement a browser DOM.
    charset=re.search(r'charset\s*=\s*["\']?([\w-]+)',content_type,re.I)
    encoding=charset.group(1) if charset else 'utf-8'
    if not charset:
        probe=re.search(br'<meta[^>]+charset\s*=\s*["\']?([\w-]+)',data[:4096],re.I)
        if probe: encoding=probe.group(1).decode('ascii')
    try: html=data.decode(encoding,errors='replace')
    except (LookupError,UnicodeError): encoding='utf-8';html=data.decode(encoding,errors='replace')
    p=PageParser(); p.feed(html); p.close(); p.finish_anchor()
    text=' '.join(p.text); metadata={}
    for m in p.meta:
        key=(m.get('name') or m.get('property') or '').lower()
        if key in ('generator','robots','googlebot','description','author','og:type','og:title','article:published_time','article:modified_time'):
            # Avoid storing author names or descriptions; only presence.
            metadata.setdefault(key,[]).append(limited(m.get('content') or '',200) if key in ('generator','robots','googlebot','og:type','article:published_time','article:modified_time') else True)
    canon=[]; hreflang=[]
    for l in p.links:
        rel=(l.get('rel') or '').lower().split(); ref=public_reference(base,l.get('href') or '') if l.get('href') else None
        if ref and 'canonical' in rel: canon.append(ref)
        if ref and 'alternate' in rel and l.get('hreflang'): hreflang.append({'language':limited(l['hreflang'],30),'url':ref})
    legal=[]; dois=[]; malformed=0
    for a in p.anchors:
        href=a['href']; ref=public_reference(base,href) if href else None
        if ref and KEYWORDS.search(unquote(ref)+' '+a['label']): legal.append(ref)
        try:
            u=urlsplit(urljoin(base,href))
            if u.hostname in ('doi.org','dx.doi.org'):
                s=unquote(u.path.lstrip('/'))
                if DOI.fullmatch(s): dois.append(s.lower())
                else: malformed+=1
        except ValueError: pass
    # Candidate regex is heuristic: punctuation and unusual valid DOI syntax may be missed.
    dois.extend(m.group(0).rstrip('.,;').lower() for m in DOI.finditer(text))
    images=[{'url':public_reference(base,i['src']) if i['src'] else None,'alt_state':i['alt_state'],'has_srcset':i['has_srcset']} for i in p.images[:100]]
    structured_data=structured(p.jsonld); flags=[]
    if not p.lang.strip(): flags.append('html_lang_missing_or_empty')
    if not ''.join(p.title).strip(): flags.append('title_missing_or_empty')
    if any(i['alt_state']=='missing' for i in p.images): flags.append('img_without_alt_attribute_review')
    if any(b['status']!='json_parsed' for b in structured_data['blocks']): flags.append('jsonld_parse_or_shape_review')
    if len(canon)>1: flags.append('multiple_canonical_links_review')
    if malformed: flags.append('doi_link_pattern_review')
    return {'encoding':encoding,'replacement_characters':html.count('\ufffd'),'title':limited(' '.join(''.join(p.title).split()),250),'html_lang':limited(p.lang,30),'heading_counts':{f'h{i}':p.headings.count(f'h{i}') for i in range(1,7)},'meta':metadata,'canonical':unique(canon),'hreflang':hreflang,'candidate_identity_privacy_links':unique(legal)[:40],'image_count':len(p.images),'images_without_alt':sum(i['alt_state']=='missing' for i in p.images),'images_empty_alt':sum(i['alt_state']=='empty' for i in p.images),'image_candidates':images,'doi_candidates':unique(dois)[:50],'doi_links_outside_pattern':malformed,'jsonld':structured_data,'review_flags':flags}

def lookup_base(registry, key, kind):
    matches=[]
    for row in registry.get('services',[]):
        if not isinstance(row,list) or len(row)!=2: continue
        keys,urls=row
        for k in keys:
            if kind=='dns': rank=len(k.split('.')) if key==k.lower() or key.endswith('.'+k.lower()) else -1
            else:
                try: net=ipaddress.ip_network(k); rank=net.prefixlen if ipaddress.ip_address(key) in net else -1
                except ValueError: rank=-1
            if rank>=0:
                for url in urls:
                    try:
                        clean=safe_url(url)
                        if clean.startswith('https://'): matches.append((rank,clean))
                    except CollectError: pass
    if not matches: raise CollectError('no HTTPS RDAP bootstrap match')
    return sorted(matches,key=lambda x:(-x[0],x[1]))[0][1].rstrip('/')+'/'

def json_fetch(transport,url):
    result=transport.fetch(url,accept='application/rdap+json, application/json')
    if result['status']!=200: return result,None
    try: d=strict_json(result['body'])
    except (ValueError,RecursionError): raise CollectError('invalid JSON response')
    if not isinstance(d,dict): raise CollectError('unexpected JSON response')
    return result,d

def rdap_lookup(transport,key,kind):
    registry_url='https://data.iana.org/rdap/'+kind+'.json'
    _,reg=json_fetch(transport,registry_url)
    if reg is None: raise CollectError('IANA registry unavailable')
    base=lookup_base(reg,key,kind); endpoint=base+('domain/' if kind=='dns' else 'ip/')+quote(key,safe=':.-')
    r,d=json_fetch(transport,endpoint)
    result={'query':key,'registry':registry_url,'endpoint':r['url'],'status':r['status']}
    if d is not None:
        # Do not keep vCards, entities, personal contacts, raw registration records.
        fields=('objectClassName','ldhName') if kind=='dns' else ('objectClassName','startAddress','endAddress','ipVersion','type','country','name','handle')
        result['data']={k:limited(d[k],250) for k in fields if isinstance(d.get(k),str)}
        if kind=='dns':
            if isinstance(d.get('status'),list): result['data']['status']=[limited(v,100) for v in d['status'][:30] if isinstance(v,str)]
            if isinstance(d.get('secureDNS'),dict) and isinstance(d['secureDNS'].get('delegationSigned'),bool): result['data']['delegationSigned']=d['secureDNS']['delegationSigned']
        if kind=='dns':
            result['data']['events']=[{k:limited(e[k],100) for k in ('eventAction','eventDate') if k in e} for e in d.get('events',[])[:20] if isinstance(e,dict)]
            result['data']['nameservers']=[limited(e.get('ldhName',''),253) for e in d.get('nameservers',[])[:30] if isinstance(e,dict)]
    return result

def crossref_lookup(transport,doi):
    r,d=json_fetch(transport,'https://api.crossref.org/works/'+quote(doi,safe=''))
    item={'doi':doi,'status':r['status'],'source':r['url'],'result':'not_returned' if d is None else 'metadata_returned'}
    if d is not None:
        m=d.get('message',{}); m=m if isinstance(m,dict) else {}
        item.update({'returned_doi':limited(m.get('DOI',''),200),'titles':[limited(x,500) for x in m.get('title',[])[:3] if isinstance(x,str)],'publisher':limited(m.get('publisher',''),200),'type':limited(m.get('type',''),100)})
    return item

def inspect_image(data):
    result={'bytes':len(data),'sha256':digest(data),'format':'unknown','metadata_markers':[],'c2pa_validation':'not_performed','notes':'Container markers only, not parsed EXIF or cryptographic validation.'}
    markers=[]
    if data.startswith(b'\xff\xd8'):
        result['format']='JPEG'; pos=2
        while pos+1<len(data):
            if data[pos]!=255: break
            while pos<len(data) and data[pos]==255: pos+=1
            if pos>=len(data): break
            marker=data[pos];pos+=1
            if marker in (0xDA,0xD9): break
            if marker==1 or 0xD0<=marker<=0xD7: continue
            if pos+2>len(data): break
            size=int.from_bytes(data[pos:pos+2],'big')
            if size<2 or pos+size>len(data): break
            payload=data[pos+2:pos+size]
            if marker==0xE1 and payload.startswith(b'Exif\x00\x00'): markers.append('EXIF APP1')
            if marker==0xE1 and payload.startswith(b'http://ns.adobe.com/xap/1.0/\x00'): markers.append('XMP APP1')
            if marker==0xED and payload.startswith(b'Photoshop 3.0\x00'): markers.append('Photoshop APP13 (IPTC possible)')
            if marker==0xEB and payload.startswith(b'JP'): markers.append('JUMBF APP11 candidate (not necessarily C2PA)')
            pos+=size
    elif data.startswith(b'\x89PNG\r\n\x1a\n'):
        result['format']='PNG'; pos=8
        while pos+12<=len(data):
            n=int.from_bytes(data[pos:pos+4],'big'); tag=data[pos+4:pos+8]
            if pos+12+n>len(data): break
            if tag in (b'eXIf',b'iTXt',b'tEXt',b'zTXt',b'caBX'): markers.append(tag.decode('ascii')+' chunk (not validated)')
            pos+=12+n
            if tag==b'IEND': break
    result['metadata_markers']=unique(markers)
    return result

def local_bytes(path,limit):
    with open(path,'rb') as f: data=f.read(limit+1)
    if len(data)>limit: raise CollectError('local file exceeds size limit')
    return data

NOTES={
 'it':('Raccolta documentale preliminare, non audit concluso. Nessun controllo è automaticamente dichiarato conforme o violato.', 'Osservazioni disponibili in observations.json; verificare manualmente criterio, applicabilità e campione.'),
 'en':('Preliminary evidence collection, not a completed audit. No automatic compliance or breach verdict.', 'See observations.json; manually verify criterion, applicability and sample.'),
 'de':('Vorläufige Beweiserhebung, kein abgeschlossenes Audit. Keine automatische Konformitäts- oder Verstoßfeststellung.', 'Siehe observations.json; Kriterium, Anwendbarkeit und Stichprobe manuell prüfen.'),
 'fr':('Collecte documentaire préliminaire, pas un audit achevé. Aucun constat automatique de conformité ou de violation.', 'Voir observations.json ; vérifier manuellement le critère, son applicabilité et l’échantillon.'),
 'es':('Recogida documental preliminar, no una auditoría concluida. Sin declaración automática de conformidad o infracción.', 'Consultar observations.json; verificar manualmente el criterio, aplicabilidad y muestra.')}

def report(url, language, observations):
    controls=json.loads((HERE/'controls.json').read_text())['controls']; note=NOTES[language][1]; page=observations.get('page') or {}; rows=[]; areas={}
    relevant={}
    if page:
        relevant.update({'I01':'candidate_identity_privacy_links / jsonld.fields_present','I02':'candidate_identity_privacy_links','D01':'candidate_identity_privacy_links','A02':'html_lang / heading_counts / images_without_alt / review_flags','O01':'meta / canonical / hreflang','O02':'jsonld / review_flags','F01':'doi_candidates / citation_lookups'})
    if observations.get('requests'): relevant['S01']='requests / tls / headers_present'
    if observations.get('local_images'): relevant['P02']='local_images / metadata_markers (documentary access still required)'
    for c in controls:
        evidence=note+' ['+relevant[c['id']]+']' if c['id'] in relevant else ''
        rows.append({'id':c['id'],'selected_status':'unknown','effective_status':'unknown','priority':'unassigned','evidence':evidence,'pending':False})
        areas.setdefault(c['area'],{'unknown':0,'pass':0,'fail':0,'na':0})['unknown']+=1
    count=len(rows)
    return {'protocol':'IAWEB-AUDIT-001','version':'1.0','language':language,'scope':{'site':url[:300],'date':observations['collected_utc'][:10],'scope':NOTES[language][0]+' '+('Offline HTML snapshot / fixture.' if observations['mode']=='offline' else 'Single public HTML response; optional bounded registration and citation lookups.')+' observations.json SHA-256: '+observations['manifest_hash'],'access':'public','authorization':''},'checks':rows,'summary':{'counts':{'unknown':count,'pass':0,'fail':0,'na':0},'priorities':{'unassigned':0,'urgent':0,'high':0,'medium':0,'low':0},'pending':0,'applicable':count,'checked':0,'coverage':0,'areas':areas}}

def run(args):
    url=safe_url(args.url)
    out=Path(args.out)
    if out.exists() or out.is_symlink(): raise CollectError('output directory already exists')
    if args.html and (args.rdap or args.crossref): raise CollectError('offline mode does not permit network lookups')
    if args.rdap_domain and not args.rdap: raise CollectError('--rdap-domain requires --rdap')
    if args.rdap_domain:
        reg_domain=domain(args.rdap_domain); host=urlsplit(url).hostname
        if not (host==reg_domain or host.endswith('.'+reg_domain)): raise CollectError('RDAP domain must be the URL host or its suffix')
    else: reg_domain=urlsplit(url).hostname
    transport=Transport(); o={'collector':'IAWEB-LOCAL-001','version':VERSION,'collected_utc':utc(),'mode':'offline' if args.html else 'public_http','requested_url':url,'page':None,'requests':transport.requests,'rdap':[],'citation_lookups':[],'local_images':[],'errors':[]}
    try:
        if args.html: data=local_bytes(args.html,LIMIT); final=url; content_type=''; status=None
        else:
            r=transport.fetch(url,accept='text/html, application/xhtml+xml');data=r['body'];final=r['url'];content_type=r['content_type'];status=r['status']
            if status!=200 or content_type.split(';',1)[0].strip().lower() not in ('text/html','application/xhtml+xml'): raise CollectError('response is not HTTP 200 HTML')
        o['page_capture']={'url':final,'sha256':digest(data),'bytes':len(data),'http_status':status};o['page']=inspect_html(data,final,content_type)
    except (CollectError,OSError,ValueError,RecursionError) as exc: o['errors'].append({'stage':'html','reason':limited(exc,250) if isinstance(exc,CollectError) else type(exc).__name__})
    if args.rdap:
        queries=[(reg_domain,'dns')]
        if transport.requests:
            ip=next((x['connected_ip'] for x in reversed(transport.requests) if x['url']==o.get('page_capture',{}).get('url')),None)
            if ip: queries.append((ip,'ipv4' if ipaddress.ip_address(ip).version==4 else 'ipv6'))
        for key,kind in queries:
            try:o['rdap'].append(rdap_lookup(transport,key,kind))
            except (CollectError,ValueError,TypeError,AttributeError) as exc:o['errors'].append({'stage':'rdap_'+kind,'reason':limited(exc,250)})
    if args.crossref and o['page']:
        for doi in o['page']['doi_candidates'][:3]:
            try: o['citation_lookups'].append(crossref_lookup(transport,doi))
            except (CollectError,ValueError,TypeError,AttributeError) as exc:o['errors'].append({'stage':'crossref','reason':limited(exc,250)});break
            time.sleep(.25)
    for idx,path in enumerate(args.image_file or [],1):
        try: o['local_images'].append({'id':f'local-image-{idx}',**inspect_image(local_bytes(path,IMAGE_LIMIT))})
        except (OSError,CollectError) as exc:o['errors'].append({'stage':f'local-image-{idx}','reason':type(exc).__name__})
    o['limits']=['No browser rendering, account login, form submission, crawling, active security tests or AI detection.', 'Public IP, RDAP allocation and server headers do not establish hosting provider, origin server or website operator.', 'Links, DOI syntax and JSON-LD parse are candidates, not fact checking. Crossref absence does not establish fabrication.', 'Image markers are not C2PA validation; no automatic legal or safety conclusion.']
    out.mkdir(mode=0o700,parents=True,exist_ok=False)
    write_json(out/'observations.json',o);o['manifest_hash']=digest((out/'observations.json').read_bytes())
    write_json(out/'audit-report.json',report(url,args.language,o))
    print(f"{out}: {len(o['errors'])} collection error(s); 24 audit controls remain unknown; see observations.json")
    return 0 if o['page'] is not None else 2

def main(argv=None):
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('url',help='Public HTTP(S) URL, no query/credentials/fragment')
    p.add_argument('--html',type=Path,help='Offline HTML file; no network, URL is a label/base only')
    p.add_argument('--out',required=True,help='New output directory, never overwritten')
    p.add_argument('--language',choices=LANGS,default='it')
    p.add_argument('--rdap',action='store_true',help='Opt in to public domain and connected IP RDAP lookups')
    p.add_argument('--rdap-domain',help='Explicit registration domain if host is a subdomain')
    p.add_argument('--crossref',action='store_true',help='Opt in to metadata retrieval for first 3 DOI candidates')
    p.add_argument('--image-file',action='append',type=Path,help='Local JPEG/PNG, repeat up to 5; no remote image retrieval')
    args=p.parse_args(argv)
    if len(args.image_file or [])>5: p.error('at most 5 local images')
    try:return run(args)
    except (CollectError,OSError) as exc: print('IAWeb: '+limited(exc,250),file=sys.stderr);return 2
if __name__=='__main__': sys.exit(main())
