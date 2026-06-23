const mongoose = require("mongoose");

// Define User schema
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,   // name must be provided
      trim: true,       // removes extra spaces
    },
    email: {
      type: String,
      required: true,
      unique: true,     // prevents duplicate emails
      lowercase: true,  // always store in lowercase
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"], // basic email validation
    },
    password: {
      type: String,
      required: true,
      minlength: 6,     // enforce minimum password length
    },
  },
  {
    timestamps: true,   // adds createdAt and updatedAt automatically
  }
);

// Export model
module.exports = mongoose.model("User", userSchema);
