const User = require("./User");
const Project = require("./Project");
const Task = require("./Task");
const ProjectMember = require("./ProjectMember");

// RELATIONS

User.hasMany(Project, { foreignKey: "createdBy" });
Project.belongsTo(User, { foreignKey: "createdBy" });

Project.hasMany(Task);
Task.belongsTo(Project);

User.hasMany(Task);
Task.belongsTo(User);

User.belongsToMany(Project, { through: ProjectMember });
Project.belongsToMany(User, { through: ProjectMember });

module.exports = { User, Project, Task, ProjectMember };