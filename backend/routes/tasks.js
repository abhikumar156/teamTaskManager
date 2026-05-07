const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Task = sequelize.define("Task", {
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    status: {
        type: DataTypes.STRING,
        defaultValue: "pending"
    },
    dueDate: {
        type: DataTypes.DATE
    }
}, {
    tableName: 'Tasks'
});

module.exports = Task;