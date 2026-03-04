// const express = require("express");
// const cors = require("cors");
// const dotenv =
// require("dotenv").config();
// const dbconnect = require("./db");
// const routes = require("./Routes/routes");

// dotenv.config();

// const app = express();


// const PORT = process.env.PORT || 3000;


// app.use( cors());
// app.use(express.json({ limit: "10mb" }));
// app.use(express.urlencoded({ extended: true }));

// dbconnect();


// app.use("/api", routes);

// app.get("/health", (req, res) => {
//   res.status(200).json({
//     status: "ok",
//     uptime: process.uptime(),
//     timestamp: Date.now(),
//   });
// });

// // // =========================
// // // Global Error Handler
// // // =========================
// // app.use((err, req, res, next) => {
// //   console.error("GLOBAL ERROR:", err);

// //   const statusCode = err.statusCode || 500;

// //   res.status(statusCode).json({
// //     message: err.message || "Internal Server Error",
// //   });
// // });

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });

const express = require('express');
const app = express();
const cors = require('cors');
require('dotenv').config();

// Database connection
const dbconnect = require('./db');


const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());  

dbconnect();

// Routes
const routes = require('./Routes/routes');
app.use('/api', routes);


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});