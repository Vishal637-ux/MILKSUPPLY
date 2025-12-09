// import User from "../models/User.js";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";

// // REGISTER
// export const registerUser = async (req, res) => {
//   try {
//     const { name, email, password, role } = req.body;

//     const userExist = await User.findOne({ email });
//     if (userExist) return res.json({ success: false, message: "Email already exists" });

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const user = await User.create({
//       name,
//       email,
//       password: hashedPassword,
//       role,
//     });

//     res.json({ success: true, message: "User registered", user });
//   } catch (err) {
//     res.json({ success: false, error: err.message });
//   }
// };

// // LOGIN
// export const loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) return res.json({ success: false, message: "User not found" });

//     const match = await bcrypt.compare(password, user.password);
//     if (!match) return res.json({ success: false, message: "Wrong password" });

//     const token = jwt.sign({ id: user._id, role: user.role }, "JWT_SECRET_KEY");

//     res.json({
//       success: true,
//       message: "Login successful",
//       token,
//       user,
//     });
//   } catch (err) {
//     res.json({ success: false, error: err.message });
//   }
// };


import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// =========================
// REGISTER CONTROLLER
// =========================
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, phone, address, role } = req.body;

    // Check if user exists
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.json({
        success: false,
        message: "Email already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      address,
      role,
    });

    return res.json({
      success: true,
      message: "User registered successfully",
      user,
    });

  } catch (err) {
    return res.json({
      success: false,
      error: err.message,
    });
  }
};

// =========================
// LOGIN CONTROLLER
// =========================
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check user
    const user = await User.findOne({ email });
    if (!user) {
      return res.json({
        success: false,
        message: "User not found",
      });
    }

    // Compare password
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.json({
        success: false,
        message: "Wrong password",
      });
    }

    // Create JWT token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || "JWT_SECRET_KEY",
      { expiresIn: "1d" }
    );

    // Remove password before sending
    const { password: pass, ...safeUser } = user._doc;

    return res.json({
      success: true,
      message: "Login successful",
      token,
      user: safeUser,
    });

  } catch (err) {
    return res.json({
      success: false,
      error: err.message,
    });
  }
};
