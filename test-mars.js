const assert = require('node:assert/strict');
const Mars = require('./mars-model');
const base = Mars.baseline();
const trace = Mars.run(base);
assert.equal(trace.length, 1096);
assert.equal(trace[0], 100);
assert(Math.abs(trace.at(-1) - 100 * Math.exp(-0.000078 * 1095)) < 1e-9);
for (const delta of [{temp:30}, {rh:80}, {dose:1}, {pack:'Pouch'}]) {
  const scenario = Mars.baseline();
  Object.assign(scenario[1], delta);
  const values = Mars.run(scenario);
  assert.deepEqual(values.slice(0,211), trace.slice(0,211));
  assert(values[211] < trace[211]);
  assert(values.every((v,i) => v > 0 && (!i || v <= values[i-1])));
}
assert.equal(Mars.rate({...base[0], rh:0}), Mars.rate({...base[0], rh:0, pack:'Pouch'}));
assert.throws(() => Mars.rate({...base[0], dose:-1}), RangeError);
assert.throws(() => Mars.run([]), RangeError);
