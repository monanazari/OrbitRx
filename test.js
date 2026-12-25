const compare = require('./compare');
const assert = require('node:assert/strict');
for (const [flight, ground, expected] of [[90,94,4],[90,90,0],[90,88,-2],[0,100,100],[100,0,-100]]) {
  assert.equal(compare(flight, ground), expected);
}
