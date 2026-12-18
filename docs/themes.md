# 品牌预设

默认使用 Deltropy。要预览另一套品牌，在项目根目录的 `.env` 设置 `NEXT_PUBLIC_BRAND=deltarag`，重启开发服务。Docker 部署运行 `docker compose up -d --build web`。公开变量在构建时写入客户端，切换后需要重建。

## 添加预设

1. 在 `src/config/brand.ts` 的 `presets` 中复制现有条目并改名。未知名称会让构建报错。
2. 设置 `name`、`font`、`light` 和 `dark`。每套配色包含链接强调色 `accent`、浅面板 `panel` 和渐变终点 `end`。
3. 在 `public/` 放入透明的 `logo`、`darkLogo`、浏览器 `icon` 与 180 像素的 `touch` 图标。若两个标志地址相同，深色模式将反相，适用于单色图形。
4. 运行 `pnpm test`，再检查导航、页脚、首页、产品列表与组织页。产品名称、文章署名、正文、联系方式及仓库链接保留各自的内容来源。

## Deltropy 图形

![Deltropy](brand/deltropy.png)

点阵 D 图标使用 `public/logo.svg`，字标路径保存在 `docs/brand/wordmark.svg`。运行 `pnpm brand:icons` 生成带字标的 `public/deltropy.svg`、深色背景版本、浏览器图标、触屏图标与预览。导航只用图标。深色背景使用浅色 D 和亮蓝色圆点。
