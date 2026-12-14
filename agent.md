# AI 协作记录 · agent.md

本项目在 **Trae（AI 编程助手）** 辅助下完成。本文件记录 AI 参与的环节、所用工具与关键决策，
便于复盘与后续维护。所有代码与内容均经人工确认。

## 协作方式
采用「**对话问答式**」推进：AI 通过提问逐项收集简历信息与设计偏好，
用户确认后再动手编码，避免凭空臆造内容。

## AI 完成的工作
1. **需求拆解**：阅读作业要求（PDF / 图片），整理出内容、结构、部署、文档清单。
2. **信息收集**：通过多轮问答确认——姓名/英文名、标签、学校专业年级、邮箱、GitHub、
   抖音账号、技能、荣誉、爱好，以及 4 个代表作的链接与描述。
3. **风格分析**：抓取参照站点 DOT & BOW 的 HTML/CSS，提取设计 token 与组件样式特征。
4. **架构决策**：选定 React + Vite + Three.js；Vite 多页配置（4 个 HTML 入口），
   `base: '/assignment5/'` 适配 GitHub Pages 子路径。
5. **编码实现**：项目骨架、全局样式（纸墨风 design system）、4 个页面、共享组件
   （Shell / ThreeScene / WorkCard）、滚动揭示与进度条等动效。
6. **构建验证**：`npm run build` 通过，确认产物结构与静态资源路径正确。
7. **文档撰写**：readme / plan / design / agent / handoff 五份文档。
8. **部署**：创建仓库、推送、配置 GitHub Actions 工作流、启用 Pages 并线上验证。

## 环境信息
- 系统：Windows
- Node.js：v26.15.0（安装于 `D:\NodeJs`）
- 包管理：npm 11.x
- 编辑器：Trae
- 部署：GitHub Pages + GitHub Actions

## 关键技术决策
- **多页而非 SPA 路由**：作业要求 `index01/02/03.html` 的物理多页结构，故用 Vite 多入口配置，
  不引入 react-router，保证每个页面是独立可访问的 HTML。
- **Three.js 按需加载**：仅首页引入 `ThreeScene`，构建时 Three.js 被打包进首页 chunk，
  其他页面保持轻量（约 3kB JS）。
- **静态资源路径**：统一通过 `import.meta.env.BASE_URL` 拼接，确保本地与子路径部署均正确。
- **GitHub Pages 部署**：用 GitHub Actions（`upload-pages-artifact` + `deploy-pages`），
  使用仓库自带的 `GITHUB_TOKEN`，无需额外密钥。

## 注意事项
- npm 11 默认拦截依赖的安装脚本；首次安装后需执行
  `npm install-scripts approve esbuild && npm rebuild esbuild`，否则 Vite 无法构建。
- 推送与 Pages 启用过程中，无头环境下 `git push` 可能卡在凭证弹窗，需禁用凭证助手与终端提示。
