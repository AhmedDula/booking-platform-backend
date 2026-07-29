const bcrypt = require('bcryptjs');
const {saltRounds} = require("../config/env")
const hashPassword = async (plain) => {
  const salt = await bcrypt.genSalt(saltRounds);
  return bcrypt.hash(plain, salt);
};

const comparePassword = (plain, hashed) => bcrypt.compare(plain, hashed);

module.exports = { hashPassword, comparePassword };
