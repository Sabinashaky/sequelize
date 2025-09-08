const { DataTypes } = require("sequelize");
const sequelize = require("./db");
const staff = sequelize.define("user",{
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    
    },
    email: {
        type:DataTypes.STRING,
        unique: true ,

    },
 phone: {
        type:DataTypes.STRING,
        unique: true ,

    },

})
module.exports = staff
