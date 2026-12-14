// Run from website/ in the project checkout after installing frontend dependencies.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
const req=createRequire(new URL('../frontend/package.json',import.meta.url));
const {createElement:h}=req('react');
const {renderToStaticMarkup:render}=req('react-dom/server');
const load=async name=>(await import(pathToFileURL(req.resolve(name)))).default;
const Markdown=await load('react-markdown'),gfm=await load('remark-gfm');
// Regenerate only the seven new studies. The four bilingual pages are
// independently maintained and supply the shared navigation and footer.
const files={
  0:['docs/STAGE0_BASELINE_2026-12-05.md'],
  1:['docs/STAGE1_UPDATE_SCALE_2026-12-05.md'],
  2:['docs/EXP2_PG_FAULT_RECOVERY_2026-12-09.md'],
  4:['benchmarks/BENCHMARK_REPORT.md'],
  6:['docs/EXP6_ABLATION_AND_CHURN_2026-12-06.md'],
  7:['docs/EXP7_SCALE_AND_EVOLUTION_TREE_DIFF_2026-12-08.md'],
  8:['docs/EXP8_HYBRID_TWO_TIER_2026-12-08.md','docs/EXP8B_HYBRID_V2_2026-12-09.md']
};
// Blob IDs checked against the public repository. Review upstream changes
// before replacing these IDs so local drafts cannot enter the public site.
const published={
  'docs/STAGE0_BASELINE_2026-12-05.md':'7c3c6d9efd0aecda376f242f8b48208f3c9b4432',
  'docs/STAGE1_UPDATE_SCALE_2026-12-05.md':'93aecbb99430c2cd2a436243435f461dc3dc7acb',
  'docs/EXP2_PG_FAULT_RECOVERY_2026-12-09.md':'39f8bb6c8df3f366cb4e8f55557eba5d5e60cf56',
  'benchmarks/BENCHMARK_REPORT.md':'ce964df146fcdc17173746c1cff99e2c2581e168',
  'docs/EXP6_ABLATION_AND_CHURN_2026-12-06.md':'7883a7e2b62e3e425153bef5595bcc0eb21ab187',
  'docs/EXP7_SCALE_AND_EVOLUTION_TREE_DIFF_2026-12-08.md':'a2c4f5dc52e842c3d551de667594b40ef2c99fc3',
  'docs/EXP8_HYBRID_TWO_TIER_2026-12-08.md':'bc9a580e808ae0ee5b94bc018d291257e3e94bc1',
  'docs/EXP8B_HYBRID_V2_2026-12-09.md':'e733338f9fd21bfe69573cce6545e944bc973479',
};
const template=fs.readFileSync('experiments/exp3.html','utf8');
const repo='https://github.com/DeltaRAG-Studio/DeltaRAG/blob/main/';
const fileName=id=>id==0?'stage0.html':'exp'+id+'.html';
const label=id=>id==0?'Stage 0':'Exp '+String(id).padStart(2,'0');
const groups={maintenance:[0,1,2,6],retrieval:[3,4,8],historyGroup:[5,7],evidenceGroup:[9,10]};
const hub=template.split('<button type="button" class="toc-toggle"')[0]
  .replace('data-experiment="3"','data-hub="true"').replace('exp3.html','index.html')
  .replace('href="index.html" data-t="experiments"','href="index.html" aria-current="page" data-t="experiments"');
const cards=Object.entries(groups).map(([key,ids])=>
  '<section><h2 data-t="'+key+'"></h2>'+ids.map(id=>
    '<a href="'+fileName(id)+'"><small>'+label(id)+'</small><span data-t="exp'+id+'"></span></a>').join('')+'</section>').join('\n');
const footer=template.slice(template.indexOf('<footer>'),template.indexOf('<script src="studies.js'));
fs.writeFileSync('experiments/index.html',hub+'<main class="hub"><small>DeltaRAG · 2026</small><h1 data-t="hub"></h1>'+cards+'</main>'+footer+'<script src="../interactions.js?v=20261214b"></script></body></html>');
for(const [id,paths] of Object.entries(files)){
  let index=0;
  const reports=paths.map((file,part)=>{
  const bytes=fs.readFileSync('../'+file);
  const sha=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
  if(sha!==published[file])throw Error('Unverified public report: '+file);
  const md=bytes.toString('utf8').replace(/\/Users\/[^/]+\/[^\s]+\/\.venv\/bin\/python/g,'python').replace(/[0-9#*]\uFE0F?\u20E3|[\p{Extended_Pictographic}\p{Regional_Indicator}\p{Emoji_Modifier}](?:[\uFE0E\uFE0F\u200D\u{E0020}-\u{E007F}])*/gu,'');
  const chunks=md.split(/^## /m);
  const intro=chunks.shift().replace(/^# .+$/m,'');
  const titles=chunks.map(s=>s.split('\n')[0]);
  const components={
    a:({href,children})=>h('a',{href:new URL(href,repo+file).href,target:'_blank',rel:'noopener noreferrer'},children),
    table:({children})=>h('div',{className:'scroll',tabIndex:0},h('table',null,children))
  };
  const parse=text=>render(h(Markdown,{remarkPlugins:[gfm],components},text));
  const first=index;
  const links=titles.map((title,i)=>'<li><a href="#part-'+(first+i)+'">'+render(title.replaceAll(String.fromCharCode(96),''))+'</a></li>').join('');
  const body=chunks.map(chunk=>'<div id="part-'+(index++)+'">'+parse('## '+chunk)+'<a href="#contents">'+(id==='4'?'Contents':'目录')+'</a></div>').join('\n');
  return '<div class="paper" lang="'+(id==='4'?'en':'zh-CN')+'"><h2 id="'+(part?'outline-v2':'contents')+'">'+
    (id==='4'?'Full benchmark report · English':(id==='8'?part?'Exp 8B · 完整目录骨架':'Exp 8 · 局部候选':'完整实验记录')+' · 简体中文')+'</h2>'+
    '<ul>'+links+'</ul>'+parse(intro)+body+'</div>';
  }).join('\n');
  const more=id==='8'?'<a href="#outline-v2">Exp 8B</a>':id==='1'?'<a href="exp6.html#part-3">Exp 6 · PostgreSQL</a>':'';
  const page=template.split('<!-- report -->')[0]
    .replace('data-experiment="3"','data-experiment="'+id+'"')
    .replace('exp3.html',fileName(id)).replace('data-t="exp3"','data-t="exp'+id+'"')
    .replace('DeltaRAG · Exp 03','DeltaRAG · '+label(id))
    .replace('id="report"', 'id="report" href="'+repo+paths[0]+'"')
    .replace('id="archive"></a>', 'id="archive"></a>'+more);
  fs.writeFileSync('experiments/'+fileName(id),page+reports+'</section></main>'+footer+
    '<script src="results.js?v=1"></script>'+template.slice(template.lastIndexOf('<script src="../interactions.js')));
}
