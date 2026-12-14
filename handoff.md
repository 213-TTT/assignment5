# 交接说明 · handoff.md

本文件记录项目的部署方式、环境细节与后续维护要点，供交接与复盘使用。

## 线上地址
- 站点：<https://213-ttt.github.io/assignment5/>
- 仓库：<https://github.com/213-TTT/assignment5>（私有/公开按设置）

## 部署方式（GitHub Pages）
1. 仓库根目录包含 `.github/workflows/deploy.yml`：
   - `actions/checkout@v4` → `setup-node@v4`（Node 20）→ `npm ci` → `npm run build`
   - 用 `upload-pages-artifact@v3` 上传 `dist/`，再用 `deploy-pages@v4` 部署。
2. Pages 设置：**Source = GitHub Actions**（`build_type=workflow`），分支 `main`，目录 `/`。
3. 每次推送到 `main` 即自动构建部署；Actions 成功后约 1 分钟可访问。

> 工作流使用仓库自带的 `GITHUB_TOKEN`，**无需配置额外密钥**。

## 本地环境
- Node.js ≥ 18（本机安装于 `D:\NodeJs`，若新开终端找不到 node，把 `D:\NodeJs` 加入 PATH）。
- 常用命令：
  - `npm install`
  - `npm run dev`      → 开发：http://localhost:5173/assignment5/
  - `npm run build`    → 产物在 `dist/`
  - `npm run preview`  → 预览构建产物：http://localhost:4173/assignment5/

## 已规避的坑（来自过往项目）
1. **`git push` 卡死**：无头环境 Git Credential Manager 会弹窗。
   解决：推送时禁用凭证助手与终端提示——
   `git -c credential.helper= -c http.sslVerify=false push origin main`，
   并设置 `$env:GIT_TERMINAL_PROMPT="0"`。
2. **首次 Pages 报 "not enabled"**：推送后需主动启用——
   `gh api -X POST repos/213-TTT/assignment5/pages -f build_type=workflow -f source.branch=main -f source.path=/`。
3. **子路径资源 404**：`vite.config.js` 必须设 `base: '/assignment5/'`，
   图片等静态资源用 `import.meta.env.BASE_URL` 拼接，不用写死的绝对根路径。
4. **npm 11 拦 esbuild 脚本**：构建前执行
   `npm install-scripts approve esbuild ; npm rebuild esbuild`。

## 待办 / 后续可完善
- [ ] 摄影作品补图：替换 `src/pages/About.jsx` 中的 `.photo-grid` 占位块，把照片放入
      `public/images/` 后用 `<img>` 引用即可。
- [ ] 课堂汇报（第 17–18 周）：建议演示 首页 3D 首屏 → 简历 → 作品集跳转外链 → 关于页，
      并展示手机端自适应效果。
- [ ] 若更换头像/抖音截图，直接覆盖 `public/images/avatar.jpg`、`douyin.png`。

## 联系人
- 作者：高誉奇（Yuki）
- 邮箱：g2643702793@163.com
- GitHub：<https://github.com/213-TTT>
