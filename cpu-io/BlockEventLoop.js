// At the very beginning, start gets set to the current time. Let's say that's 1000.
// Now the loop starts checking. Each time through the loop, it does this math:
// First check — it's still basically the same moment. Date.now() returns 1000. So 1000 - 1000 = 0. Is 0 < 2000? Yes. Keep looping.
// A bit later — some time has passed. Date.now() returns 1500. So 1500 - 1000 = 500. Is 500 < 2000? Yes. Keep looping.
// Even later — Date.now() returns 2800. So 2800 - 1000 = 1800. Is 1800 < 2000? Yes. Keep looping.
// Finally — Date.now() returns 3000. So 3000 - 1000 = 2000. Is 2000 < 2000? No. Stop looping.

function blockEventLoop(ms) {
  const start = Date.now();
  while (Date.now() - start < ms) {
  }
}
module.exports = blockEventLoop;