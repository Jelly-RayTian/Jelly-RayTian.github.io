import type { Lang } from '../../i18n/ui';

/**
 * Work experience. Wording follows the employer's verification and
 * recommendation letters (Shinsoft, 2026-09-03); do not add claims they do not support.
 */
export interface WorkEntry {
  when: string;
  title: string;
  role: string;
  sub: string;
  bullets: string[];
  tags: string[];
  note: string;
  /** Label shown next to the title for a signed role that has not started yet. */
  upcoming?: string;
  /** Signed documents from the employer, shown as thumbnails linking to the PDF. */
  docs?: { label: string; sub: string; pdf: string; thumb: string }[];
}

export const work: Record<Lang, WorkEntry[]> = {
  en: [
    {
      when: 'Starting after Dec 2026',
      title: 'Power Swytch',
      role: 'Part-Time Analyst · remote',
      sub: 'quantitative power-trading firm',
      bullets: [],
      tags: [],
      note: 'Offer signed on 2026-12-17; the role starts after Christmas 2026, on a date still to be confirmed.',
      upcoming: 'Incoming',
    },
    {
      when: 'Jun – Aug 2026',
      title: 'Shinsoft Information Co., Ltd',
      role: 'Software Development Intern · full-time',
      sub: 'Shanghai, China · onsite',
      bullets: [
        'Supported software testing and troubleshooting: reproduced reported issues and recorded the steps, inputs and conditions involved, along with the behaviour observed during testing.',
        'Tested the corrected functionality after fixes were provided, to confirm whether each reported issue had been resolved.',
        'Helped investigate a data-saving issue in a business application: reproduced the unexpected behaviour, recorded the steps and inputs, and helped verify the corrected workflow after the fix.',
      ],
      tags: ['Software testing', 'Defect investigation', 'Fix verification'],
      note: 'Both letters below are signed by the General Manager and stamped with the company seal. My legal name and the manager\'s email are redacted in these public copies; the originals are available on request.',
      docs: [
        { label: 'Employment verification letter', sub: 'Signed and stamped · redacted · PDF', pdf: '/docs/shinsoft-employment-verification.pdf', thumb: '/docs/shinsoft-employment-verification.jpg' },
        { label: 'Letter of recommendation', sub: 'Signed and stamped · redacted · PDF', pdf: '/docs/shinsoft-recommendation.pdf', thumb: '/docs/shinsoft-recommendation.jpg' },
      ],
    },
  ],
  zh: [
    {
      when: '2026 年 12 月后开始',
      title: 'Power Swytch',
      role: '兼职分析师 · 远程',
      sub: '量化电力交易公司',
      bullets: [],
      tags: [],
      note: '已于 2026-12-17 签约；圣诞节后开始，具体入职日期待定。',
      upcoming: '即将入职',
    },
    {
      when: '2026 年 6–8 月',
      title: '上海鑫磊信息技术有限公司（Shinsoft）',
      role: '软件开发实习生 · 全职',
      sub: '中国上海 · 现场办公',
      bullets: [
        '参与软件测试与问题排查：复现用户报告的问题，记录相关的操作步骤、输入和条件，以及测试中观察到的行为。',
        '在修复提供后测试修正后的功能，确认报告的问题是否已解决。',
        '协助排查一个业务应用中的数据保存问题：复现异常行为，记录操作步骤和输入，并在修复后协助验证修正后的流程。',
      ],
      tags: ['软件测试', '缺陷排查', '修复验证'],
      note: '下面两份信件均由公司总经理签字，并加盖公司公章。公开版本已对我的法定姓名和总经理邮箱打码；原件可应要求提供。',
      docs: [
        { label: '在职证明', sub: '签字并加盖公章 · 已打码 · PDF（英文）', pdf: '/docs/shinsoft-employment-verification.pdf', thumb: '/docs/shinsoft-employment-verification.jpg' },
        { label: '推荐信', sub: '签字并加盖公章 · 已打码 · PDF（英文）', pdf: '/docs/shinsoft-recommendation.pdf', thumb: '/docs/shinsoft-recommendation.jpg' },
      ],
    },
  ],
};
