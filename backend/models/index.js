const sequelize = require("../config/db");

// Import models
const User = require("./User");
const Project = require("./Project");
const Task = require("./Task");
const ProjectMember = require("./ProjectMember");

// Check if models loaded correctly
console.log("Models loaded:", {
    User: !!User,
    Project: !!Project,
    Task: !!Task,
    ProjectMember: !!ProjectMember
});

// Define associations ONLY if all models exist
if (User && Project && Task && ProjectMember) {
    // User to Project
    User.hasMany(Project);
    Project.belongsTo(User);

    // Project to Task
    Project.hasMany(Task);
    Task.belongsTo(Project);

    // User to Task
    User.hasMany(Task);
    Task.belongsTo(User);

    // Many-to-many between User and Project
    User.belongsToMany(Project, { through: ProjectMember });
    Project.belongsToMany(User, { through: ProjectMember });

    console.log("✅ Associations defined");
} else {
    console.error("❌ Missing models, cannot define associations");
}

module.exports = {
    sequelize,
    User,
    Project,
    Task,
    ProjectMember
};