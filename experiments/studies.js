const studies={
  3:{
    report:'MULTIMODAL_E2E_FORMAL_2026-12-06.md',
    rows:[['Hit@4 · PDF',3.70],['Hit@4 · Docling',69.44],['Recall@4 · PDF',78.55],['Recall@4 · Docling',85.11]],
    en:'Nine PDFs, 216 queries and 18 configurations. Compare whole pages with Docling region crops and reranking eight candidates.|Region hits rose 65.74 percentage points. Page recall rose 6.56 points.|Tight interface crops can include several controls. MinerU missed the page recall guardrail.',
    'zh-CN':'9 份 PDF、216 道题、18 组配置。对比整页检索与 Docling 区域裁切后对 8 个候选重排。|前四项的区域命中率提升 65.74 个百分点，页面召回率提升 6.56 个百分点。|界面裁切可能包含多个控件，难以精确定位。另一解析器 MinerU 未通过页面召回率门槛。',
    'zh-TW':'9 份 PDF、216 道題、18 組設定。比較整頁檢索與 Docling 區域裁切後對 8 個候選重新排序。|前四項的區域命中率提升 65.74 個百分點，頁面召回率提升 6.56 個百分點。|介面裁切可能包含多個控制項。另一解析器 MinerU 未通過頁面召回率門檻。',
    ja:'PDF 9 件、質問 216 件、18 構成でページ全体と Docling の領域抽出・8 候補の再順位付けを比較。|領域命中率は 65.74 ポイント、ページ再現率は 6.56 ポイント向上。|画面の切り抜きに複数の操作部品が入る場合がある。MinerU はページ再現率の基準を満たさなかった。',
    de:'9 PDFs, 216 Fragen, 18 Varianten. Ganze Seiten im Vergleich zu Docling-Ausschnitten mit Neusortierung von acht Kandidaten.|Die Trefferquote für Regionen stieg um 65,74 Prozentpunkte, der Seiten-Recall um 6,56.|Ausschnitte können mehrere Bedienelemente enthalten. MinerU verfehlte den Mindestwert für den Seiten-Recall.',
    fr:'9 PDF, 216 questions et 18 configurations. Pages entières contre zones Docling avec reclassement de huit candidats.|Le taux de réussite par zone gagne 65,74 points et le rappel par page 6,56 points.|Une capture peut contenir plusieurs commandes. MinerU manque le seuil de rappel par page.',
    es:'9 PDF, 216 preguntas y 18 configuraciones. Páginas completas frente a recortes de Docling con ocho candidatos reordenados.|Los aciertos por región subieron 65,74 puntos y la exhaustividad por página 6,56 puntos.|Un recorte puede incluir varios controles. MinerU no alcanzó el umbral de exhaustividad por página.'
  },
  5:{
    report:'EXP5_TREE_VS_PAGEINDEX_2026-12-07.md',
    rows:[['Section Hit@5 · DeltaRAG',58.46],['Section Hit@5 · PageIndex¹',93.85],['Recall@5 · DeltaRAG',61.54],['Recall@5 · PageIndex¹',78.46]],
    en:'Five PDF revision pairs and 72 verified queries. ¹ A version-aware PageIndex-style adapter compared with DeltaRAG blended search.|Adding the table of contents improved MRR@5 by 3.67 percentage points over flat hybrid search without generative tokens.|The adapter located sections and pages more accurately. The larger test reused extracts from five sources.',
    'zh-CN':'5 对新旧 PDF，72 道核验问题。图中 ¹ 表示支持版本的 PageIndex 风格适配器，与 DeltaRAG 混合策略对比。|加入目录后，前五项平均倒数排名比平铺混合检索提高 3.67 个百分点，未消耗生成式模型词元。|适配器定位章节和页面更准。扩展测试重复使用了五份来源的节选。',
    'zh-TW':'5 對新舊 PDF，72 道已核對問題。¹ 代表支援版本的 PageIndex 風格轉接器，與 DeltaRAG 混合策略比較。|加入目錄後，前五項平均倒數排名比平面混合檢索提高 3.67 個百分點，未消耗生成式模型詞元。|轉接器定位章節與頁面更準確。擴充測試重複使用五份來源的節錄。',
    ja:'PDF 5 組、検証済みの質問 72 件。¹ は版対応の PageIndex 方式のアダプター。DeltaRAG の混合方式と比較。|目次の追加で平坦な混合検索より MRR@5 が 3.67 ポイント向上。生成トークンはゼロ。|章とページの特定はアダプターが優位。拡張試験では 5 文書の抜粋を再利用した。',
    de:'5 PDF-Paare und 72 geprüfte Fragen. ¹ Versionsfähiger Adapter nach PageIndex-Vorbild im Vergleich zum DeltaRAG-Mischverfahren.|Das Inhaltsverzeichnis verbesserte MRR@5 gegenüber flacher Hybridsuche um 3,67 Prozentpunkte ohne generative Tokens.|Der Adapter fand Abschnitte und Seiten genauer. Der größere Test verwendete Auszüge aus fünf Quellen mehrfach.',
    fr:'5 paires de PDF et 72 questions vérifiées. ¹ Adaptateur inspiré de PageIndex qui gère les versions, comparé au mode mixte DeltaRAG.|Le sommaire apporte 3,67 points de MRR@5 par rapport à la recherche hybride à plat sans génération de jetons.|L’adaptateur localise mieux les sections et pages. Le test élargi réutilise des extraits de cinq sources.',
    es:'5 pares de PDF y 72 preguntas verificadas. ¹ Adaptador inspirado en PageIndex con versiones frente al modo mixto de DeltaRAG.|El índice mejoró MRR@5 en 3,67 puntos frente a la búsqueda híbrida plana sin generar tokens.|El adaptador localizó mejor secciones y páginas. La prueba ampliada reutilizó extractos de cinco fuentes.'
  },
  9:{
    report:'EXP9_CONTENT_CITATION_DECOUPLING_2026-12-12.md',
    rows:[['ICH Q9(R1)',26.55],['NIST SP 800-63',100],['NIST SP 800-53',100],['RISC-V',99.98]],
    en:'Exp 9 revisits Exp 7A. For each family, count identical passages that changed page or section.|6,769 of 7,019 moved. RISC-V alone accounts for 5,762 reused passages.|The pooled 96.44% depends on document mix. Updating a citation cannot detect a change in meaning.',
    'zh-CN':'复核 Exp 7A 的四组修订，分别计算完全复用的文本中有多少换了页码或章节。|7,019 个复用片段中有 6,769 个移动，仅 RISC-V 就贡献了 5,762 个复用片段。|总体漂移率 96.44% 受文档构成影响。单独更新引用无法识别语义变化。',
    'zh-TW':'複核 Exp 7A 的四組修訂，計算完整沿用的文字中有多少換了頁碼或章節。|7,019 個沿用片段中有 6,769 個移動，僅 RISC-V 就有 5,762 個沿用片段。|整體漂移率 96.44% 受文件組成影響。單獨更新引用無法識別語意變化。',
    ja:'Exp 7A の 4 系列で、同じ本文が別のページや節に移った割合を再集計。|7,019 件中 6,769 件が移動。再利用のうち 5,762 件は RISC-V。|全体の 96.44% は文書構成に依存する。引用位置の更新だけでは意味の変化を検出できない。',
    de:'Auswertung von Exp 7A nach Dokumentfamilie. Wie oft wechseln identische Texte die Seite oder den Abschnitt?|6.769 von 7.019 wechselten den Ort. Allein RISC-V stellte 5.762 wiederverwendete Passagen.|Die 96,44 % hängen vom Dokumentmix ab. Neue Verweise erkennen keine Bedeutungsänderung.',
    fr:'Réexamen de Exp 7A par famille : passages identiques ayant changé de page ou de section.|6 769 sur 7 019 ont bougé. RISC-V fournit à lui seul 5 762 passages réutilisés.|Les 96,44 % dépendent du corpus. Actualiser une référence ne détecte pas un changement de sens.',
    es:'Revisión de Exp 7A por familia: fragmentos idénticos que cambiaron de página o sección.|Se desplazaron 6769 de 7019. RISC-V aportó 5762 fragmentos reutilizados.|El 96,44 % depende del corpus. Actualizar una cita no detecta cambios de significado.'
  },
  10:{
    report:'EXP10_CLOSEOUT.md',
    rows:[['Hit@1 · 143/143',100],['∅ · 19/19',100]],
    en:'Two models, three rebuilds each. Select the snapshot known on the requested date, then verify section and cycle.|Each run ranked all 143 available targets first and returned nothing for 19 missing targets. Future leaks: 0/79. Expired leaks: 0/60.|Independent AI blind review of structured records. Repeated questions are not independent samples. Human validation remains pending.',
    'zh-CN':'两个模型各重建三次。先选取指定日期已知的快照，再核对章节和完整周期。|每次均有 143 道可回答问题首位命中，19 道未收录问题正确返回空结果。未来版本泄漏 0/79，过期版本泄漏 0/60。|仅适用于结构化记录。采用独立 AI 盲评，重复运行不增加独立样本量，尚待人工验证。',
    'zh-TW':'兩個模型各重建三次。先選取指定日期已知的快照，再核對章節與完整週期。|每次都有 143 題首位命中，19 題未收錄時正確傳回空結果。未來版本洩漏 0/79，過期版本洩漏 0/60。|僅適用於結構化紀錄。採獨立 AI 盲評，重複執行不增加獨立樣本數，尚待人工驗證。',
    ja:'2 モデルで各 3 回再構築。指定日に既知の版を選び、節と周期を照合。|毎回 143 件が首位、未収録 19 件は空。未来の混入 0/79、失効済み 0/60。|構造化データの独立 AI 盲検評価。反復は独立標本に含めず、人手検証は今後実施。',
    de:'Zwei Modelle, je drei Neuaufbauten. Erst den damals bekannten Stand wählen, dann Abschnitt und Zyklus prüfen.|Je Lauf 143 Ersttreffer und 19 korrekte leere Ergebnisse. Zukünftige Treffer 0/79, abgelaufene 0/60.|Unabhängige KI-Blindprüfung strukturierter Daten. Wiederholungen sind keine unabhängigen Fälle. Menschliche Prüfung steht aus.',
    fr:'Deux modèles, trois reconstructions chacun. Sélection de la version connue à la date donnée puis contrôle de la section et du cycle.|À chaque essai, 143 premiers rangs et 19 réponses vides correctes. Versions futures 0/79, expirées 0/60.|Évaluation indépendante en aveugle par IA sur données structurées. Les répétitions ne sont pas indépendantes. Validation humaine à venir.',
    es:'Dos modelos con tres reconstrucciones cada uno. Selección de la versión conocida en la fecha indicada y verificación de sección y ciclo.|En cada ronda, 143 primeros puestos y 19 resultados vacíos correctos. Versiones futuras 0/79 y caducadas 0/60.|Evaluación ciega independiente con IA sobre datos estructurados. Las repeticiones no son muestras independientes. Falta validación humana.'
  }
};
function renderExperiment(id,lang,t){
  const study=studies[id];
  renderAnalysis(id,lang);
  document.title=t['exp'+id]+' · DeltaRAG';
  const parts=study[lang].split('|');
  ['method','finding','limit'].forEach((key,i)=>get(key).textContent=parts[i]);
  get('report').href='https://github.com/DeltaRAG-Studio/DeltaRAG/blob/main/docs/'+study.report;
  get('metrics').innerHTML=study.rows.map(([label,value])=>
    '<div>'+label+'<b>'+(value/100).toLocaleString(lang,{style:'percent',maximumFractionDigits:2})+'</b><i style="width:'+value+'%"></i></div>').join('');
  // 完整报告有简体中文和英文两版，按界面语言切换；中文界面（含繁体）看中文版
  const chinese=lang.startsWith('zh');
  document.querySelectorAll('.paper[data-report]').forEach(el=>{
    el.hidden=(el.dataset.report==='en')===chinese;
  });
  const anchor=chinese?'#contents':'#en-contents';
  get('archive').href=anchor;
  const tocFull=document.querySelector('.toc a[data-t="full"]');
  if(tocFull) tocFull.href=anchor;
  // 带 hash 直接进报告时，元素在语言切换前是隐藏的，浏览器滚不过去，这里补一次
  if(!renderExperiment.settled){
    renderExperiment.settled=true;
    const target=location.hash&&document.getElementById(location.hash.slice(1));
    if(target&&!target.closest('[hidden]')) requestAnimationFrame(()=>target.scrollIntoView());
  }
}

const analysisText={
 en:['Full report','Candidates','Method','Weight','Structure','Content','Model','Requests','Tokens saved','Budget and precision','Accuracy and cost','Fusion weights','Selective reranking',
 'Docling reranks candidate regions and returns four results. Increasing the pool from 8 to 12 adds just 0.15 percentage points of page recall. Region hits fall by 1.38 points and the estimated cost per thousand queries rises by ¥1.06. The paired test resampled nine documents 10,000 times.',
 'The version-aware tree adapter wins on section retrieval but averages 8,359 generative tokens per query. The blended route uses none. Its estimated cost still includes retrieval services. The unversioned control returned obsolete material in 20% of the anti-ghost test cases.',
 'Across 760 queries, section titles test structure and sentences containing numbers test content. At the preregistered weight of 0.50, none of the four families passed the non-inferiority test. Increasing the weight improves one task while hurting the other.',
 'This replay keeps candidates fixed. Selective reranking moves Bailian from 136 to 137 first-place hits out of 143. Jina stays at 143. Token savings are estimates, separate from the rebuilt snapshot test. A further 21 structural edits were located using supplied old lines, with no unchanged controls.'],
 'zh-CN':['完整报告','候选数','方法','权重','结构查询','内容查询','模型','请求组','节省词元','候选预算与定位精度','定位准确度与查询成本','融合权重如何影响召回','按需重排的成本',
 'Docling 对候选区域重排后返回前四项。把候选数从 8 增至 12，页面召回率仅提高 0.15 个百分点，区域命中率却下降 1.38 个百分点，每千次查询估算成本增加 1.06 元。配对检验按 9 份文档重采样 10,000 次。',
 '支持版本的目录树适配器更擅长定位章节，平均每题消耗 8,359 个生成式词元。混合路由无需生成式词元，仍有检索服务费用。未区分版本的对照组在过期内容测试中有 20% 召回了失效材料。',
 '760 条查询中，章节标题用于测试结构定位，含数字的句子用于测试内容定位。预注册权重为 0.50，四个文档家族均未通过非劣效检验。提高权重能改善结构召回，却会损失内容召回。',
 '固定候选回放中，百炼首位命中从 136/143 升到 137/143，Jina 保持 143/143。词元节省量是估算值，与重建后的快照实验分开计算。另有 21 处结构变化在给定旧行后全部定位，但没有未变样本用于估计误报。'],
 'zh-TW':['完整報告','候選數','方法','權重','結構查詢','內容查詢','模型','請求組','節省詞元','候選預算與定位精度','準確度與查詢成本','融合權重的影響','按需重新排序',
 'Docling 重新排序後取前四項。候選數從 8 增至 12，頁面召回率僅提高 0.15 個百分點，區域命中率下降 1.38 個百分點，每千次查詢多花 1.06 元。配對檢驗按 9 份文件重抽樣 10,000 次。',
 '支援版本的目錄樹定位章節較準，每題平均消耗 8,359 個生成詞元。混合路由無需生成詞元，仍有檢索費用。未區分版本的對照組在過期內容測試中有 20% 找到失效資料。',
 '760 條查詢以章節標題測結構、含數字的句子測內容。預先登記的權重 0.50 在四個家族均未通過非劣性檢驗。提高權重改善結構召回，卻降低內容召回。',
 '固定候選回放中，百煉首位命中從 136/143 升至 137/143，Jina 維持 143/143。詞元節省為估算值，與重建測試分開計算。另 21 處結構變化有提供舊行，沒有未變樣本可估計誤報。'],
 ja:['報告書全文','候補数','方式','重み','構造','内容','モデル','要求数','トークン削減率','候補数と精度','精度と費用','重みの影響','選択的な再順位付け',
 'Docling は上位 4 件を返す。候補を 8 から 12 に増やすとページ再現率は 0.15 ポイント上がるが、領域命中率は 1.38 ポイント下がり、千件あたり 1.06 元高くなる。',
 '版対応の木探索は章の特定に強いが、平均 8,359 生成トークンを消費。混合方式は生成ゼロで検索費用のみ。版を混ぜると失効情報の試験で 20% が誤検出。',
 '760 件で章題と数値入り文を比較。事前登録した重み 0.50 では全 4 系列が非劣性基準に届かず、重みを増すと構造の再現率は上がり内容は下がる。',
 '候補固定時の首位命中は百煉で 136 から 137、Jina は 143 のまま。削減率は推定値。構造変更 21 件は旧行を指定し、未変更の対照はない。'],
 de:['Vollständiger Bericht','Kandidaten','Methode','Gewicht','Struktur','Inhalt','Modell','Anfragen','Tokenersparnis','Kandidaten und Präzision','Genauigkeit und Kosten','Gewichtung','Selektive Neusortierung',
 'Docling liefert vier Treffer. Bei 12 statt 8 Kandidaten steigt der Seiten-Recall um 0,15 Punkte, die regionale Trefferquote sinkt um 1,38 Punkte. Tausend Anfragen kosten 1,06 Yuan mehr.',
 'Der Baumadapter findet Abschnitte genauer, verbraucht aber im Mittel 8.359 generative Tokens. Die Mischung benötigt nur Suchdienste. Ohne Versionierung erschienen in 20 % der Veraltungstests alte Inhalte.',
 '760 Anfragen mit Überschriften oder Zahlensätzen. Bei Gewicht 0,50 bestand keine der vier Familien den Nichtunterlegenheitstest. Mehr Gewicht hilft der Struktur und schadet dem Inhalt.',
 'Bei festen Kandidaten stieg Bailian von 136 auf 137 Ersttreffer, Jina blieb bei 143. Tokenersparnisse sind geschätzt. Für 21 Änderungen waren die alten Zeilen bekannt, unveränderte Kontrollen fehlten.'],
 fr:['Rapport complet','Candidats','Méthode','Poids','Structure','Contenu','Modèle','Requêtes','Jetons économisés','Budget et précision','Précision et coût','Poids de fusion','Reclassement sélectif',
 'Docling renvoie quatre résultats. Passer de 8 à 12 candidats augmente le rappel par page de 0,15 point mais réduit les succès par zone de 1,38 point et ajoute 1,06 yuan pour mille requêtes.',
 'L’arbre versionné situe mieux les sections et consomme 8 359 jetons génératifs en moyenne. Le mode mixte paie seulement la recherche. Sans version, 20 % des tests de péremption retrouvent du contenu obsolète.',
 '760 requêtes par titre ou phrase chiffrée. Au poids prévu de 0,50, aucune des quatre familles ne satisfait le test de non-infériorité. Un poids élevé favorise la structure au détriment du contenu.',
 'À candidats fixes, Bailian passe de 136 à 137 succès au premier rang et Jina reste à 143. Les économies sont estimées. Les 21 changements étaient localisés à partir de lignes connues, sans témoins inchangés.'],
 es:['Informe completo','Candidatos','Método','Peso','Estructura','Contenido','Modelo','Solicitudes','Ahorro de tokens','Presupuesto y precisión','Precisión y coste','Peso de fusión','Reordenación selectiva',
 'Docling devuelve cuatro resultados. Pasar de 8 a 12 candidatos suma 0,15 puntos de exhaustividad por página, resta 1,38 puntos de acierto regional y cuesta 1,06 yuanes más por mil consultas.',
 'El árbol con versiones localiza mejor las secciones y consume 8359 tokens generativos de media. El modo mixto solo paga la búsqueda. Sin versiones, el 20 % de las pruebas de caducidad recuperó material obsoleto.',
 '760 consultas con títulos o frases numéricas. Con el peso previsto de 0,50 ninguna familia superó la prueba de no inferioridad. Más peso favorece la estructura y perjudica el contenido.',
 'Con candidatos fijos, Bailian pasó de 136 a 137 aciertos en primer lugar y Jina mantuvo 143. El ahorro es estimado. Los 21 cambios partían de líneas conocidas sin controles sin cambios.']
};
function renderAnalysis(id,lang){
  const a=analysisText[lang];
  const [offset,headers,rows]={
    3:[0,[a[1],'Recall@4','Hit@4','P95 (ms)','CNY / 1k'],[
      [4,'78.78%','66.20%',2187.2,1.45],[8,'85.11%','69.44%',1855.1,2.53],[12,'85.26%','68.06%',2766.4,3.59],[20,'83.64%','67.59%',2922.2,5.76]]],
    5:[1,[a[2],'Section Hit@5','Page Recall@5','MRR@5','CNY / 1k'],[
      ['flat_hybrid','56.92%','60.00%','0.356','0.65'],['toc_hybrid','58.46%','60.00%','0.393','0.66'],['routed_auto','49.23%','55.38%','0.352','0.57'],['routed_blended','58.46%','61.54%','0.393','0.66'],['pageindex_llm_tree','93.85%','78.46%','0.847','17.15']]],
    9:[2,[a[3],'Recall@4',a[4],a[5]],[
      ['0.25','0.7776','0.4993','0.9798'],['0.50','0.8357','0.7200','0.9350'],['0.75','0.8332','0.8194','0.8577'],['1.00','0.8148','0.8764','0.7825'],['1.50','0.7463','0.9258','0.6203']]],
    10:[3,[a[6],'Hit@1 (/143)',a[7],a[8]],[['Bailian','136 <span class="change-arrow" aria-hidden="true"></span> 137','89 <span class="change-arrow" aria-hidden="true"></span> 21','77.04%'],['Jina','143 <span class="change-arrow" aria-hidden="true"></span> 143','89 <span class="change-arrow" aria-hidden="true"></span> 18','80.26%']]]
  }[id];
  get('archive').textContent=a[0];
  const cells=(row,tag)=>'<tr>'+row.map(value=>'<'+tag+'>'+value+'</'+tag+'>').join('')+'</tr>';
  get('analysis').innerHTML='<h3>'+a[9+offset]+'</h3><div class="scroll" tabindex="0"><table><thead>'+cells(headers,'th')+'</thead><tbody>'+rows.map(r=>cells(r,'td')).join('')+'</tbody></table></div><p>'+a[13+offset]+'</p>';
}
