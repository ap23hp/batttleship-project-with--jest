export function ShipFactory(length) {
  let hits = 0;
  function hit() {
    hits = hits + 1;
    return hits;
  }
  function isSunk() {
    if (hits >= length) {
      return true;
    } else {
      return false;
    }
  }
  return {
    hit,
    isSunk,
  };
}
