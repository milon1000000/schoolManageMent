import User from "../model/userModel.js";
import bcrypt from "bcrypt";
import validator from "validator";
import cloudinary from "../config/cloudinary.js";

export const createUserController = async (req, res) => {
  try {
    const { name, email, password, role, phone, gender, address, dateOfBirth } = req.body;

    // Validation
    if (!name) return res.status(400).json({ success: false, message: "Name is required!" });
    if (name.length < 3) return res.status(400).json({ success: false, message: "Name must be at least 3 characters!" });

    if (!email) return res.status(400).json({ success: false, message: "Email is required!" });
    if (!validator.isEmail(email)) return res.status(400).json({ success: false, message: "Provide a valid email!" });

    if (!password) return res.status(400).json({ success: false, message: "Password is required!" });
    if (password.length < 6) return res.status(400).json({ success: false, message: "Password must be at least 6 characters!" });

    if (!role) return res.status(400).json({ success: false, message: "Role is required!" });

    if (!phone) return res.status(400).json({ success: false, message: "Phone is required!" });
    const bdPhoneRegex = /^(\+8801|01)[3-9]\d{8}$/;
    if (!bdPhoneRegex.test(phone)) return res.status(400).json({ success: false, message: "Provide a valid Bangladeshi phone!" });

    const allowedGenders = ["Male", "Female"];
    if (!gender || !allowedGenders.includes(gender)) return res.status(400).json({ success: false, message: "Gender must be Male or Female!" });

    if (!address) return res.status(400).json({ success: false, message: "Address is required!" });

    if (!dateOfBirth) return res.status(400).json({ success: false, message: "Date of Birth is required!" });
    // Date parsing
    const dob = new Date(dateOfBirth.split('/').reverse().join('-')); // "DD/MM/YYYY" → "YYYY-MM-DD"
    if (isNaN(dob.getTime())) return res.status(400).json({ success: false, message: "Invalid date format!" });

    // Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ success: false, message: "User already exists!" });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Upload avatar to Cloudinary
    let avatarData = {};
    if (req.file) {
      const uploadResult = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "user_avatars" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(req.file.buffer);
      });
      avatarData = { public_id: uploadResult.public_id, url: uploadResult.secure_url };
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      phone,
      gender,
      address,
      dateOfBirth: dob,
      avatar: avatarData
    });

    return res.status(201).json({ success: true, message: "User created successfully!", user });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};
