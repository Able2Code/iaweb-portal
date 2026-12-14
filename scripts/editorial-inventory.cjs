const fs=require('node:fs'),path=require('node:path');
const {articles,langs}=require('../lib/portal.cjs');
const versions=require('../editorial/deep-dive-versions.json');
const quote=s=>'"'+String(s??'').replaceAll('"','""')+'"';
const count=arr=>arr.join(' ').trim().split(/\s+/).filter(Boolean).length;
const rows=[['ID guida','Lingua','Titolo','URL','Parole (campi contenuto, approssimazione)','Riferimenti registrati','Stato controllo sostanziale','Parole scheda base','Parole aggiunte incluse intestazioni FAQ','Livello redazionale','Priorità revisione']];
const high=new Set(['law','commerce','safety','national','rights']);
for(const a of articles)for(const l of langs){const t=a.translations[l],base=count([t.intro,t.details,t.practice,t.example,...t.check]),additional=a.deepDive?count([...a.deepDive.sections,...a.deepDive.faq].flatMap(b=>[b.translations[l].title,...b.translations[l].paragraphs])):0;const status=a.deepDive?`Ampliata ${versions[a.id]}; riferimenti principali consultati; revisione esaustiva e umana non attestate`:'Revisione esaustiva non attestata';const priority=a.deepDive?'Rivalutare a ogni modifica normativa o di policy':high.has(a.cat)?'Alta – impatto normativo o commerciale':'Da programmare';rows.push([a.id,l,t.title,`https://iaweb.eu/${l}/guide/${a.slug}/`,base+additional,a.refs.length,status,base,additional,a.deepDive?`Approfondimento ${versions[a.id]}`:'Scheda iniziale',priority]);}
fs.writeFileSync(path.join(__dirname,'../editorial/quality-inventory.csv'),'\ufeff'+rows.map(r=>r.map(quote).join(';')).join('\r\n')+'\r\n');
console.log(`${rows.length-1} localisations inventoried.`);
