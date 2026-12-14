# 设计说明 · design.md

## 设计理念
整体采用「**纸墨编辑风**」（Paper & Ink），参照 DOT & BOW 站点。
让个人网站像一本可以翻阅的个人刊物：克制、有呼吸感、带一点手作的温度。

## 设计 Token

```css
--ink:    #141414;   /* 墨色：主文字 / 标题 */
--ink-2:  #3a3a3a;   /* 次级正文 */
--muted:  #8b8b86;   /* 弱化说明 */
--paper:  #ffffff;   /* 主底 */
--paper-2:#f7f6f3;   /* 区块底（米白） */
--paper-3:#efeee9;   /* 悬浮态底 */
--line:   #e2e0da;   /* 分隔线 */
--line-2: #c9c7c0;   /* 强调线 */
--serif: "Noto Serif SC","Songti SC","STSong","SimSun",Georgia,serif;
--sans:  "PingFang SC","Microsoft YaHei","Helvetica Neue",Arial,sans-serif;
--ease:  cubic-bezier(.2,.7,.2,1);   /* 统一缓动 */
```

## 字体
- 标题：思源宋体（Noto Serif SC），回退到系统宋体（Songti SC / SimSun），保证无网络字体时仍有衬线质感。
- 正文：系统无衬线（PingFang SC / 微软雅黑），保证长文可读性。

## 点阵纹理
`.dotfield` 使用 `radial-gradient` 生成 16px 间距的微弱点阵，作为首屏与页眉的纸纹底，
是纸墨风的标志性元素，不抢内容、只增质感。

## 布局
- 全局容器最大宽度 `1180px`，桌面居中，移动端全宽。
- 简历页：桌面双栏（左简介/技能/爱好，右教育/荣誉/工作/联系），移动端堆叠。
- 作品集：桌面 2 列卡片网格，移动端单列。
- 卡片略带正负 1° 旋转（奇偶交错），hover 时回正并上浮，营造「贴纸被扶正」的编辑感。

## 交互 / 动效
1. **Three.js 3D 首屏**：线框二十面体 + 粒子星尘，自动缓动旋转，跟随鼠标视差。
2. **滚动揭示**：`IntersectionObserver` 为 `.reveal` 元素加 `.in`，淡入上移。
3. **滚动进度条**：顶部 3px 墨色进度条，随页面滚动填充。
4. **导航态**：滚动后导航栏出现底部边框与投影。
5. **悬停动效**：胶囊按钮 `translateY(-3px)` + 阴影；作品卡片箭头右移；技能 chip 变色上浮。
6. **当前页高亮**：导航根据 `window.location.pathname` 匹配，当前页用墨色胶囊标出。

## 图片素材
- `images/avatar.jpg`：个人头像
- `images/douyin.png`：抖音主页截图
- 摄影作品区当前为占位（标注「待补充」），后续补图后替换 `src/pages/About.jsx` 中的占位块即可。
