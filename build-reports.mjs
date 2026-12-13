// Run from website/ in the project checkout after installing frontend dependencies.
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
const req=createRequire(new URL('../frontend/package.json',import.meta.url));
const {createElement:h}=req('react');
const {renderToStaticMarkup:render}=req('react-dom/server');
const load=async name=>(await import(pathToFileURL(req.resolve(name)))).default;
const Markdown=await load('react-markdown'),gfm=await load('remark-gfm');
const files={3:'MULTIMODAL_E2E_FORMAL_2026-12-06',5:'EXP5_TREE_VS_PAGEINDEX_2026-12-07',9:'EXP9_CONTENT_CITATION_DECOUPLING_2026-12-12',10:'EXP10_CLOSEOUT'};
for(const [id,file] of Object.entries(files)){
  const md=fs.readFileSync('../docs/'+file+'.md','utf8').replace(/[0-9#*]\uFE0F?\u20E3|[\p{Extended_Pictographic}\p{Regional_Indicator}\p{Emoji_Modifier}](?:[\uFE0E\uFE0F\u200D\u{E0020}-\u{E007F}])*/gu,'');
  const chunks=md.split(/^## /m);
  const intro=chunks.shift().replace(/^# .+$/m,'');
  const titles=chunks.map(s=>s.split('\n')[0]);
  const components={
    a:({href,children})=>h('a',{href:new URL(href,'https://github.com/DeltaRAG-Studio/DeltaRAG/blob/main/docs/').href,target:'_blank',rel:'noopener noreferrer'},children),
    table:({children})=>h('div',{className:'scroll',tabIndex:0},h('table',null,children))
  };
  const parse=text=>render(h(Markdown,{remarkPlugins:[gfm],components},text));
  const links=titles.map((title,i)=>'<li><a href="#part-'+i+'">'+title.replaceAll(String.fromCharCode(96),'')+'</a></li>').join('');
  const body=chunks.map((chunk,i)=>'<div id="part-'+i+'">'+parse('## '+chunk)+'<a href="#contents">目录</a></div>').join('\n');
  const html='<div class="paper" lang="zh-CN"><h2 id="contents">完整实验记录</h2><ul>'+links+'</ul>'+parse(intro)+body+'</div>';
  const dest='experiments/exp'+id+'.html';
  let page=fs.readFileSync(dest,'utf8').replace(/<!-- report -->[\s\S]*?<!-- end report -->/,'');
  const pos=page.indexOf('</section>');
  page=page.slice(0,pos)+'<!-- report -->'+html+'<!-- end report -->'+page.slice(pos);
  fs.writeFileSync(dest,page);
}
