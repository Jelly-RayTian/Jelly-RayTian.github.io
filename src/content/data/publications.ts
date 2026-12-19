import type { Lang } from '../../i18n/ui';

/** Papers and reports with a DOI published on Zenodo. */
export interface Publication { when: string; title: string; href: string; role: string; sub: string; desc: string; links: { label: string; url: string }[] }

export const publications: Record<Lang, Publication[]> = {
  en: [
    {
      when: 'Dec 2026',
      title: 'Where Personal Memory Is Lost When Moving Between AI Assistants, and a Structured Memory That Loses Less',
      href: 'https://doi.org/10.5281/zenodo.25234089',
      role: 'Zenodo · with Chenghao (Eric) Zuo',
      sub: '',
      desc: 'Splits what is lost when a personal history moves to a new assistant into three parts: facts never extracted, facts cut to fit the length budget, and facts present but misread. Measures an improved coverage-checked distillation method, the one behind ctxport, against an LLM summary on pre-registered held-out sets.',
      links: [{ label: 'DOI 10.5281/zenodo.25234089', url: 'https://doi.org/10.5281/zenodo.25234089' }, { label: 'ctxport', url: 'https://github.com/Memoryport/ctxport' }],
    },
    {
      when: 'Nov 2026',
      title: 'A Proof of the OEIS A340896 Conjecture: τ(n²) < 2τ(n) if and only if n is a Prime Power, with a Lean Formalization',
      href: 'https://doi.org/10.5281/zenodo.24671123',
      role: 'Zenodo · Lean 4 formalization',
      sub: '',
      desc: 'Proves the OEIS A340896 conjecture (τ(n²) < 2τ(n) iff n is a prime power, including 1) via an elementary divisor-count argument, fully formalized in Lean 4 using only standard axioms.',
      links: [{ label: 'DOI 10.5281/zenodo.24671123', url: 'https://doi.org/10.5281/zenodo.24671123' }, { label: 'Lean 4 code', url: 'https://github.com/Math-Eray/001' }],
    },
    {
      when: 'Nov 2026',
      title: 'On OEIS A245212: A Reduction Identity, the Prime-Power Case, and a Lean Formalization',
      href: 'https://doi.org/10.5281/zenodo.24670719',
      role: 'Zenodo · Lean 4 formalization',
      sub: '',
      desc: 'Proves the power-of-two direction, a reduction identity linked to almost perfect numbers, the prime-power case, and an odd-part criterion for the OEIS A245212 conjecture, with all proved results formalized in Lean 4.',
      links: [{ label: 'DOI 10.5281/zenodo.24670719', url: 'https://doi.org/10.5281/zenodo.24670719' }, { label: 'Lean 4 code', url: 'https://github.com/Math-Eray/001' }],
    },
    {
      when: 'Nov 2026',
      title: 'When Startup Failures Look the Same',
      href: 'https://doi.org/10.5281/zenodo.24096966',
      role: 'Technical report · Zenodo',
      sub: '',
      desc: 'Examines missing and misleading startup diagnostics in Madeira through source inspection and reproducible log replay. Includes a targeted fix and its evaluation limits.',
      links: [{ label: 'DOI 10.5281/zenodo.24096966', url: 'https://doi.org/10.5281/zenodo.24096966' }],
    },
  ],
  zh: [
    {
      when: '2026 年 12 月',
      title: 'Where Personal Memory Is Lost When Moving Between AI Assistants, and a Structured Memory That Loses Less',
      href: 'https://doi.org/10.5281/zenodo.25234089',
      role: 'Zenodo · 与 Chenghao (Eric) Zuo 合著',
      sub: '',
      desc: '把个人历史迁移到新助手时丢失的信息拆成三部分：从未被提取的事实、为满足长度限制被删掉的事实、存在但被读错的事实。并在预先登记的留出数据集上，把 ctxport 所用的、经过覆盖率检查的改进提炼方法与 LLM 摘要进行对比。',
      links: [{ label: 'DOI 10.5281/zenodo.25234089', url: 'https://doi.org/10.5281/zenodo.25234089' }, { label: 'ctxport', url: 'https://github.com/Memoryport/ctxport' }],
    },
    {
      when: '2026 年 11 月',
      title: 'A Proof of the OEIS A340896 Conjecture: τ(n²) < 2τ(n) if and only if n is a Prime Power, with a Lean Formalization',
      href: 'https://doi.org/10.5281/zenodo.24671123',
      role: 'Zenodo · Lean 4 形式化证明',
      sub: '',
      desc: '用初等约数个数论证证明 OEIS A340896 猜想（τ(n²) < 2τ(n) 当且仅当 n 为素数幂，含 1），并在 Lean 4 中仅使用标准公理完成完整形式化证明。',
      links: [{ label: 'DOI 10.5281/zenodo.24671123', url: 'https://doi.org/10.5281/zenodo.24671123' }, { label: 'Lean 4 代码', url: 'https://github.com/Math-Eray/001' }],
    },
    {
      when: '2026 年 11 月',
      title: 'On OEIS A245212: A Reduction Identity, the Prime-Power Case, and a Lean Formalization',
      href: 'https://doi.org/10.5281/zenodo.24670719',
      role: 'Zenodo · Lean 4 形式化证明',
      sub: '',
      desc: '针对 OEIS A245212 猜想，证明了 2 的幂方向、与几乎完全数相关的约化恒等式、素数幂情形及奇部判据，并将全部已证结论在 Lean 4 中完成形式化。',
      links: [{ label: 'DOI 10.5281/zenodo.24670719', url: 'https://doi.org/10.5281/zenodo.24670719' }, { label: 'Lean 4 代码', url: 'https://github.com/Math-Eray/001' }],
    },
    {
      when: '2026 年 11 月',
      title: 'When Startup Failures Look the Same',
      href: 'https://doi.org/10.5281/zenodo.24096966',
      role: '技术报告 · Zenodo',
      sub: '',
      desc: '通过源码分析和可复现的日志回放研究 Madeira 启动诊断中的遗漏与误报，包含针对性修正及其评估局限。',
      links: [{ label: 'DOI 10.5281/zenodo.24096966', url: 'https://doi.org/10.5281/zenodo.24096966' }],
    },
  ],
};
