const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const ParkingSlot = sequelize.define(
    "ParkingSlot",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      slotNumber: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      location: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      type: {
        type: DataTypes.ENUM("general", "faculty"),
        allowNull: false,
        defaultValue: "general",
      },
      status: {
        type: DataTypes.ENUM("available", "taken"),
        allowNull: false,
        defaultValue: "available",
      },
      vehicleNumber: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      createdBy: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "created_by",
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
        field: "is_active",
      },
    },
    {
      tableName: "parking_slots",
      timestamps: true,
    }
  );

  ParkingSlot.associate = (models) => {
    ParkingSlot.belongsTo(models.User, {
      foreignKey: "createdBy",
      as: "creator",
    });
  };

  return ParkingSlot;
};
