import { Guide } from '../guide'
export default function Page() {
  return <Guide title={['Index a directory with DeltaRAG-CLI','用 DeltaRAG-CLI 索引目录']}
    intro={['Track a changing timeout in a fresh local knowledge base. Use an empty working directory and a local context.','在空目录和本地上下文中创建知识库，用一次超时参数变更验证同步。']}
    steps={[
      [['Prepare Python','准备 Python 环境'],['On macOS or Linux, install the package in an isolated environment. Check the active configuration before syncing.','在 macOS 或 Linux 的独立虚拟环境中安装，先确认当前配置再同步。'],
        'python3 -m venv .venv\nsource .venv/bin/activate\npython -m pip install deltarag\ndeltarag doctor'],
      [['Sync one file','同步一个文件'],['Create notes once. Search for the clause and check that the source is lease.md and the timeout is 30 seconds.','只需创建一次 notes。搜索后核对来源是 lease.md，超时时间为 30 秒。'],
        'mkdir docs\necho "The lease timeout is 30 seconds." > docs/lease.md\ndeltarag kb create notes\ndeltarag sync ./docs --kb notes\ndeltarag search "lease timeout" --kb notes'],
      [['Check revision history','检查修订记录'],['Edit the same file and sync to the same knowledge base. If history is unchanged, verify the path and check sync options with deltarag man sync.','修改同一文件并同步到原知识库。若没有新版本，核对文件路径，并用 deltarag man sync 查看参数。'],
        'echo "The lease timeout is 45 seconds." > docs/lease.md\ndeltarag sync ./docs --kb notes\ndeltarag doc history lease.md --kb notes'],
    ]} />
}
