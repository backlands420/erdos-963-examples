# Checks from the definition that a set of positive integers has no k+1 elements with all subset sums distinct.
# Subset sums are kept as a bitmask: B + {x} has distinct subset sums iff S & (S << x) == 0.
# python check.py            -> the 45-element sets, dimension 6 (seconds)
# python check.py 7          -> the 85-element set, dimension 7 (about 9 minutes)
import sys, time

def interval(n): return list(range(1, n + 1))

DIM6 = [
    interval(39) + [41, 42, 43, 44, 46, 47],
    interval(40) + [44, 45, 46, 49, 51],
    interval(38) + [40, 41, 42, 45, 47, 48, 51],
    interval(40) + [42, 47, 48, 51, 53],
    interval(40) + [45, 46, 48, 49, 51],
    interval(37) + [39, 40, 42, 43, 45, 46, 48, 51],
]
DIM7 = [interval(77) + [79, 80, 81, 82, 83, 91, 93, 101]]

def check(A, k):
    A = sorted(A)
    assert len(set(A)) == len(A) and A[0] > 0
    counts = [0] * (k + 2)
    def rec(i, S, d):
        for j in range(i, len(A)):
            T = S << A[j]
            if S & T: continue
            counts[d + 1] += 1
            if d == k: return False
            if not rec(j + 1, S | T, d + 1): return False
        return True
    t = time.time()
    ok = rec(0, 1, 0)
    print('n=%d max=%d' % (len(A), A[-1]), 'OK: no %d-subset with distinct sums' % (k + 1) if ok else 'FAILS',
          '| dissociated subsets of size 1..%d:' % (k + 1), counts[1:], '| %.0f s' % (time.time() - t), flush=True)
    return ok

# controls: {1..43} passes and {1..44} fails for k = 6
assert check(interval(43), 6)
assert not check(interval(44), 6)
if len(sys.argv) > 1 and sys.argv[1] == '7':
    assert all(check(A, 7) for A in DIM7)
else:
    assert all(check(A, 6) for A in DIM6)
print('all checks passed')
