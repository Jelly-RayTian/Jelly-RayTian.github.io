import type { Lang } from '../../i18n/ui';

/** Papers and reports with a DOI. Both are Zenodo records: self-published, not peer-reviewed. */
export interface Publication { when: string; title: string; href: string; role: string; sub: string; desc: string; links: { label: string; url: string }[] }

export const publications: Record<Lang, Publication[]> = {
  en: [
    {
      when: 'Dec 2026',
      title: 'Where Personal Memory Is Lost When Moving Between AI Assistants, and a Structured Memory That Loses Less',
      href: 'https://doi.org/10.5281/zenodo.25234089',
      role: 'Preprint · Zenodo · with Chenghao (Eric) Zuo',
      sub: 'not peer-reviewed',
      desc: 'Splits what is lost when a personal history moves to a new assistant into three parts: facts never extracted, facts cut to fit the length budget, and facts present but misread. Measures an improved coverage-checked distillation method, the one behind ctxport, against an LLM summary on pre-registered held-out sets.',
      links: [{ label: 'DOI 10.5281/zenodo.25234089', url: 'https://doi.org/10.5281/zenodo.25234089' }, { label: 'ctxport', url: 'https://github.com/Memoryport/ctxport' }],
    },
    {
      when: 'Nov 2026',
      title: 'When Startup Failures Look the Same',
      href: 'https://doi.org/10.5281/zenodo.24096966',
      role: 'Technical report · Zenodo',
      sub: 'self-published, not peer-reviewed',
      desc: 'Examines missing and misleading startup diagnostics in Madeira through source inspection and reproducible log replay. Includes a targeted fix and its evaluation limits.',
      links: [{ label: 'DOI 10.5281/zenodo.24096966', url: 'https://doi.org/10.5281/zenodo.24096966' }],
    },
  ],
  zh: [
    {
      when: '2026 年 12 月',
      title: 'Where Personal Memory Is Lost When Moving Between AI Assistants, and a Structured Memory That Loses Less',
      href: 'https://doi.org/10.5281/zenodo.25234089',
      role: '预印本 · Zenodo · 与 Chenghao (Eric) Zuo 合著',
      sub: '未经同行评审',
      desc: '把个人历史迁移到新助手时丢失的信息拆成三部分：从未被提取的事实、为满足长度限制被删掉的事实、存在但被读错的事实。并在预先登记的留出数据集上，把 ctxport 所用的、经过覆盖率检查的改进提炼方法与 LLM 摘要进行对比。',
      links: [{ label: 'DOI 10.5281/zenodo.25234089', url: 'https://doi.org/10.5281/zenodo.25234089' }, { label: 'ctxport', url: 'https://github.com/Memoryport/ctxport' }],
    },
    {
      when: '2026 年 11 月',
      title: 'When Startup Failures Look the Same',
      href: 'https://doi.org/10.5281/zenodo.24096966',
      role: '技术报告 · Zenodo',
      sub: '自行发布，未经同行评审',
      desc: '通过源码分析和可复现的日志回放研究 Madeira 启动诊断中的遗漏与误报，包含针对性修正及其评估局限。',
      links: [{ label: 'DOI 10.5281/zenodo.24096966', url: 'https://doi.org/10.5281/zenodo.24096966' }],
    },
  ],
};
