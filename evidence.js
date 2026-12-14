// Published sources: Exp 9 §1, Exp 3 §2, Exp 10 G2 and BENCHMARK_REPORT.md.
const studyCopy={
 'zh-CN':[
 '换页或换章节的片段数 / 复用片段数',
 '仅 RISC-V 手册就占了 7,019 个复用片段中的 5,762 个。对照看，ICH 勘误中只有约四分之一的片段换了位置。文档如何重新排版，会影响这个比例。',
 '找到正确的页面，能直接指出证据在哪吗？',
 '9 份 PDF、216 道题。Docling 对 8 个候选重排，检查前 4 项能否命中正确版本、页码和标注区域。',
 '整页检索','区域检索',
 '区域命中率提高了 65.74 个百分点，95% 置信区间为 50.46 至 80.09 个百分点。这里衡量的是证据定位，不能据此推断答案正确率。',
 '回到过去的某一天，能找到当时的版本吗？',
 '文档、周期和日期都已明确时，DeltaRAG 先筛选当时已收录的版本，再核对章节与周期。',
 '有记录，首位命中','未收录，正确返回空结果',
 '两个模型各重建三次，每次都得到相同的计数。独立 AI 盲评仅覆盖结构化记录，重复运行不增加样本量，尚待人工验证。',
 '排名质量','中位延迟',
 '在 ViDoRe 上，重排使前五项的排名质量提高 17.04 个百分点，但中位延迟从约 0.24 秒升至 23 秒。延迟取自这次并发测试各阶段耗时之和，实际部署可能不同。'],
 'zh-TW':[
 '頁碼或章節改變的片段數 / 沿用片段數',
 '7,019 個沿用片段中，光是 RISC-V 手冊就有 5,762 個。ICH 勘誤中則只有約四分之一的片段換了位置。排版變動會影響整體比例。',
 '找到正確頁面後，能指出證據的位置嗎？',
 '9 份 PDF、216 道題。Docling 重新排序 8 個候選，檢查前 4 項是否命中正確版本、頁碼與標註區域。',
 '整頁檢索','區域檢索',
 '區域命中率提高 65.74 個百分點，95% 信賴區間為 50.46 至 80.09 個百分點。此指標衡量證據定位，無法推論答案正確率。',
 '能找到指定日期當時的版本嗎？',
 '文件、週期與日期都明確時，DeltaRAG 先篩選當時已收錄的版本，再核對章節與週期。',
 '有記錄，首位命中','未收錄，正確傳回空結果',
 '兩個模型各重建三次，每次計數相同。獨立 AI 盲評僅涵蓋結構化記錄，重複執行不增加樣本數，尚待人工驗證。',
 '排序品質','延遲中位數',
 'ViDoRe 前五項排序品質提升 17.04 個百分點，延遲中位數從約 0.24 秒增至 23 秒。延遲為本次並行測試各階段耗時的總和，實際部署可能不同。'],
 en:[
 'Passages that moved / passages reused',
 'The RISC-V manual alone supplied 5,762 of the 7,019 reused passages. In the ICH correction, only about one in four moved. The overall rate depends on how the documents were revised.',
 'Can a citation point to the exact region?',
 'Across 216 questions on nine PDFs, Docling reranked eight candidates. A hit required a top-four result matching the version, page and annotated region.',
 'Whole pages','Region crops',
 'Region hits rose 65.74 percentage points (95% confidence interval, 50.46 to 80.09 points). This measures where the evidence was found. Answer correctness was outside the test.',
 'Can we retrieve the version known on a given date?',
 'With document, cycle and date specified, DeltaRAG selected a snapshot available at that time, then checked the section and cycle.',
 'Available records ranked first','Missing records correctly returned no result',
 'Two models, three rebuilds each. Every run produced these counts. Independent AI blind review covered structured records only. Repeats add no new samples. Human validation is pending.',
 'Ranking quality','Median latency',
 'On ViDoRe, reranking raised nDCG@5 by 17.04 percentage points while median latency rose from about 0.24 to 23 seconds. Times sum the stages in this concurrent run and may differ in deployment.'],
 ja:[
 '移動した箇所 / 再利用した箇所',
 '再利用した 7,019 件のうち 5,762 件は RISC-V です。ICH の訂正では約 4 分の 1 しか移動していません。全体の割合は改訂方法に左右されます。',
 'ページ内の根拠まで示せるか？','PDF 9 件の 216 問で Docling が 8 候補を再順位付け。上位 4 件で版、ページ、注釈領域が一致したかを調べました。','ページ全体','領域の切り抜き',
 '領域命中率は 65.74 ポイント向上（95% 信頼区間 50.46～80.09 ポイント）。回答の正しさは評価対象外です。',
 '指定日に既知だった版を探せるか？','文書、周期、日付を指定し、その時点で利用可能な版から節と周期を照合しました。','既存の記録が首位','未収録時に正しく結果なし',
 '2 モデルを各 3 回再構築し、毎回同じ件数でした。構造化記録の独立 AI 盲検評価で、反復は標本数に含めず、人手検証は未実施です。',
 '順位の品質','遅延の中央値','ViDoRe の nDCG@5 は 17.04 ポイント向上し、遅延の中央値は約 0.24 秒から 23 秒に増加。並行実行時の各段階の合計で、実環境では変わります。'],
 de:[
 'Verschoben / wiederverwendet','5.762 von 7.019 Passagen stammen allein aus dem RISC-V-Handbuch. Bei der ICH-Korrektur wechselte nur etwa ein Viertel den Ort. Die Art der Überarbeitung prägt die Gesamtquote.',
 'Wie genau lässt sich eine Fundstelle belegen?','216 Fragen zu neun PDFs. Docling sortierte acht Kandidaten neu. Unter den ersten vier mussten Version, Seite und markierter Bereich stimmen.','Ganze Seiten','Ausschnitte',
 'Die Trefferquote stieg um 65,74 Prozentpunkte (95-%-Konfidenzintervall 50,46 bis 80,09). Gemessen wurde die Fundstelle. Die Antwortqualität blieb ungeprüft.',
 'Welche Fassung war damals bekannt?','Bei vorgegebenem Dokument, Zyklus und Datum wählte DeltaRAG einen damals verfügbaren Stand und prüfte Abschnitt und Zyklus.','Vorhandene Einträge auf Platz eins','Fehlende Einträge korrekt ohne Treffer',
 'Zwei Modelle mit je drei Neuaufbauten ergaben dieselben Zahlen. Unabhängige KI-Blindprüfung nur für strukturierte Daten. Wiederholungen erhöhen die Stichprobe nicht. Menschliche Prüfung steht aus.',
 'Rangqualität','Mediane Latenz','Bei ViDoRe stieg nDCG@5 um 17,04 Prozentpunkte, die mediane Latenz von rund 0,24 auf 23 Sekunden. Die Zeiten summieren die Stufen im Paralleltest und können im Betrieb abweichen.'],
 fr:[
 'Passages déplacés / réutilisés','Le manuel RISC-V représente 5 762 des 7 019 passages réutilisés. Dans le correctif ICH, seul un quart environ a bougé. Le taux global dépend du type de révision.',
 'Peut-on citer la zone exacte ?','216 questions sur neuf PDF. Docling reclasse huit candidats. Un des quatre premiers doit correspondre à la version, à la page et à la zone annotée.','Pages entières','Zones découpées',
 'Le taux de réussite gagne 65,74 points (intervalle de confiance à 95 % de 50,46 à 80,09 points). Le test porte sur la localisation. La justesse des réponses reste à évaluer.',
 'Quelle version était connue à cette date ?','Avec le document, le cycle et la date, DeltaRAG sélectionne une version déjà disponible puis vérifie la section et le cycle.','Entrées disponibles au premier rang','Absences correctement signalées',
 'Deux modèles reconstruits trois fois chacun donnent les mêmes comptes. Évaluation indépendante en aveugle par IA sur données structurées uniquement. Les répétitions ne gonflent pas l’échantillon. Validation humaine à venir.',
 'Classement','Latence médiane','Sur ViDoRe, le nDCG@5 gagne 17,04 points et la latence médiane passe de 0,24 à 23 secondes environ. Ces durées cumulent les étapes du test en parallèle et peuvent varier en production.'],
 es:[
 'Pasajes desplazados / reutilizados','El manual RISC-V aporta 5762 de los 7019 pasajes reutilizados. En la corrección ICH solo se desplazó cerca de una cuarta parte. El total depende del tipo de revisión.',
 '¿Se puede citar la región exacta?','216 preguntas sobre nueve PDF. Docling reordenó ocho candidatos. Uno de los cuatro primeros debía coincidir en versión, página y región anotada.','Página completa','Región recortada',
 'Los aciertos subieron 65,74 puntos porcentuales (intervalo de confianza del 95 % de 50,46 a 80,09 puntos). Se midió la localización. La exactitud de la respuesta quedó fuera de la prueba.',
 '¿Qué versión se conocía en esa fecha?','Con documento, ciclo y fecha definidos, DeltaRAG seleccionó una versión disponible entonces y comprobó la sección y el ciclo.','Registros disponibles en primer lugar','Ausencias sin resultados, correctamente',
 'Dos modelos con tres reconstrucciones cada uno dieron los mismos recuentos. Evaluación ciega independiente con IA solo para registros estructurados. Repetir no aumenta la muestra. Falta validación humana.',
 'Clasificación','Latencia mediana','En ViDoRe, nDCG@5 subió 17,04 puntos porcentuales y la latencia mediana pasó de unos 0,24 a 23 segundos. Los tiempos suman las etapas de esta prueba concurrente y pueden variar en producción.']
};
for(const [lang,values] of Object.entries(studyCopy)){
  const keys='moved mix regionTitle regionTest whole crops regionResult historyTitle historyTest found missing review quality latency tradeoff'.split(' ');
  keys.forEach((key,i)=>messages[lang][key]=values[i]);
}

function renderEvidence(lang,t,pct){
  const n=value=>value.toLocaleString(lang);
  const family=[
    ['ICH Q9(R1)',90,339],['NIST SP 800-63',115,115],
    ['NIST SP 800-53',803,803],['RISC-V',5761,5762]
  ];
  const bar=(label,value)=>'<div><span>'+label+'</span><b>'+pct(value)+'</b><i style="width:'+value+'%"></i></div>';
  get('families').innerHTML=family.map(([name,moved,total])=>
    bar(name+' · '+n(moved)+' / '+n(total),100*moved/total)).join('');
  get('regions').innerHTML=bar(t.whole,3.70)+bar(t.crops,69.44);
  const runs=[
    ['SciFact',10,76.27,78.41,4416.4,5049.6],
    ['NFCorpus',10,38.38,39.94,3323.6,3779.7],
    ['ViDoRe TAT-DQA',5,55.51,72.55,242.3,23005]
  ];
  const ms=v=>v.toLocaleString(lang,{minimumFractionDigits:1})+' ms';
  const latencyGuide={
    en:'Median latency before and after reranking. Lower is faster. All bars use a 0–25 second scale.',
    'zh-CN':'比较重排前后的中位延迟，数值越低越快。所有横条采用相同的 0 至 25 秒刻度。',
    'zh-TW':'比較重新排序前後的延遲中位數，數值越低越快。所有橫條均採用 0 至 25 秒刻度。',
    ja:'再順位付け前後の遅延中央値。小さいほど高速です。全行共通で 0～25 秒です。',
    de:'Mediane Latenz vor und nach der Neusortierung. Niedrigere Werte sind schneller. Skala für alle Balken von 0 bis 25 Sekunden.',
    fr:'Latence médiane avant et après reclassement. Une durée plus courte est préférable. Échelle commune de 0 à 25 secondes.',
    es:'Latencia mediana antes y después de reordenar. Menos tiempo es mejor. Escala común de 0 a 25 segundos.'
  };
  function draw(latency){
    get('measure-guide').textContent=latency?latencyGuide[lang]:t.compare;
    get('scores').dataset.mode=latency?'latency':'quality';
    get('quality').setAttribute('aria-pressed',!latency);
    get('latency').setAttribute('aria-pressed',latency);
    const max=latency?25000:100;
    get('scores').innerHTML=runs.map(([name,k,a,b,start,end])=>{
      const [x,y,format]=latency?[start,end,ms]:[a,b,pct];
      return '<div>'+name+(latency?' · P50':' · nDCG@'+k)+'<b>'+format(x)+
        ' <span class="change-arrow" aria-hidden="true"></span> '+format(y)+
        '</b><i style="--before:'+100*x/max+'%;--after:'+100*y/max+'%"></i></div>';
    }).join('');
    if(typeof CustomEvent!=='undefined')get('scores').dispatchEvent(new CustomEvent('redraw'));
  }
  get('quality').onclick=()=>draw(false);
  get('latency').onclick=()=>draw(true);
  draw(get('latency').getAttribute('aria-pressed')==='true');
}
