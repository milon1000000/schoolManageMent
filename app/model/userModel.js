import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    trim: true
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    trim: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    select: false
  },
  role: {
    type: String,
    required: [true, "User Role is required"],
    enum: ["Admin", "Student", "Teacher"]
  },
  phone: {
    type: String,
    required: [true, "Phone Number is required"],
  },
  gender: {
    type: String,
    required: [true, "Gender is required"],
    enum: ["Male", "Female"]
  },
  address: {
    type: String,
    required: [true, "Address is required"]
  },
  dateOfBirth: {
    type: Date,
    required: [true, "Date of Birth is required"]
  },
  // Optional avatar field
  avatar: {
    public_id: String,
    url: String
  }
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

export default User;



