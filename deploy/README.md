# 部署相关

站点由宝塔面板托管，代码目录就是仓库本身（`/www/wwwroot/deltarag.org`）。

## nginx 规则为什么在这里

面板会重写主配置 `vhost/nginx/deltarag.org.conf`，直接改它容易被覆盖。所以站点级规则
放在仓库里的 `deploy/nginx/redirects.conf`，只让面板的「伪静态」文件引用一次：

```nginx
# /www/server/panel/vhost/rewrite/deltarag.org.conf
include /www/wwwroot/deltarag.org/deploy/nginx/redirects.conf;
```

这行是**一次性**手动配置，不做自动部署（否则规则坏掉时连面板都进不去）。
规则本身的改动全部走 git：`autopull` 发现 `deploy/nginx/` 有变更时会自动
`nginx -t` 并在通过后 `nginx -s reload`，测试不通过就不 reload。

## 当前规则

| 请求 | 结果 |
| --- | --- |
| `http(s)://www.deltarag.org/*` | 301 → `https://deltarag.org/*` |
| `https://deltarag.org/index.html` | 301 → `https://deltarag.org/` |

页面的 `<link rel="canonical">` 同时指向规范地址，双重保险。

## 改规则的正确姿势

```bash
# 本地
$EDITOR deploy/nginx/redirects.conf
git commit -am "tweak redirects" && git push

# 服务器会在一分钟内自动拉取并 reload，无需登录
tail -f /var/log/deltarag-autopull.log
```

如果 `nginx -t` 没通过，autopull 会拒绝 reload 并在日志里写 `nginx -t 失败`，
此时线上仍跑着旧配置，站点不会挂——排查后重推即可。

## 改了 JS/CSS 记得改版本号

Cloudflare 的 Browser Cache TTL（本区当前 4 小时）会覆盖源站的 `Cache-Control`，
所以同一个 URL 上的 JS/CSS 在边缘会存活数小时。改 `studies.js`、`site.js`、`style.css`
这类文件后，把引用处的 `?v=YYYYMMDD` 一起改掉，新 URL 就是新缓存项，立即生效：

```html
<script src="studies.js?v=20261213"></script>
```

HTML 本身是 `cf-cache-status: DYNAMIC`，不进边缘缓存，改完即生效，不用管版本号。
