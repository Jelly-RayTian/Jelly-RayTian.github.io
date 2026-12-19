import type { Lang } from '../../i18n/ui';

/**
 * Security research and data-science competitions.
 * Security: only published advisories are named. Kaggle: standing as checked on the date given, no medal claims.
 */
export interface Activity { when: string; title: string; href?: string; role: string; sub?: string; badge?: string; bullets: string[]; note?: string; links: { label: string; url: string }[] }

export const security: Record<Lang, Activity[]> = {
  en: [
    {
      when: 'Dec 2026',
      title: 'py-pdf/pypdf · GHSA-rv89-cpj4-746j',
      href: 'https://github.com/py-pdf/pypdf/security/advisories/GHSA-rv89-cpj4-746j',
      role: 'Reporter (credited in the advisory)',
      sub: 'published 2026-12-17 · severity: moderate',
      bullets: ['Reported possible large memory usage in pypdf’s ASCII85Decode filter. The maintainers analysed it and published the advisory; it has no CVE.'],
      links: [{ label: 'Advisory', url: 'https://github.com/py-pdf/pypdf/security/advisories/GHSA-rv89-cpj4-746j' }],
    },
  ],
  zh: [
    {
      when: '2026 年 12 月',
      title: 'py-pdf/pypdf · GHSA-rv89-cpj4-746j',
      href: 'https://github.com/py-pdf/pypdf/security/advisories/GHSA-rv89-cpj4-746j',
      role: '报告者（公告中署名）',
      sub: '2026-12-17 发布 · 严重程度：中等',
      bullets: ['报告了 pypdf 的 ASCII85Decode 过滤器可能占用大量内存的问题。维护者完成分析并发布了安全公告；该公告没有 CVE 编号。'],
      links: [{ label: '安全公告', url: 'https://github.com/py-pdf/pypdf/security/advisories/GHSA-rv89-cpj4-746j' }],
    },
  ],
};

export const securityIntro: Record<Lang, string> = {
  en: 'Responsible disclosure to open-source maintainers. Only advisories the maintainers have published are listed; reports still in coordinated disclosure are not.',
  zh: '向开源项目维护者进行负责任的漏洞披露。这里只列出维护者已公开发布的安全公告；仍在协调披露中的报告不列出。',
};

export const kaggle: Record<Lang, Activity[]> = {
  en: [
    {
      when: 'Dec 2026 – present',
      title: 'Kaggle · Santa 2026: The Elf Calculator',
      href: 'https://www.kaggle.com/competitions/santa-2026',
      role: 'Team captain · Waterloo Hackers',
      sub: 'competition ends 2027-01-28',
      badge: 'Peak Top 5.7%',
      bullets: ['Best score 124,216 steps; peaked at top 5.7% on the public leaderboard (rank 672 / 6,611 teams, top 10.2%, as of 2026-12-19). Standings change until the competition closes.'],
      links: [{ label: 'Competition', url: 'https://www.kaggle.com/competitions/santa-2026' }],
    },
    {
      when: 'Dec 2026 – present',
      title: 'Kaggle · Novartis Breast Cancer Progression Prediction',
      href: 'https://www.kaggle.com/competitions/novartis-breastcancer',
      role: 'Participant',
      bullets: ['Best public leaderboard score 0.69 (checked 2026-12-19). The experiment notebook is public.'],
      links: [{ label: 'Competition', url: 'https://www.kaggle.com/competitions/novartis-breastcancer' }, { label: 'Notebook', url: 'https://www.kaggle.com/code/raytian1337/notebook3f13fbebec' }],
    },
  ],
  zh: [
    {
      when: '2026 年 12 月至今',
      title: 'Kaggle · Santa 2026: The Elf Calculator',
      href: 'https://www.kaggle.com/competitions/santa-2026',
      role: '队长 · Waterloo Hackers',
      sub: '比赛 2027-01-28 结束',
      badge: '最高前 5.7%',
      bullets: ['最好成绩 124,216 步；公开榜最高排名曾达前 5.7%（截至 2026-12-19 排名第 672 / 6,611 支队伍，前 10.2%）。比赛结束前名次会持续变化。'],
      links: [{ label: '比赛页面', url: 'https://www.kaggle.com/competitions/santa-2026' }],
    },
    {
      when: '2026 年 12 月至今',
      title: 'Kaggle · Novartis Breast Cancer Progression Prediction',
      href: 'https://www.kaggle.com/competitions/novartis-breastcancer',
      role: '参赛者',
      bullets: ['公开榜最好成绩 0.69（2026-12-19 核对）。实验 notebook 已公开。'],
      links: [{ label: '比赛页面', url: 'https://www.kaggle.com/competitions/novartis-breastcancer' }, { label: 'Notebook', url: 'https://www.kaggle.com/code/raytian1337/notebook3f13fbebec' }],
    },
  ],
};
