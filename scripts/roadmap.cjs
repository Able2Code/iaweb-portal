const fs=require('node:fs'),path=require('node:path');
const base=path.join(__dirname,'../editorial');
const {articles}=require('../lib/portal.cjs');
const versions=require('../editorial/deep-dive-versions.json');
const map=new Map(articles.map(a=>[a.id,{refs:a.refs.join(','),slug:a.slug,expanded:!!a.deepDive}]));
const rows=[];let area,source;
for(const line of fs.readFileSync(path.join(base,'roadmap.txt'),'utf8').split(/\r?\n/).filter(Boolean)){
 if(line.startsWith('[')){[area,source]=line.slice(1,-1).split('|');continue;}
 const [title,id]=line.split('|'),a=map.get(id);
 rows.push([rows.length+1,area,title,id,a?(a.expanded?`Ampliata ${versions[id]} in IT/EN/DE/FR/ES`:'Redatta in IT/EN/DE/FR/ES'):'Da redigere','IT; EN; DE; FR; ES',source,a?.refs||'',a?'https://iaweb.eu/it/guide/'+a.slug+'/':'']);
}
const header=['ID','Area','Titolo di lavoro (IT)','ID guida','Stato','Lingue previste','Fonti da consultare / verificare','Fonti registrate','URL guida IT'];
const quote=x=>/[;"\r\n]/.test(String(x))?'"'+String(x).replaceAll('"','""')+'"':String(x);
for(const n of [200,350])fs.writeFileSync(path.join(base,`roadmap-${n}.csv`),'\ufeff'+[header,...rows.slice(0,n)].map(r=>r.map(quote).join(';')).join('\r\n')+'\r\n');
console.log(`${map.size}/${rows.length} topics drafted.`);
