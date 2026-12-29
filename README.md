# 个人主页网站模板

一份可直接部署的静态个人主页：二次元全屏背景、简约控件、液态玻璃面板，以及樱花飘屏动画。

## 本地预览

用任意静态服务器打开仓库根目录，例如：

```bash
python3 -m http.server 4173
```

然后访问 `http://127.0.0.1:4173`。

## 换成你自己的内容

编辑 [`content.js`](content.js)：

- `name` / `handle` / `role` / `bio` / `tagline`
- `email` 与 `socials` 链接
- `about`、`works`、`contact` 文案
- 头像路径 `avatar`

背景图在 `assets/`：

- `anime-bg-desktop.jpg`：桌面横图
- `anime-bg-mobile.jpg`：手机竖图
- `avatar.jpg`：头像

这些插画为本次模板原创生成，可随仓库使用。

## 视觉说明

- **二次元背景**：全屏原创黄昏樱花插画，手机与桌面分别适配。
- **简约控件**：顶部胶囊导航、少量按钮，没有多余装饰。
- **液态玻璃**：半透明面板、背景模糊、高光描边。
- **飘屏动画**：樱花瓣在页面上缓慢飘过；系统开启“减少动态效果”时会自动关闭。右上角按钮可手动暂停。

## 部署到 Vercel

这是纯静态站点，无需构建。把本仓库导入 Vercel 后，Framework 选 Other，Output 保持默认即可。

也可以在已登录的 Vercel CLI 中执行：

```bash
npx vercel
```
