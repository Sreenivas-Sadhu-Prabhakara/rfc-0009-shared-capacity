import test from 'node:test';
import assert from 'node:assert/strict';
import {allocate, report} from '../core.mjs';

test('the shared ceiling applies across four hosts, not to each host separately', () => {
  const r = allocate([24, 24, 24, 24], 4);
  assert.equal(r.requested, 96); assert.equal(r.allocated, 60);
  assert.deepEqual(r.hosts.map(h => h.granted), [15, 15, 15, 15]);
  assert.equal(r.waiting, 36); assert.equal(r.fits, false);
});
test('unused share moves to hosts that still have demand', () => {
  assert.deepEqual(allocate([1, 30, 30], 4).hosts.map(h => h.granted), [1, 30, 29]);
});
test('logical ID capacity is not simultaneous capacity', () => {
  const r = allocate([255]); assert.equal(r.allocated, 64); assert.equal(r.waiting, 191);
});
test('exact limit and one-over-limit', () => {
  assert.equal(allocate([32, 32]).fits, true);
  assert.equal(allocate([32, 33]).waiting, 1);
});
test('zero demand preserves unused capacity', () => {
  const r = allocate([0, 0], 7); assert.equal(r.available, 57);
  assert.deepEqual(r.turns, []); assert.equal(r.fits, true);
});
test('full allowance leaves no application capacity', () => {
  assert.deepEqual(allocate([4, 5], 64).hosts.map(h => h.granted), [0, 0]);
});
test('allocation order and tie-break are deterministic', () => {
  const r = allocate([8, 8, 8, 8], 59);
  assert.deepEqual(r.turns, [1, 2, 3, 4, 1]);
  assert.deepEqual(r.hosts.map(h => h.granted), [2, 1, 1, 1]);
});
test('reject invalid host count, fractional, nonfinite and coercible inputs', () => {
  for (const d of [[], [1,2,3,4,5], null, [256], [-1], [0.5], [NaN], [Infinity], ['3']])
    assert.throws(() => allocate(d), RangeError);
  for (const n of [-1, 65, 1.1, NaN, '0']) assert.throws(() => allocate([1], n), RangeError);
});
test('bounded allocations conserve budget without changing the caller input', () => {
  for (let other = 0; other <= 64; other++) {
    const input = Object.freeze([0, 1, 17, 255]), r = allocate(input, other);
    assert.equal(r.allocated + r.available + other, 64);
    assert.equal(r.allocated + r.waiting, r.requested);
    for (const h of r.hosts) assert.ok(h.granted >= 0 && h.granted <= h.demand);
  }
});
test('export preserves the assumption and result', () => {
  const s = report(allocate([20, 20, 20, 20], 4));
  assert.match(s, /allowance \(user assumption\): 4/);
  assert.match(s, /waiting: 20/); assert.match(s, /not|No bandwidth/);
});
