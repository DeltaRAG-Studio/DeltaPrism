import { Guide } from '../guide'
export default function Page() {
  return <Guide title={['Run DeltaRAG Studio locally','本地运行 DeltaRAG Studio']}
    intro={['Start a private instance with Docker and trace a citation through two revisions.','用 Docker 启动本机实例，再对照两个版本核实引用。']}
    steps={[
      [['Start the container','启动容器'],['Install Docker and start its daemon. Port 18080 is bound to this machine. The named volume keeps SQLite and attachments between restarts.','先启动 Docker。端口 18080 仅绑定本机，SQLite 和附件保存在命名卷中。已有同名容器时可用 docker start deltarag。'],
        'docker run -d --name deltarag -p 127.0.0.1:18080:8080 -v deltarag_data:/app/data ghcr.io/deltarag-studio/deltarag:latest'],
      [['Check readiness','检查服务'],['Wait for a successful response. If the connection fails, inspect the last 40 log lines and check the host port.','等健康检查成功再打开页面。若连接失败，查看最后 40 行日志并核对宿主机端口。'],
        'curl -f http://127.0.0.1:18080/api/v1/system/health\ndocker logs --tail 40 deltarag'],
      [['Sign in and verify a source','初始化与核对来源'],['Open http://127.0.0.1:18080. On first setup, read the private token locally. Use an offline example to compare editions and open the cited page in each.','访问 http://127.0.0.1:18080，首次设置时在本机读取令牌，勿分享输出。打开内置多版本示例，切换两版并分别打开引用原页。'],
        'docker exec deltarag cat /app/data/.bootstrap-token'],
    ]} />
}
