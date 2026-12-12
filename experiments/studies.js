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
  document.title=t['exp'+id]+' · DeltaRAG';
  const parts=study[lang].split('|');
  ['method','finding','limit'].forEach((key,i)=>get(key).textContent=parts[i]);
  get('report').href='https://github.com/DeltaRAG-Studio/DeltaRAG/blob/main/docs/'+study.report;
  get('metrics').innerHTML=study.rows.map(([label,value])=>
    '<div>'+label+'<b>'+(value/100).toLocaleString(lang,{style:'percent',maximumFractionDigits:2})+'</b><i style="width:'+value+'%"></i></div>').join('');
}
