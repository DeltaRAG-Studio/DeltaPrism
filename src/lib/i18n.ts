export const LOCALES = ['en', 'zh-CN', 'zh-TW', 'ja', 'de', 'fr', 'es'] as const
export type Locale = (typeof LOCALES)[number]
export type LocalePreference = 'auto' | Locale
export type ThemePreference = 'auto' | 'light' | 'dark'

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'English',
  'zh-CN': '简体中文',
  'zh-TW': '繁體中文',
  ja: '日本語',
  de: 'Deutsch',
  fr: 'Français',
  es: 'Español',
}

export interface SiteMessages {
  brand: string
  language: string
  theme: string
  auto: string
  light: string
  dark: string
  how: string
  highlights: string
  news: string
  hub: string
  start: string
  changelog: string
  tag: string
  try: string
  movie: string
  due: string
  sample: string
  answer: string
  cite: string
  mechanism: string
  ingest: string
  index: string
  query: string
  retrieve: string
  move: string
  drift: string
  moved: string
  mix: string
  limit: string
  regionTitle: string
  regionTest: string
  whole: string
  crops: string
  regionResult: string
  historyTitle: string
  historyTest: string
  found: string
  missing: string
  review: string
  rank: string
  compare: string
  latencyGuide: string
  quality: string
  latency: string
  tradeoff: string
  report: string
  featured: string
  browse: string
  exp3: string
  exp5: string
  exp9: string
  exp10: string
  run: string
  setup: string
  token: string
  docs: string
  copy: string
  copied: string
  manual: string
  allVersions: string
  contact: string
  top: string
  admin: string
  demoPlay: string
  demoPause: string
  demoReplay: string
  demoTitles: [string, string, string, string]
  demoNotes: [string, string, string, string]
}

export const MESSAGES: Record<Locale, SiteMessages> = {
  en: {
    brand: 'DeltaRAG Studio',
    language: 'Language',
    theme: 'Appearance',
    auto: 'System',
    light: 'Light',
    dark: 'Dark',
    how: 'How it works',
    highlights: 'Research highlights',
    news: 'News',
    hub: 'Experiment hub',
    start: 'Get started',
    changelog: 'Changelog',
    tag: 'Retrieval that keeps up with changing documents.',
    try: 'Try online',
    movie: 'Watch Video',
    due: 'Which rule applied then?',
    sample: 'Sample contract · Select a date in 2026',
    answer: 'Within # days of receiving the invoice',
    cite: 'Revision # · Page @',
    mechanism:
      'DeltaRAG Studio tracks text, location and effective dates separately. A clause can move without changing its meaning, or change without moving.',
    ingest: 'What happens when a document changes?',
    index:
      'DeltaRAG Studio processes affected pages and reuses vectors for identical text. It refreshes citation locations without calling a generative model.',
    query: 'How does a search work?',
    retrieve:
      'The effective date filters out expired and future clauses. Optional reranking refines the order of the remaining matches.',
    move: 'How often does evidence move?',
    drift:
      'In a 2,551-page study, 6,769 of 7,019 reused passages changed page or section. Old citations could send readers to the wrong place.',
    moved: 'Passages that moved / passages reused',
    mix: 'The RISC-V manual alone supplied 5,762 of the 7,019 reused passages. In the ICH correction, only about one in four moved. The overall rate depends on how the documents were revised.',
    limit:
      'On a 696-page manual with extensive layout changes, incremental updates took 1.6 times as long as a full rebuild.',
    regionTitle: 'Can a citation point to the exact region?',
    regionTest:
      'Across 216 questions on nine PDFs, Docling reranked eight candidates. A hit required a top-four result matching the version, page and annotated region.',
    whole: 'Whole pages',
    crops: 'Region crops',
    regionResult:
      'Region hits rose 65.74 percentage points (95% confidence interval, 50.46 to 80.09 points). This measures where the evidence was found. Answer correctness was outside the test.',
    historyTitle: 'Can we retrieve the version known on a given date?',
    historyTest:
      'With document, cycle and date specified, DeltaRAG Studio selected a snapshot available at that time, then checked the section and cycle.',
    found: 'Available records ranked first',
    missing: 'Missing records correctly returned no result',
    review:
      'Two models, three rebuilds each. Every run produced these counts. Independent AI blind review covered structured records only. Repeats add no new samples. Human validation is pending.',
    rank: 'Does reranking help?',
    compare:
      'Ranking quality (nDCG) before and after reranking the same candidates. Higher is better. Compare within each row because the cutoffs differ.',
    latencyGuide:
      'Median latency before and after reranking. Lower is faster. All bars use a 0–25 second scale.',
    quality: 'Ranking quality',
    latency: 'Median latency',
    tradeoff:
      'On ViDoRe, reranking raised nDCG@5 by 17.04 percentage points while median latency rose from about 0.24 to 23 seconds. Times sum the stages in this concurrent run and may differ in deployment.',
    report: 'Benchmark report',
    featured: 'Featured experiments',
    browse: 'Browse all 11 studies',
    exp3: 'Region retrieval',
    exp5: 'Revision navigation',
    exp9: 'Citation drift',
    exp10: 'Historical snapshots',
    run: 'Run locally with Docker',
    setup:
      'With Docker running, start the container. Only this machine can access port 18080. A named volume keeps your data.',
    token:
      'Retrieve the private setup token below, then open DeltaRAG Studio and enter it to create the first administrator.',
    docs: 'Documentation',
    copy: 'Copy',
    copied: 'Copied',
    manual: 'Select and copy',
    allVersions: 'View all versions',
    contact: 'Contact',
    top: 'Back to top',
    admin: 'CMS',
    demoPlay: 'Play',
    demoPause: 'Pause',
    demoReplay: 'Replay',
    demoTitles: [
      '30 days to pay',
      'Same terms, new page',
      '30 days becomes 45',
      'Back to April: 30 days',
    ],
    demoNotes: [
      'The original invoice terms are on page 8. DeltaRAG Studio shows the answer and its source.',
      'Four pages were inserted. DeltaRAG Studio keeps the 30-day answer and moves the citation to page 12.',
      'The July amendment changes 30 days to 45. The page stays the same, but the answer changes.',
      'What if the invoice arrived in April? DeltaRAG Studio looks up the April contract. The July extension did not apply yet.',
    ],
  },
  'zh-CN': {
    brand: 'DeltaRAG Studio',
    language: '语言',
    theme: '外观',
    auto: '跟随系统',
    light: '亮色',
    dark: '暗色',
    how: '工作原理',
    highlights: '研究亮点',
    news: '动态',
    hub: '实验中心',
    start: '快速开始',
    changelog: '更新日志',
    tag: '文档不断修订，检索也能跟上变化。',
    try: '在线体验',
    movie: '观看视频',
    due: '当时适用的是哪条规定？',
    sample: '模拟合同 · 选择 2026 年的查询日期',
    answer: '收到发票后 # 天内',
    cite: '第 # 版 · 第 @ 页',
    mechanism:
      'DeltaRAG Studio 分别记录文本内容、引用位置和生效时间。条款可能只换了页码，也可能留在原处却改了内容。',
    ingest: '文档修订后，哪些内容需要重新处理？',
    index:
      '系统处理受影响的页面，为相同文本复用已有向量，同时更新引用位置。整个入库过程无需调用生成式模型。',
    query: '如何找到当时有效的条款？',
    retrieve: '系统按查询日期排除已失效和尚未生效的条款。还可以启用重排，调整候选结果的顺序。',
    move: '有多少证据换了位置？',
    drift:
      '在一项涉及 2,551 页的修订研究中，7,019 个复用文本片段里，有 6,769 个改变了页码或章节。沿用旧引用可能让读者找错位置。',
    moved: '换页或换章节的片段数 / 复用片段数',
    mix: '仅 RISC-V 手册就占了 7,019 个复用片段中的 5,762 个。对照看，ICH 勘误中只有约四分之一的片段换了位置。文档如何重新排版，会影响这个比例。',
    limit:
      '增量更新也有局限。一本 696 页的手册经历大规模排版调整后，增量更新耗时达到全量重建的 1.6 倍。',
    regionTitle: '找到正确的页面，能直接指出证据在哪吗？',
    regionTest:
      '9 份 PDF、216 道题。Docling 对 8 个候选重排，检查前 4 项能否命中正确版本、页码和标注区域。',
    whole: '整页检索',
    crops: '区域检索',
    regionResult:
      '区域命中率提高了 65.74 个百分点，95% 置信区间为 50.46 至 80.09 个百分点。这里衡量的是证据定位，不能据此推断答案正确率。',
    historyTitle: '回到过去的某一天，能找到当时的版本吗？',
    historyTest:
      '文档、周期和日期都已明确时，DeltaRAG Studio 先筛选当时已收录的版本，再核对章节与周期。',
    found: '有记录，首位命中',
    missing: '未收录，正确返回空结果',
    review:
      '两个模型各重建三次，每次都得到相同的计数。独立 AI 盲评仅覆盖结构化记录，重复运行不增加样本量，尚待人工验证。',
    rank: '重排能改善检索结果吗？',
    compare:
      '下图对比同一批候选结果在重排前后的 nDCG（归一化折损累计增益），数值越高越好。各行评估的结果数量不同，请在同一行内比较。',
    latencyGuide: '比较重排前后的中位延迟，数值越低越快。所有横条采用相同的 0 至 25 秒刻度。',
    quality: '排名质量',
    latency: '中位延迟',
    tradeoff:
      '在 ViDoRe 上，重排使前五项的排名质量提高 17.04 个百分点，但中位延迟从约 0.24 秒升至 23 秒。延迟取自这次并发测试各阶段耗时之和，实际部署可能不同。',
    report: '查看评测报告',
    featured: '精选实验',
    browse: '查看全部 11 组研究',
    exp3: '图文区域检索',
    exp5: '跨版本目录导航',
    exp9: '引用位置漂移',
    exp10: '历史快照检索',
    run: '用 Docker 在本机运行',
    setup:
      '启动 Docker（容器平台）后，运行以下命令。端口 18080 仅向本机开放，数据保存在独立的数据卷中。',
    token:
      '运行下方命令获取初始化令牌，请勿分享。打开 DeltaRAG Studio（工作台）并输入令牌，创建首个管理员账户。',
    docs: '使用文档',
    copy: '复制',
    copied: '已复制',
    manual: '请手动复制',
    allVersions: '查看全部版本',
    contact: '联系我们',
    top: '回到顶部',
    admin: '后台',
    demoPlay: '播放',
    demoPause: '暂停',
    demoReplay: '重播',
    demoTitles: [
      '原合同约定 30 天内付款',
      '条款没变，引用从第 8 页移到第 12 页',
      '付款期限从 30 天延长到 45 天',
      '回查 4 月，仍按 30 天付款',
    ],
    demoNotes: [
      '原合同第 8 页写明，收到发票后 30 天内付款。DeltaRAG Studio 同时给出答案和出处。',
      '合同前面插入了 4 页。账期仍是 30 天，DeltaRAG Studio 把引用更新到第 12 页。',
      '7 月，合同把账期从 30 天改成了 45 天。条款还在第 12 页，答案变了。',
      '如果发票是 4 月收到的呢？DeltaRAG Studio 查回当时生效的合同。7 月的延期还没生效，答案仍是 30 天。',
    ],
  },
  'zh-TW': {
    brand: 'DeltaRAG Studio',
    language: '語言',
    theme: '外觀',
    auto: '跟隨系統',
    light: '淺色',
    dark: '深色',
    how: '運作原理',
    highlights: '研究亮點',
    news: '動態',
    hub: '實驗中心',
    start: '快速開始',
    changelog: '更新日誌',
    tag: '文件持續修訂，檢索也能跟上變化。',
    try: '線上體驗',
    movie: '觀看影片',
    due: '當時適用哪一條規定？',
    sample: '模擬合約 · 選擇 2026 年的查詢日期',
    answer: '收到發票後 # 天內',
    cite: '第 # 版 · 第 @ 頁',
    mechanism:
      'DeltaRAG Studio 分別記錄文字內容、引用位置和生效時間。條款可能只換了頁碼，也可能留在原處卻改了內容。',
    ingest: '文件修訂後，哪些內容需要重新處理？',
    index:
      '系統處理受影響的頁面，對相同文字沿用既有向量，同時更新引用位置。建立索引時無需呼叫生成式模型。',
    query: '如何找到當時有效的條款？',
    retrieve: '系統依查詢日期排除已失效和尚未生效的條款。也可啟用重新排序，調整候選結果的順序。',
    move: '有多少證據換了位置？',
    drift:
      '在一項涵蓋 2,551 頁的修訂研究中，7,019 個沿用的文字片段裡，有 6,769 個改變了頁碼或章節。沿用舊引用可能讓讀者找錯位置。',
    moved: '頁碼或章節改變的片段數 / 沿用片段數',
    mix: '7,019 個沿用片段中，光是 RISC-V 手冊就有 5,762 個。ICH 勘誤中則只有約四分之一的片段換了位置。排版變動會影響整體比例。',
    limit:
      '增量更新也有侷限。一本 696 頁的手冊大幅調整排版後，增量更新耗時達到完整重建的 1.6 倍。',
    regionTitle: '找到正確頁面後，能指出證據的位置嗎？',
    regionTest:
      '9 份 PDF、216 道題。Docling 重新排序 8 個候選，檢查前 4 項是否命中正確版本、頁碼與標註區域。',
    whole: '整頁檢索',
    crops: '區域檢索',
    regionResult:
      '區域命中率提高 65.74 個百分點，95% 信賴區間為 50.46 至 80.09 個百分點。此指標衡量證據定位，無法推論答案正確率。',
    historyTitle: '能找到指定日期當時的版本嗎？',
    historyTest:
      '文件、週期與日期都明確時，DeltaRAG Studio 先篩選當時已收錄的版本，再核對章節與週期。',
    found: '有記錄，首位命中',
    missing: '未收錄，正確傳回空結果',
    review:
      '兩個模型各重建三次，每次計數相同。獨立 AI 盲評僅涵蓋結構化記錄，重複執行不增加樣本數，尚待人工驗證。',
    rank: '重新排序能改善檢索結果嗎？',
    compare:
      '比較相同候選結果在重新排序前後的 nDCG（正規化折損累積增益），數值越高越好。各列評估的結果數量不同，請在同一列內比較。',
    latencyGuide: '比較重新排序前後的延遲中位數，數值越低越快。所有橫條均採用 0 至 25 秒刻度。',
    quality: '排序品質',
    latency: '延遲中位數',
    tradeoff:
      'ViDoRe 前五項排序品質提升 17.04 個百分點，延遲中位數從約 0.24 秒增至 23 秒。延遲為本次並行測試各階段耗時的總和，實際部署可能不同。',
    report: '檢視評測報告',
    featured: '精選實驗',
    browse: '查看全部 11 組研究',
    exp3: '圖文區域檢索',
    exp5: '跨版本目錄導覽',
    exp9: '引用位置漂移',
    exp10: '歷史快照檢索',
    run: '用 Docker 在本機執行',
    setup:
      '啟動 Docker（容器平台）後，執行以下指令。連接埠 18080 僅供本機存取，資料保存在獨立的儲存卷中。',
    token:
      '執行下方指令取得初始化權杖，請勿分享。開啟 DeltaRAG Studio（工作台）並輸入權杖，建立第一個管理員帳號。',
    docs: '使用文件',
    copy: '複製',
    copied: '已複製',
    manual: '請手動複製',
    allVersions: '查看所有版本',
    contact: '聯絡我們',
    top: '回到頂端',
    admin: '後台',
    demoPlay: '播放',
    demoPause: '暫停',
    demoReplay: '重播',
    demoTitles: [
      '原合約約定 30 天內付款',
      '條款不變，引用從第 8 頁移至第 12 頁',
      '付款期限從 30 天延長至 45 天',
      '回查 4 月，仍按 30 天付款',
    ],
    demoNotes: [
      '原合約第 8 頁規定收到發票後 30 天內付款。DeltaRAG Studio 同時提供答案和出處。',
      '合約前面插入了 4 頁。期限仍是 30 天，DeltaRAG Studio 將引用更新到第 12 頁。',
      '7 月，付款期限從 30 天改為 45 天。條款仍在第 12 頁，答案變了。',
      '如果是 4 月收到發票呢？DeltaRAG Studio 查回當時的合約。7 月的延期尚未生效，答案仍是 30 天。',
    ],
  },
  ja: {
    brand: 'DeltaRAG Studio',
    language: '言語',
    theme: '外観',
    auto: 'システム設定',
    light: 'ライト',
    dark: 'ダーク',
    how: '仕組み',
    highlights: '研究の要点',
    news: 'ニュース',
    hub: '実験一覧',
    start: '始める',
    changelog: '更新履歴',
    tag: '文書の改訂に追いつく検索。',
    try: 'オンラインで試す',
    movie: '動画を見る',
    due: '当時の規定は？',
    sample: '契約例 · 2026 年の日付を選択',
    answer: '請求書の受領から # 日以内',
    cite: '第 # 版 · @ ページ',
    mechanism:
      'DeltaRAG Studio は本文、引用位置、適用期間を個別に管理します。条文の移動と内容の変更を区別できます。',
    ingest: '改訂時に処理する範囲は？',
    index:
      '影響のあるページを処理し、同じ本文のベクトルを再利用して引用位置を更新します。索引作成に生成モデルは不要です。',
    query: '有効な条項をどう探す？',
    retrieve: '指定日に失効済み、または未発効の条項を除外します。必要に応じて候補を再順位付けできます。',
    move: '引用先はどの程度変わる？',
    drift:
      '2,551 ページの調査では、再利用した 7,019 件のうち 6,769 件でページや節が変わりました。古い引用では正しい箇所にたどり着けない場合があります。',
    moved: '移動した箇所 / 再利用した箇所',
    mix: '再利用した 7,019 件のうち 5,762 件は RISC-V です。ICH の訂正では約 4 分の 1 しか移動していません。全体の割合は改訂方法に左右されます。',
    limit:
      'レイアウトが大幅に変わった 696 ページのマニュアルでは、差分更新に全体再構築の 1.6 倍の時間がかかりました。',
    regionTitle: 'ページ内の根拠まで示せるか？',
    regionTest:
      'PDF 9 件の 216 問で Docling が 8 候補を再順位付け。上位 4 件で版、ページ、注釈領域が一致したかを調べました。',
    whole: 'ページ全体',
    crops: '領域の切り抜き',
    regionResult:
      '領域命中率は 65.74 ポイント向上（95% 信頼区間 50.46～80.09 ポイント）。回答の正しさは評価対象外です。',
    historyTitle: '指定日に既知だった版を探せるか？',
    historyTest:
      '文書、周期、日付を指定し、その時点で利用可能な版から節と周期を照合しました。',
    found: '既存の記録が首位',
    missing: '未収録時に正しく結果なし',
    review:
      '2 モデルを各 3 回再構築し、毎回同じ件数でした。構造化記録の独立 AI 盲検評価で、反復は標本数に含めず、人手検証は未実施です。',
    rank: '再順位付けの効果は？',
    compare:
      '同じ候補に対する再順位付け前後の nDCG です。高いほど良好です。評価件数が異なるため行ごとに比較してください。',
    latencyGuide: '再順位付け前後の遅延中央値。小さいほど高速です。全行共通で 0～25 秒です。',
    quality: '順位の品質',
    latency: '遅延の中央値',
    tradeoff:
      'ViDoRe の nDCG@5 は 17.04 ポイント向上し、遅延の中央値は約 0.24 秒から 23 秒に増加。並行実行時の各段階の合計で、実環境では変わります。',
    report: '評価レポート',
    featured: '注目の実験',
    browse: '全 11 件を見る',
    exp3: '領域検索',
    exp5: '版別の目次検索',
    exp9: '引用位置の変化',
    exp10: '過去時点の検索',
    run: 'Docker でローカル実行',
    setup:
      'Docker を起動し、次のコマンドを実行します。ポート 18080 はローカル専用で、データは名前付きボリュームに保存されます。',
    token:
      '次のコマンドで初期設定トークンを取得し、DeltaRAG Studio に入力して最初の管理者を作成します。トークンは共有しないでください。',
    docs: 'ドキュメント',
    copy: 'コピー',
    copied: 'コピー済み',
    manual: '手動でコピー',
    allVersions: 'すべてのバージョンを見る',
    contact: 'お問い合わせ',
    top: '先頭へ',
    admin: 'CMS',
    demoPlay: '再生',
    demoPause: '一時停止',
    demoReplay: 'もう一度',
    demoTitles: [
      '支払期限は 30 日',
      '条文は同じで 8 ページから 12 ページへ',
      '期限を 30 日から 45 日に延長',
      '4 月の期限は 30 日',
    ],
    demoNotes: [
      '元の契約書の 8 ページに支払期限は 30 日とあります。DeltaRAG Studio は回答に出典を添えます。',
      '前に 4 ページ追加されました。期限は 30 日のまま、引用先は 12 ページに移ります。',
      '7 月に期限が 30 日から 45 日に延びました。ページは同じでも回答は変わります。',
      '4 月に受け取った請求書なら？ 当時の契約ではまだ延長前なので、答えは 30 日です。',
    ],
  },
  de: {
    brand: 'DeltaRAG Studio',
    language: 'Sprache',
    theme: 'Darstellung',
    auto: 'System',
    light: 'Hell',
    dark: 'Dunkel',
    how: 'Funktionsweise',
    highlights: 'Kernergebnisse',
    news: 'News',
    hub: 'Experimente',
    start: 'Loslegen',
    changelog: 'Änderungen',
    tag: 'Eine Suche, die mit jeder Überarbeitung Schritt hält.',
    try: 'Online testen',
    movie: 'Video ansehen',
    due: 'Welche Regel galt damals?',
    sample: 'Mustervertrag · Datum für 2026 wählen',
    answer: 'Innerhalb von # Tagen nach Rechnungseingang',
    cite: 'Fassung # · Seite @',
    mechanism:
      'DeltaRAG Studio erfasst Text, Fundort und Gültigkeit getrennt. So lässt sich erkennen, ob eine Klausel verschoben oder geändert wurde.',
    ingest: 'Was passiert bei einer Änderung?',
    index:
      'DeltaRAG Studio verarbeitet betroffene Seiten, verwendet Vektoren für identische Texte erneut und aktualisiert Belege. Die Indexierung benötigt kein generatives Modell.',
    query: 'Wie funktioniert die Suche?',
    retrieve:
      'Das Datum schließt abgelaufene und noch nicht gültige Klauseln aus. Optional lässt sich die Rangfolge der Treffer verfeinern.',
    move: 'Wie oft wechseln Belege den Ort?',
    drift:
      'In einer Studie mit 2.551 Seiten wechselten 6.769 von 7.019 wiederverwendeten Passagen die Seite oder den Abschnitt. Alte Verweise können daher in die Irre führen.',
    moved: 'Verschoben / wiederverwendet',
    mix: '5.762 von 7.019 Passagen stammen allein aus dem RISC-V-Handbuch. Bei der ICH-Korrektur wechselte nur etwa ein Viertel den Ort. Die Art der Überarbeitung prägt die Gesamtquote.',
    limit:
      'Bei einem Handbuch mit 696 Seiten und umfangreichen Layoutänderungen dauerte die inkrementelle Aktualisierung 1,6-mal so lange wie ein kompletter Neuaufbau.',
    regionTitle: 'Wie genau lässt sich eine Fundstelle belegen?',
    regionTest:
      '216 Fragen zu neun PDFs. Docling sortierte acht Kandidaten neu. Unter den ersten vier mussten Version, Seite und markierter Bereich stimmen.',
    whole: 'Ganze Seiten',
    crops: 'Ausschnitte',
    regionResult:
      'Die Trefferquote stieg um 65,74 Prozentpunkte (95-%-Konfidenzintervall 50,46 bis 80,09). Gemessen wurde die Fundstelle. Die Antwortqualität blieb ungeprüft.',
    historyTitle: 'Welche Fassung war damals bekannt?',
    historyTest:
      'Bei vorgegebenem Dokument, Zyklus und Datum wählte DeltaRAG Studio einen damals verfügbaren Stand und prüfte Abschnitt und Zyklus.',
    found: 'Vorhandene Einträge auf Platz eins',
    missing: 'Fehlende Einträge korrekt ohne Treffer',
    review:
      'Zwei Modelle mit je drei Neuaufbauten ergaben dieselben Zahlen. Unabhängige KI-Blindprüfung nur für strukturierte Daten. Wiederholungen erhöhen die Stichprobe nicht. Menschliche Prüfung steht aus.',
    rank: 'Was bringt die Neusortierung?',
    compare:
      'nDCG für dieselben Treffer vor und nach der Neusortierung. Höher ist besser. Vergleichen Sie innerhalb einer Zeile, da die Auswertungstiefe variiert.',
    latencyGuide:
      'Mediane Latenz vor und nach der Neusortierung. Niedrigere Werte sind schneller. Skala für alle Balken von 0 bis 25 Sekunden.',
    quality: 'Rangqualität',
    latency: 'Mediane Latenz',
    tradeoff:
      'Bei ViDoRe stieg nDCG@5 um 17,04 Prozentpunkte, die mediane Latenz von rund 0,24 auf 23 Sekunden. Die Zeiten summieren die Stufen im Paralleltest und können im Betrieb abweichen.',
    report: 'Zum Testbericht',
    featured: 'Ausgewählte Studien',
    browse: 'Alle 11 Studien ansehen',
    exp3: 'Bereichssuche',
    exp5: 'Versionsnavigation',
    exp9: 'Verschobene Belege',
    exp10: 'Historische Suche',
    run: 'Lokal mit Docker starten',
    setup:
      'Starten Sie Docker und führen Sie den Befehl aus. Port 18080 ist nur lokal erreichbar. Ein benanntes Volume speichert Ihre Daten.',
    token:
      'Rufen Sie das geheime Einrichtungstoken ab und geben Sie es in DeltaRAG Studio ein, um das erste Administratorkonto anzulegen.',
    docs: 'Dokumentation',
    copy: 'Kopieren',
    copied: 'Kopiert',
    manual: 'Manuell kopieren',
    allVersions: 'Alle Versionen ansehen',
    contact: 'Kontakt',
    top: 'Nach oben',
    admin: 'CMS',
    demoPlay: 'Abspielen',
    demoPause: 'Pause',
    demoReplay: 'Wiederholen',
    demoTitles: [
      '30 Tage Zahlungsfrist',
      'Gleiche Frist, jetzt auf Seite 12',
      '45 statt 30 Tage',
      'Im April galten noch 30 Tage',
    ],
    demoNotes: [
      'Auf Seite 8 stehen 30 Tage. DeltaRAG Studio zeigt die Frist mit der Fundstelle.',
      'Vier Seiten kommen hinzu. Die Frist bleibt bei 30 Tagen, der Beleg wandert auf Seite 12.',
      'Im Juli verlängert sich die Frist auf 45 Tage. Die Klausel steht weiterhin auf Seite 12.',
      'Und bei Rechnungseingang im April? DeltaRAG Studio prüft die damalige Fassung. Es galten noch 30 Tage.',
    ],
  },
  fr: {
    brand: 'DeltaRAG Studio',
    language: 'Langue',
    theme: 'Apparence',
    auto: 'Système',
    light: 'Clair',
    dark: 'Sombre',
    how: 'Fonctionnement',
    highlights: 'Résultats clés',
    news: 'Actualités',
    hub: 'Expériences',
    start: 'Démarrer',
    changelog: 'Nouveautés',
    tag: 'Une recherche qui suit les révisions de vos documents.',
    try: 'Essayer en ligne',
    movie: 'Voir la vidéo',
    due: 'Quelle règle était en vigueur ?',
    sample: 'Contrat fictif · Choisissez une date en 2026',
    answer: 'Dans les # jours suivant la réception de la facture',
    cite: 'Version # · Page @',
    mechanism:
      'DeltaRAG Studio distingue le texte, son emplacement et sa période de validité. Une clause peut changer de page sans changer de sens.',
    ingest: 'Que se passe-t-il après une révision ?',
    index:
      'DeltaRAG Studio traite les pages concernées, réutilise les vecteurs des textes identiques et actualise les références. L’indexation ne nécessite aucun modèle génératif.',
    query: 'Comment retrouver la bonne clause ?',
    retrieve:
      'La date exclut les clauses expirées ou à venir. Un reclassement facultatif affine l’ordre des résultats.',
    move: 'À quelle fréquence les références changent-elles ?',
    drift:
      'Dans une étude sur 2 551 pages, 6 769 des 7 019 passages réutilisés ont changé de page ou de section. Les anciennes références risquent donc d’induire en erreur.',
    moved: 'Passages déplacés / réutilisés',
    mix: 'Le manuel RISC-V représente 5 762 des 7 019 passages réutilisés. Dans le correctif ICH, seul un quart environ a bougé. Le taux global dépend du type de révision.',
    limit:
      'Sur un manuel de 696 pages dont la mise en page a beaucoup changé, la mise à jour incrémentale a pris 1,6 fois le temps d’une reconstruction complète.',
    regionTitle: 'Peut-on citer la zone exacte ?',
    regionTest:
      '216 questions sur neuf PDF. Docling reclasse huit candidats. Un des quatre premiers doit correspondre à la version, à la page et à la zone annotée.',
    whole: 'Pages entières',
    crops: 'Zones découpées',
    regionResult:
      'Le taux de réussite gagne 65,74 points (intervalle de confiance à 95 % de 50,46 à 80,09 points). Le test porte sur la localisation. La justesse des réponses reste à évaluer.',
    historyTitle: 'Quelle version était connue à cette date ?',
    historyTest:
      'Avec le document, le cycle et la date, DeltaRAG Studio sélectionne une version déjà disponible puis vérifie la section et le cycle.',
    found: 'Entrées disponibles au premier rang',
    missing: 'Absences correctement signalées',
    review:
      'Deux modèles reconstruits trois fois chacun donnent les mêmes comptes. Évaluation indépendante en aveugle par IA sur données structurées uniquement. Les répétitions ne gonflent pas l’échantillon. Validation humaine à venir.',
    rank: 'Le reclassement est-il utile ?',
    compare:
      'Le nDCG mesure la qualité du classement des mêmes résultats avant et après reclassement. Plus il est élevé, mieux c’est. Les seuils varient, comparez les valeurs par ligne.',
    latencyGuide:
      'Latence médiane avant et après reclassement. Une durée plus courte est préférable. Échelle commune de 0 à 25 secondes.',
    quality: 'Classement',
    latency: 'Latence médiane',
    tradeoff:
      'Sur ViDoRe, le nDCG@5 gagne 17,04 points et la latence médiane passe de 0,24 à 23 secondes environ. Ces durées cumulent les étapes du test en parallèle et peuvent varier en production.',
    report: 'Rapport d’évaluation',
    featured: 'Sélection d’études',
    browse: 'Voir les 11 études',
    exp3: 'Recherche par zone',
    exp5: 'Navigation par version',
    exp9: 'Déplacement des citations',
    exp10: 'Recherche historique',
    run: 'Lancer en local avec Docker',
    setup:
      'Démarrez Docker et exécutez cette commande. Le port 18080 reste local et un volume nommé conserve vos données.',
    token:
      'Récupérez le jeton confidentiel de configuration et saisissez-le dans DeltaRAG Studio pour créer le premier compte administrateur.',
    docs: 'Documentation',
    copy: 'Copier',
    copied: 'Copié',
    manual: 'Copier manuellement',
    allVersions: 'Voir toutes les versions',
    contact: 'Contact',
    top: 'Haut de page',
    admin: 'CMS',
    demoPlay: 'Lire',
    demoPause: 'Pause',
    demoReplay: 'Rejouer',
    demoTitles: [
      '30 jours pour payer',
      'Même délai, nouvelle page',
      'Le délai passe de 30 à 45 jours',
      'En avril, le délai était de 30 jours',
    ],
    demoNotes: [
      'Le contrat accorde 30 jours en page 8. DeltaRAG Studio indique le délai et sa source.',
      'Quatre pages sont ajoutées. Le délai reste de 30 jours et la référence passe à la page 12.',
      'En juillet, le délai passe à 45 jours. La clause reste en page 12.',
      'Et pour une facture reçue en avril ? DeltaRAG Studio consulte la version alors en vigueur. Le délai était encore de 30 jours.',
    ],
  },
  es: {
    brand: 'DeltaRAG Studio',
    language: 'Idioma',
    theme: 'Apariencia',
    auto: 'Sistema',
    light: 'Claro',
    dark: 'Oscuro',
    how: 'Cómo funciona',
    highlights: 'Resultados clave',
    news: 'Noticias',
    hub: 'Experimentos',
    start: 'Empezar',
    changelog: 'Novedades',
    tag: 'Una búsqueda que sigue el ritmo de tus documentos.',
    try: 'Probar en línea',
    movie: 'Ver el vídeo',
    due: '¿Qué regla se aplicaba entonces?',
    sample: 'Contrato de ejemplo · Elige una fecha de 2026',
    answer: 'En un plazo de # días desde la recepción de la factura',
    cite: 'Versión # · Página @',
    mechanism:
      'DeltaRAG Studio registra por separado el texto, su ubicación y su vigencia. Una cláusula puede cambiar de página sin cambiar de contenido.',
    ingest: '¿Qué ocurre al revisar un documento?',
    index:
      'DeltaRAG Studio procesa las páginas afectadas, reutiliza los vectores de textos idénticos y actualiza las citas. La indexación no necesita un modelo generativo.',
    query: '¿Cómo se busca la cláusula vigente?',
    retrieve:
      'La fecha excluye las cláusulas vencidas y futuras. Un paso opcional permite reordenar los resultados.',
    move: '¿Con qué frecuencia se mueven las citas?',
    drift:
      'En un estudio de 2551 páginas, 6769 de los 7019 fragmentos reutilizados cambiaron de página o sección. Las referencias antiguas podrían llevar al lugar equivocado.',
    moved: 'Pasajes desplazados / reutilizados',
    mix: 'El manual RISC-V aporta 5762 de los 7019 pasajes reutilizados. En la corrección ICH solo se desplazó cerca de una cuarta parte. El total depende del tipo de revisión.',
    limit:
      'En un manual de 696 páginas con grandes cambios de diseño, la actualización incremental tardó 1,6 veces lo que tardó la reconstrucción completa.',
    regionTitle: '¿Se puede citar la región exacta?',
    regionTest:
      '216 preguntas sobre nueve PDF. Docling reordenó ocho candidatos. Uno de los cuatro primeros debía coincidir en versión, página y región anotada.',
    whole: 'Página completa',
    crops: 'Región recortada',
    regionResult:
      'Los aciertos subieron 65,74 puntos porcentuales (intervalo de confianza del 95 % de 50,46 a 80,09 puntos). Se midió la localización. La exactitud de la respuesta quedó fuera de la prueba.',
    historyTitle: '¿Qué versión se conocía en esa fecha?',
    historyTest:
      'Con documento, ciclo y fecha definidos, DeltaRAG Studio seleccionó una versión disponible entonces y comprobó la sección y el ciclo.',
    found: 'Registros disponibles en primer lugar',
    missing: 'Ausencias sin resultados, correctamente',
    review:
      'Dos modelos con tres reconstrucciones cada uno dieron los mismos recuentos. Evaluación ciega independiente con IA solo para registros estructurados. Repetir no aumenta la muestra. Falta validación humana.',
    rank: '¿Mejora el orden de los resultados?',
    compare:
      'El nDCG mide la calidad de la clasificación antes y después de reordenar los mismos candidatos. Cuanto más alto, mejor. Compara los valores por fila porque los límites varían.',
    latencyGuide:
      'Latencia mediana antes y después de reordenar. Menos tiempo es mejor. Escala común de 0 a 25 segundos.',
    quality: 'Clasificación',
    latency: 'Latencia mediana',
    tradeoff:
      'En ViDoRe, nDCG@5 subió 17,04 puntos porcentuales y la latencia mediana pasó de unos 0,24 a 23 segundos. Los tiempos suman las etapas de esta prueba concurrente y pueden variar en producción.',
    report: 'Informe de evaluación',
    featured: 'Estudios destacados',
    browse: 'Ver los 11 estudios',
    exp3: 'Búsqueda por región',
    exp5: 'Navegación por versión',
    exp9: 'Desplazamiento de citas',
    exp10: 'Búsqueda histórica',
    run: 'Ejecutar en local con Docker',
    setup:
      'Inicia Docker y ejecuta el comando. Solo este equipo puede acceder al puerto 18080. Un volumen con nombre conserva los datos.',
    token:
      'Obtén el código privado de configuración e introdúcelo en DeltaRAG Studio para crear la primera cuenta de administración.',
    docs: 'Documentación',
    copy: 'Copiar',
    copied: 'Copiado',
    manual: 'Copiar manualmente',
    allVersions: 'Ver todas las versiones',
    contact: 'Contacto',
    top: 'Volver arriba',
    admin: 'CMS',
    demoPlay: 'Reproducir',
    demoPause: 'Pausa',
    demoReplay: 'Repetir',
    demoTitles: [
      '30 días para pagar',
      'Mismo plazo, nueva página',
      'El plazo pasa de 30 a 45 días',
      'En abril seguían siendo 30 días',
    ],
    demoNotes: [
      'La página 8 fija un plazo de 30 días. DeltaRAG Studio muestra la respuesta y la fuente.',
      'Se insertan cuatro páginas. El plazo sigue siendo de 30 días y la referencia pasa a la página 12.',
      'En julio el plazo pasa a 45 días. La cláusula sigue en la página 12.',
      '¿Y si la factura llegó en abril? DeltaRAG Studio consulta la versión vigente entonces. El plazo seguía siendo de 30 días.',
    ],
  },
}

export function resolveLocale(pref: LocalePreference, browserTags?: readonly string[]): Locale {
  if (pref !== 'auto') return pref
  const tags = browserTags?.length ? browserTags : ['en']
  for (const tag of tags) {
    const base = tag.split('-')[0]?.toLowerCase()
    if (base === 'zh') {
      return /-Hant|-TW|-HK|-MO/i.test(tag) && !/-Hans/i.test(tag) ? 'zh-TW' : 'zh-CN'
    }
    if (base && (LOCALES as readonly string[]).includes(base)) {
      return base as Locale
    }
  }
  return 'en'
}
