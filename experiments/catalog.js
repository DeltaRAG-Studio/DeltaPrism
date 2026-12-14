// Fixed order: highlights, hub, featured, all, four fields, then the seven added studies.
const catalogLabels={
 en:'Research highlights|Research hub|Featured experiments|Browse all 11 studies|Maintenance and scale|Retrieval and multimodality|Version history|Evidence quality|Initial benchmark|Incremental updates at scale|Recovery after interruption|Full-corpus retrieval|Chunking and index churn|Long documents and structural changes|Two-stage retrieval',
 'zh-CN':'研究亮点|研究中心|精选实验|查看全部 11 组研究|增量维护与系统性能|检索质量与多模态理解|版本演化与时间一致性|证据可靠性与评测|初始性能基准|增量更新与规模扩展|写入中断与故障恢复|全语料检索基准|分块消融与索引压力测试|长文档修订与目录差分|两阶段检索与目录重排',
 'zh-TW':'研究亮點|研究中心|精選實驗|查看全部 11 組研究|增量維護與系統效能|檢索品質與多模態理解|版本演進與時間一致性|證據可靠性與評測|初始效能基準|增量更新與規模擴充|寫入中斷與故障復原|全語料檢索基準|分塊消融與索引壓力測試|長文件修訂與目錄差異|兩階段檢索與目錄重新排序',
 ja:'研究の要点|研究一覧|注目の実験|全 11 件を見る|更新と性能|検索とマルチモーダル処理|版と時点|根拠の信頼性|初期ベンチマーク|差分更新と規模|障害復旧|全コーパス検索|分割と索引の負荷|長文書と目次の差分|二段階検索',
 de:'Kernergebnisse|Forschung im Überblick|Ausgewählte Studien|Alle 11 Studien ansehen|Wartung und Skalierung|Suche und Bilddaten|Versionsverlauf|Belegqualität|Ausgangsmessung|Inkrementelle Updates|Wiederherstellung|Suche im Gesamtkorpus|Segmentierung und Indexlast|Lange Dokumente und Strukturvergleich|Zweistufige Suche',
 fr:'Résultats clés|Centre de recherche|Sélection d’études|Voir les 11 études|Maintenance et échelle|Recherche multimodale|Historique des versions|Fiabilité des preuves|Mesures initiales|Mises à jour incrémentales|Reprise après interruption|Recherche sur le corpus complet|Découpage et charge de l’index|Documents longs et structure|Recherche en deux étapes',
 es:'Resultados clave|Centro de investigación|Estudios destacados|Ver los 11 estudios|Mantenimiento y escala|Búsqueda multimodal|Historial de versiones|Fiabilidad de las fuentes|Medición inicial|Actualización incremental|Recuperación tras fallos|Búsqueda en todo el corpus|Segmentación y carga del índice|Documentos largos y estructura|Búsqueda en dos etapas'
};
const catalogKeys='highlights hub featured browse maintenance retrieval historyGroup evidenceGroup exp0 exp1 exp2 exp4 exp6 exp7 exp8'.split(' ');
for(const [lang,line] of Object.entries(catalogLabels)){
  line.split('|').forEach((value,i)=>messages[lang][catalogKeys[i]]=value);
}
