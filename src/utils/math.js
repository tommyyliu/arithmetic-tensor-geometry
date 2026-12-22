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
