const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/database");

const DemoRequest = sequelize.define("DemoRequest", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false
  },
  institution: {
    type: DataTypes.STRING,
    allowNull: false
  },
  purpose: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM("Pending", "Contacted", "Rejected"),
    defaultValue: "Pending"
  }
}, {
  timestamps: true,
  tableName: "demo_requests"
});

module.exports = DemoRequest;
