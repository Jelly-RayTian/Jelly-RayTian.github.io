export const locales = ['en', 'zh'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'en';
export const htmlLang: Record<Lang, string> = { en: 'en', zh: 'zh-CN' };

/** Path for a page in a language. `path` like "/about/" (always leading and trailing slash). */
export function route(lang: Lang, path = '/'): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  return lang === defaultLang ? p : `/zh${p}`;
}

/** Strip the locale prefix from a pathname. */
export function stripLang(pathname: string): { lang: Lang; path: string } {
  if (pathname === '/zh' || pathname.startsWith('/zh/')) {
    return { lang: 'zh', path: pathname.slice(3) || '/' };
  }
  return { lang: 'en', path: pathname };
}

export const nav = [
  { path: '/', key: 'overview', match: [] as string[], exact: true },
  { path: '/experience/', key: 'experience', match: ['/experience/'] },
  { path: '/projects/', key: 'projects', match: ['/projects/'] },
  { path: '/open-source/', key: 'openSource', match: ['/open-source/'] },
  { path: '/systems/', key: 'writing', match: ['/systems/'] },
  { path: '/security/', key: 'security', match: ['/security/'] },
  { path: '/about/', key: 'about', match: ['/about/'] },
] as const;

type Dict = Record<string, string>;
export const ui: Record<Lang, Dict> = {
  en: {
    home: 'Home', overview: 'Overview', writing: 'Research', about: 'About', education: 'Education', experience: 'Experience', projects: 'Projects',
    openSource: 'Open source', security: 'Security', volunteering: 'Volunteering', systems: 'Systems', creative: 'Creative', contact: 'Contact',
    skip: 'Skip to content', menu: 'Menu', langSwitch: '中文', langSwitchLabel: 'Switch to Chinese', themeLight: 'Light', themeDark: 'Dark',
    themeLabel: 'Toggle colour theme', viewMore: 'View more', viewAll: 'View all', readMore: 'Read more', backTo: 'Back to',
    siteTitle: 'Ray Tian', tagline: 'Ray Tian — University of Waterloo, Honours Mathematics (Co-op)',
    footNote: 'Open-source work links to its PRs, maintainer comments and commits.',
    ledger: 'Full contribution ledger', source: 'Source', repo: 'Repository', status: 'Status',
    mergedTiles: 'pull requests to other people\'s projects', hoverTip: 'Hover, focus or tap a tile for the PR.',
    allRepos: 'All repositories', allStatuses: 'All statuses', search: 'Search title or description', noMatch: 'No matching pull requests.',
    updated: 'Updated', external: 'external pull requests', notMerged: 'Squashed and consolidated PRs are shown separately from merged ones.',
    stack: 'Stack', period: 'Period', links: 'Links', references: 'References', notFound: 'Page not found', notFoundText: 'This page does not exist. Try the home page.',
    seeEvidence: 'See the evidence', skills: 'Skills, honestly tiered', interests: 'Interests', languagesLabel: 'Languages',
    coursework: 'Relevant coursework', featuredProjects: 'Featured projects', openSourceTitle: 'Open source', beyond: 'Beyond the code',
    aboutMe: 'About me', coursework2: 'Coursework concepts', researchPres: 'Research & presentations', articles: 'Articles and notes',
    profile: 'Profile', followMe: 'Find me', onThisPage: 'On this page', lastUpdated: 'Last updated', atAGlance: 'At a glance', systemsRead: 'What this section shows',
  },
  zh: {
    home: '首页', overview: '概览', writing: '研究', about: '关于', education: '教育', experience: '经历', projects: '项目',
    openSource: '开源', security: '安全', volunteering: '志愿', systems: '系统探索', creative: '创作', contact: '联系',
    skip: '跳到正文', menu: '菜单', langSwitch: 'EN', langSwitchLabel: '切换到英文', themeLight: '浅色', themeDark: '深色',
    themeLabel: '切换配色', viewMore: '查看更多', viewAll: '查看全部', readMore: '阅读更多', backTo: '返回',
    siteTitle: 'Ray Tian', tagline: 'Ray Tian — 滑铁卢大学数学荣誉学士（Co-op）',
    footNote: '所有开源贡献均附有 PR、维护者回复或提交记录链接。',
    ledger: '完整贡献记录', source: '源码', repo: '仓库', status: '状态',
    mergedTiles: '个提交给外部项目的 Pull Request', hoverTip: '悬停或点击方块查看对应 PR 详情。',
    allRepos: '全部仓库', allStatuses: '全部状态', search: '搜索标题或描述', noMatch: '没有匹配的 Pull Request。',
    updated: '更新于', external: '个外部 Pull Request', notMerged: '由维护者 squash 或整合进主分支的 PR 会单独标示。',
    stack: '技术栈', period: '时间', links: '链接', references: '参考资料', notFound: '页面不存在', notFoundText: '这个页面不存在，请回到首页。',
    seeEvidence: '查看证据', skills: '技能与工具', interests: '兴趣', languagesLabel: '语言',
    coursework: '相关课程', featuredProjects: '精选项目', openSourceTitle: '开源贡献', beyond: '代码之外',
    aboutMe: '关于我', coursework2: '课程概念项目', researchPres: '研究与展示', articles: '文章与笔记',
    profile: '简介', followMe: '联系渠道', onThisPage: '本页内容', lastUpdated: '最后更新', atAGlance: '一眼看懂', systemsRead: '关于这一板块',
  },
};
export const t = (lang: Lang, key: string): string => ui[lang][key] ?? ui.en[key] ?? key;
