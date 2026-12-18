'use client'

import { useSite } from '../theme-provider'
import { ProductExample } from './product-example'

export function StudioWorkspace() {
  const { locale } = useSite()
  const isZh = locale.startsWith('zh')
  const features = [
    {
      title: isZh ? '正文、位置、时间分开' : 'Text, place, and time stay separate',
      body: isZh
        ? '相同正文用哈希复用向量。引用锚点在内容挪动后重建。生效时间把已废止和尚未生效的条款挡在当前答案之外。'
        : 'Identical text reuses its vectors. Citation anchors are rebuilt when a passage moves. Valid time keeps superseded and not-yet-effective clauses out of the current answer.',
    },
    {
      title: isZh ? '按历史日期回溯' : 'Point-in-time lookup',
      body: isZh
        ? '选定一个生效日期，只看当时有效的版本。Exp 10 在受控回放里做到 143/143 首位命中，未来泄漏与过期泄漏均为 0。'
        : 'Pick an effective date and see only the edition that applied then. In the Exp 10 replay, first-place hits were 143/143, with zero future leaks and zero expired leaks.',
    },
    {
      title: isZh ? '版本对照与大纲' : 'Diffs and outlines',
      body: isZh
        ? '对照两个修订版，查看大纲环和大纲树图，确认某一节是改写了、挪走了，还是两者都有。'
        : 'Compare two revisions and inspect the outline ring and treemap to see whether a section was rewritten, relocated, or both.',
    },
    {
      title: isZh ? '给 Agent 用的 MCP' : 'MCP for agents',
      body: isZh
        ? '同一套检索也可以通过 MCP 暴露给外部编程助手。生成式理解留在查询时，而不是写进索引。'
        : 'The same retrieval surface is available over MCP for external coding agents. Generative reading stays at query time instead of being baked into the index.',
    },
  ]
  return (
    <section id="studio-workspace" className="mx-auto max-w-[1100px] py-12">
      <ProductExample
        heading={isZh ? "对照两版合同中的付款期限" : "Which payment term applied in April?"}
        steps={[
          {
            title: isZh ? "四月" : "April",
            body: isZh ? "示例合同第 4.2 条约定，收到发票后 30 天内付款。打开引用，核对第 12 页的原文。" : "In this example, section 4.2 requires payment within 30 days of receiving an invoice. Open the citation to check the clause on page 12.",
          },
          {
            title: isZh ? "六月" : "June",
            body: isZh ? "新版把期限改为 45 天，条款移到了第 15 页。对比修订记录，可以同时看到数字和出处的变化。" : "The June revision extends the deadline to 45 days and moves the clause to page 15. Compare the revisions to check both changes.",
          },
          {
            title: isZh ? "回查" : "Look back",
            body: isZh ? "将生效日期设为 4 月 15 日。核对答案中的 30 天和第 12 页，确认没有引用六月的版本。" : "Set the effective date to April 15. Check for 30 days and page 12 to confirm the answer cites the April edition.",
          },
        ]}
      />
      <div className="grid gap-8 px-6 sm:grid-cols-2">
        {features.map(item => (
          <div key={item.title}>
            <h2 className="text-xl font-medium">{item.title}</h2>
            <p className="mt-2 leading-relaxed text-[var(--dim)]">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
