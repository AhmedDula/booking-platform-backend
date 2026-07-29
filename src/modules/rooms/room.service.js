const Room = require('./room.model');
const Property = require('../properties/property.model');
const ApiError = require('../../utils/ApiError');

const listRoomsForProperty = async (propertyId) =>
  Room.find({ property: propertyId, isActive: true }).sort('pricePerNight');

const getById = async (id) => {
  const room = await Room.findById(id);
  if (!room) throw ApiError.notFound('Room not found');
  return room;
};

const createRoom = async (propertyId, data) => {
  const property = await Property.exists({ _id: propertyId });
  if (!property) throw ApiError.notFound('Property not found');
  return Room.create({ ...data, property: propertyId });
};

const updateRoom = async (id, updates) => {
  const room = await Room.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  });
  if (!room) throw ApiError.notFound('Room not found');
  return room;
};

const deleteRoom = async (id) => {
  const room = await Room.findByIdAndDelete(id);
  if (!room) throw ApiError.notFound('Room not found');
  return room;
};

module.exports = { listRoomsForProperty, getById, createRoom, updateRoom, deleteRoom };
