// 站点数据集中维护，方便后续增改
export const base = import.meta.env.BASE_URL || '/';

export const img = (name) => `${base}images/${name}`;

export const profile = {
  name: '高誉奇',
  en: 'Yuki',
  tagline: '探索多元边界的“新”新传人',
  intro:
    '你好，我是高誉奇（Yuki）。就读于西北大学网络与新媒体（智能传播）专业。我喜欢在文学、传播、技术与视觉之间游走——把古典叙事搬上网页，把传播理论做成可交互的画面，也用镜头记录身边的人。这里收集了我的简历与代表作。',
  edu: {
    school: '西北大学',
    major: '网络与新媒体（智能传播方向）',
    grade: '2025 级 · 本科在读',
  },
  contact: {
    email: 'g2643702793@163.com',
    github: 'https://github.com/213-TTT',
    douyin: {
      name: '绿豆糕',
      id: '1881767160',
      shot: 'douyin.png',
      // 抖音主页直达（sec_uid）；短链备份：https://v.douyin.com/_eFg0_wnHzw/
      url: 'https://www.douyin.com/user/MS4wLjABAAAAah8gnooy1NMSNx4hx6Nur6sbqnLKKnjuV5cdTL2VJQM',
    },
  },
  avatar: 'avatar.jpg',
};

export const skills = [
  { group: '视频剪辑', items: ['剪映'] },
  { group: '设计创作', items: ['Mental Canvas'] },
  { group: '编程开发', items: ['Python', 'HTML'] },
  { group: '办公效率', items: ['WPS', '计算机二级'] },
  {
    group: 'AI 工具',
    items: ['DeepSeek', '即梦', 'Kimi', '豆包', 'Trae', 'WorkBuddy'],
  },
];

export const honors = [
  '班级团支书',
  '优秀班干部奖学金',
  '全国计算机等级考试 二级',
  '普通话水平测试 二级甲等',
  '大学英语四级',
];

export const hobbies = [
  { title: '摄影', desc: '业余摄影爱好者，曾为多位朋友拍摄写真出片，喜欢用光影记录人与瞬间。' },
];

export const works = [
  {
    num: '01',
    title: '西厢记',
    subtitle: '古典文学交互式网页改编',
    desc: '将元杂剧《西厢记》重构为可浏览、可互动的网页作品，用现代网页语言转译古典叙事的节奏与情绪。',
    tags: ['网页', '文学改编', '交互'],
    url: 'https://213-ttt.github.io/',
  },
  {
    num: '02',
    title: '魔弹论',
    subtitle: '传播学经典理论可视化解读',
    desc: '以构成主义海报美学与可交互的“射击演示器”，直观对比魔弹模型与有限效果模型，把抽象理论变成可操作的画面。',
    tags: ['网页', '传播理论', '数据可视化'],
    url: 'https://213-ttt.github.io/magic-bullet/',
  },
  {
    num: '03',
    title: '谁杀了祥林嫂',
    subtitle: '仿《喜鹊谋杀案》风格互动叙事',
    desc: '致敬《喜鹊谋杀案》的推理叙事结构，以 PPT 形态呈现的互动探案作品——书中书、案中案，读者即是侦探。',
    tags: ['PPT', '互动叙事', '推理'],
    url: 'https://213-ttt.github.io/who-killed-xianglinsao/',
  },
  {
    num: '04',
    title: 'Featon 博客',
    subtitle: '个人技术博客',
    desc: '持续更新的个人博客，记录学习、技术与思考。基于 Astro 构建并自动部署，是我沉淀与输出的自留地。',
    tags: ['博客', 'Astro', '写作'],
    url: 'https://213-ttt.github.io/blog-astro/',
  },
];

// Mental Canvas 空间绘画作品：把 mp4 放进 public/images/，填上 video 文件名即可
export const mcWorks = [
  {
    num: '01',
    title: '作品名称待补充',
    desc: '一句话说明这个作品的画面与空间层次（待补充）。',
    video: '',
    poster: '',
  },
  {
    num: '02',
    title: '作品名称待补充',
    desc: '一句话说明这个作品的画面与空间层次（待补充）。',
    video: '',
    poster: '',
  },
];

// 流量较好的短视频：封面图放进 public/images/，link 填抖音视频链接
export const shorts = [
  {
    num: '01',
    title: '视频标题待补充',
    desc: '这条视频的内容概述（待补充）。',
    cover: '',
    link: '',
    like: '—',
    play: '—',
  },
  {
    num: '02',
    title: '视频标题待补充',
    desc: '这条视频的内容概述（待补充）。',
    cover: '',
    link: '',
    like: '—',
    play: '—',
  },
];

export const navItems = [
  { label: '首页', href: 'index.html' },
  { label: '简历', href: 'index01.html' },
  { label: '作品集', href: 'index02.html' },
  { label: '关于', href: 'index03.html' },
];
