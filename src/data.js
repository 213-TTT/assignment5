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
    title: '初代小偶像们',
    desc: '用 Mental Canvas 分层绘制空间场景，导出后再用剪映做节奏与调色。原始工程文件已遗失，成品可在抖音观看。',
    video: 'mc-01.mp4',
    poster: 'poster-mc-01.jpg',
    link: 'https://v.douyin.com/IxdM8N2_Ow4/',
    linkLabel: '在抖音观看',
    tags: ['#偶像活动', '#mentalcanvas'],
    stats: '抖音 220+ 赞 · 小红书 92 赞',
  },
  {
    num: '02',
    title: '栉名安娜',
    desc: '以《K》中栉名安娜为原型的二创短片，素材来源于网络。Mental Canvas 分层绘制空间场景，导出后经剪映完成。',
    video: 'mc-02.mp4',
    poster: 'poster-mc-02.jpg',
    link: 'https://xhslink.com/o/1gXfwDs614s',
    linkLabel: '在小红书查看',
    tags: ['#栉名安娜', '#mentalcanvas'],
    stats: '小红书 921 浏览 · 189 赞（赞比高）',
  },
];

// 播放量格式化：过万显示为 x.x 万
export const fmtNum = (n) =>
  n >= 10000 ? `${(n / 10000).toFixed(1)} 万` : String(n);

// 流量较好的短视频：三平台数据（数据取自各平台后台截图）
export const shorts = [
  {
    num: '01',
    title: '神女落泪',
    date: '2026-01-14',
    desc: '名井南（Mina）向的情绪剪辑，抖音单条播放 8.2 万，是账号里数据最好的一条。',
    tags: ['#名井南', '#mina', '#twice', '#kpop'],
    cover: '',
    video: 'short-01.mp4',
    poster: 'poster-short-01.jpg',
    link: '',
    platforms: [
      { name: '抖音', play: 82000, like: 8909, comment: 111, save: 388, share: 859 },
      { name: '小红书', play: 2236, like: 397 },
      { name: '视频号', play: 614, like: 13, recommend: 34, share: 2, comment: 0 },
    ],
  },
  {
    num: '02',
    title: '闪耀登场',
    date: '2026-01-30',
    desc: '同系列的第二条，在视频号与小红书表现突出，三平台合计播放超过 18 万。',
    tags: ['#名井南', '#mina', '#twice', '#kpop'],
    cover: '',
    video: 'short-02.mp4',
    poster: 'poster-short-02.jpg',
    link: '',
    platforms: [
      { name: '抖音', play: 34000, like: 1046, comment: 2, save: 142, share: 41 },
      { name: '小红书', play: 78403, like: 1664 },
      { name: '视频号', play: 72100, like: 658, recommend: 1321, share: 278, comment: 15 },
    ],
  },
];

// 图文作品：封面图放进 public/images/，link 填对应笔记链接
// 数据字段可写 play / like / comment / save / share，填了哪个就显示哪个
export const posts = [
  {
    num: '01',
    title: '杨玉环 0212 生日快乐',
    platform: '抖音',
    desc: '为《王者荣耀》杨玉环做的生日贺图，2 月 12 日发布。',
    cover: 'post-01.jpg',
    link: 'https://v.douyin.com/1zARyE2DGno/',
    tags: ['#杨玉环', '#王者荣耀', '#生贺'],
    play: 9043,
    like: 875,
    comment: 47,
    save: 8,
    share: 32,
  },
  {
    num: '02',
    title: '名井南 Fendi',
    platform: '抖音',
    desc: '以名井南为素材的图文。',
    cover: 'post-02.jpg',
    link: 'https://v.douyin.com/Y2w1gW4m3QU/',
    tags: ['#名井南', '#mina', '#twice', '#图文'],
    play: 45000,
    like: 4957,
    comment: 27,
    save: 389,
    share: 315,
  },
  {
    num: '03',
    title: '神秘蓝衣女子',
    platform: '抖音',
    desc: '以 TWICE 三位成员为素材做的图文向内容。',
    cover: 'post-03.jpg',
    link: 'https://v.douyin.com/975n4hqZfwE/',
    tags: ['#twice', '#mina', '#sana', '#周子瑜'],
    play: 9639,
    like: 1139,
    comment: 30,
    save: 47,
    share: 36,
  },
];

export const navItems = [
  { label: '首页', href: 'index.html' },
  { label: '简历', href: 'index01.html' },
  { label: '作品集', href: 'index02.html' },
  { label: '关于', href: 'index03.html' },
];
