const query = new URLSearchParams(location.search);
const selector = document.querySelector('#series');
const svg = document.querySelector('svg');

function endpoint(key, fallback) {
  const value = Number(query.get(key));
  return query.get(key) && value >= 0 && value <= 100 ? value : fallback;
}

for (const name of Object.keys(observations)) {
  selector.add(new Option('NASA · ' + name, name));
}
if (!query.has('flight')) selector.selectedIndex = 1;

document.querySelector('#exportSeries').onclick = () => {
  const name = selector.value;
  const lines = ['ntrs_id,table,formulation,day,flight_pct_label,ground_pct_label,flight_plus_minus,ground_plus_minus'];
  for (const row of observations[name]) lines.push([20230018496, 3, name, ...row].join(','));
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([lines.join('\r\n')], {type:'text/csv'}));
  link.download = 'NASA-20230018496-' + name.replaceAll(' ', '-') + '.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
};

function drawTimeline() {
  const series = observations[selector.value];
  document.querySelector('#source').hidden = !series;
  document.querySelector('#basis').hidden = !series;
  if (series && document.querySelector('#reference').value === 'day13') {
    document.querySelector('#mode').textContent = 'Calculated · % of each group’s day 13 measurement';
    document.querySelector('#note').textContent = 'Each value is divided by its own group’s day 13 value and multiplied by 100. Both lines start at 100% by definition. Day 13 is not a preflight baseline. No uncertainty estimates were calculated. Lines only connect observations.';
    plot(relativeToDay13(series), 80, 110);
    return;
  }
  if (series) {
    document.querySelector('#mode').textContent = 'NASA report · Active ingredient (% of label strength)';
    document.querySelector('#note').textContent = 'Axis range: 80–110%. Values can exceed 100% of the labeled amount. Lines connect four reported time points only. No day-zero value was assumed.';
    plot(series, 80, 110);
    return;
  }
  const rows = [[0, 100, 100], [365, endpoint('flight', 90), endpoint('ground', 94)]];
  document.querySelector('#mode').textContent = 'Synthetic · % of starting amount';
  document.querySelector('#note').textContent = 'Straight lines assume uniform change between the starting values and your slider settings. This is an illustration, not a forecast.';
  plot(rows, 0, 100);
}

function plot(rows, low, high) {
  const x = day => 54 + 396 * day / rows.at(-1)[0];
  const y = value => 202 - 180 * (value - low) / (high - low);
  const text = (cx, cy, label) =>
    `<text x="${cx}" y="${cy}" text-anchor="middle" fill="#c4d8ec" font-size="16">${label}</text>`;
  let markup = text(250, 254, 'Days');
  for (let tick = low; tick <= high; tick += (high - low) / 5) {
    markup += text(24, y(tick) + 5, tick);
    markup += `<path d="M50 ${y(tick)} H460" stroke="#37506b"/>`;
  }
  for (const [day] of rows) markup += text(x(day), 227, day);
  for (const index of [2, 1]) {
    const color = index === 1 ? '#65e8c4' : '#ffbf78';
    const points = rows.map(row => [x(row[0]), y(row[index])]);
    markup += `<polyline points="${points.join(' ')}" fill="none" stroke="${color}" stroke-width="3" stroke-dasharray="${index === 1 ? 'none' : '8 5'}"/>`;
    for (const [cx, cy] of points) {
      markup += index === 1
        ? `<circle cx="${cx}" cy="${cy}" r="5" fill="${color}" stroke="#10263e"/>`
        : `<path d="M${cx} ${cy-8} l8 8 -8 8 -8 -8 Z" fill="${color}"/>`;
    }
  }
  svg.innerHTML = markup;
  const body = document.querySelector('tbody');
  body.replaceChildren();
  for (const [day, flight, ground, fSpread, gSpread] of rows) {
    const row = body.insertRow();
    const format = (v, spread) => spread == null ? Number(v.toFixed(1)) : v + ' ± ' + spread;
    const gap = (ground - flight).toFixed(1);
    for (const cell of [day, format(flight, fSpread), format(ground, gSpread), gap]) {
      row.insertCell().textContent = cell;
    }
  }
}

document.querySelector('#reference').addEventListener('change', drawTimeline);
selector.addEventListener('change', drawTimeline);
drawTimeline();
