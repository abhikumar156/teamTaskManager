console.log("Starting debug...");

try {
    const sequelize = require("./config/db");
    console.log("✅ DB config loaded");

    const User = require("./models/User");
    console.log("✅ User model loaded", typeof User);

    const Project = require("./models/Project");
    console.log("✅ Project model loaded", typeof Project);

    const Task = require("./models/Task");
    console.log("✅ Task model loaded", typeof Task);

    const ProjectMember = require("./models/ProjectMember");
    console.log("✅ ProjectMember model loaded", typeof ProjectMember);

    console.log("All models loaded successfully!");

} catch (err) {
    console.error("Error:", err.message);
    console.error(err.stack);
}