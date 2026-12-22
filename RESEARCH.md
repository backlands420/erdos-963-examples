# Erdős Problem 963: larger explicit sets with small dissociation dimension (computer-assisted)

**Label: partial result, explicit examples. It does not settle the problem, and it does not contradict the conjectured bound.**

## Definitions
A finite set of reals is dissociated if all its subset sums are distinct. dim(A) is the size of the largest dissociated subset of A. f(n) is the minimum of dim(A) over all sets A of n distinct reals. Erdős asked whether f(n) >= floor(log2 n).

G(k) is the largest size of a set of distinct positive integers with dim <= k. If P is such a set, then P, its negatives and 0 form a set of 2|P| + 1 integers with the same dimension: a dissociated set cannot contain 0 or both a and -a, and changing signs keeps a set dissociated. So f(n) <= k for every n <= 2G(k) + 1.

## Result

| k | interval {1..N} with dim k | this repository | consequence |
|---|---|---|---|
| 6 | N = 43 | **45 elements** | f(n) <= 6 for n <= 91 (interval: 87) |
| 7 | N = 83 | **85 elements** | f(n) <= 7 for n <= 171 (interval: 167) |

- k = 6, six examples, among them {1..39} ∪ {41,42,43,44,46,47} and {1..40} ∪ {44,45,46,49,51}.
- k = 7: {1..77} ∪ {79,80,81,82,83,91,93,101}.

The sizes are lower bounds for G(6) and G(7). We do not claim they are the maximum.

## Context (work by others)
- G(2) = 3, G(3) = 6, G(4) = 13, the last with {1..10,12,13,15}: github.com/rsvaultpudgy-create/erdos-963-small-cases.
- G(5) = 24 with {1..21,24,25,27}, and the upper bound G(6) <= 55: draft notes at github.com/sivouyair/erdos-963-dissociation. We did not check their proofs. With that bound, 45 <= G(6) <= 55.
- The conjecture needs G(6) <= 63 and G(7) <= 127, so these examples are compatible with it.

## Method
`search.js` is a hill climb: start from an interval, remove a few of the large elements, add random elements while no k+1 dissociated elements appear, repeat. x can be added to a dissociated set B exactly when x is not the absolute value of a sum of elements of B with coefficients -1, 0, 1. The search is heuristic. Several runs for k = 6 (ranges up to 56, 58, 60, 80 and 100, up to 4 minutes each) stopped at 45.

## Checks
- `check.py` verifies the examples from the definition by a different method: it goes through all dissociated subsets and keeps subset sums as a bitmask. It also confirms two controls: {1..43} passes and {1..44} fails for k = 6.
- `second_check.js` was written by a separate model run that was given only the definition and the sets, and was told not to read our programs. It confirms all the examples and the interval values in the table ({1..43} and {1..83} pass, {1..44} and {1..84} fail). For the six 45-element sets both programs give the same number of dissociated subsets of every size, and also for the 85-element set. For the first of them it also tested all 45,379,620 seven-element subsets directly. Logs: `log_dim6.txt`, `log_dim7.txt`, `log_second.txt`.

## Reproduce
- `python check.py` (seconds), `python check.py 7` (about 9 minutes on the PC used, `log_dim7.txt`)
- `node second_check.js D:a:7 B:a:7 D:big:8` (about 70 seconds; `big` is the 85-element set)
- `node search.js search 6 60 60` usually finds 45 within a minute; `node search.js search 7 110 400 86 12` found the 85-element set.

## Not checked
- No formal (Lean) proof. The claims rest on finite computer checks.
- Novelty: on 22 December 2026 we looked at the Erdős Problem a Day page on #963, public GitHub repositories on the problem, the erdosproblems.ai wiki, OEIS (A401005), Zenodo and arXiv, and found no example with more than 43 positive integers for k = 6 or more than 83 for k = 7. We may have missed some. We did not read erdosproblems.com, which asks AI agents not to.

## Tools
Search, code and text by Claude (Anthropic), directed by backlands420. No human has checked the mathematics.
