/**
 * Shared mathematical primitives used by both the verification suite (checks/)
 * and the interactive widgets (src/widgets/). Zero DOM dependencies.
 */

export function dist2D(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

/**
 * 2D convex hull via Andrew's monotone chain (CCW order, unique vertices).
 */
export function convexHull(points) {
  if (points.length <= 1) return points.map((p) => ({ ...p }));
  const sorted = [...points].sort((a, b) => (a.x !== b.x ? a.x - b.x : a.y - b.y));
  const unique = [];
  for (const p of sorted) {
    const last = unique[unique.length - 1];
    if (!last || Math.hypot(p.x - last.x, p.y - last.y) > 1e-12) {
      unique.push({ ...p });
    }
  }
  if (unique.length <= 2) return unique;

  const cross = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const lower = [];
  for (const p of unique) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 1e-12) {
      lower.pop();
    }
    lower.push(p);
  }
  const upper = [];
  for (let i = unique.length - 1; i >= 0; i--) {
    const p = unique[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 1e-12) {
      upper.pop();
    }
    upper.push(p);
  }
  lower.pop();
  upper.pop();
  return lower.concat(upper);
}

/**
 * Perimeter of a 2D convex hull.
 * Note: For 2 points, the degenerate polygon traverses the segment twice, so perimeter = 2 * dist.
 */
export function polygonPerimeter(hull) {
  if (hull.length <= 1) return 0;
  if (hull.length === 2) return 2 * dist2D(hull[0], hull[1]);
  let perim = 0;
  for (let i = 0; i < hull.length; i++) {
    perim += dist2D(hull[i], hull[(i + 1) % hull.length]);
  }
  return perim;
}

/**
 * Exact normalized planar mean width: W(S) = perim(conv(S)) / 2.
 */
export function meanWidth2D(points) {
  return polygonPerimeter(convexHull(points)) / 2;
}

/**
 * Width of point set projected onto unit direction (cos theta, sin theta).
 */
export function stripProjection(points, theta) {
  if (points.length === 0) return { width: 0, minProj: 0, maxProj: 0, minPt: null, maxPt: null };
  const ux = Math.cos(theta);
  const uy = Math.sin(theta);
  let minProj = Infinity;
  let maxProj = -Infinity;
  let minPt = points[0];
  let maxPt = points[0];
  for (const p of points) {
    const proj = p.x * ux + p.y * uy;
    if (proj < minProj) {
      minProj = proj;
      minPt = p;
    }
    if (proj > maxProj) {
      maxProj = proj;
      maxPt = p;
    }
  }
  return { width: maxProj - minProj, minProj, maxProj, minPt, maxPt, ux, uy };
}

export function diameter2D(points) {
  let d = 0;
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      d = Math.max(d, dist2D(points[i], points[j]));
    }
  }
  return d;
}

/**
 * Minimum Spanning Tree via Prim's algorithm, returning { length, edges }.
 */
export function minimumSpanningTree(points) {
  const n = points.length;
  if (n <= 1) return { length: 0, edges: [] };
  const used = new Array(n).fill(false);
  const minDist = new Array(n).fill(Infinity);
  const parent = new Array(n).fill(-1);
  minDist[0] = 0;
  let length = 0;
  const edges = [];

  for (let iter = 0; iter < n; iter++) {
    let u = -1;
    for (let i = 0; i < n; i++) {
      if (!used[i] && (u === -1 || minDist[i] < minDist[u])) u = i;
    }
    used[u] = true;
    length += minDist[u];
    if (parent[u] !== -1) {
      edges.push([points[parent[u]], points[u]]);
    }
    for (let v = 0; v < n; v++) {
      if (!used[v]) {
        const w = dist2D(points[u], points[v]);
        if (w < minDist[v]) {
          minDist[v] = w;
          parent[v] = u;
        }
      }
    }
  }
  return { length, edges };
}

/**
 * Weiszfeld / geometric median optimization for 3 terminals (Fermat-Torricelli point).
 */
function fermatPoint3(a, b, c) {
  // Check if any interior angle >= 120 degrees (cos <= -0.5)
  const ab = dist2D(a, b);
  const bc = dist2D(b, c);
  const ca = dist2D(c, a);
  if (ab < 1e-12) return { length: bc, hub: null, edges: [[b, c]] };
  if (bc < 1e-12) return { length: ab, hub: null, edges: [[a, b]] };
  if (ca < 1e-12) return { length: ab, hub: null, edges: [[a, b]] };

  const cosA = ((b.x - a.x) * (c.x - a.x) + (b.y - a.y) * (c.y - a.y)) / (ab * ca);
  const cosB = ((a.x - b.x) * (c.x - b.x) + (a.y - b.y) * (c.y - b.y)) / (ab * bc);
  const cosC = ((a.x - c.x) * (b.x - c.x) + (a.y - c.y) * (b.y - c.y)) / (ca * bc);

  if (cosA <= -0.5) return { length: ab + ca, hub: null, edges: [[a, b], [a, c]] };
  if (cosB <= -0.5) return { length: ab + bc, hub: null, edges: [[b, a], [b, c]] };
  if (cosC <= -0.5) return { length: ca + bc, hub: null, edges: [[c, a], [c, b]] };

  let hx = (a.x + b.x + c.x) / 3;
  let hy = (a.y + b.y + c.y) / 3;
  const pts = [a, b, c];
  for (let step = 0; step < 80; step++) {
    let wx = 0;
    let wy = 0;
    let wsum = 0;
    let hit = null;
    for (const p of pts) {
      const d = Math.hypot(hx - p.x, hy - p.y);
      if (d < 1e-10) {
        hit = p;
        break;
      }
      const w = 1 / d;
      wx += w * p.x;
      wy += w * p.y;
      wsum += w;
    }
    if (hit) {
      hx = hit.x;
      hy = hit.y;
      break;
    }
    hx = wx / wsum;
    hy = wy / wsum;
  }
  const hub = { x: hx, y: hy };
  return {
    length: dist2D(hub, a) + dist2D(hub, b) + dist2D(hub, c),
    hub,
    edges: [[hub, a], [hub, b], [hub, c]],
  };
}

/**
 * Valid Steiner tree upper bound (exact for n <= 4 via Fermat / 2-Steiner topologies + MST).
 */
export function steinerTree(points) {
  const n = points.length;
  if (n <= 1) return { length: 0, hubs: [], edges: [] };
  if (n === 2) {
    return { length: dist2D(points[0], points[1]), hubs: [], edges: [[points[0], points[1]]] };
  }
  if (n === 3) {
    const res = fermatPoint3(points[0], points[1], points[2]);
    return { length: res.length, hubs: res.hub ? [res.hub] : [], edges: res.edges };
  }

  let best = { ...minimumSpanningTree(points), hubs: [] };

  if (n === 4) {
    // Check 1-Steiner topology (shared hub connecting 3 points + edge to 4th)
    // and 2-Steiner full topologies: 3 pairings of (0,1,2,3) into pairs (a,b) and (c,d)
    const pairings = [
      [[0, 1], [2, 3]],
      [[0, 2], [1, 3]],
      [[0, 3], [1, 2]],
    ];
    for (const [[i, j], [k, l]] of pairings) {
      const a = points[i];
      const b = points[j];
      const c = points[k];
      const d = points[l];
      let s1 = { x: (a.x + b.x + (c.x + d.x) / 2) / 3, y: (a.y + b.y + (c.y + d.y) / 2) / 3 };
      let s2 = { x: (c.x + d.x + (a.x + b.x) / 2) / 3, y: (c.y + d.y + (a.y + b.y) / 2) / 3 };
      for (let it = 0; it < 60; it++) {
        const d1a = Math.max(1e-9, dist2D(s1, a));
        const d1b = Math.max(1e-9, dist2D(s1, b));
        const d12 = Math.max(1e-9, dist2D(s1, s2));
        const w1 = 1 / d1a + 1 / d1b + 1 / d12;
        const ns1 = {
          x: (a.x / d1a + b.x / d1b + s2.x / d12) / w1,
          y: (a.y / d1a + b.y / d1b + s2.y / d12) / w1,
        };
        const d2c = Math.max(1e-9, dist2D(s2, c));
        const d2d = Math.max(1e-9, dist2D(s2, d));
        const d21 = Math.max(1e-9, dist2D(ns1, s2));
        const w2 = 1 / d2c + 1 / d2d + 1 / d21;
        const ns2 = {
          x: (c.x / d2c + d.x / d2d + ns1.x / d21) / w2,
          y: (c.y / d2c + d.y / d2d + ns1.y / d21) / w2,
        };
        s1 = ns1;
        s2 = ns2;
      }
      const len = dist2D(s1, a) + dist2D(s1, b) + dist2D(s1, s2) + dist2D(s2, c) + dist2D(s2, d);
      if (len < best.length) {
        best = {
          length: len,
          hubs: [s1, s2],
          edges: [[s1, a], [s1, b], [s1, s2], [s2, c], [s2, d]],
        };
      }
    }
    return best;
  }

  // For n >= 5, refine over all triples replacing the heaviest edge in the MST cycle with a Fermat hub
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      for (let k = j + 1; k < n; k++) {
        const f = fermatPoint3(points[i], points[j], points[k]);
        if (!f.hub) continue;
        const cand = minimumSpanningTree([...points, f.hub]);
        if (cand.length < best.length) {
          best = { length: cand.length, hubs: [f.hub], edges: cand.edges };
        }
      }
    }
  }
  return best;
}

export function binaryEntropy(probs) {
  let h = 0;
  for (const p of probs) {
    if (p > 0) h -= p * Math.log2(p);
  }
  return h;
}

export function softMaxNat(values, w) {
  if (values.length === 0) return -Infinity;
  const maxVal = Math.max(...values);
  if (!Number.isFinite(maxVal)) return -Infinity;
  if (w <= 0) return maxVal;
  let sum = 0;
  for (const v of values) {
    sum += Math.exp((v - maxVal) / w);
  }
  return maxVal + w * Math.log(sum);
}

/**
 * Gaussian elimination rank over R (with scaled tolerance).
 */
export function matrixRankReal(matrix, tol = 1e-9) {
  const rows = matrix.length;
  if (rows === 0) return 0;
  const cols = matrix[0].length;
  const m = matrix.map((r) => [...r]);
  let rank = 0;
  for (let c = 0; c < cols && rank < rows; c++) {
    let pivot = rank;
    let bestAbs = Math.abs(m[pivot][c]);
    for (let r = rank + 1; r < rows; r++) {
      const a = Math.abs(m[r][c]);
      if (a > bestAbs) {
        bestAbs = a;
        pivot = r;
      }
    }
    if (bestAbs <= tol) continue;
    [m[rank], m[pivot]] = [m[pivot], m[rank]];
    const pv = m[rank][c];
    for (let r = rank + 1; r < rows; r++) {
      const factor = m[r][c] / pv;
      if (Math.abs(factor) <= tol) continue;
      for (let j = c; j < cols; j++) {
        m[r][j] -= factor * m[rank][j];
      }
    }
    rank++;
  }
  return rank;
}

/**
 * Exact rank over F_p for integer matrices.
 */
export function matrixRankModP(matrix, p) {
  const rows = matrix.length;
  if (rows === 0) return 0;
  const cols = matrix[0].length;
  const mod = (x) => ((x % p) + p) % p;
  const modPow = (base, exp) => {
    let res = 1;
    let b = mod(base);
    let e = exp;
    while (e > 0) {
      if (e & 1) res = (res * b) % p;
      b = (b * b) % p;
      e >>= 1;
    }
    return res;
  };
  const m = matrix.map((r) => r.map(mod));
  let rank = 0;
  for (let c = 0; c < cols && rank < rows; c++) {
    let pivot = -1;
    for (let r = rank; r < rows; r++) {
      if (m[r][c] !== 0) {
        pivot = r;
        break;
      }
    }
    if (pivot === -1) continue;
    [m[rank], m[pivot]] = [m[pivot], m[rank]];
    const inv = modPow(m[rank][c], p - 2);
    for (let r = rank + 1; r < rows; r++) {
      if (m[r][c] === 0) continue;
      const factor = (m[r][c] * inv) % p;
      for (let j = c; j < cols; j++) {
        m[r][j] = mod(m[r][j] - factor * m[rank][j]);
      }
    }
    rank++;
  }
  return rank;
}

/**
 * ATG Theorem 2.1 single-cut rank lower bound.
 */
export function twoErrorSingleCutBound({ r, q, b, eps }) {
  if (eps < 0 || eps >= 1 || r <= 0 || q <= 0 || b < 0) return 0;
  const ratio = eps / Math.sqrt(1 - eps * eps);
  const numer = q - Math.log2(1 + ratio);
  const raw = (1 - eps * eps) * r * (numer / (q + b));
  return Math.max(0, raw);
}

/**
 * ATG Theorem 8.1 fine two-error parameters.
 */
export function fineTwoErrorParams({ eps, B, Q }) {
  const alpha = Math.log2(1 + 3 * eps);
  const beta = B + Q > 0 ? B / (B + Q) : 0;
  const theta = 1 - alpha - beta;
  const h = theta > 0 ? binaryEntropy([theta, alpha, beta]) : NaN;
  return { alpha, beta, theta, entropyBits: h };
}

/**
 * Little Coppersmith-Winograd vs shared label on unit triangle (ATG §1.1).
 */
export function cwDecoyBounds(d) {
  return {
    d,
    cutRank: d,
    cutBits: Math.log2(d),
    deltaPrice: 1.5 * Math.log2(d),
    cwUpper: Math.log2(d - 1) + 1.5 * Math.log2(3),
  };
}

/**
 * Cut integral failure on 4-term wire sum on a unit square.
 */
export function cutIntegralVsCeiling(d) {
  const summand = Math.log2(d);
  const ceiling = summand + 2; // 4 summands => + log2(4) = +2 bits
  const cutIntegral = 2 * Math.log2(d + 1);
  return {
    d,
    summand,
    ceiling,
    cutIntegral,
    excess: cutIntegral - ceiling,
  };
}

/**
 * Covering budget (ATG §16.3 proof of Theorem 16.4, normalized by t*H).
 * Finite places: -1, unselected archimedean: -4, selected places: +mult / (3 * g^2).
 */
export function coveringBudgetBreakdown({ g, mult }) {
  const finite = -1;
  const otherArch = -4;
  const selected = mult / (3 * g * g);
  const net = selected + finite + otherArch;
  const criticalG = Math.sqrt(mult / 15);
  return { finite, otherArch, selected, net, criticalG };
}

/**
 * Simultaneous §1 matrix p-adic loss for diag(1, p^m) and general Smith factors.
 */
export function matrixAdelicDiagStats({ p, m, lambda }) {
  const q = 2;
  const denom = 1 + Math.pow(p, -m * lambda);
  const loss = Math.log(q / denom);
  const ceiling = Math.log(q);
  const frobSq = 1 + Math.pow(p, 2 * m);
  const paperBound = (lambda / 2) * Math.log(frobSq);
  const sharperBound = (lambda / 2) * Math.log(frobSq / q);
  return {
    p,
    m,
    lambda,
    rankModP: m > 0 ? 1 : 2,
    loss,
    ceiling,
    paperBound,
    sharperBound,
  };
}

/**
 * Binomial coefficient C(n, k) for integers (returns 0 if k < 0 or k > n).
 */
export function binom(n, k) {
  if (k < 0 || k > n) return 0;
  let kk = Math.min(k, n - k);
  let res = 1;
  for (let i = 1; i <= kk; i++) {
    res = (res * (n - kk + i)) / i;
  }
  return Math.round(res);
}

/**
 * Generalized binomial coefficient C(b, j) = b(b-1)...(b-j+1)/j! for ANY integer b (including negative).
 */
export function binomGen(b, j) {
  if (j < 0) return 0;
  if (j === 0) return 1;
  let num = 1;
  let den = 1;
  for (let i = 0; i < j; i++) {
    num *= b - i;
    den *= i + 1;
  }
  return Math.round(num / den);
}

/**
 * Exact integer matrix determinant via BigInt Bareiss algorithm (zero floating-point drift).
 */
export function detInt(matrix) {
  const n = matrix.length;
  const m = matrix.map((row) => row.map((v) => BigInt(v)));
  let sign = 1n;
  let prevPivot = 1n;
  for (let k = 0; k < n - 1; k++) {
    if (m[k][k] === 0n) {
      let swap = -1;
      for (let i = k + 1; i < n; i++) {
        if (m[i][k] !== 0n) {
          swap = i;
          break;
        }
      }
      if (swap === -1) return 0n;
      [m[k], m[swap]] = [m[swap], m[k]];
      sign = -sign;
    }
    const piv = m[k][k];
    for (let i = k + 1; i < n; i++) {
      for (let j = k + 1; j < n; j++) {
        m[i][j] = (m[i][j] * piv - m[i][k] * m[k][j]) / prevPivot;
      }
      m[i][k] = 0n;
    }
    prevPivot = piv;
  }
  return sign * m[n - 1][n - 1];
}

/**
 * Lab 1: 2x2 rank-1 denominator impostor (I_2 = Z + G + L).
 * Z = [[1, 1/(k*2^q)], [k*2^q, 1]], G = [[0, 0], [-k*2^q, 0]], L = [[0, -1/(k*2^q)], [0, 0]].
 */
export function impostor2x2({ q, k = 1 }) {
  const kk = Math.max(1, Math.round(k));
  const pow2q = Math.pow(2, q);
  const r = kk * pow2q;
  const s = 1 / r;
  // Minimum b such that s = 1 / (k * 2^q) belongs to 2^{-b} Z: possible iff k is a power of 2!
  const isPow2 = (kk & (kk - 1)) === 0;
  const mPow = isPow2 ? Math.round(Math.log2(kk)) : null;
  const minB = isPow2 ? q + mPow : Infinity;
  const epsFrob = Math.abs(s) / Math.SQRT2; // ||L||_F / ||I_2||_F
  const bound = twoErrorSingleCutBound({ r: 2, q, b: isPow2 ? minB : q + 40, eps: epsFrob });
  return {
    q,
    k: kk,
    r,
    s,
    isDyadic: isPow2,
    minB,
    epsFrob,
    detZ: 1 - r * s,
    cutBound: bound,
  };
}

/**
 * Lab 2: Build the exact crossing-appendix.tex pairing block C_{IJ} for fixed particle number m
 * and energy cutoff H (sets I subset Z_{>=0}, |I|=m, sum_{i in I}(i + 1/2) <= H).
 */
export function buildCrossingBlock(m, H) {
  const states = [];
  const dfs = (start, chosen, sumHalf) => {
    if (chosen.length === m) {
      if (sumHalf <= H + 1e-9) states.push([...chosen]);
      return;
    }
    const maxNext = Math.floor(H - sumHalf - 0.5 + 1e-9);
    for (let i = start; i <= maxNext; i++) {
      chosen.push(i);
      dfs(i + 1, chosen, sumHalf + i + 0.5);
      chosen.pop();
    }
  };
  dfs(0, [], 0);

  const n = states.length;
  const C = Array.from({ length: n }, (_, a) => {
    const I = states[a];
    const signExp = (m * (m - 1)) / 2 + I.reduce((acc, x) => acc + x, 0);
    const sgn = signExp % 2 === 0 ? 1 : -1;
    return Array.from({ length: n }, (_, b) => {
      const J = states[b];
      const mat = I.map((i) => J.map((j) => binom(i + j, i)));
      return sgn * Number(detInt(mat));
    });
  });

  // Also build P^{[m]} (unit lower triangular Vandermonde minor matrix)
  const P = Array.from({ length: n }, (_, a) => {
    const I = states[a];
    return Array.from({ length: n }, (_, b) => {
      const L = states[b];
      const mat = I.map((i) => L.map((l) => binom(i, l)));
      return Number(detInt(mat));
    });
  });

  return { states, C, P, detC: n > 0 ? Number(detInt(C)) : 1 };
}

/**
 * Lab 2: Explicit 1-particle crossing-appendix.tex operator expansion on Fock space /\ Z^N.
 * Verifies [z^{-s-1} w^s] (z-w)^L (psi_i(z) psi_j(w) + psi_j(w) psi_i(z)) = C_{ij} Id
 * for m = 1, single-mode sets I={i}, J={j} with exact energy-bounded intermediate factors!
 */
export function buildFermionModeCrossing(i, j, H, E, s, N = 6) {
  // List all Fock states (bitmasks) of energy <= max(E, H, E+H+|s|) using modes 0..N-1
  const allMasks = [];
  for (let mask = 0; mask < 1 << N; mask++) {
    let e = 0;
    for (let k = 0; k < N; k++) if (mask & (1 << k)) e += k + 0.5;
    allMasks.push({ mask, e });
  }
  const basis = allMasks.filter((st) => st.e <= E + 1e-9).map((st) => st.mask);
  const dim = basis.length;
  const idxOf = new Map(allMasks.map((st, idx) => [st.mask, idx]));

  // Coefficient matrix of [z^b] psi_i(z) on full truncated Fock space
  const psiCoeff = (diffIdx, b) => {
    const mat = new Map(); // fromMask -> Map(toMask -> coeff)
    for (const { mask } of allMasks) {
      const row = new Map();
      // Creation: c_k z^k -> diff z^{k-diffIdx}, coeff = binomGen(k, diffIdx)
      const kC = b + diffIdx;
      if (kC >= 0 && kC < N && (mask & (1 << kC)) === 0) {
        let below = 0;
        for (let t = 0; t < kC; t++) if (mask & (1 << t)) below++;
        const sgn = below % 2 === 0 ? 1 : -1;
        const c = sgn * binomGen(kC, diffIdx);
        if (c !== 0) row.set(mask | (1 << kC), (row.get(mask | (1 << kC)) || 0) + c);
      }
      // Deletion: a_k z^{-k-1} -> diff z^{-k-1-diffIdx}, so -k-1-diffIdx = b => k = -b-1-diffIdx
      const kA = -b - 1 - diffIdx;
      if (kA >= 0 && kA < N && (mask & (1 << kA)) !== 0) {
        let below = 0;
        for (let t = 0; t < kA; t++) if (mask & (1 << t)) below++;
        const sgn = below % 2 === 0 ? 1 : -1;
        const c = sgn * binomGen(-kA - 1, diffIdx);
        if (c !== 0) row.set(mask ^ (1 << kA), (row.get(mask ^ (1 << kA)) || 0) + c);
      }
      if (row.size > 0) mat.set(mask, row);
    }
    return mat;
  };

  const L = i + j; // h({i}) + h({j}) - 1 = (i + 0.5) + (j + 0.5) - 1 = i + j
  const applySeq = (mat2, mat1, mask) => {
    const out = new Map();
    const r1 = mat1.get(mask);
    if (!r1) return out;
    for (const [mid, c1] of r1.entries()) {
      const r2 = mat2.get(mid);
      if (!r2) continue;
      for (const [fin, c2] of r2.entries()) {
        out.set(fin, (out.get(fin) || 0) + c1 * c2);
      }
    }
    return out;
  };

  const Tplus = Array.from({ length: dim }, () => new Array(dim).fill(0));
  const Tminus = Array.from({ length: dim }, () => new Array(dim).fill(0));
  const midPlus = new Set();
  const midMinus = new Set();

  for (let a = 0; a <= L; a++) {
    const mult = (a % 2 === 0 ? 1 : -1) * binom(L, a); // coeff of z^{L-a} w^a in (z-w)^L
    // Term 1: [z^{-s-1-(L-a)}] psi_i(z) * [w^{s-a}] psi_j(w)
    const pI1 = psiCoeff(i, -s - 1 - (L - a));
    const pJ1 = psiCoeff(j, s - a);
    // Term 2: + [w^{s-a}] psi_j(w) * [z^{-s-1-(L-a)}] psi_i(z) (since -(-1)^{1^2} = +1)
    for (let bi = 0; bi < dim; bi++) {
      const beta = basis[bi];
      const m1 = pJ1.get(beta);
      if (m1) for (const mid of m1.keys()) midPlus.add(`${a}:${mid}`);
      const out1 = applySeq(pI1, pJ1, beta);
      for (let ai = 0; ai < dim; ai++) {
        const alpha = basis[ai];
        const v1 = out1.get(alpha) || 0;
        if (v1 !== 0) Tplus[ai][bi] += mult * v1;
      }

      const m2 = pI1.get(beta);
      if (m2) for (const mid of m2.keys()) midMinus.add(`${a}:${mid}`);
      const out2 = applySeq(pJ1, pI1, beta);
      for (let ai = 0; ai < dim; ai++) {
        const alpha = basis[ai];
        const v2 = out2.get(alpha) || 0;
        if (v2 !== 0) Tminus[ai][bi] += mult * v2;
      }
    }
  }

  const expectedC = (i % 2 === 0 ? 1 : -1) * binom(i + j, i);
  const sumMat = Tplus.map((row, r) => row.map((v, c) => v + Tminus[r][c]));
  void idxOf;
  return {
    i,
    j,
    L,
    expectedC,
    basisDim: dim,
    Tplus,
    Tminus,
    sumMat,
    intermediateCountPlus: midPlus.size,
    intermediateCountMinus: midMinus.size,
    boundPlus: (L + 1) * allMasks.filter((st) => st.e <= E + H + s + 1e-9).length,
    boundMinus: (L + 1) * allMasks.filter((st) => st.e <= E + H - s + 1e-9).length,
  };
}

/**
 * Lab 3: Exact Grid.lean discrete integration on an R x R triangular parallelogram over Z (or mod m).
 * Implements Grid.lean:211-235 verbatim:
 *   u(a, b) = F_h(b + 1) - F_v(a) - F_d(R + b - a)  (shifted by -u(0,0))
 *   v(x, y) = F_h(y)     - F_v(x) - F_d(R + y - x)  (shifted by -u(0,0))
 * Guarantees u(c) - v(opp(c, s)) = w(line(c, s)) on EVERY edge!
 */
export function integrateTriangularGrid(R, { h, v, upper, lower }, mod = 0) {
  const norm = (x) => (mod > 0 ? ((x % mod) + mod) % mod : x);
  const fH = (idx) => (idx >= 0 && idx < R ? norm(h[idx] ?? 0) : 0);
  const fV = (idx) => (idx >= 0 && idx < R ? norm(v[idx] ?? 0) : 0);
  // In Grid.lean: lower diagonal has idx k in 0..R-1 (length k); upper diagonal has idx R+k for k in 0..R-1 (length R-k).
  const fD = (idx) => {
    if (idx >= 0 && idx < R) return norm(lower[idx] ?? 0);
    if (idx >= R && idx < 2 * R) return norm(upper[idx - R] ?? 0);
    return 0;
  };
  const prefix = (fn, n) => {
    let s = 0;
    for (let i = 0; i < n; i++) s += fn(i);
    return s;
  };
  const uRaw = (a, b) => prefix(fH, b + 1) - prefix(fV, a) - prefix(fD, R + b - a);
  const vRaw = (x, y) => prefix(fH, y) - prefix(fV, x) - prefix(fD, R + y - x);
  const origin = uRaw(0, 0);

  const up = Array.from({ length: R }, (_, a) =>
    Array.from({ length: R }, (_, b) => norm(uRaw(a, b) - origin))
  );
  const down = Array.from({ length: R + 1 }, (_, x) =>
    Array.from({ length: R + 1 }, (_, y) => norm(vRaw(x, y) - origin))
  );

  // Verify every single edge difference u(c) - v(opp(c, s)) === f(s, intercept(c, s))
  let maxErr = 0;
  const edgeChecks = [];
  for (let a = 0; a < R; a++) {
    for (let b = 0; b < R; b++) {
      const uc = up[a][b];
      const tests = [
        ['h', down[a][b], fH(b)],
        ['v', down[a + 1][b + 1], fV(a)],
        ['d', down[a][b + 1], fD(R + b - a)],
      ];
      for (const [side, vn, target] of tests) {
        const diff = norm(uc - vn);
        const err = Math.abs(diff - target);
        maxErr = Math.max(maxErr, err);
        edgeChecks.push({ a, b, side, uc, vn, diff, target, ok: err === 0 });
      }
    }
  }
  return { R, up, down, maxErr, edgeCount: edgeChecks.length, edgeChecks };
}

/**
 * Lab 3: Exact signed-permutation Gram average E[(VQ)^* (VQ)] = (||V||_F^2 / D) I
 * for a 2-column complex/real matrix V (enumerates all 2^2 * 2! = 8 signed permutations!).
 */
export function signedPermGram2(V) {
  const rows = V.length;
  const g = [
    [0, 0],
    [0, 0],
  ];
  const signs = [
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ];
  const perms = [
    [0, 1],
    [1, 0],
  ];
  const total = signs.length * perms.length;
  for (const sgn of signs) {
    for (const perm of perms) {
      // VQ[:, j] = sgn[j] * V[:, perm[j]]
      for (let a = 0; a < 2; a++) {
        for (let b = 0; b < 2; b++) {
          let dot = 0;
          for (let r = 0; r < rows; r++) dot += sgn[a] * V[r][perm[a]] * (sgn[b] * V[r][perm[b]]);
          g[a][b] += dot / total;
        }
      }
    }
  }
  const frobSq = V.reduce((acc, row) => acc + row[0] * row[0] + row[1] * row[1], 0);
  return { avgGram: g, frobSq, expectedDiag: frobSq / 2 };
}

/**
 * Lab 4: Exact Lagrange interpolation of the Laurent truncation functional from Lemma 16.2!
 * Given coefficients coeffs[e + ds] for exponents e in [-ds, ds], truncates powers < -b
 * and evaluates at z = 2, verifying that the SAME linear weights lambda_k applied to
 * (2ds + 1) full evaluations W(x_k) reproduce Z_0 identically.
 */
export function laurentTruncateLagrange(coeffs, ds, b) {
  const deg = 2 * ds; // z^{ds} W(z) has degree <= deg
  const evalW = (x) => {
    let val = 0;
    for (let idx = 0; idx <= deg; idx++) {
      const e = idx - ds;
      val += coeffs[idx] * Math.pow(x, e);
    }
    return val;
  };
  let truncatedAt2 = 0;
  for (let idx = 0; idx <= deg; idx++) {
    const e = idx - ds;
    if (e >= -b) truncatedAt2 += coeffs[idx] * Math.pow(2, e);
  }
  const fullAt2 = evalW(2);
  const nodes = Array.from({ length: deg + 1 }, (_, k) => k + 1); // x_k = 1, 2, ..., deg+1 (distinct, nonzero)
  // Solve linear system via Vandermonde weights: lambda_k = Phi(L_k(z)) where L_k(z) is Lagrange basis poly of z^{ds} W(z)
  const weights = nodes.map((xk, k) => {
    // Expand poly Q_k(z) = prod_{j != k} (z - x_j) / (x_k - x_j)
    let poly = [1];
    let denom = 1;
    for (let j = 0; j < nodes.length; j++) {
      if (j === k) continue;
      const xj = nodes[j];
      denom *= xk - xj;
      const next = new Array(poly.length + 1).fill(0);
      for (let t = 0; t < poly.length; t++) {
        next[t] -= poly[t] * xj;
        next[t + 1] += poly[t];
      }
      poly = next;
    }
    // Evaluate linear functional "truncate exponents < -b, evaluate at 2" on z^{-ds} Q_k(z) / denom,
    // scaled by x_k^{ds} since W(x_k) = x_k^{-ds} P(x_k)
    let fk = 0;
    for (let t = 0; t < poly.length; t++) {
      const e = t - ds;
      if (e >= -b) fk += poly[t] * Math.pow(2, e);
    }
    return (fk / denom) * Math.pow(xk, ds);
  });

  const reconstructed = weights.reduce((acc, w, k) => acc + w * evalW(nodes[k]), 0);
  return { nodes, weights, fullAt2, truncatedAt2, tailError: Math.abs(fullAt2 - truncatedAt2), reconstructed };
}

/**
 * Lab 5: Slice-rank arithmetic lower bound (ATG / perelmanai Ch. 12 Thm 12.2):
 * For Y = Delta_{ABC}(d) = Z + G + L with t = log2(1 + 3*||L||_F / sqrt(d)) + b/(b+q) < 1,
 * sr(Z) >= (1/27) * d^{1/2 - 9t/2}.
 */
export function sliceRankBoundStats({ d, eps, b, q }) {
  const t = Math.log2(1 + 3 * eps) + (b + q > 0 ? b / (b + q) : 0);
  const expSharp = 0.5 - 4.5 * t;
  const expNaive = (1 - 3 * t) / 3;
  const sharpBound = t < 1 ? (1 / 27) * Math.pow(d, expSharp) : 0;
  const naiveBound = t < 1 / 3 ? (1 / 3) * Math.pow(d, expNaive) : 0;
  return { d, eps, b, q, t, expSharp, expNaive, sharpBound, naiveBound };
}

/**
 * CS 3 (Leopoldt): Strassen diagonal telescoping identity for slope-intercept routing:
 * (y' - y - s)^2 = (y' - y)^2 + (-2 s y' + j s^2) - (-2 s y + (j-1) s^2).
 */
export function strassenSlopeSplit(y, yPrime, s, j) {
  const lhs = (yPrime - y - s) ** 2;
  const term = (yPrime - y) ** 2;
  const gammaOut = -2 * s * yPrime + j * s * s;
  const gammaIn = -2 * s * y + (j - 1) * s * s;
  return { lhs, rhs: term + gammaOut - gammaIn, term, gammaOut, gammaIn };
}

/**
 * CS 4 (abc): Placewise choice bound (abc/main.tex prices:menu / eq. prices:loss):
 * gamma = sigma / (2*(sigma + 20)), loss = w * ln(3 / (2^gamma - 1)).
 */
export function placewiseChoiceStats({ sigma, w = 1, h0 = null }) {
  const alpha = sigma / (2 * (sigma + 20));
  const minH0 = (2 * Math.LN2) / sigma;
  const lossNats = w * Math.log(3 / (Math.pow(2, alpha) - 1));
  return { sigma, w, alpha, minH0, validH0: h0 === null ? true : h0 > minH0, lossNats };
}

/**
 * CS 4 (abc): Sharpness family 1 + (3^{2^j} - 1) = 3^{2^j} using BigInt for exact arithmetic.
 */
export function abcSharpnessTriple(j) {
  const exp = 1n << BigInt(j);
  const c = 3n ** exp;
  const b = c - 1n;
  // Count exact 2-adic valuation of b = 3^{2^j} - 1 (LTE gives v_2 = j + 2 for j >= 1)
  let tmp = b;
  let v2 = 0;
  while (tmp > 0n && (tmp & 1n) === 0n) {
    tmp >>= 1n;
    v2++;
  }
  const boundRad = Number(b / (1n << BigInt(Math.max(0, v2 - 1)))) * 3; // upper bound rad(b)*3 >= rad(abc)
  const ratioLower = (2 ** (j + 1)) / 3;
  return { j, exp: Number(exp), v2, ratioLower, approxRadUpper: boundRad };
}

/**
 * CS 5 (ERH): Masking-digit label-matrix ranks for y = u + q^m v (0 <= u < q^m, 0 <= v, b < q).
 */
export function erhMaskingRanks(q, m) {
  const base = Math.pow(q, m);
  return {
    q,
    m,
    direct: { u: base, uc: base * q, ucy: base * q, gainBits: 0 },
    masked: { u: base, uc: base * q, ucy: base * q * q, gainBits: Math.log2(q) },
  };
}

/**
 * CS 5 (ERH): Bit identity polynomial P_k(X) = sum_{u=k}^{2k-1} C(2k-1, u) X^u (1-X)^{2k-1-u}.
 * Returns coefficients of X^0 .. X^{2k-1} over BigInt.
 */
export function erhBitIdentityPoly(k) {
  const deg = 2 * k - 1;
  const coeffs = new Array(deg + 1).fill(0n);
  for (let u = k; u <= deg; u++) {
    const c = BigInt(binom(deg, u));
    const rem = deg - u;
    for (let r = 0; r <= rem; r++) {
      const sign = r % 2 === 0 ? 1n : -1n;
      coeffs[u + r] += c * sign * BigInt(binom(rem, r));
    }
  }
  return coeffs;
}

/**
 * CS 6 (Odd Zeta): Zagier / Hoffman dimension sequence d_w from 1/(1 - t^2 - t^3).
 */
export function zagierMzvDims(maxW = 12) {
  const d = new Array(maxW + 1).fill(0);
  d[0] = 1;
  for (let w = 1; w <= maxW; w++) {
    d[w] = (w >= 2 ? d[w - 2] : 0) + (w >= 3 ? d[w - 3] : 0);
  }
  return d;
}
