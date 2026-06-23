const User = require("../models/User");
const bcrypt = require("bcryptjs");

exports.createAdminUser = async (req, res) => {
  try {
    const { email, password, displayName } = req.body;

    if (!email || !password || !displayName) {
      return res.status(400).json({
        message: "Email, password, and display name are required",
        message_ar: "البريد الإلكتروني وكلمة المرور والاسم المعروض مطلوبة",
      });
    }

    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({
        message: "User with this email already exists",
        message_ar: "يوجد مستخدم بهذا البريد الإلكتروني بالفعل",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    user = new User({
      email,
      password: hashedPassword,
      displayName,
      role: "admin", // Set role to admin
      profile: {
        firstName: "Admin",
        lastName: "User",
        phone: "+201000000000",
        dateOfBirth: new Date("1990-01-01"),
      },
      preferences: {
        language: "en",
        notifications: true,
        theme: "light",
      },
    });

    await user.save();

    res.status(201).json({
      message: "Admin user created successfully",
      message_ar: "تم إنشاء المستخدم الإداري بنجاح",
      user: { id: user._id, email: user.email, role: user.role },
    });
  } catch (error) {
    console.error("Error creating admin user:", error);
    res.status(500).json({
      message: "Server error",
      message_ar: "خطأ في الخادم",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

