// Converts a Mongoose document (or plain object) to a client-safe shape,
// dropping fields that should never leave the server.
const toPublic = (doc, omit = ['password', '__v']) => {
  if (!doc) return doc;
  const obj = typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
  omit.forEach((field) => delete obj[field]);
  return obj;
};

const toPublicList = (docs, omit) => docs.map((doc) => toPublic(doc, omit));

module.exports = { toPublic, toPublicList };
