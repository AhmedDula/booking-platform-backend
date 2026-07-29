const Booking = require('./booking.model');
const Property = require('../properties/property.model');
const ApiError = require('../../utils/ApiError');
const BOOKING_STATUS = require('../../constants/bookingStatus');
const { calculateBookingPrice } = require('../../utils/priceCalculator');
const { hasSeen, remember } = require('../../utils/idempotency');

// Two date ranges overlap if one starts before the other ends, both ways.
const hasDateOverlap = async (propertyId, checkIn, checkOut, roomId) => {
  const conflict = await Booking.findOne({
    property: propertyId,
    ...(roomId ? { room: roomId } : {}),
    status: { $in: [BOOKING_STATUS.PENDING, BOOKING_STATUS.CONFIRMED] },
    checkIn: { $lt: checkOut },
    checkOut: { $gt: checkIn },
  });
  return Boolean(conflict);
};

const createBooking = async (userId, data, idempotencyKey) => {
  if (idempotencyKey && hasSeen(idempotencyKey)) {
    throw ApiError.conflict('This booking request was already submitted');
  }

  const { property: propertyId, room, checkIn, checkOut, guests, specialRequests } = data;

  const property = await Property.findById(propertyId);
  if (!property || !property.isActive) {
    throw ApiError.notFound('Property not found');
  }

  if (guests > property.maxGuests) {
    throw ApiError.badRequest(
      `This property allows a maximum of ${property.maxGuests} guests`
    );
  }

  const overlap = await hasDateOverlap(propertyId, new Date(checkIn), new Date(checkOut), room);
  if (overlap) {
    throw ApiError.conflict('Property is not available for the selected dates');
  }

  const { nights, totalPrice } = calculateBookingPrice(
    checkIn,
    checkOut,
    property.pricePerNight
  );

  const booking = await Booking.create({
    user: userId,
    property: propertyId,
    room,
    checkIn,
    checkOut,
    nights,
    guests,
    totalPrice,
    specialRequests,
  });

  if (idempotencyKey) remember(idempotencyKey);

  return booking;
};

const getMyBookings = async (userId) =>
  Booking.find({ user: userId })
    .populate('property', 'title images location pricePerNight slug')
    .sort('-createdAt');

const getAllBookings = async () =>
  Booking.find()
    .populate('user', 'name email')
    .populate('property', 'title')
    .sort('-createdAt');

const getById = async (id) => {
  const booking = await Booking.findById(id);
  if (!booking) throw ApiError.notFound('Booking not found');
  return booking;
};

const updateStatus = async (id, status) => {
  const booking = await Booking.findByIdAndUpdate(id, { status }, { new: true });
  if (!booking) throw ApiError.notFound('Booking not found');
  return booking;
};

const cancelBooking = async (id, userId) => {
  const booking = await Booking.findOne({ _id: id, user: userId });
  if (!booking) throw ApiError.notFound('Booking not found');

  if (booking.status === BOOKING_STATUS.CANCELLED) {
    throw ApiError.badRequest('Booking is already cancelled');
  }
  if (booking.status === BOOKING_STATUS.COMPLETED) {
    throw ApiError.badRequest('Cannot cancel a completed booking');
  }

  booking.status = BOOKING_STATUS.CANCELLED;
  await booking.save();
  return booking;
};

module.exports = {
  createBooking,
  getMyBookings,
  getAllBookings,
  getById,
  updateStatus,
  cancelBooking,
  hasDateOverlap,
};
