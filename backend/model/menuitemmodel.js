const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const MenuItem = sequelize.define(
    "MenuItem",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      availableQuantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        field: "available_quantity",
      },
      category: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: "General",
      },
      image: {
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
      tableName: "menu_items",
      timestamps: true,
    }
  );

  MenuItem.associate = (models) => {
    MenuItem.belongsTo(models.User, {
      foreignKey: "createdBy",
      as: "creator",
    });
  };

  return MenuItem;
};
