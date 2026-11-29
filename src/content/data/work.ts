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
}

export const work: Record<Lang, WorkEntry[]> = {
  en: [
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
      note: 'Employment verification and a recommendation letter from the General Manager are available on request.',
    },
  ],
  zh: [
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
      note: '可应要求提供公司总经理出具的在职证明和推荐信。',
    },
  ],
};
