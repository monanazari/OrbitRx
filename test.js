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
