// Erdos #963: search for large sets of positive integers with no k+1 dissociated elements.
// node diss.js check k a,b,c...      -> does the set contain k+1 dissociated elements?
// node diss.js search k M seconds    -> hill climbing inside [1..M]; optional: start interval length, depth of removals
// D(B) = set of |signed sums| of B (coefficients -1,0,1). x extends B iff x not in D(B).
'use strict'; require('os').setPriority(19);
const [,, mode, kS, ...rest] = process.argv;
const k = +kS;
// Is there a dissociated subset of size `need` inside arr that extends the current one?
function mk(maxEl) {
  const W = maxEl * (k + 1) + 1;
  const lev = Array.from({length: k + 2}, () => new Uint8Array(W));
  const found = [];
  function extend(d, src, dst, x, sum) {
    dst.fill(0);
    for (let v = 0; v <= sum; v++) if (src[v]) { dst[v] = 1; dst[v + x] = 1; dst[Math.abs(v - x)] = 1; }
  }
  // looks for `need` more elements from arr[i..]; returns true if found
  function rec(arr, i, depth, need, sum) {
    if (need === 0) return true;
    const src = lev[depth], dst = lev[depth + 1];
    for (let j = i; j <= arr.length - need; j++) {
      const x = arr[j];
      if (src[x]) continue;
      found[depth] = x;
      if (need === 1) return true;
      extend(depth, src, dst, x, sum);
      if (rec(arr, j + 1, depth + 1, need - 1, sum + x)) return true;
    }
    return false;
  }
  return {
    has(arr) { lev[0].fill(0); lev[0][0] = 1; return rec(arr, 0, 0, k + 1, 0); },
    hasWith(arr, x) { // a dissociated (k+1)-set using x
      const root = lev[0]; root.fill(0); root[0] = 1; root[x] = 1; found[0] = x;
      // shift: treat x as already placed, depth 0 holds {x}
      const f = rec(arr.filter(y => y !== x), 0, 0, k, x); return f;
    },
    found
  };
}
if (mode === 'check') {
  const a = rest[0].split(',').map(Number).sort((x, y) => y - x);
  const t = mk(a[0]);
  console.log('n=' + a.length, t.has(a) ? 'CONTAINS ' + t.found.slice(0, k + 1) : 'NONE');
} else if (mode === 'search') {
  const M = +rest[0], T = +rest[1] * 1000, t = mk(M), t0 = Date.now();
  const rnd = n => Math.floor(Math.random() * n);
  let best = 0;
  while (Date.now() - t0 < T) {
    // start from an initial interval, add random extra elements; then swap moves
    let m = rest[2] ? +rest[2] : Math.max(3, Math.floor(M * (0.4 + 0.4 * Math.random())));
    let A = Array.from({length: m}, (_, i) => m - i);
    while (t.has(A)) A = A.slice(1);
    let stall = 0;
    while (stall < 40 && Date.now() - t0 < T) {
      const out = []; for (let x = 1; x <= M; x++) if (!A.includes(x)) out.push(x);
      let grew = false;
      for (let i = out.length - 1; i > 0; i--) { const j = rnd(i + 1); [out[i], out[j]] = [out[j], out[i]]; }
      for (const x of out) if (!t.hasWith(A, x)) { A.push(x); A.sort((p, q) => q - p); grew = true; }
      if (A.length > best) { best = A.length; console.log(best, ((Date.now() - t0) / 1000).toFixed(0) + 's', A.slice().sort((p, q) => p - q).join(',')); }
      stall = grew ? 0 : stall + 1;
      const r = 1 + rnd(3); for (let i = 0; i < r; i++) A.splice(rnd(Math.min(A.length, rest[3] ? +rest[3] : 14)), 1);
    }
  }
  console.log('best', best);
}
