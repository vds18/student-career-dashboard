
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
// Authentication Routes
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);

// Test API
app.get("/", (req, res) => {
    res.send("Student Career Dashboard API is running!");
});

// API Health Check
app.get("/api", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Student Career Dashboard API is working!"
    });
});

// Start server after database connection
const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
