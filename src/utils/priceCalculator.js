const ApiError = require('./ApiError');

const MS_PER_DAY = 1000 * 60 * 60 * 24;

/**
 * @param {Date|string} checkIn
 * @param {Date|string} checkOut
 * @param {number} pricePerNight
 * @returns {{ nights: number, totalPrice: number }}
 */
const calculateBookingPrice = (checkIn, checkOut, pricePerNight) => {
  const start = new Date(checkIn);
  const end = new Date(checkOut);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    throw ApiError.badRequest('Invalid check-in or check-out date');
  }

  const nights = Math.round((end - start) / MS_PER_DAY);

  if (nights <= 0) {
    throw ApiError.badRequest('Check-out date must be after check-in date');
  }

  const totalPrice = Math.round(nights * pricePerNight * 100) / 100;

  return { nights, totalPrice };
};

module.exports = { calculateBookingPrice };
