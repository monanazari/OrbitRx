function compare(flight, ground) {
  return (100 - flight) - (100 - ground);
}
if (typeof module !== 'undefined') module.exports = compare;
