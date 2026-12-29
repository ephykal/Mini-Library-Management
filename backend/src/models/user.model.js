// import mongoose from "mongoose";

// const passwordRegex =
//   /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

// const emailRegex =
//   /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

// const userSchema = new mongoose.Schema({
//   username: {
//     type: String,
//     required: [true, " username is required"],
//     unique: true,
//     trim: true,
//     minlength: [2, "minimum length is 2 characters "],
//     maxlength: [255, "Please note name should not exceed 50 characters"],
//   },
//   password: {
//     type: String,
//     required: [true, "Password is required"],
//     minlength: [8, "password length should not be less than 8 characters"],
//     maxlength: [255, "password length should not exceed 255 characters"],
//     trim: true,
//     // match: [
//     //   passwordRegex,
//     //   "Password must be at least 8 characters long, include at least one uppercase letter, one lowercase letter, one number, and one special character.",
//     // ],
//     validate: {
//       validator: function (value) {
//         return passwordRegex.test(value);
//       },
//       message:
//         "Password must be at least 8 characters long, include at least one uppercase letter, one lowercase letter, one number, and one special character.",
//     },
//   },
//   email: {
//     type: String,
//     required: [true, "email is required"],
//     trim: true,
//     match: [emailRegex, "Please enter a valid email"],
//     maxlength: [50, "maxlength should not exceed 50 characters"],
//     unique: true,
//   },
// });

// const User = mongoose.models.User || mongoose.model("User", userSchema);

// export default User;

import mongoose from "mongoose";

const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const emailRegex =
  /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, "Username is required"],
    unique: true,
    trim: true,
    minlength: [2, "Username must be at least 2 characters"],
    maxlength: [255, "Username should not exceed 255 characters"],
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    minlength: [8, "Password must be at least 8 characters"],
    maxlength: [255, "Password must not exceed 255 characters"],
    trim: true,
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    trim: true,
    lowercase: true,
    match: [emailRegex, "Please enter a valid email"],
    maxlength: [50, "Email must not exceed 50 characters"],
    unique: true,
  },
});

// Optional: sanitize fields before saving
userSchema.pre("save", function (next) {
  if (this.isModified("username")) this.username = this.username.trim();
  if (this.isModified("email")) this.email = this.email.trim().toLowerCase();
  if (this.isModified("password")) this.password = this.password.trim();
  next();
});

const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;
