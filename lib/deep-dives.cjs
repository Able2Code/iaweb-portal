const fs=require('node:fs'),path=require('node:path');
const langs=['it','en','de','fr','es'];
const data={}; let a,s;
for(const raw of fs.readFileSync(path.join(__dirname,'../editorial/deep-dives.txt'),'utf8').split(/\r?\n/)){
 const line=raw.trim(); if(!line)continue;
 if(line.startsWith('@')){const id=line.slice(1);if(!/^[a-z0-9-]+$/.test(id)||data[id])throw Error('Invalid deep dive: '+line); a=data[id]={sections:[],faq:[]};s=null;continue;}
 if(line.startsWith('#')||line.startsWith('?')){if(!a)throw Error('Missing topic: '+line);const [id,refs,...extra]=line.slice(1).split('|');if(extra.length||!id||!refs||!(/^[a-z0-9-]+$/).test(id))throw Error('Invalid block: '+line); s={id,refs:refs.split(','),translations:{}}; (line.startsWith('#')?a.sections:a.faq).push(s);continue;}
 const [l,title,...paragraphs]=line.split('|');if(!s||!langs.includes(l)||s.translations[l]||!title||!paragraphs.length||paragraphs.some(p=>!p.trim()))throw Error('Invalid block translation: '+line.slice(0,100)); s.translations[l]={title,paragraphs};
}
for(const [id,d] of Object.entries(data)){
 const blocks=[...d.sections,...d.faq];if(!d.sections.length||!d.faq.length||new Set(blocks.map(s=>s.id)).size!==blocks.length)throw Error('Invalid structure '+id);
 for(const s of blocks)if(!langs.every(l=>s.translations[l]))throw Error('Missing language '+id+' / '+s.id);
}
module.exports=data;
