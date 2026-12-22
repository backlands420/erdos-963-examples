# Erdős #963: 45 integers without 7 dissociated elements, 85 without 8

f(n) is the largest k such that every n reals contain k elements with all subset sums distinct. Erdős asked whether f(n) >= floor(log2 n). This repository gives explicit sets showing f(n) <= 6 for n <= 91 and f(n) <= 7 for n <= 171, a little beyond what intervals give (87 and 167). Partial result: the question stays open, and these examples do not contradict it.

See `RESEARCH.md` for claims, method, checks and limits.

- `check.py`: verifies the sets from the definition (Python, no dependencies)
- `second_check.js`: independent check by a separate model run (Node.js)
- `search.js`: the heuristic search (Node.js, no dependencies)
- `log_*.txt`: outputs

Author handle: backlands420.
