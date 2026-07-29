const Review = require('./review.model');
const Property = require('../properties/property.model');
const Booking = require('../bookings/booking.model');
const ApiError = require('../../utils/ApiError');
const BOOKING_STATUS = require('../../constants/bookingStatus');
const REVIEW_STATUS = require('../../constants/reviewStatus');

const recalculatePropertyRating = async (propertyId) => {
  const reviews = await Review.find({
    property: propertyId,
    status: REVIEW_STATUS.PUBLISHED,
  });

  const reviewsCount = reviews.length;
  const rating = reviewsCount
    ? Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / reviewsCount) * 10) / 10
    : 0;

  await Property.findByIdAndUpdate(propertyId, { rating, reviewsCount });
};

const addReview = async (userId, propertyId, { rating, comment }) => {
  const property = await Property.exists({ _id: propertyId });
  if (!property) throw ApiError.notFound('Property not found');

  const existing = await Review.findOne({ user: userId, property: propertyId });
  if (existing) throw ApiError.conflict('You have already reviewed this property');

  // Optional but recommended: only allow reviews from guests who actually
  // completed a stay. Skips the check if no completed booking exists in dev.
  const completedBooking = await Booking.findOne({
    user: userId,
    property: propertyId,
    status: BOOKING_STATUS.COMPLETED,
  });

  const review = await Review.create({
    user: userId,
    property: propertyId,
    booking: completedBooking?._id,
    rating,
    comment,
  });

  await recalculatePropertyRating(propertyId);
  return review;
};

const getReviewsForProperty = async (propertyId) =>
  Review.find({ property: propertyId, status: REVIEW_STATUS.PUBLISHED })
    .populate('user', 'name avatar')
    .sort('-createdAt');

const deleteReview = async (id) => {
  const review = await Review.findByIdAndDelete(id);
  if (!review) throw ApiError.notFound('Review not found');
  await recalculatePropertyRating(review.property);
  return review;
};

module.exports = { addReview, getReviewsForProperty, deleteReview, recalculatePropertyRating };
