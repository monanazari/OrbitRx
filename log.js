const scenarios = [];
const rows = document.getElementById('rows');
const download = document.getElementById('download');
const message = document.getElementById('status');

document.getElementById('record').addEventListener('click', () => {
  const flight = flightInput.valueAsNumber;
  const ground = groundInput.valueAsNumber;
  const gap = compare(flight, ground);
  const number = scenarios.push({ flight, ground, gap });
  const row = rows.insertRow();
  row.insertCell().textContent = flight + '%';
  row.insertCell().textContent = ground + '%';
  row.insertCell().textContent = gap > 0 ? '+' + gap : String(gap);

  const restore = document.createElement('button');
  restore.textContent = 'Load';
  restore.setAttribute('aria-label', 'Load scenario ' + number);
  restore.addEventListener('click', () => {
    flightInput.value = flight;
    groundInput.value = ground;
    update();
    message.textContent = 'Loaded scenario ' + number + '.';
    flightInput.focus();
  });
  row.insertCell().append(restore);
  rows.closest('table').hidden = false;
  download.disabled = false;
  message.textContent = 'Recorded scenario ' + number + '.';
});

download.addEventListener('click', () => {
  const lines = ['scenario,data_type,flight_remaining_pct,ground_remaining_pct,excess_flight_loss_pp'];
  scenarios.forEach(({ flight, ground, gap }, index) => {
    lines.push([index + 1, 'synthetic', flight, ground, gap].join(','));
  });
  const file = new Blob([lines.join('\r\n') + '\r\n'], { type: 'text/csv;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = 'orbitrx-synthetic.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
});
