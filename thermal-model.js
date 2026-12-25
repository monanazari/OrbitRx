// Temperature-only research model. Rate units: day^-1.
const Thermal = (() => {
  const R = 8.314472;
  function rate(model, t) {
    if (!Number.isFinite(t) || t < 5 || t > 80) throw new RangeError('Outside UI domain');
    return Math.exp(model.lnA - 1000*model.ea/(R*(t+273.15)));
  }
  function constrained(model) {
    const ea = 116.3;
    const offsets = model.checks.map(r => Math.log(r.observed) + 1000*ea/(R*(r.temp+273.15)));
    return {ea, lnA:offsets.reduce((a,b)=>a+b)/offsets.length};
  }
  function run(model, temperatures) {
    if (temperatures.length !== 3) throw new RangeError('Three phases required');
    const trace = [100];
    temperatures.forEach((t,i)=>{
      const factor = Math.exp(-rate(model,t));
      for (let d=0; d<[210,675,210][i]; d++) trace.push(trace.at(-1)*factor);
    });
    return trace;
  }
  return {rate, constrained, run};
})();
if (typeof module !== 'undefined') module.exports = Thermal;
