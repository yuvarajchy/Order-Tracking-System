const db = require("../db");
const bcrypt = require("bcrypt");
// const bcrypt = require('bcryptjs');
const jwt = require("jsonwebtoken");
const config = require("../config/config");

exports.signup = async (req, res) => {
  const { username, email, password, confirmPassword, role } = req.body;

  if (password !== confirmPassword) {
    return res.status(400).json({ error: "Password does not match" });
  }
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;
  if (!passwordRegex.test(password)) {
    return res.status(400).json({
      error:
        "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character",
    });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const defaultRole = "user";
    const userRole = role || defaultRole;

    await db.query(
      "INSERT INTO tbl_users (username, email, password, role) VALUES (?, ?, ?, ?)",
      [username, email, hashedPassword, userRole]
    );

    res.status(200).json({ status: 200, message: "User created successfully" });
  } catch (error) {
    console.error("Error inserting user:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

exports.signin = async (req, res) => {
  const { email, password } = req.body;
  try {
    const [rows] = await db.query("SELECT * FROM tbl_users WHERE email = ?", [email]);
    if (rows.length === 0) {
      return res.status(401).json({ error: "No Data Found" });
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const access = jwt.sign({ id: user.id, role: user.role }, config.jwtSecret, { expiresIn: "1h" });
    const refresh = jwt.sign({ id: user.id }, config.jwtRefreshSecret, { expiresIn: "7d" });

    res.status(200).json({
      status: 200,
      access,
      refresh,
      username: user.username,
      email: user.email,
      role: user.role,
      userID: user.id,
      message: "Logged in Successfully"
    });
  } catch (err) {
    console.error("Signin error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};