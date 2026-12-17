import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import authRoutes from "./routes/auth.js";
import complaintRoutes from "./routes/complaints.js";

dotenv.config();
const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => res.json({ status: "ok", app: "CampusCare API" }));
app.use("/api/auth", authRoutes);
app.use("/api/complaints", complaintRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "Unexpected server error." });
});

async function start() {
  if (!process.env.MONGODB_URI || !process.env.JWT_SECRET) {
    throw new Error("Set MONGODB_URI and JWT_SECRET in backend/.env");
  }
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to MongoDB");
  if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
    const email = process.env.ADMIN_EMAIL.toLowerCase().trim();
    const existing = await User.findOne({ email });
    if (!existing) {
      await User.create({
        name: "CampusCare Admin", email,
        password: await bcrypt.hash(process.env.ADMIN_PASSWORD, 12), role: "admin"
      });
      console.log(`Admin account created for ${email}`);
    }
  }
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`CampusCare API running at http://localhost:${port}`));
}
start().catch(error => { console.error(error.message); process.exit(1); });
