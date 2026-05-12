const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { pool } = require("../config/db");

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not set");
  }
  return secret;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePassword(password) {
  const p = String(password || "");
  if (p.length < 6) return "password must be at least 6 characters";
  if (p.length > 72) return "password must be at most 72 characters";
  return null;
}

// ================= SIGNUP =================
async function signup(req, res) {
  const body = req.body;
  if (!body || typeof body !== "object") {
    return res.status(400).json({ message: "Invalid JSON body" });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const emailRaw = typeof body.email === "string" ? body.email : "";
  const password = body.password;

  if (!name) return res.status(400).json({ message: "name is required" });
  if (name.length > 100) return res.status(400).json({ message: "name is too long" });

  const normalizedEmail = emailRaw.trim().toLowerCase();
  if (!normalizedEmail) return res.status(400).json({ message: "email is required" });
  if (normalizedEmail.length > 255) return res.status(400).json({ message: "email is too long" });
  if (!isValidEmail(normalizedEmail)) {
    return res.status(400).json({ message: "email is invalid" });
  }

  const passwordError = validatePassword(password);
  if (passwordError) return res.status(400).json({ message: passwordError });

  try {
    const passwordHash = await bcrypt.hash(String(password), 10);

    const [result] = await pool.execute(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, normalizedEmail, passwordHash]
    );

    // ✅ TOKEN GENERATE
    const token = jwt.sign(
      { id: result.insertId, email: normalizedEmail, name },
      getJwtSecret(),
      { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
    );

    // ✅ RESPONSE WITH TOKEN
    return res.status(201).json({
      message: "User created",
      token,
      user: { id: result.insertId, name, email: normalizedEmail },
    });

  } catch (err) {
    if (err && (err.code === "ER_DUP_ENTRY" || err.errno === 1062)) {
      return res.status(409).json({ message: "Email already in use" });
    }
    console.error("Signup error:", err);
    return res.status(500).json({ message: "Server error" });
  }
}

// ================= LOGIN =================
async function login(req, res) {
  const body = req.body;
  if (!body || typeof body !== "object") {
    return res.status(400).json({ message: "Invalid JSON body" });
  }

  const emailRaw = typeof body.email === "string" ? body.email : "";
  const password = body.password;

  const normalizedEmail = emailRaw.trim().toLowerCase();
  if (!normalizedEmail) return res.status(400).json({ message: "email is required" });
  if (normalizedEmail.length > 255) return res.status(400).json({ message: "email is too long" });
  if (!isValidEmail(normalizedEmail)) {
    return res.status(400).json({ message: "email is invalid" });
  }
  if (typeof password !== "string" || !password) {
    return res.status(400).json({ message: "password is required" });
  }

  try {
    const [rows] = await pool.execute(
      "SELECT id, name, email, password FROM users WHERE email = ? LIMIT 1",
      [normalizedEmail]
    );

    const user = rows && rows[0];
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });

    // ✅ TOKEN GENERATE
    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name },
      getJwtSecret(),
      { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
    );

    return res.json({
      message: "Login successful",
      token,
      user: { id: user.id, name: user.name, email: user.email },
    });

  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ message: "Server error" });
  }
}

module.exports = { signup, login };