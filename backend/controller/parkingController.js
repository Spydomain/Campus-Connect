const { ParkingSlot } = require("../model");
const { createActivityLog } = require("./activitylogController");

const createSlot = async (req, res) => {
  try {
    const { slotNumber, location, type, vehicleNumber } = req.body;
    if (!slotNumber || !location || !type) {
      return res.status(400).json({ success: false, message: "slotNumber, location, and type are required" });
    }
    const slot = await ParkingSlot.create({
      slotNumber,
      location,
      type,
      vehicleNumber: vehicleNumber || null,
      status: vehicleNumber ? "taken" : "available",
      createdBy: req.user.id,
    });
    await createActivityLog(req.user.id, "parking_slot_created", "parking_slot", slot.id, `Created parking slot ${slotNumber}`);
    res.status(201).json({ success: true, data: slot });
  } catch (error) {
    if (error.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({ success: false, message: "Slot number already exists" });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

const getAllSlots = async (req, res) => {
  try {
    const slots = await ParkingSlot.findAll({
      where: { isActive: true },
      include: [{ model: require("../model").User, as: "creator", attributes: ["id", "username"] }],
      order: [["slotNumber", "ASC"]],
    });
    res.json({ success: true, data: slots });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateSlot = async (req, res) => {
  try {
    const { id } = req.params;
    const { slotNumber, location, type, vehicleNumber } = req.body;
    const slot = await ParkingSlot.findByPk(id);
    if (!slot) return res.status(404).json({ success: false, message: "Slot not found" });

    const updates = { slotNumber, location, type };
    if (vehicleNumber !== undefined) {
      updates.vehicleNumber = vehicleNumber || null;
      updates.status = vehicleNumber ? "taken" : "available";
    }
    await slot.update(updates);
    res.json({ success: true, data: slot });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteSlot = async (req, res) => {
  try {
    const { id } = req.params;
    const slot = await ParkingSlot.findByPk(id);
    if (!slot) return res.status(404).json({ success: false, message: "Slot not found" });

    await slot.update({ isActive: false });
    await createActivityLog(req.user.id, "parking_slot_deleted", "parking_slot", id, `Deleted parking slot ${slot.slotNumber}`);
    res.json({ success: true, message: "Slot deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const toggleSlotStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { vehicleNumber } = req.body;
    const slot = await ParkingSlot.findByPk(id);
    if (!slot) return res.status(404).json({ success: false, message: "Slot not found" });

    const newStatus = slot.status === "available" ? "taken" : "available";
    await slot.update({
      status: newStatus,
      vehicleNumber: newStatus === "taken" ? vehicleNumber : null,
    });
    await createActivityLog(req.user.id, `parking_slot_${newStatus}`, "parking_slot", id, `Slot ${slot.slotNumber} marked as ${newStatus}`);
    res.json({ success: true, data: slot });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createSlot, getAllSlots, updateSlot, deleteSlot, toggleSlotStatus };
