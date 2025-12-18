require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors"); // <--- IMPORT THIS
const authRoutes = require("./routes/auth");

const app = express();

// --- 1. MIDDLEWARE ---
app.use(express.json()); // Allow JSON body parsing

// --- 2. ENABLE CORS ---
app.use(
  cors({
    origin: "http://localhost:5173", // Allow your React Frontend URL
    credentials: true,
  })
);

app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

// --- 3. ROUTES ---
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.json({ mssg: "Welcome to the app" });
});

// --- 4. START SERVER ---
// Ensure PORT is consistent. Let's stick to 3000 as seen in your logs.
const PORT = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log("Connected to DB & listening on port", PORT);
    });
  })
  .catch((error) => console.log(error));
