const logURL='https://raw.githubusercontent.com/DeltaRAG-Studio/DeltaRAG/main/CHANGELOG.md';
function parseLog(source){
  // Strip emoji sequences before rendering remote Markdown. Keep ordinary
  // digits, heading markers and mathematical notation intact.
  source=source.replace(/[0-9#*]\uFE0F?\u20E3|[\p{Extended_Pictographic}\p{Regional_Indicator}\p{Emoji_Modifier}](?:[\uFE0E\uFE0F\u200D\u{E0020}-\u{E007F}])*/gu,'');
  const entries=[];
  for(const line of source.replace(/\r/g,'').split('\n')){
    const match=line.match(/^## +\[?(Unreleased|v?\d+\.\d+\.\d+(?:[-+][\w.-]+)?)\]?(?: +[-–] +(\d{4}-\d{2}-\d{2}))?\s*$/i);
    if(match){
      entries.push({name:match[1].replace(/^v/i,''),date:match[2]||'',lines:[]});
    }else if(entries.length && !/^\[.+?\]: |^---\s*$/.test(line)){
      entries[entries.length-1].lines.push(line);
    }
  }
  return entries.filter(entry=>entry.lines.some(l=>l.trim()));
}
function escapeText(s){
  return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}
function inlineText(s,allowLinks=true){
  return escapeText(s).replace(/`([^`]+)`|\*\*(.+?)\*\*|\[([^\]]+)\]\(([^\s)]+)\)/g,
    (match,code,bold,label,path)=>{
      if(code)return '<code>'+code+'</code>';
      if(bold)return '<strong>'+inlineText(bold.replaceAll('&amp;','&'),allowLinks)+'</strong>';
      if(!allowLinks)return label;
      try{
        const url=new URL(path.replaceAll('&amp;','&'),'https://github.com/DeltaRAG-Studio/DeltaRAG/blob/main/');
        if(url.protocol!=='https:')return label;
        return '<a target="_blank" rel="noopener noreferrer" href="'+escapeText(url.href)+'">'+
          inlineText(label.replaceAll('&amp;','&'),false)+'</a>';
      }catch{return label}
    });
}
function logBody(lines){
  let html='',depth=0;
  function end(){
    while(depth>0){html+='</li></ul>';depth--}
  }
  for(const line of lines){
    if(!line.trim())continue;
    const item=line.match(/^(\s*)[-*] (.+)/);
    if(item){
      const level=item[1] && depth?2:1;
      while(depth>level){html+='</li></ul>';depth--}
      html+=level>depth?'<ul><li>':'</li><li>';
      depth=level;
      html+=inlineText(item[2]);
    }else{
      end();
      html+=line.startsWith('### ')?'<h2>'+inlineText(line.slice(4))+'</h2>':'<p>'+inlineText(line)+'</p>';
    }
  }
  end();
  return html;
}
let versions=parseLog(logSnapshot), offline=false;
function renderLog(t){
  const archive=get('versions');
  const container=archive || get('latest-release');
  const previous=new Map([...container.querySelectorAll('details')].map(el=>[el.id,el.open]));
  const latest=versions.find(v=>/^\d/.test(v.name));
  container.innerHTML=(archive?versions:[latest]).map(v=>{
    const released=/^\d/.test(v.name);
    const id=released?'v'+v.name:'pending';
    const expanded=previous.get(id)??(v===latest);
    const date=v.date?new Date(v.date+'T00:00:00Z').toLocaleDateString(root.lang,{dateStyle:'medium',timeZone:'UTC'}):'';
    return '<details id="'+id+'"'+(expanded?' open':'')+'><summary><strong>'+
      (released?id:t.pending)+'</strong>'+(v===latest?'<span>'+t.latest+'</span>':'')+
      '<time>'+date+'</time></summary><div lang="en">'+logBody(v.lines)+'</div></details>';
  }).join('');
  get('log-status').textContent=offline?t.saved:'';
}
addEventListener('DOMContentLoaded',async()=>{
  if(get('latest-release')){
    renderLog(messages[root.lang]);
    new MutationObserver(()=>renderLog(messages[root.lang])).observe(root,{attributes:true,attributeFilter:['lang']});
  }
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),9000);
  try{
    const response=await fetch(logURL,{cache:'no-cache',signal:controller.signal});
    if(!response.ok)throw Error(response.status);
    const source=await response.text();
    if(source===logSnapshot)return;
    const fresh=parseLog(source);
    if(!fresh.some(v=>/^\d/.test(v.name)))throw Error('Missing releases');
    versions=fresh;
    renderLog(messages[root.lang]);
  }catch{
    offline=true;
    get('log-status').textContent=messages[root.lang].saved;
  }finally{clearTimeout(timer)}
});
