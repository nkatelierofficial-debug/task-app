// require("dotenv").config();
// const express = require("express");
// const cors = require("cors");
// // require("dotenv").config();

// const { initDb } = require("./config/db");
// const authRoutes = require("./routes/authRoutes");
// const authMiddleware = require("./middleware/authMiddleware");
// const taskRoutes = require("./routes/taskRoutes");
// const { notFound, errorHandler } = require("./middleware/errorHandler");

// const app = express();

// const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173")
//   .split(",")
//   .map((s) => s.trim())
//   .filter(Boolean);

// app.use(
//   cors({
//     origin(origin, cb) {
//       // allow server-to-server / curl / same-origin
//       if (!origin) return cb(null, true);
//       if (allowedOrigins.includes(origin)) return cb(null, true);
//       return cb(new Error("Not allowed by CORS"));
//     },
//     credentials: true,
//   })
// );
// app.use(express.json());

// app.use("/api/auth", authRoutes);
// app.use("/api/tasks", taskRoutes);

// app.get("/test", (req, res) => {
//   res.json({
//     ok: true,
//     message: "Backend is running",
//     timestamp: new Date().toISOString(),
//   });
// });

// app.get("/api/protected", authMiddleware, (req, res) => {
//   res.json({ ok: true, user: req.user });
// });

// app.use(notFound);
// app.use(errorHandler);

// const PORT = process.env.PORT || 5000;
// (async () => {
//   try {
//     await initDb();
//     app.listen(PORT, () => {
//       console.log(`Server listening on port ${PORT}`);
//     });
//   } catch (err) {
//     console.error("Failed to connect to MySQL:", err?.message || err);
//     process.exit(1);
//   }
// })();


require("dotenv").config();
const express = require("express");
const cors = require("cors");

const { initDb } = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");
const taskRoutes = require("./routes/taskRoutes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

// ✅ CORS config
const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, cb) {
      if (!origin) return cb(null, true);
      if (allowedOrigins.includes(origin)) return cb(null, true);
      return cb(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

app.use(express.json());


// 🔥 ✅ ADD THIS ROUTE
app.get("/", (req, res) => {
  res.send("API Running...");
});


// Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// Test route
app.get("/test", (req, res) => {
  res.json({
    ok: true,
    message: "Backend is running",
    timestamp: new Date().toISOString(),
  });
});

// Protected route
app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({ ok: true, user: req.user });
});

// Error handling
app.use(notFound);
app.use(errorHandler);

// Server start
const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to connect to MySQL:", err?.message || err);
    process.exit(1);
  }
})();
