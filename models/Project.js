const { DataTypes } = require("sequelize");
const sequelize = require("../config/db"); // ✅ NO { }

const Project = sequelize.define("Project", {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    createdBy: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

module.exports = Project;