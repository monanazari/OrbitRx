// Illustrative coefficients only. No fitted drug or mission parameters.
const Mars = (() => {
  const phases = ['Outbound', 'Surface', 'Return'];
  const durations = [210, 675, 210];
  const barriers = {Blister: 0.2, Bottle: 0.5, Pouch: 0.8};
  const baseline = () => phases.map(() => ({temp: 20, rh: 40, dose: 0.2, pack: 'Bottle'}));

  function rate({temp, rh, dose, pack}) {
    if (![temp, rh, dose].every(Number.isFinite) || temp < 5 || temp > 40 ||
        rh < 0 || rh > 100 || dose < 0 || dose > 2 || !Object.hasOwn(barriers, pack)) {
      throw new RangeError('Outside the scenario domain');
    }
    const thermal = 0.00006 * 2 ** ((temp - 20) / 10);
    const moisture = thermal * (rh / 100) * barriers[pack];
    const radiation = 0.00003 * dose;
    return thermal + moisture + radiation;
  }

  function run(settings) {
    if (settings.length !== 3) throw new RangeError('Expected three mission phases');
    const values = [100];
    settings.forEach((phase, index) => {
      const multiplier = Math.exp(-rate(phase));
      for (let d = 0; d < durations[index]; d++) {
        values.push(values.at(-1) * multiplier);
      }
    });
    return values;
  }
  return {phases, durations, baseline, run, rate};
})();
if (typeof module !== 'undefined') module.exports = Mars;
