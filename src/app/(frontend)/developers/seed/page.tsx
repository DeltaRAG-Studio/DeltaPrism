import { Guide } from '../guide'
export default function Page() {
  return <Guide title={['Set up DeltaSeed','搭建 DeltaSeed 工作空间']}
    intro={['Start a single-container SQLite instance and test access with two accounts.','启动单容器 SQLite 实例，用两个账号检查工作空间边界。']}
    steps={[
      [['Prepare a fresh checkout','准备新项目'],['Use a new directory. Keep .env private and review its authentication settings before startup.','在新目录中操作。先核对 .env 的认证设置，勿将密钥提交到仓库。'],
        'git clone https://github.com/Deltropy/DeltaSeed.git\ncd DeltaSeed\ncp .env.example .env'],
      [['Run locally','本机启动'],['The first registration on a fresh database becomes administrator. Register at http://127.0.0.1:8000 before exposing the service.','空数据库的首位注册用户会成为管理员。先在 http://127.0.0.1:8000 完成注册，保持本机访问。'],
        'DELTASEED_PORT=127.0.0.1:8000 docker compose up -d --build\ncurl -f http://127.0.0.1:8000/api/v1/system/health'],
      [['Verify scope','验证权限范围'],['Check features in the health response. Create two workspaces and invite a test member to one. In a private window, verify the member can open only that workspace.','从健康响应核对 features。创建两个工作空间，只邀请测试成员加入其中一个。在隐私窗口用测试账号验证能访问受邀空间，并确认另一个空间的直达地址不可访问。']],
    ]} />
}
