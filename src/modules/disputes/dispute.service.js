const Dispute = require('./dispute.model');
const Booking = require('../bookings/booking.model');
const ApiError = require('../../utils/ApiError');
const DISPUTE_STATUS = require('../../constants/disputeStatus');

const raiseDispute = async (userId, { booking: bookingId, reason, description }) => {
  const booking = await Booking.findOne({ _id: bookingId, user: userId });
  if (!booking) throw ApiError.notFound('Booking not found for this user');

  return Dispute.create({ booking: bookingId, raisedBy: userId, reason, description });
};

const getMyDisputes = async (userId) =>
  Dispute.find({ raisedBy: userId }).populate('booking').sort('-createdAt');

const getAllDisputes = async (status) =>
  Dispute.find(status ? { status } : {})
    .populate('booking')
    .populate('raisedBy', 'name email')
    .sort('-createdAt');

const resolveDispute = async (id, adminId, { status, resolutionNote }) => {
  if (![DISPUTE_STATUS.RESOLVED, DISPUTE_STATUS.REJECTED].includes(status)) {
    throw ApiError.badRequest('Status must be resolved or rejected');
  }

  const dispute = await Dispute.findByIdAndUpdate(
    id,
    { status, resolutionNote, resolvedBy: adminId },
    { new: true }
  );
  if (!dispute) throw ApiError.notFound('Dispute not found');
  return dispute;
};

const setUnderReview = async (id) => {
  const dispute = await Dispute.findByIdAndUpdate(
    id,
    { status: DISPUTE_STATUS.UNDER_REVIEW },
    { new: true }
  );
  if (!dispute) throw ApiError.notFound('Dispute not found');
  return dispute;
};

module.exports = { raiseDispute, getMyDisputes, getAllDisputes, resolveDispute, setUnderReview };
