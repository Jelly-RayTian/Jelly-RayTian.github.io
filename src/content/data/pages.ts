import type { Lang } from '../../i18n/ui';

/** Page-level copy (headings and intros). Section content lives in content.json and the Markdown collections. */
export const pages: Record<Lang, Record<string, { k: string; h: string; p: string }>> = {
  en: {
    about: { k: 'About', h: 'Profile, education and how to reach me', p: 'Engineering is one part of how I work. The rest is organizing people, helping classmates, making things and staying curious.' },
    experience: { k: 'Experience', h: 'Work, competitions, security research, leadership and volunteering', p: 'A software development internship and an incoming analyst role, hackathons and Kaggle, responsible disclosure, research and presentations, and the groups I started or ran.' },
    projects: { k: 'Projects', h: 'Software I have built', p: 'Independent projects and course concepts. Each page says what I built, how I checked it and where it stands.' },
    openSource: { k: 'Open source', h: 'Pull requests to other people\'s projects', p: 'Every pull request I have sent to other people\'s projects, checked against GitHub and each project\'s main history.' },
    systems: { k: 'Research', h: 'Preprints, articles and systems write-ups', p: 'Zenodo preprints and technical report, published articles, and hands-on notes on game formats, Android flashing, and iOS.' },
    security: { k: 'Security', h: 'Security research & responsible disclosure', p: 'Published vulnerability advisories reported to open-source maintainers, along with related security and reverse-engineering write-ups.' },
  },
  zh: {
    about: { k: '关于', h: '个人简介、教育背景与联系方式', p: '写代码只是日常的一部分，我也喜欢组织团队、帮同学解决问题、做内容创作，对新技术和好玩的东西一直保持好奇。' },
    experience: { k: '经历', h: '工作、竞赛、安全研究、领导力与志愿服务', p: '软件开发实习与即将入职的分析师岗位、黑客松与 Kaggle 竞赛、安全漏洞披露、研究展示，以及我发起和组织的学生社团与志愿项目。' },
    projects: { k: '项目', h: '我做过的软件', p: '独立开发的软件工具、黑客松作品和课程项目，每页都会写清做了什么、怎么验证、目前进展到哪。' },
    openSource: { k: '开源', h: '外部开源项目贡献', p: '提交给外部开源项目的全部 Pull Request，状态均与 GitHub 仓库及主分支记录同步。' },
    systems: { k: '研究', h: '预印本、技术文章与系统探索笔记', p: '发表在 Zenodo 的预印本与技术报告、技术博客文章，以及拆解游戏文件、Android 刷机和 iOS 系统的实践笔记。' },
    security: { k: '安全研究', h: '安全研究与负责任漏洞披露', p: '向开源项目维护者报告并已公开发布的安全公告，以及相关的逆向分析与安全研究记录。' },
  },
};

export const home = {
  en: {
    kicker: 'University of Waterloo · Honours Mathematics (Co-op) · Started September 2026',
    interests: 'Business analysis · Data analytics · Technology',
    lede: 'Honours Mathematics (Co-op) student at the University of Waterloo. I build practical tools, contribute to open-source software, and dig into data and systems.',
    projectsP: 'Each one starts from a problem someone really had. I say what I built, how I checked it, and where it stands today.',
    ctaProjects: 'Featured projects',
    watdesk: [['The problem', 'Waterloo deadlines, exams and grades are spread across LEARN, Crowdmark and Odyssey.'], ['What I made', 'One side panel with a timeline, a two-week workload view, exam countdowns, grades and calendar export, in English and Simplified Chinese.'], ['How I checked', '297 automated tests passed at v1.11.0; 10 tagged releases so far.'], ['Where it stands', 'v1.11.0 is live on Microsoft Edge Add-ons, with optional Google Calendar sync. Your data stays in your browser.']],
    ossIntro: 'Each contribution starts with a problem I could reproduce. Three examples, before and after:',
    skillsP: 'Grouped by how I actually use them. Anything marked learning or introductory is exactly that, not a claim of proficiency.',
    facts: [['Based in', 'Waterloo, Ontario'], ['Languages', 'Mandarin · English']],
    ctaEvidence: 'See my open-source work', ctaAbout: 'Projects',
    wallTitle: 'pull requests to other people\'s projects. One tile each.',
    openSourceP: 'A compact view. The full list, case studies and maintainer evidence are on the open-source page.',
    beyondH: 'More about me', beyondP: '',
    beyond: [
      { path: '/systems/', title: 'Systems exploration', text: 'Game resources, Android customization and iOS experiments.' },
      { path: '/volunteering/', title: 'Volunteering & community', text: 'Grocery coordination, peer learning, recycled-art workshops and storytelling.' },
      { path: '/creative/', title: 'Creative work', text: 'A video channel and a cross-cultural short-film project.' },
    ],
  },
  zh: {
    kicker: '滑铁卢大学 · 数学荣誉学士（Co-op）· 2026 年 9 月入学',
    interests: '商业分析 · 数据分析 · 技术',
    lede: '滑铁卢大学数学系（Co-op）在读，喜欢动手做实用工具、参与开源软件开发，也折腾数据分析和底层系统。',
    projectsP: '每个项目都从别人真正遇到的问题出发。我会说明做了什么、怎么检查、现在进展到哪。',
    ctaProjects: '重点项目',
    watdesk: [['问题', '滑铁卢的截止日期、考试和成绩分散在 LEARN、Crowdmark 和 Odyssey 里。'], ['我做了什么', '一个侧边栏：时间线、两周工作量视图、考试倒计时、成绩和日历导出；支持英文和简体中文。'], ['怎么检查', 'v1.11.0 时 297 个自动化测试全部通过；目前共 10 个版本。'], ['现在的状态', 'v1.11.0 已在 Edge 加载项商店上线，支持可选的 Google 日历同步。数据只留在你的浏览器里。']],
    ossIntro: '每个贡献都从一个我能复现的问题开始。三个例子，附修复前后：',
    skillsP: '按实际使用场景分组，入门和接触过的技术都会如实标注，不夸大熟练度。',
    facts: [['所在地', '加拿大安大略省滑铁卢'], ['语言', '中文 · English']],
    ctaEvidence: '查看开源贡献', ctaAbout: '项目',
    wallTitle: '个提交给他人项目的 pull request，每个一块方块。',
    openSourceP: '这里是精简视图。完整列表、案例研究和维护者证据在开源页面。',
    beyondH: '更多关于我', beyondP: '',
    beyond: [
      { path: '/systems/', title: '系统探索', text: '游戏资源、Android 定制与 iOS 实验。' },
      { path: '/volunteering/', title: '志愿服务与社区', text: '社区采购协调、同伴学习、回收材料艺术工作坊与讲故事。' },
      { path: '/creative/', title: '创作', text: '一个视频账号和一个跨文化短片项目。' },
    ],
  },
} as const;

export const systemsPoints: Record<Lang, string[]> = {
  en: [
    'Self-directed curiosity: I took apart systems I use to see how they work.',
    'Working from other people\'s documentation and tools, and saying which parts are theirs and which are mine.',
    'Each page says what I did and which tools and projects I used.',
  ],
  zh: [
    '出于好奇心，亲手拆解自己日常在用的软件和硬件系统，弄清楚底层到底是怎么跑的。',
    '站在开源社区文档和工具的基础上动手实践，写清楚哪些是社区已有成果、哪些是自己完成的。',
    '每篇笔记都会写明具体步骤、用到的工具和最终结果。',
  ],
};
