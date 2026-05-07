// const { DataTypes } = require("sequelize");
// const { sequelize } = require("../config/db");
//
// const User = sequelize.define("User", {
//     name: {
//         type: DataTypes.STRING,
//         allowNull: false
//     },
//     email: {
//         type: DataTypes.STRING,
//         unique: true,
//         allowNull: false
//     },
//     password: {
//         type: DataTypes.STRING,
//         allowNull: false
//     },
//     role: {
//         type: DataTypes.ENUM("admin", "member"),
//         defaultValue: "member"
//     }
// });
//
// module.exports = User;


const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define("User", {
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    password: DataTypes.STRING,
    role: DataTypes.STRING
});

module.exports = User;