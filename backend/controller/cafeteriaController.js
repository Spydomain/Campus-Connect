const { MenuItem, CafeteriaOrder, User } = require("../model");
const { createActivityLog } = require("./activitylogController");
const path = require("path");

// ---- Menu Items ----

const createMenuItem = async (req, res) => {
  try {
    const { name, description, price, availableQuantity, category } = req.body;
    if (!name || !price) {
      return res.status(400).json({ success: false, message: "Name and price are required" });
    }
    const item = await MenuItem.create({
      name,
      description,
      price,
      availableQuantity: availableQuantity || 0,
      category: category || "General",
      image: req.file ? `/uploads/cafeteria/${req.file.filename}` : null,
      createdBy: req.user.id,
    });
    await createActivityLog(req.user.id, "menu_item_created", "menu_item", item.id, `Created menu item: ${name}`);
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getAllMenuItems = async (req, res) => {
  try {
    const items = await MenuItem.findAll({
      where: { isActive: true },
      include: [{ model: User, as: "creator", attributes: ["id", "username"] }],
      order: [["category", "ASC"], ["name", "ASC"]],
    });
    res.json({ success: true, data: items });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, availableQuantity, category } = req.body;
    const item = await MenuItem.findByPk(id);
    if (!item) return res.status(404).json({ success: false, message: "Item not found" });

    const updates = {};
    if (name !== undefined) updates.name = name;
    if (description !== undefined) updates.description = description;
    if (price !== undefined) updates.price = price;
    if (availableQuantity !== undefined) updates.availableQuantity = availableQuantity;
    if (category !== undefined) updates.category = category;
    if (req.file) updates.image = `/uploads/cafeteria/${req.file.filename}`;

    await item.update(updates);
    res.json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await MenuItem.findByPk(id);
    if (!item) return res.status(404).json({ success: false, message: "Item not found" });

    await item.update({ isActive: false });
    await createActivityLog(req.user.id, "menu_item_deleted", "menu_item", id, `Deleted menu item: ${item.name}`);
    res.json({ success: true, message: "Item deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ---- Orders ----

const placeOrder = async (req, res) => {
  try {
    const { itemId, quantity, pickupTime } = req.body;
    if (!itemId || !quantity || !pickupTime) {
      return res.status(400).json({ success: false, message: "itemId, quantity, and pickupTime are required" });
    }

    const item = await MenuItem.findByPk(itemId);
    if (!item) return res.status(404).json({ success: false, message: "Item not found" });
    if (!item.isActive) return res.status(400).json({ success: false, message: "Item is not available" });
    if (item.availableQuantity < quantity) {
      return res.status(400).json({ success: false, message: `Only ${item.availableQuantity} available` });
    }

    const totalPrice = item.price * quantity;
    const order = await CafeteriaOrder.create({
      studentId: req.user.id,
      itemId,
      quantity,
      totalPrice,
      pickupTime,
    });

    await item.update({ availableQuantity: item.availableQuantity - quantity });
    await createActivityLog(req.user.id, "cafeteria_order_placed", "cafeteria_order", order.id, `Ordered ${quantity}x ${item.name}`);

    const fullOrder = await CafeteriaOrder.findByPk(order.id, {
      include: [
        { model: User, as: "student", attributes: ["id", "username", "email"] },
        { model: MenuItem, as: "item" },
      ],
    });

    res.status(201).json({ success: true, data: fullOrder });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const orders = await CafeteriaOrder.findAll({
      include: [
        { model: User, as: "student", attributes: ["id", "username", "email"] },
        { model: MenuItem, as: "item" },
      ],
      order: [["createdAt", "DESC"]],
    });
    res.json({ success: true, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await CafeteriaOrder.findAll({
      where: { studentId: req.user.id },
      include: [
        { model: MenuItem, as: "item" },
      ],
      order: [["createdAt", "DESC"]],
    });
    res.json({ success: true, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const validStatuses = ["pending", "preparing", "ready", "completed", "cancelled"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }

    const order = await CafeteriaOrder.findByPk(id);
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    await order.update({ status });

    if (status === "cancelled") {
      const item = await MenuItem.findByPk(order.itemId);
      if (item) {
        await item.update({ availableQuantity: item.availableQuantity + order.quantity });
      }
    }

    await createActivityLog(req.user.id, "cafeteria_order_updated", "cafeteria_order", id, `Order #${id} status: ${status}`);

    const fullOrder = await CafeteriaOrder.findByPk(id, {
      include: [
        { model: User, as: "student", attributes: ["id", "username", "email"] },
        { model: MenuItem, as: "item" },
      ],
    });

    res.json({ success: true, data: fullOrder });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getCafeteriaStats = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const ordersToday = await CafeteriaOrder.count({
      where: {
        createdAt: { [require("sequelize").Op.gte]: today },
      },
    });

    const pendingOrders = await CafeteriaOrder.count({
      where: { status: "pending" },
    });

    const activeItems = await MenuItem.count({
      where: { isActive: true },
    });

    res.json({
      success: true,
      data: { ordersToday, pendingOrders, activeItems },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createMenuItem,
  getAllMenuItems,
  updateMenuItem,
  deleteMenuItem,
  placeOrder,
  getAllOrders,
  getMyOrders,
  updateOrderStatus,
  getCafeteriaStats,
};
