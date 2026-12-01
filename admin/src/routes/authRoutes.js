import { Router } from "express";
import bcrypt from "bcryptjs";
import {
  generateToken,
  verifyToken,
  readObject,
  writeObject,
} from "../data/database.js";
import { v4 as uuidv4 } from "uuid";

const router = Router();

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password required" });
    }

    const users = await readObject("users", {});
    const admin = users[email];
    if (!admin || !bcrypt.compareSync(password, admin.password)) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = generateToken(admin);
    res.json({
      token,
      user: { id: admin.id, email: admin.email, role: admin.role },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Failed to login" });
  }
});

router.post("/register", async (req, res) => {
  try {
    if (process.env.NODE_ENV === "production") {
      return res.status(403).json({ error: "Registration disabled" });
    }

    const { email, password, role = "admin" } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password required" });
    }

    const users = await readObject("users", {});
    if (users[email]) {
      return res.status(400).json({ error: "User already exists" });
    }

    const user = {
      id: uuidv4(),
      email,
      password: bcrypt.hashSync(password, 10),
      role,
      createdAt: new Date().toISOString(),
    };
    users[email] = user;
    await writeObject("users", users);

    res.status(201).json({
      token: generateToken(user),
      user: { id: user.id, email: user.email, role: user.role },
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ error: "Failed to register" });
  }
});

router.get("/check", (req, res) => {
  try {
    const token = req.headers.authorization?.replace("Bearer ", "");
    if (!token) return res.status(401).json({ error: "No token provided" });

    const decoded = verifyToken(token);
    if (!decoded) return res.status(401).json({ error: "Invalid token" });

    res.json({ auth: true, user: decoded });
  } catch (error) {
    console.error("Auth check error:", error);
    res.status(500).json({ error: "Failed to verify token" });
  }
});

export default router;
