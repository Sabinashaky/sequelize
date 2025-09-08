const { Sequelize } = require("sequelize")
const sequelize = new Sequelize("sequelize", "root", "s@bin@!1",{
host:"localhost",
dialect: "mysql"
})
  module.exports = sequelize
