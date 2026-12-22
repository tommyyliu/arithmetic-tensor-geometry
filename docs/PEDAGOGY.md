# Pedagogical Design & Progression of Ideas

This document explains why we restructured the earlier single-page explainer into a four-view, progression-driven interactive guide, and lists the specific "slop tendencies" and pedagogical friction points it eliminates.

## 1. Guiding Question

Rather than presenting a 10-section reference dump from the outset, the entire explainer follows one escalating question:

> **How do you prove a tensor isn't secretly simple—even approximately, modulo powers of 2, and across all places of a number field?**

## 2. Four-View Architecture

| View | Role in Progression | What Moves Here & Why |
| --- | --- | --- |
| **1. Geometry (`#guide`)** | Concrete game $\to$ forced geometry $\to$ mean width | Starts with shared bits vs. wires on 3 points, demonstrates cut-rank failure via little Coppersmith–Winograd (`ATG §1.1`), shows crossing rigidity forcing $\ell^2$/CAT(0), and embeds the *optional* free-fermion / diagonalisation drawers right where the reader asks *how*. |
| **2. Arithmetic (`#transfer`)** | 5-rung escalation $\to$ two errors $\to$ transfer $\to$ adelic | Introduces the 5-rung ladder and scalar-tensor dictionary *after* Rungs 1–2 are intuitive. Fixes the missing `s = rank(I_r - E_0)` definition in `ATG §2`, clarifies base-2 vs. natural-log unit shift in `Adelic`, and maps the `g^{-4}` threshold and `p`-adic depth curve. |
| **3. Audit (`#audit`)** | Proof dependency DAG, Lean scope, live checks | Defines verification grades **above** the interactive DAG (fixing forward-reference confusion). Links every `C1`–`C18` pill directly to executable code and live computed results in `checks/`. |
| **4. Reference (`#reference`)** | Symbol clashes, glossary, outside reading, open questions | Disambiguates overloaded letters ($\Delta, q, D, h, g, k, \log, W/w, \delta/d, F/\varphi, H/M$), links glossary terms back to their first appearance, and provides tailored **Outside Reading** notes for broader technical audiences. |

## 3. Specific Anti-Slop Improvements

1. **No repeated horizontal-bar template:** Replace identical slider+bar cards with problem-native diagrams:
   - Interactive draggable 2D polygon + rotating strip + Steiner hub (`#guide` hero)
   - Cut-rank vs. spectral-price crossover plot (`d >= 25`) for little Coppersmith–Winograd
   - Interactive crossing-wires & dual parallelogram ball visualizer for $\ell^2$ rigidity
   - Multi-curve comparison (`log2 d`, ceiling `log2 d + 2`, cut integral `2 log2(d + 1)`) showing *why* cut integrals overshoot
   - Feasible-region / tradeoff plotter for Theorem 2.1 & Theorem 8.1
   - 2D `(g, rho*Q)` phase boundary diagram (`g < 1/sqrt(15)`) for Archimedean covering budgets
   - Scale-curve plot ($\lambda \mapsto$ loss at $p$) for $p$-adic divisibility depth vs. $\operatorname{rank}\bmod p$
2. **No orphaned numbers or broken symbol scope:** Every check badge (`C1`–`C18`) is generated from one JSON manifest produced by `npm run checks`—eliminating count drift (`48` vs. `53`).
3. **Outside-reading isolation:** Digressions like the non-Euclidean tripod bound for matrix multiplication ($\omega = 9/4$) and advanced prerequisites (Strassen spectra, CAT(0) spaces, Banaszczyk transference, free fermions) live in dedicated expandable notes rather than interrupting core proofs.
