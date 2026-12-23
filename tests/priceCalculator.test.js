const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

const { calculateBookingPrice } = require('../src/utils/priceCalculator');

describe('calculateBookingPrice', () => {
  it('counts nights and totals the price for a multi-night stay', () => {
    const result = calculateBookingPrice('2026-12-24', '2026-12-27', 150);

    assert.deepEqual(result, { nights: 3, totalPrice: 450 });
  });

  it('rounds the total price to two decimals', () => {
    const result = calculateBookingPrice('2026-12-24', '2026-12-26', 99.999);

    assert.deepEqual(result, { nights: 2, totalPrice: 200 });
  });

  it('rejects a check-out date that is not after check-in', () => {
    assert.throws(
      () => calculateBookingPrice('2026-12-27', '2026-12-27', 150),
      (error) => error.statusCode === 400
        && error.message === 'Check-out date must be after check-in date',
    );
  });

  it('rejects invalid dates', () => {
    assert.throws(
      () => calculateBookingPrice('not-a-date', '2026-12-27', 150),
      (error) => error.statusCode === 400
        && error.message === 'Invalid check-in or check-out date',
    );
  });
});
