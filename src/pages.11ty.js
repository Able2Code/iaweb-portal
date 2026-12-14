const {files}=require('../lib/portal.cjs');
module.exports=class {data(){return {pagination:{data:'portalFiles',size:1,alias:'output'},portalFiles:files,permalink: data=>data.output.file,eleventyExcludeFromCollections:true};}render(data){return data.output.content;}};
