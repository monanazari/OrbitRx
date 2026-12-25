// Ratios of published central values. Each group uses its own reference.
function relativeToDay13(rows) {
  const [day, flightBase, groundBase] = rows[0];
  if (day !== 13 || !(flightBase > 0 && groundBase > 0)) {
    throw new RangeError('Positive day 13 reference values required');
  }
  return rows.map(([day, flight, ground]) => [
    day, flight / flightBase * 100, ground / groundBase * 100
  ]);
}
if (typeof module !== 'undefined') module.exports = relativeToDay13;
