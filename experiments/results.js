// Method | result | boundary. Measurements are from the linked public runs.
const summaries={
 0:[
 'Three runs per write path on SQLite. The table shows median write times for a numeric and diagram edit.|Incremental parsing touched 2 of 50 pages. It embedded 3 items, versus 109 for a rebuild.|Visual embeddings were simulated. A scheduled revision still parsed all 52 pages.',
 'SQLite 每条写入路径测试三次。下表比较修改数字和矢量图后的写入耗时中位数。|增量路径只解析了 50 页中的 2 页，嵌入 3 项。全量重建需要嵌入 109 项。|视觉嵌入使用模拟模型。预约版本仍需解析全部 52 页。',
 'SQLite 各測三次，表列修改數字與向量圖後的寫入時間中位數。|增量僅解析 50 頁中的 2 頁，嵌入 3 項，重建需 109 項。|視覺嵌入採模擬模型，預約版本仍需解析 52 頁。',
 'SQLite で各 3 回、数値と図の編集後の中央値を比較。|差分処理は 50 ページ中 2 ページを解析。埋め込みは 109 件から 3 件に減少。|視覚埋め込みは模擬。予約版は全 52 ページを解析。',
 'Je drei SQLite-Läufe nach einer Zahlen- und Grafikänderung. Angegeben ist der Median.|Nur 2 von 50 Seiten wurden analysiert, 3 statt 109 Einträge eingebettet.|Simulierte Bildvektoren. Die geplante Version benötigte alle 52 Seiten.',
 'Trois essais SQLite par méthode après modification de chiffres et de dessins. Durées médianes.|Deux pages sur 50 analysées et 3 entrées encodées contre 109.|Vecteurs visuels simulés. La version programmée exigeait les 52 pages.',
 'Medianas de tres pruebas SQLite tras editar cifras y gráficos.|Se analizaron 2 de 50 páginas y se codificaron 3 elementos frente a 109.|Vectores visuales simulados. La versión programada exigió las 52 páginas.'],
 1:[
 'Repeat the same 50-page revision with 0, 100 and 1,000 unrelated documents in SQLite.|Both paths embedded three items. Page analysis fell from 50 pages to two. All 270 source checks passed.|This small run cannot establish constant update time. The later PostgreSQL test is documented in Exp 6.',
 '固定一份 50 页 PDF 的修订，在 SQLite 中分别加入 0、100 和 1,000 份无关文档。|两种方法都嵌入 3 项，解析量从 50 页降至 2 页。30 次运行的 270 项内容核对全部通过。|这些样本不足以证明耗时恒定。后续 PostgreSQL 万级测试见 Exp 6 的子实验 C。',
 '固定 50 頁文件修訂，加入 0、100、1,000 份無關文件。|兩種方法均嵌入 3 項，解析量從 50 頁降至 2 頁。270 項檢查全數通過。|不能推論耗時恆定。後續 PostgreSQL 測試見 Exp 6。',
 '50 ページの同じ更新に無関係な文書を 0、100、1,000 件追加。|埋め込みは双方 3 件。解析は 50 ページから 2 ページに減り、270 件の検査に合格。|一定時間とは断定できない。PostgreSQL は Exp 6 を参照。',
 'Identische Änderung an 50 Seiten mit 0, 100 und 1.000 weiteren Dokumenten.|Je drei Einbettungen, 2 statt 50 Seiten analysiert. Alle 270 Prüfungen bestanden.|Konstante Laufzeit ist nicht belegt. PostgreSQL siehe Exp 6.',
 'Même révision de 50 pages avec 0, 100 et 1 000 documents supplémentaires.|Trois encodages par méthode, 2 pages analysées contre 50. Les 270 contrôles sont réussis.|Durée constante non démontrée. PostgreSQL dans Exp 6.',
 'Misma revisión de 50 páginas con 0, 100 y 1000 documentos adicionales.|Tres elementos codificados por método, 2 páginas analizadas frente a 50. Se superaron 270 controles.|No demuestra tiempo constante. PostgreSQL en Exp 6.'],
 2:[
 'Interrupt the writer at three checkpoints, three times per checkpoint on each database.|All 18 runs recovered. Median time to ready was 2.076 seconds on SQLite and 2.103 on PostgreSQL.|SQLite paused competing writes after interruption. PostgreSQL kept serving traffic. The timings are not directly comparable.',
 '在三个作业检查点强制中断写入，每个数据库在每个检查点重复三次。|18 轮都成功恢复。SQLite 恢复耗时中位数为 2.076 秒，PostgreSQL 为 2.103 秒。|SQLite 遇到锁竞争后暂停负载，PostgreSQL 保持读写。两个时间不能直接用来比较数据库优劣。',
 '兩種資料庫在三個檢查點各中斷三次。|18 輪全部復原，中位數分別為 2.076 和 2.103 秒。|SQLite 暫停負載，PostgreSQL 持續讀寫，時間不宜直接比較。',
 '各データベースで 3 地点、各 3 回書き込みを中断。|18 回すべて復旧。中央値は 2.076 秒と 2.103 秒。|SQLite は負荷を停止し PostgreSQL は継続。時間の直接比較は不可。',
 'Je drei Abbrüche an drei Punkten pro Datenbank.|Alle 18 Läufe erholten sich. Median 2,076 und 2,103 Sekunden.|SQLite pausierte die Last, PostgreSQL nicht. Zeiten sind nur bedingt vergleichbar.',
 'Trois interruptions à chacun des trois points par base.|18 reprises réussies. Médianes de 2,076 et 2,103 secondes.|Charge suspendue pour SQLite et maintenue pour PostgreSQL. Comparaison directe limitée.',
 'Tres interrupciones en cada uno de tres puntos por base.|18 recuperaciones correctas. Medianas de 2,076 y 2,103 segundos.|SQLite pausó la carga y PostgreSQL la mantuvo. Los tiempos no son comparables directamente.'],
 4:[
 'Compare PoTAS with and without reranking on the same candidates for 300, 323 and 1,663 queries respectively.|ViDoRe showed the largest gain, 17.04 percentage points in nDCG@5.|Compare within datasets. NFCorpus Recall@10 fell from 18.96% to 18.79% despite better ranking.',
 '在相同候选上开关重排，三个数据集的查询数分别为 300、323 和 1,663。|ViDoRe 的排名质量提升最大，前五项归一化折损累计增益提高 17.04 个百分点。|各数据集截断位置不同。NFCorpus 排名改善，但前十项召回率从 18.96% 降至 18.79%。',
 '對相同候選開關重新排序，各有 300、323、1,663 題。|ViDoRe 的 nDCG@5 提升 17.04 個百分點。|限同一資料集比較。NFCorpus 前十項召回率從 18.96% 降至 18.79%。',
 '同じ候補を 300、323、1,663 問で再順位付け。|ViDoRe の nDCG@5 は 17.04 ポイント向上。|同じ集合内で比較。NFCorpus の Recall@10 は 18.96% から 18.79% に低下。',
 'Gleiche Kandidaten für 300, 323 und 1.663 Fragen neu sortiert.|ViDoRe gewann 17,04 Punkte bei nDCG@5.|Nur innerhalb eines Datensatzes vergleichen. NFCorpus Recall@10 sank von 18,96 auf 18,79 %.',
 'Reclassement des mêmes candidats pour 300, 323 et 1 663 questions.|ViDoRe gagne 17,04 points de nDCG@5.|Comparer par corpus. Le rappel NFCorpus à 10 passe de 18,96 à 18,79 %.',
 'Mismos candidatos con 300, 323 y 1663 preguntas.|ViDoRe gana 17,04 puntos en nDCG@5.|Comparar por conjunto. Recall@10 en NFCorpus baja de 18,96 a 18,79 %.'],
 6:[
 'Edit FIPS 203 near the start, middle and end. Measure how many chunks remain identical. Separate tests add 25,000 texts and run 100 update rounds.|Near the start, FastCDC reused 99.48% of chunks versus 4.38% with fixed boundaries.|Before tuning, a Chinese sample reached only 34.92% with FastCDC. The English result does not transfer directly.',
 '在英文 FIPS 203 的开头、中段和尾部编辑，比较可完全复用的分块。另测 25,000 条背景文本和 100 轮索引更新。|文首编辑后，FastCDC（内容定界分块）复用率为 99.48%，固定分块为 4.38%。|调参前，中文样本的文首复用率只有 34.92%。英文结果不能直接外推到其他语言。',
 '在英文 FIPS 203 的開頭、中段與結尾編輯，另測 25,000 條背景文字與 100 輪更新。|文首編輯後 FastCDC 沿用 99.48%，固定分塊為 4.38%。|調校前中文樣本僅 34.92%，不宜直接推廣。',
 'FIPS 203 の冒頭、中央、末尾を編集。別に 25,000 件の背景文と 100 回の更新を検証。|冒頭の再利用率は FastCDC 99.48%、固定幅 4.38%。|調整前の中国語例では 34.92% に留まった。',
 'FIPS 203 an drei Stellen ändern. Weitere Tests mit 25.000 Texten und 100 Aktualisierungen.|Am Anfang behielt FastCDC 99,48 % der Segmente, feste Grenzen 4,38 %.|Die chinesische Probe erreichte vor Anpassung nur 34,92 %.',
 'Modifier le début, le milieu et la fin de FIPS 203. Autres essais avec 25 000 textes et 100 mises à jour.|En tête, FastCDC réutilise 99,48 % contre 4,38 % à taille fixe.|Le texte chinois atteint seulement 34,92 % avant réglage.',
 'Editar inicio, centro y final de FIPS 203. Pruebas adicionales con 25 000 textos y 100 actualizaciones.|Al inicio FastCDC reutiliza el 99,48 % frente al 4,38 % fijo.|La muestra china solo alcanzó el 34,92 % antes del ajuste.'],
 7:[
 'Compare four pairs of published revisions spanning 2,551 pages. Count embedding inputs for full rebuilds and incremental updates.|The ICH correction needed 13 inputs instead of 343. NIST SP 800-53 still needed 10,136 of 10,514.|Input counts do not measure elapsed time or charges. No paid model calls were made.',
 '比较四对公开文档修订，共 2,551 页。统计全量重建与增量更新各自需要嵌入的条目。|ICH 勘误从 343 项降至 13 项。NIST SP 800-53 从 10,514 项仅降至 10,136 项。|条目降幅不能直接换算成耗时或费用降幅。该实验没有调用付费模型。',
 '四對公開修訂共 2,551 頁，比較完整重建與增量更新的嵌入項目數。|ICH 從 343 降至 13，NIST SP 800-53 從 10,514 降至 10,136。|項目數不等於時間或費用，未呼叫付費模型。',
 '4 組 2,551 ページで埋め込み入力数を比較。|ICH は 343 から 13、NIST SP 800-53 は 10,514 から 10,136 に減少。|入力数は時間や料金を示さない。有料モデルは未使用。',
 'Vier Versionspaare mit 2.551 Seiten. Vergleich der Eingaben für Einbettungen.|ICH sank von 343 auf 13, NIST SP 800-53 von 10.514 auf 10.136.|Keine bezahlten Modellaufrufe. Die Anzahl misst weder Kosten noch Zeit.',
 'Quatre paires de versions et 2 551 pages. Comparaison des entrées à encoder.|ICH passe de 343 à 13 et NIST SP 800-53 de 10 514 à 10 136.|Aucun appel payant. Ces nombres ne mesurent ni coût ni durée.',
 'Cuatro pares de versiones y 2551 páginas. Se comparan entradas para codificar.|ICH pasa de 343 a 13 y NIST SP 800-53 de 10 514 a 10 136.|Sin llamadas de pago. Los recuentos no miden tiempo ni coste.'],
 8:[
 'On 65 section questions, compare a local shortlist with a complete outline. Seven change questions were scored separately.|The full outline found 58 sections in the top five versus 37 for the shortlist and 61 for PageIndex. It averaged 2,196 query tokens.|The paired difference versus PageIndex spans zero. On the 50-item overlapping subset the outline hit only 4 of 10.',
 '用 65 道章节题对比局部候选和完整目录骨架，另有 7 道差分题单独计分。|前五项命中从局部候选的 37 题提高到完整目录的 58 题，PageIndex 为 61 题。完整目录平均每题使用 2,196 个词元。|与 PageIndex 的配对差异区间跨零，不能断言两者等效。50 份重叠节选测试中完整目录仅命中 4/10。',
 '以 65 題比較局部候選與完整目錄，另計 7 道差異題。|前五項命中由 37 題增至 58 題，PageIndex 為 61 題。完整目錄平均使用 2,196 個詞元。|差異區間跨零，不代表等效。50 份重疊節錄僅命中 4/10。',
 '章検索 65 問で局所候補と全目次を比較。差分 7 問は別集計。|上位 5 件で 37 問から 58 問へ改善。PageIndex は 61 問。全目次は平均 2,196 トークン。|差の区間はゼロを含む。重複する 50 資料では 4/10。',
 '65 Abschnittsfragen mit lokaler Auswahl und Gesamtgliederung. Sieben Differenzfragen separat.|37 gegenüber 58 Treffern unter den ersten fünf. PageIndex erreichte 61. Die Gliederung nutzte 2.196 Tokens.|Das Differenzintervall enthält null. Bei 50 überlappenden Auszügen nur 4/10.',
 '65 questions de section avec sélection locale ou plan complet. Sept questions de changement à part.|37 puis 58 succès parmi les cinq premiers contre 61 pour PageIndex. Le plan utilise 2 196 jetons en moyenne.|L’intervalle de différence inclut zéro. Seulement 4/10 sur 50 extraits qui se recoupent.',
 '65 preguntas de sección con selección local o índice completo. Siete de cambios por separado.|37 y 58 aciertos entre los cinco primeros frente a 61 de PageIndex. El índice usa 2196 tokens de media.|El intervalo incluye cero. Solo 4/10 con 50 extractos solapados.']
};
const comparisons={
 0:['P50 · ms','Rebuild','Cache','Incremental',['SQLite',169,132.3,78.2]],
 1:['SQLite · P50 · ms','Cache','Incremental',['N = 0',158.51,87.91],['N = 100',141.11,82.73],['N = 1,000',144.71,82.09]],
 2:['READY · s','P50','P95',['SQLite',2.076,2.282],['PostgreSQL',2.103,2.300]],
 4:['nDCG','PoTAS','PoTAS + rerank',['SciFact @10',76.27,78.41],['NFCorpus @10',38.38,39.94],['ViDoRe @5',55.51,72.55]],
 6:['FIPS 203','Fixed-900','FastCDC',['5%',4.38,99.48],['50%',49.68,98.78],['90%',89.56,98.25]],
 7:['Embedding','Rebuild','Incremental',['ICH Q9(R1)',343,13],['NIST 800-63',1461,1358],['NIST 800-53',10514,10136],['RISC-V',13333,9644]],
 8:['Section Hit@5','MRR@5','Tokens',['Hybrid · 37/65',0.519,798],['Outline v2 · 58/65',0.779,2196],['PageIndex · 61/65',0.847,8359]]
};
function renderExperiment(id,lang,t){
  const n=Number(id), locale=['en','zh-CN','zh-TW','ja','de','fr','es'].indexOf(lang);
  document.title=t['exp'+id]+' · DeltaRAG';
  const parts=summaries[n][locale].split('|');
  ['method','finding','limit'].forEach((key,i)=>get(key).textContent=parts[i]);
  get('archive').textContent=t.full;
  const data=comparisons[n],split=data.findIndex(Array.isArray), rows=data.slice(split);
  const percent=n===4||n===6;
  const fmt=v=>v.toLocaleString(lang,{maximumFractionDigits:3})+(percent?'%':'');
  const columns=data.slice(0,split);
  get('analysis').innerHTML='<h3>'+t.analysis+'</h3><div class="scroll" tabindex="0"><table><thead><tr>'+columns.map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>'+rows.map(([name,...nums])=>'<tr><td>'+name+'</td>'+nums.map(v=>'<td>'+fmt(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  const chart=n===0?rows[0].slice(1).map((v,i)=>[columns[i+1],v]):rows.map(r=>[r[0],n===8?r[1]*100:n===7?100*(1-r[2]/r[1]):n===2?r[1]:r[2]]);
  const unit=['P50 · ms','P50 · ms','P50 · s','','PoTAS + rerank · nDCG','','FastCDC · %','1 − Incremental / Rebuild','MRR@5 × 100'][n];
  const max=n<3?Math.max(...chart.map(r=>r[1])):100;
  get('metrics').innerHTML='<small>'+unit+'</small>'+chart.map(([label,value])=>'<div>'+label+'<b>'+value.toLocaleString(lang,{maximumFractionDigits:n===2?3:2})+(n>=3?'%':n===2?' s':' ms')+'</b><i style="width:'+100*value/max+'%"></i></div>').join('');
}
