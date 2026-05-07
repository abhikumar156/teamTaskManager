const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

// =======================
// ROUTES
// =======================
const authRoutes = require("./routes/auth");
const projectRoutes = require("./routes/project");
const taskRoutes = require("./routes/tasks");
const dashboardRoutes = require("./routes/dashboard");
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);

// =======================
// TEST ROUTE
// =======================
app.get("/", (req, res) => {
    res.send("API is running");
});

// =======================
// DB CONNECTION
// =======================
const db = require("./models");

db.sequelize.sync({ alter: true })
    .then(() => {
        console.log("Database connected & synced");

        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });
    })
    .catch((err) => {
        console.log("DB Error:", err);
    });

// =======================
// GLOBAL ERROR HANDLER
// =======================
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: "Something went wrong",
        error: err.message
    });
});