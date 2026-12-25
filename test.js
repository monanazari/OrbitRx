const compare = require('./compare');
const assert = require('node:assert/strict');
for (const [flight, ground, expected] of [[90,94,4],[90,90,0],[90,88,-2],[0,100,100],[100,0,-100]]) {
  assert.equal(compare(flight, ground), expected);
}

const observations = require('./observations');
assert.equal(Object.keys(observations).length, 4);
for (const rows of Object.values(observations)) {
  assert.deepEqual(rows.map(row => row[0]), [13, 353, 596, 880]);
  assert(rows.every(row => row.length === 5 && row.every(Number.isFinite)));
}
assert.deepEqual(observations['Acyclovir tablet'][0], [13, 104.7, 107.2, 0.06, 0.31]);
assert.deepEqual(observations['Ciprofloxacin tablet'][3], [880, 84.4, 90.9, 0.49, 0.3]);

const relativeToDay13 = require('./reference');
for (const series of Object.values(observations)) {
  const derived = relativeToDay13(series);
  assert.deepEqual(derived[0], [13, 100, 100]);
  assert(derived.flatMap(row => row.slice(1)).every(v => v >= 80 && v <= 110));
}
assert.equal(relativeToDay13(observations['Acyclovir tablet'])[3][2].toFixed(1), '93.4');
assert.throws(() => relativeToDay13([[13, 0, 100]]), RangeError);
