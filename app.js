const flightInput = document.getElementById('flight');
const groundInput = document.getElementById('earth');
const canvas = document.querySelector('canvas');
let render = () => {};

try {
  render = makeScene(canvas);
} catch (error) {
  canvas.replaceWith('3D view unavailable. The numerical comparison still works.');
}

function update() {
  const flight = flightInput.valueAsNumber;
  const ground = groundInput.valueAsNumber;
  const difference = compare(flight, ground);
  const magnitude = Math.abs(difference);
  const unit = magnitude === 1 ? 'percentage point' : 'percentage points';
  const direction = difference > 0 ? 'greater' : 'lower';

  document.getElementById('flightValue').value = flight + '%';
  document.getElementById('groundValue').value = ground + '%';
  document.getElementById('result').textContent = difference === 0
    ? 'Both samples lost the same percentage.'
    : `Loss was ${magnitude} ${unit} ${direction} in flight than on Earth.`;
  document.getElementById("timeline").href = "timeline.html?flight=" + flight + "&ground=" + ground;
  render(flight, ground);
}

flightInput.addEventListener('input', update);
groundInput.addEventListener('input', update);
update();
