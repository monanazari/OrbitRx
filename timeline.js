const query = new URLSearchParams(location.search);
const selector = document.querySelector('#series');
const svg = document.querySelector('svg');

function endpoint(key, fallback) {
  const value = Number(query.get(key));
  return query.get(key) && value >= 0 && value <= 100 ? value : fallback;
}

function drawTimeline() {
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
    const format = (v, spread) => spread == null ? v : v + ' ± ' + spread;
    const gap = (ground - flight).toFixed(1);
    for (const cell of [day, format(flight, fSpread), format(ground, gSpread), gap]) {
      row.insertCell().textContent = cell;
    }
  }
}

selector.addEventListener('change', drawTimeline);
drawTimeline();
