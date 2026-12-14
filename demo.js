// The last scene answers a historical question after the July amendment.
const demoText={
 en:['Play','Pause','Replay','The original invoice terms are on page 8. DeltaRAG shows the answer and its source.','Four pages were inserted. DeltaRAG keeps the 30-day answer and moves the citation to page 12.','The July amendment changes 30 days to 45. The page stays the same, but the answer changes.','What if the invoice arrived in April? DeltaRAG looks up the April contract. The July extension did not apply yet.'],
 'zh-CN':['播放','暂停','重播','原合同第 8 页写明，收到发票后 30 天内付款。DeltaRAG 同时给出答案和出处。','合同前面插入了 4 页。账期仍是 30 天，DeltaRAG 把引用更新到第 12 页。','7 月，合同把账期从 30 天改成了 45 天。条款还在第 12 页，答案变了。','如果发票是 4 月收到的呢？DeltaRAG 查回当时生效的合同。7 月的延期还没生效，答案仍是 30 天。'],
 'zh-TW':['播放','暫停','重播','原合約第 8 頁規定收到發票後 30 天內付款。DeltaRAG 同時提供答案和出處。','合約前面插入了 4 頁。期限仍是 30 天，DeltaRAG 將引用更新到第 12 頁。','7 月，付款期限從 30 天改為 45 天。條款仍在第 12 頁，答案變了。','如果是 4 月收到發票呢？DeltaRAG 查回當時的合約。7 月的延期尚未生效，答案仍是 30 天。'],
 ja:['再生','一時停止','もう一度','元の契約書の 8 ページに支払期限は 30 日とあります。DeltaRAG は回答に出典を添えます。','前に 4 ページ追加されました。期限は 30 日のまま、引用先は 12 ページに移ります。','7 月に期限が 30 日から 45 日に延びました。ページは同じでも回答は変わります。','4 月に受け取った請求書なら？ 当時の契約ではまだ延長前なので、答えは 30 日です。'],
 de:['Abspielen','Pause','Wiederholen','Auf Seite 8 stehen 30 Tage. DeltaRAG zeigt die Frist mit der Fundstelle.','Vier Seiten kommen hinzu. Die Frist bleibt bei 30 Tagen, der Beleg wandert auf Seite 12.','Im Juli verlängert sich die Frist auf 45 Tage. Die Klausel steht weiterhin auf Seite 12.','Und bei Rechnungseingang im April? DeltaRAG prüft die damalige Fassung. Es galten noch 30 Tage.'],
 fr:['Lire','Pause','Rejouer','Le contrat accorde 30 jours en page 8. DeltaRAG indique le délai et sa source.','Quatre pages sont ajoutées. Le délai reste de 30 jours et la référence passe à la page 12.','En juillet, le délai passe à 45 jours. La clause reste en page 12.','Et pour une facture reçue en avril ? DeltaRAG consulte la version alors en vigueur. Le délai était encore de 30 jours.'],
 es:['Reproducir','Pausa','Repetir','La página 8 fija un plazo de 30 días. DeltaRAG muestra la respuesta y la fuente.','Se insertan cuatro páginas. El plazo sigue siendo de 30 días y la referencia pasa a la página 12.','En julio el plazo pasa a 45 días. La cláusula sigue en la página 12.','¿Y si la factura llegó en abril? DeltaRAG consulta la versión vigente entonces. El plazo seguía siendo de 30 días.']
};
const sceneTitles={
  en:['30 days to pay','Same terms, new page','30 days becomes 45','Back to April: 30 days'],
  'zh-CN':['原合同约定 30 天内付款','条款没变，引用从第 8 页移到第 12 页','付款期限从 30 天延长到 45 天','回查 4 月，仍按 30 天付款'],
  'zh-TW':['原合約約定 30 天內付款','條款不變，引用從第 8 頁移至第 12 頁','付款期限從 30 天延長至 45 天','回查 4 月，仍按 30 天付款'],
  ja:['支払期限は 30 日','条文は同じで 8 ページから 12 ページへ','期限を 30 日から 45 日に延長','4 月の期限は 30 日'],
  de:['30 Tage Zahlungsfrist','Gleiche Frist, jetzt auf Seite 12','45 statt 30 Tage','Im April galten noch 30 Tage'],
  fr:['30 jours pour payer','Même délai, nouvelle page','Le délai passe de 30 à 45 jours','En avril, le délai était de 30 jours'],
  es:['30 días para pagar','Mismo plazo, nueva página','El plazo pasa de 30 a 45 días','En abril seguían siendo 30 días']
};
let scene=0, timerDemo, inView=false;
const reduceDemo=matchMedia('(prefers-reduced-motion: reduce)');
let autoDemo=true;
function scheduleDemo(){
  clearTimeout(timerDemo);
  if(autoDemo && inView && !document.hidden){
    timerDemo=setTimeout(()=>{
      scene=(scene+1)%4;
      renderDemo(root.lang,messages[root.lang]);
      scheduleDemo();
    },6200);
  }
}
function markDemo(demo){
  if(!demo.querySelectorAll)return;
  demo.querySelectorAll('.marked').forEach(el=>el.classList.remove('marked'));
  demo.querySelectorAll('.ink').forEach(el=>el.remove());
  const targets=['#answer','#folio, #cite','.clause, #answer','#dates [aria-pressed=true], #answer'];
  demo.querySelectorAll(targets[scene]).forEach(el=>{
    const ink=document.createElement('span');
    ink.className='ink';
    ink.setAttribute('aria-hidden','true');
    for(const child of el.childNodes){
      const copy=child.cloneNode(true);
      copy.removeAttribute?.('id');
      ink.append(copy);
    }
    el.classList.add('marked');
    el.append(ink);
  });
}
function renderDemo(lang,t){
  const copy=demoText[lang], revision=[0,1,2,1][scene];
  const date=new Intl.DateTimeFormat(lang,{month:'short',day:'numeric'});
  document.querySelectorAll('#dates button').forEach((btn,i)=>{
    if(!btn.querySelector?.('.ink') || get('demo').dataset.rendered!==lang+scene) btn.textContent=date.format(new Date(2026,i*3,1));
    btn.setAttribute('aria-pressed',i===revision);
    btn.onclick=()=>{
      autoDemo=false;
      scene=i===1 && scene===2?3:i;
      renderDemo(root.lang,messages[root.lang]);
      scheduleDemo();
    };
  });
  const control=get('playback');
  control.dataset.action=autoDemo?'pause':scene===3?'again':'play';
  control.title=copy[autoDemo?1:scene===3?2:0];
  control.setAttribute('aria-label',control.title);
  control.onclick=()=>{
    if(!autoDemo && scene===3)scene=0;
    autoDemo=!autoDemo;
    renderDemo(root.lang,messages[root.lang]);
    scheduleDemo();
  };
  const days=revision===2?45:30, page=revision?12:8;
  const demo=get('demo');
  demo.dataset.playing=String(autoDemo);
  if(demo.dataset.rendered===lang+scene)return;
  demo.dataset.rendered=lang+scene;
  if(demo.dataset.step!==String(scene)){
    demo.dataset.step=String(scene);
    if(!reduceDemo.matches && demo.animate){
      demo.querySelector('.sheet').animate([
        {transform:'translateX(-22px) rotateY(-46deg)',opacity:.3},
        {transform:'none',opacity:1}
      ],{duration:650,easing:'ease-out'});
      demo.querySelector('.reply').animate([{opacity:.25,transform:'translateX(-8px)'},{opacity:1,transform:'none'}],{delay:650,duration:450,fill:'backwards'});
    }
  }
  get('term').textContent=days;
  get('folio').textContent=page;
  get('answer').textContent=t.answer.replace('#',days);
  get('cite').textContent=t.cite.replace('#',revision+1).replace('@',page)+' · § 4.2';
  get('counter').textContent='0'+(scene+1)+' / 04';
  get('focus-title').textContent=sceneTitles[lang][scene];
  get('note').textContent=copy[scene+3];
  markDemo(demo);
}
addEventListener('DOMContentLoaded',()=>{
  if('IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>{
      const visible=entry.isIntersecting && entry.intersectionRatio>=.35;
      if(visible===inView)return;
      inView=visible;
      get('demo').dataset.visible=String(visible);
      scheduleDemo();
    },{threshold:[0,.35]}).observe(get('demo').querySelector('.scene'));
  }else{
    inView=true;
    get('demo').dataset.visible='true';
    scheduleDemo();
  }
  document.addEventListener('visibilitychange',scheduleDemo);
});
