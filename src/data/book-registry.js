import prefaceMd from '../../book/00-preface.md?raw';
import ch1Md from '../../book/01-prices-superposition.md?raw';
import ch2Md from '../../book/02-forced-geometry.md?raw';
import ch3Md from '../../book/03-diversities-mean-width.md?raw';
import ch4Md from '../../book/04-two-errors.md?raw';
import ch5Md from '../../book/05-reciprocity-transfer.md?raw';
import ch6Md from '../../book/06-local-laws-adelic.md?raw';
import ch7Md from '../../book/07-encoding-and-auditing.md?raw';
import cs1Md from '../../book/08-case-slice-rank.md?raw';
import cs2Md from '../../book/09-case-mm94-tripod.md?raw';
import cs3Md from '../../book/10-case-leopoldt.md?raw';
import cs4Md from '../../book/11-case-abc.md?raw';
import cs5Md from '../../book/12-case-erh.md?raw';
import cs6Md from '../../book/13-case-schanuel-oddzeta.md?raw';
import cs7Md from '../../book/14-case-late-dec-bsd.md?raw';
import cs8Md from '../../book/15-case-tensor-curve.md?raw';

import { createHeroGeometryWidget } from '../widgets/hero-geometry.js';
import { createCwDecoyWidget } from '../widgets/cw-decoy.js';
import { createCrossingRigidityWidget } from '../widgets/crossing-rigidity.js';
import { createCutIntegralPlotWidget } from '../widgets/cut-integral-plot.js';
import { createTwoErrorExplorerWidget } from '../widgets/two-error-explorer.js';
import { createCoveringBudgetWidget } from '../widgets/covering-budget.js';
import { createPadicDepthWidget } from '../widgets/padic-depth.js';
import { createImpostorLabWidget } from '../widgets/lab-impostor.js';
import { createFermionLabWidget } from '../widgets/lab-fermion.js';
import { createGridSignsLabWidget } from '../widgets/lab-grid-signs.js';
import { createTransferToyLabWidget } from '../widgets/lab-transfer-toy.js';
import { createSliceRankLabWidget } from '../widgets/lab-slice-rank.js';
import { createErhMaskingLabWidget } from '../widgets/lab-erh-masking.js';
import { createAbcPlacewiseLabWidget } from '../widgets/lab-abc-placewise.js';

export const BOOK_WIDGET_FACTORIES = {
  'hero-geometry': createHeroGeometryWidget,
  'cw-decoy': createCwDecoyWidget,
  'crossing-rigidity': createCrossingRigidityWidget,
  'cut-integral-plot': createCutIntegralPlotWidget,
  'two-error-explorer': createTwoErrorExplorerWidget,
  'covering-budget': createCoveringBudgetWidget,
  'padic-depth': createPadicDepthWidget,
  'lab-impostor': createImpostorLabWidget,
  'lab-fermion': createFermionLabWidget,
  'lab-grid-signs': createGridSignsLabWidget,
  'lab-transfer-toy': createTransferToyLabWidget,
  'lab-slice-rank': createSliceRankLabWidget,
  'lab-erh-masking': createErhMaskingLabWidget,
  'lab-abc-placewise': createAbcPlacewiseLabWidget,
};

export const REPO_RAW_BASE = 'https://github.com/tommyyliu/arithmetic-tensor-geometry/blob/main/book';

export const BOOK_CHAPTERS = [
  { slug: 'preface', file: '00-preface.md', part: 'Overview', label: 'Preface', title: 'General Ideas Before Famous Theorems', mins: 6, md: prefaceMd },
  { slug: 'ch1', file: '01-prices-superposition.md', part: 'Part I · General Theory', label: 'Ch. 1', title: 'Dual Certificates, Prices & Why Cuts Lie', mins: 8, md: ch1Md },
  { slug: 'ch2', file: '02-forced-geometry.md', part: 'Part I · General Theory', label: 'Ch. 2', title: 'Forced Geometry: ℓ² and CAT(0)', mins: 9, md: ch2Md },
  { slug: 'ch3', file: '03-diversities-mean-width.md', part: 'Part I · General Theory', label: 'Ch. 3', title: 'Diversities & Mean Width', mins: 8, md: ch3Md },
  { slug: 'ch4', file: '04-two-errors.md', part: 'Part I · General Theory', label: 'Ch. 4', title: 'Surviving Two Kinds of Error', mins: 10, md: ch4Md },
  { slug: 'ch5', file: '05-reciprocity-transfer.md', part: 'Part I · General Theory', label: 'Ch. 5', title: 'Reciprocity & Transfer', mins: 9, md: ch5Md },
  { slug: 'ch6', file: '06-local-laws-adelic.md', part: 'Part I · General Theory', label: 'Ch. 6', title: 'Local Laws & Adelic Formula', mins: 9, md: ch6Md },
  { slug: 'ch7', file: '07-encoding-and-auditing.md', part: 'Part I · General Theory', label: 'Ch. 7', title: 'Encoding, Explicitness & Auditing', mins: 8, md: ch7Md },
  { slug: 'cs1', file: '08-case-slice-rank.md', part: 'Part II · Case Studies', label: 'CS 1', title: 'Arithmetic Slice Rank', mins: 7, md: cs1Md },
  { slug: 'cs2', file: '09-case-mm94-tripod.md', part: 'Part II · Case Studies', label: 'CS 2', title: 'CAT(0) Tripod & MM 9/4', mins: 6, md: cs2Md },
  { slug: 'cs3', file: '10-case-leopoldt.md', part: 'Part II · Case Studies', label: 'CS 3', title: 'Leopoldt & Gross–Kuz’min', mins: 8, md: cs3Md },
  { slug: 'cs4', file: '11-case-abc.md', part: 'Part II · Case Studies', label: 'CS 4', title: 'The abc Conjecture', mins: 8, md: cs4Md },
  { slug: 'cs5', file: '12-case-erh.md', part: 'Part II · Case Studies', label: 'CS 5', title: 'Extended Riemann Hypothesis', mins: 8, md: cs5Md },
  { slug: 'cs6', file: '13-case-schanuel-oddzeta.md', part: 'Part II · Case Studies', label: 'CS 6', title: 'Schanuel & Odd Zeta', mins: 8, md: cs6Md },
  { slug: 'cs7', file: '14-case-late-dec-bsd.md', part: 'Part II · Case Studies', label: 'CS 7', title: 'Beal, BSD & Synthetic Cohomology', mins: 9, md: cs7Md },
  { slug: 'cs8', file: '15-case-tensor-curve.md', part: 'Part II · Case Studies', label: 'CS 8', title: 'The Arithmetic Tensor Curve', mins: 6, md: cs8Md },
];

export const BOOK_CHAPTER_MAP = new Map(BOOK_CHAPTERS.map((c) => [c.slug, c]));
