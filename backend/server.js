const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.json({ message: "API is running" });
});

// Import database
const { sequelize } = require("./models");

// Test database connection
sequelize.authenticate()
    .then(() => {
        console.log("✅ Database connected");

        // Sync models
        return sequelize.sync({ alter: true });
    })
    .then(() => {
        console.log("✅ Models synced");

        // Load routes AFTER models are synced
        app.use("/api/auth", require("./routes/auth"));
        app.use("/api/projects", require("./routes/projects"));
        app.use("/api/tasks", require("./routes/tasks"));
        app.use("/api/dashboard", require("./routes/dashboard"));

        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error("❌ Error:", err.message);
    });