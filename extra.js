const extra = {
 en:['Try online','Copy','Copied','Select and copy','Experiments','Region retrieval','Revision navigation','Citation drift','Historical snapshots','Watch Video','Scope','Results','Limitations'],
 'zh-CN':['在线体验','复制','已复制','请手动复制','实验详情','图文区域检索','跨版本目录导航','引用位置漂移','历史快照检索','观看视频','实验设计','实测结果','适用边界'],
 'zh-TW':['線上體驗','複製','已複製','請手動複製','實驗詳情','圖文區域檢索','跨版本目錄導覽','引用位置漂移','歷史快照檢索','觀看影片','實驗設計','實測結果','適用範圍'],
 ja:['オンラインで試す','コピー','コピー済み','手動でコピー','実験の詳細','領域検索','版別の目次検索','引用位置の変化','過去時点の検索','動画を見る','実験設計','結果','制約'],
 de:['Online testen','Kopieren','Kopiert','Manuell kopieren','Experimente','Bereichssuche','Versionsnavigation','Verschobene Belege','Historische Suche','Video ansehen','Versuchsaufbau','Ergebnisse','Grenzen'],
 fr:['Essayer en ligne','Copier','Copié','Copier manuellement','Expériences','Recherche par zone','Navigation par version','Déplacement des citations','Recherche historique','Voir la vidéo','Protocole','Résultats','Limites'],
 es:['Probar en línea','Copiar','Copiado','Copiar manualmente','Experimentos','Búsqueda por región','Navegación por versión','Desplazamiento de citas','Búsqueda histórica','Ver el vídeo','Diseño','Resultados','Límites']
};
const fields='try copy copied manual experiments exp3 exp5 exp9 exp10 movie scope results limits'.split(' ');
for(const [lang,values] of Object.entries(extra)) fields.forEach((key,i)=>messages[lang][key]=values[i]);

const pageLabels={
 en:['On this page','Analysis','Full report','Contact'],
 'zh-CN':['本页目录','数据分析','完整报告','联系我们'],
 'zh-TW':['本頁目錄','資料分析','完整報告','聯絡我們'],
 ja:['目次','分析','報告書全文','お問い合わせ'],
 de:['Inhalt','Analyse','Vollbericht','Kontakt'],
 fr:['Sommaire','Analyse','Rapport complet','Contact'],
 es:['Índice','Análisis','Informe completo','Contacto']
};
for(const [lang,[contents,analysis,full,contact]] of Object.entries(pageLabels))
  Object.assign(messages[lang],{contents,analysis,full,contact});
