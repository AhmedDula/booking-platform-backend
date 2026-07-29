const mongoose = require("mongoose");
const ROLES = require("../../constants/roles");
const { hashPassword } = require("../../utils/hash");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email address"],
    },
    password: { type: String, required: true, minlength: 8, select: false },
    phone: { type: String, trim: true },
    avatar: { type: String, default: "" },
    role: { type: String, enum: Object.values(ROLES), default: ROLES.GUEST },
    loyaltyTier: {
      type: String,
      enum: ["silver", "gold", "platinum"],
      default: "silver",
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

userSchema.pre("save", async function hashPasswordHook(next) {
  if (!this.isModified("password")) return next();
  this.password = await hashPassword(this.password);
  next();
});

module.exports = mongoose.model("User", userSchema);
