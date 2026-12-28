const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

const { hasSeen, remember } = require('../src/utils/idempotency');

describe('idempotency store', () => {
  it('reports a key as unseen before it is remembered', () => {
    assert.equal(hasSeen('booking-1'), false);
  });

  it('reports a remembered key as seen so retries are deduped', () => {
    remember('booking-2');

    assert.equal(hasSeen('booking-2'), true);
  });

  it('ignores empty keys instead of deduping unrelated requests', () => {
    remember('');
    remember(null);
    remember(undefined);

    assert.equal(hasSeen(''), false);
    assert.equal(hasSeen(null), false);
    assert.equal(hasSeen(undefined), false);
  });

  it('forgets a key once its TTL has passed', () => {
    const realNow = Date.now;
    try {
      Date.now = () => 1_000_000;
      remember('booking-3');
      assert.equal(hasSeen('booking-3'), true);

      // Just past the 5-minute TTL the same key may be used again.
      Date.now = () => 1_000_000 + 5 * 60 * 1000 + 1;
      assert.equal(hasSeen('booking-3'), false);
    } finally {
      Date.now = realNow;
    }
  });
});
