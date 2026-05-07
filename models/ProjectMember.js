const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const ProjectMember = sequelize.define("ProjectMember", {});

module.exports = ProjectMember;