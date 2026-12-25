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
