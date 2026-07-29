// Lightweight in-memory idempotency store. Good enough for a single-instance
// deployment; swap for a Redis-backed store if you scale to multiple nodes.
const seenKeys = new Map();
const TTL_MS = 5 * 60 * 1000; // 5 minutes

const hasSeen = (key) => {
  if (!key) return false;
  const expiry = seenKeys.get(key);
  if (!expiry) return false;
  if (Date.now() > expiry) {
    seenKeys.delete(key);
    return false;
  }
  return true;
};

const remember = (key) => {
  if (!key) return;
  seenKeys.set(key, Date.now() + TTL_MS);
};

// Periodic cleanup so the Map doesn't grow unbounded
setInterval(() => {
  const now = Date.now();
  for (const [key, expiry] of seenKeys.entries()) {
    if (now > expiry) seenKeys.delete(key);
  }
}, TTL_MS).unref();

module.exports = { hasSeen, remember };
