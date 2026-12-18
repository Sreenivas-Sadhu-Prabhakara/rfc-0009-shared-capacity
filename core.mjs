// Original teaching model. The round-robin policy is not specified by RFC 9.
export function allocate(demands, other = 0) {
  if (!Array.isArray(demands) || demands.length < 1 || demands.length > 4)
    throw new RangeError('Choose one to four local hosts.');
  if (!demands.every(n => Number.isInteger(n) && n >= 0 && n <= 255))
    throw new RangeError('Each demand must be a whole number from 0 to 255.');
  if (!Number.isInteger(other) || other < 0 || other > 64)
    throw new RangeError('Other active links must be a whole number from 0 to 64.');
  const budget = 64 - other;
  const granted = demands.map(() => 0), turns = [];
  let available = budget;
  while (available && granted.some((n, i) => n < demands[i])) {
    for (let i = 0; i < demands.length && available; i++) {
      if (granted[i] < demands[i]) {
        granted[i]++; available--; turns.push(i + 1);
      }
    }
  }
  const requested = demands.reduce((a, b) => a + b, 0);
  const allocated = granted.reduce((a, b) => a + b, 0);
  return {budget, other, requested, allocated, available,
    waiting: requested - allocated, fits: requested <= budget, turns,
    hosts: demands.map((demand, i) => ({host: i + 1, demand, granted: granted[i], waiting: demand - granted[i]}))};
}

export function report(result) {
  return ['Shared Capacity Planner — original educational model inspired by RFC 9',
    '64 total slots; 256 logical numbers per host pair; control number 0 is reserved.',
    `Other active/control allowance (user assumption): ${result.other}`,
    `Application demand: ${result.requested}; allocated: ${result.allocated}; waiting: ${result.waiting}; unused: ${result.available}`,
    ...result.hosts.map(h => `Host ${h.host}: requested ${h.demand}, allocated ${h.granted}, waiting ${h.waiting}`),
    'Model policy: one slot per host per round; earlier displayed hosts win incomplete-round ties.',
    'No bandwidth or protocol-performance prediction. Official status UNKNOWN, Legacy.',
    'Source: https://www.rfc-editor.org/rfc/rfc9.pdf#page=5'].join('\n');
}
