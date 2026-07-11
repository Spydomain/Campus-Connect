const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const CafeteriaOrder = sequelize.define(
    "CafeteriaOrder",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      studentId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "student_id",
      },
      itemId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "item_id",
      },
      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
      },
      totalPrice: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        field: "total_price",
      },
      status: {
        type: DataTypes.ENUM("pending", "preparing", "ready", "completed", "cancelled"),
        allowNull: false,
        defaultValue: "pending",
      },
      pickupTime: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "pickup_time",
      },
    },
    {
      tableName: "cafeteria_orders",
      timestamps: true,
    }
  );

  CafeteriaOrder.associate = (models) => {
    CafeteriaOrder.belongsTo(models.User, {
      foreignKey: "studentId",
      as: "student",
    });
    CafeteriaOrder.belongsTo(models.MenuItem, {
      foreignKey: "itemId",
      as: "item",
    });
  };

  return CafeteriaOrder;
};
