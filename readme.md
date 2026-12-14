# assignment5 · 高誉奇 Yuki 的个人网站

新媒体交互设计课程大作业：**个人简历 + 作品集**网站。

- 线上地址：<https://213-ttt.github.io/assignment5/>
- 作者：高誉奇（Yuki）· 西北大学 2025 级 网络与新媒体（智能传播方向）
- 技术栈：React 18 + Vite 5 + Three.js，GitHub Actions 自动部署到 GitHub Pages

## 页面结构

```
assignment5/
├── index.html      # 首页：Three.js 3D 首屏 + 精选作品
├── index01.html    # 简历：头像 / 教育 / 技能 / 荣誉 / 联系方式
├── index02.html    # 作品集：4 个代表作卡片（外链）
├── index03.html    # 关于：自我介绍 / 联系方式 / 摄影作品占位
├── public/images/  # 头像、抖音截图等静态素材
├── src/            # React 源码（组件、页面、数据、样式）
├── readme.md  plan.md  design.md  agent.md  handoff.md
└── .github/workflows/deploy.yml   # GitHub Pages 自动部署
```

## 本地运行

需要 Node.js ≥ 18。

```bash
npm install
npm run dev        # 开发预览 http://localhost:5173/assignment5/
npm run build      # 构建产物输出到 dist/
npm run preview    # 预览构建产物 http://localhost:4173/assignment5/
```

## 四个代表作

| #  | 标题            | 链接                                              |
|----|-----------------|---------------------------------------------------|
| 01 | 西厢记          | <https://213-ttt.github.io/>                      |
| 02 | 魔弹论          | <https://213-ttt.github.io/magic-bullet/>         |
| 03 | 谁杀了祥林嫂    | <https://213-ttt.github.io/who-killed-xianglinsao/> |
| 04 | Featon 博客     | <https://213-ttt.github.io/blog-astro/>           |
