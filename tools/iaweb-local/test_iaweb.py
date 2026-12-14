import datetime
import io
import json
from pathlib import Path
import socket
import tempfile
import unittest
from unittest.mock import patch, Mock
import iaweb as a

class TestCollector(unittest.TestCase):
    def test_url_valid(self):
        self.assertEqual(a.safe_url('https://Example.COM:443/a%20b'),'https://example.com/a%20b')
        self.assertEqual(a.safe_url('https://bücher.example/ä'),'https://xn--bcher-kva.example/%C3%A4')
    def test_url_blocks(self):
        for u in ['file:///tmp/x','http://localhost/','http://127.0.0.1/','http://[::1]/','http://a.local/','https://foo.example:8080/','https://a:b@foo.example/','https://foo.example/?secret=1','https://foo.example/#x','https://foo.example/%0a','https://foo.example/%5c','https://foo.example/\\x','https://foo.example/%zz','https://foo.example/\n','https://foo.example./']:
            with self.subTest(u=u), self.assertRaises(a.CollectError): a.safe_url(u)
    def test_ip(self):
        for x in ['127.0.0.1','10.0.0.1','169.254.169.254','192.168.1.1','100.64.0.1','0.0.0.0','224.0.0.1','::1','::ffff:8.8.8.8','64:ff9b::0808:0808','2002:0808:0808::1','fe80::1','2001:db8::1','fc00::1']:
            with self.subTest(x=x): self.assertFalse(a.public_ip(x))
        self.assertTrue(a.public_ip('8.8.8.8'));self.assertTrue(a.public_ip('2606:4700:4700::1111'))
    def test_block_mixed_dns_before_connection(self):
        t=a.Transport(resolver=lambda *args:['8.8.8.8','10.1.2.3'])
        with patch.object(socket,'create_connection') as c:
            with self.assertRaises(a.CollectError): t.fetch('https://demo.example')
            c.assert_not_called()
    def response(self, status=200, headers=None, body=b'<html>demo</html>'):
        h=headers or {};r=Mock();r.status=status;r.getheader.side_effect=lambda n,default=None:h.get(n.lower(),default);reader=io.BytesIO(body);r.read1.side_effect=reader.read;return r
    def mocked_fetch(self,response,url='http://demo.example/',**kwargs):
        t=a.Transport(resolver=lambda *args:['8.8.8.8'])
        with patch.object(socket,'create_connection') as sock,patch.object(a.http.client,'HTTPConnection') as conn:
            conn.return_value.getresponse.return_value=response
            result=t.fetch(url,**kwargs)
            sock.assert_called_once_with(('8.8.8.8',80),timeout=6)
            conn.return_value.request.assert_called_once();self.assertEqual(conn.return_value.request.call_args.args[:2],('GET','/'))
            self.assertEqual(conn.return_value.request.call_args.kwargs['headers']['Accept-Encoding'],'identity')
            return result
    def test_fetch_pinned(self):
        r=self.mocked_fetch(self.response(headers={'content-type':'text/html','set-cookie':'secret=42'}))
        self.assertEqual(r['status'],200);self.assertNotIn('secret',json.dumps(r['observations']));self.assertEqual(r['observations'][0]['sha256'],a.digest(r['body']))
    def test_redirect_cross_host(self):
        with self.assertRaisesRegex(a.CollectError,'cross-host'): self.mocked_fetch(self.response(302,{'location':'http://else.example/'}))
    def test_redirect_query(self):
        with self.assertRaises(a.CollectError): self.mocked_fetch(self.response(302,{'location':'/?secret=1'}))
    def test_oversize(self):
        with self.assertRaisesRegex(a.CollectError,'size limit'): self.mocked_fetch(self.response(body=b'x'*12),limit=10)
        with self.assertRaisesRegex(a.CollectError,'Content-Length'): self.mocked_fetch(self.response(headers={'content-length':'100'}),limit=10)
    def test_incomplete(self):
        with self.assertRaisesRegex(a.CollectError,'incomplete'): self.mocked_fetch(self.response(headers={'content-length':'100'},body=b'x'))
    def test_compressed(self):
        with self.assertRaisesRegex(a.CollectError,'compressed'): self.mocked_fetch(self.response(headers={'content-encoding':'gzip'}))
    def test_rate_limit(self):
        with self.assertRaisesRegex(a.CollectError,'rate limited'): self.mocked_fetch(self.response(429))
    def test_request_budget(self):
        with self.assertRaisesRegex(a.CollectError,'budget'): a.Transport(budget=0).fetch('http://demo.example')
    def test_tls_verified_and_pinned(self):
        t=a.Transport(resolver=lambda *args:['8.8.8.8']);resp=self.response()
        with patch.object(socket,'create_connection') as sock,patch.object(a.ssl,'create_default_context') as ctx,patch.object(a.http.client,'HTTPConnection') as conn:
            wrapped=ctx.return_value.wrap_socket.return_value;wrapped.getpeercert.side_effect=[{'notAfter':'test'},b'cert'];wrapped.version.return_value='TLSv1.3';conn.return_value.getresponse.return_value=resp
            result=t.fetch('https://demo.example');sock.assert_called_once_with(('8.8.8.8',443),timeout=6);ctx.return_value.wrap_socket.assert_called_once_with(sock.return_value,server_hostname='demo.example');self.assertTrue(result['observations'][0]['tls']['verified_chain_and_hostname'])
    def test_html(self):
        h=a.inspect_html((a.HERE/'fixtures/demo.html').read_bytes(),'https://demo.example/')
        self.assertEqual(h['image_count'],3);self.assertEqual(h['images_without_alt'],1);self.assertEqual(h['images_empty_alt'],1)
        self.assertEqual(h['jsonld']['types'],['Organization','PostalAddress']);self.assertEqual(h['jsonld']['blocks'][1]['status'],'invalid_or_unsupported_json')
        self.assertIn('10.6028/nist.ai.100-1',h['doi_candidates']);self.assertEqual(h['doi_links_outside_pattern'],1);self.assertIn('https://demo.example/contatti',h['candidate_identity_privacy_links']);self.assertNotIn('private=not-exported',json.dumps(h));self.assertIn('html_lang_missing_or_empty',h['review_flags'])
    def test_jsonld_duplicate_nonfinite(self):
        for text in ['{"x":1,"x":2}','{"x":NaN}','{"x":Infinity}']:
            self.assertEqual(a.structured([text])['blocks'][0]['status'],'invalid_or_unsupported_json')
    def test_rdap_bootstrap_longest(self):
        d={'services':[[['example'],['https://rdap.example/']],[['co.example'],['https://rdap2.example/']]]};self.assertEqual(a.lookup_base(d,'foo.co.example','dns'),'https://rdap2.example/')
        d={'services':[[['8.0.0.0/8'],['https://rdap.example/']],[['8.8.8.0/24'],['https://rdap2.example/']]]};self.assertEqual(a.lookup_base(d,'8.8.8.8','ipv4'),'https://rdap2.example/')
    def test_rdap_minimization(self):
        t=Mock();t.fetch.side_effect=[{'status':200,'body':b'{"services":[[["example"],["https://rdap.example/"]]]}'},{'status':200,'url':'https://rdap.example/domain/demo.example','body':b'{"ldhName":"demo.example","entities":[{"vcardArray":["secret"]}]}'}];r=a.rdap_lookup(t,'demo.example','dns');self.assertEqual(r['data']['ldhName'],'demo.example');self.assertNotIn('secret',json.dumps(r))
    def test_crossref(self):
        t=Mock();t.fetch.return_value={'status':200,'url':'https://api.crossref.org/works/10.1234%2Fdemo','body':b'{"message":{"DOI":"10.1234/demo","title":["Fixture"],"author":[{"name":"not-exported"}]}}'}
        r=a.crossref_lookup(t,'10.1234/demo');self.assertEqual(r['result'],'metadata_returned');self.assertEqual(r['titles'],['Fixture']);self.assertNotIn('not-exported',json.dumps(r));self.assertIn('10.1234%2Fdemo',t.fetch.call_args.args[0]);t.fetch.return_value={'status':404,'url':'https://api.crossref.org/works/10.1234%2Fdemo','body':b'not found'};self.assertEqual(a.crossref_lookup(t,'10.1234/demo')['result'],'not_returned')
    def test_same_host_redirect_rechecks_dns(self):
        resolver=Mock(side_effect=[['8.8.8.8'],['10.0.0.1']]);t=a.Transport(resolver=resolver)
        with patch.object(socket,'create_connection') as sock,patch.object(a.http.client,'HTTPConnection') as conn:
            conn.return_value.getresponse.return_value=self.response(302,{'location':'/new'})
            with self.assertRaisesRegex(a.CollectError,'non-public'):t.fetch('http://demo.example/')
            self.assertEqual(resolver.call_count,2);self.assertEqual(sock.call_count,1)
    def test_images(self):
        base=a.inspect_image((a.HERE/'fixtures/baseline.jpg').read_bytes());no=a.inspect_image((a.HERE/'fixtures/no-exif.jpg').read_bytes());self.assertIn('EXIF APP1',base['metadata_markers']);self.assertNotIn('EXIF APP1',no['metadata_markers']);self.assertEqual(base['c2pa_validation'],'not_performed')
        self.assertEqual(a.inspect_image(b'broken')['format'],'unknown');self.assertEqual(a.inspect_image(b'\xff\xd8\xff\xe1\x00\x01')['metadata_markers'],[])
    def test_offline_roundtrip_all_languages(self):
        for l in a.LANGS:
            with self.subTest(l=l),tempfile.TemporaryDirectory() as d,patch.object(a.Transport,'fetch',side_effect=AssertionError('network')):
                out=Path(d)/'result';code=a.main(['https://demo.example/','--html',str(a.HERE/'fixtures/demo.html'),'--out',str(out),'--language',l,'--image-file',str(a.HERE/'fixtures/baseline.jpg')]);self.assertEqual(code,0)
                r=json.loads((out/'audit-report.json').read_text());self.assertEqual(r['language'],l);self.assertEqual(r['summary']['counts'],{'unknown':24,'pass':0,'fail':0,'na':0});self.assertTrue(all(c['effective_status']=='unknown' for c in r['checks']));self.assertIn(a.digest((out/'observations.json').read_bytes()),r['scope']['scope']);self.assertEqual(a.main(['https://demo.example/','--html',str(a.HERE/'fixtures/demo.html'),'--out',str(out)]),2)
    def test_offline_disallows_external(self):
        with tempfile.TemporaryDirectory() as d,patch.object(a.Transport,'fetch',side_effect=AssertionError('network')):
            self.assertEqual(a.main(['https://demo.example/','--html',str(a.HERE/'fixtures/demo.html'),'--out',str(Path(d)/'result'),'--rdap']),2)

if __name__=='__main__': unittest.main()
