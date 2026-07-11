import React, { useState, useEffect } from "react";
import { FaParking, FaCar, FaPlus, FaEdit, FaTrash, FaToggleOn, FaToggleOff, FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import {
  getAllParkingSlots,
  createParkingSlot,
  updateParkingSlot,
  deleteParkingSlot,
  toggleParkingSlot,
} from "../../API/API";
import toast from "react-hot-toast";

const Parking = () => {
  let userRole = "";
  try {
    const u = JSON.parse(localStorage.getItem("user"));
    userRole = u?.role || "";
  } catch (e) {}
  const isManager = userRole === "admin" || userRole === "guard";
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingSlot, setEditingSlot] = useState(null);
  const [toggleModal, setToggleModal] = useState(null);
  const [form, setForm] = useState({ slotNumber: "", location: "", type: "general", vehicleNumber: "" });
  const [vehicleNumber, setVehicleNumber] = useState("");

  const fetchSlots = async () => {
    try {
      const res = await getAllParkingSlots();
      setSlots(res.data.data || []);
    } catch (err) {
      toast.error("Failed to load parking slots");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSlots();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingSlot) {
        await updateParkingSlot(editingSlot.id, form);
        toast.success("Slot updated");
      } else {
        await createParkingSlot(form);
        toast.success("Slot created");
      }
      setShowModal(false);
      setEditingSlot(null);
      setForm({ slotNumber: "", location: "", type: "general", vehicleNumber: "" });
      fetchSlots();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this slot?")) return;
    try {
      await deleteParkingSlot(id);
      toast.success("Slot deleted");
      fetchSlots();
    } catch (err) {
      toast.error("Error deleting slot");
    }
  };

  const handleToggle = async () => {
    try {
      await toggleParkingSlot(toggleModal.id, vehicleNumber);
      toast.success("Slot status updated");
      setToggleModal(null);
      setVehicleNumber("");
      fetchSlots();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error");
    }
  };

  const openEdit = (slot) => {
    setEditingSlot(slot);
    setForm({ slotNumber: slot.slotNumber, location: slot.location, type: slot.type, vehicleNumber: slot.vehicleNumber || "" });
    setShowModal(true);
  };

  const generalSlots = slots.filter((s) => s.type === "general");
  const facultySlots = slots.filter((s) => s.type === "faculty");

  const renderSlot = (slot) => (
    <div
      key={slot.id}
      className={`relative rounded-2xl p-5 border-2 transition-all duration-300 ${
        slot.status === "available"
          ? "bg-emerald-50 border-emerald-300 hover:shadow-lg hover:shadow-emerald-100"
          : "bg-red-50 border-red-300 hover:shadow-lg hover:shadow-red-100"
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-lg font-bold text-slate-800">{slot.slotNumber}</span>
        {slot.status === "available" ? (
          <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
            <FaCheckCircle className="text-emerald-500" /> Available
          </span>
        ) : (
          <span className="flex items-center gap-1 text-xs font-semibold text-red-700 bg-red-100 px-2.5 py-1 rounded-full">
            <FaTimesCircle className="text-red-500" /> Taken
          </span>
        )}
      </div>
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <FaCar />
        <span>{slot.location}</span>
      </div>
      {slot.vehicleNumber && (
        <div className="mt-2 text-xs text-red-600 font-medium">
          Vehicle: {slot.vehicleNumber}
        </div>
      )}
      {isManager && (
        <div className="flex gap-2 mt-3">
          <button onClick={() => { setToggleModal(slot); setVehicleNumber(""); }} className="p-1.5 rounded-lg hover:bg-white/80 text-indigo-600 cursor-pointer" title="Toggle Status">
            {slot.status === "available" ? <FaToggleOn /> : <FaToggleOff />}
          </button>
          <button onClick={() => openEdit(slot)} className="p-1.5 rounded-lg hover:bg-white/80 text-blue-600 cursor-pointer" title="Edit">
            <FaEdit />
          </button>
          <button onClick={() => handleDelete(slot.id)} className="p-1.5 rounded-lg hover:bg-white/80 text-red-600 cursor-pointer" title="Delete">
            <FaTrash />
          </button>
        </div>
      )}
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div className="text-center flex-1">
            <div className="inline-flex items-center gap-3 bg-indigo-50 text-indigo-700 px-5 py-2 rounded-full text-sm font-semibold mb-4">
              <FaParking /> Campus Parking
            </div>
            <h1 className="text-3xl font-bold text-slate-800">Parking Availability</h1>
            <p className="text-slate-500 mt-2">Real-time parking slot status</p>
          </div>
          {isManager && (
            <button
              onClick={() => { setEditingSlot(null); setForm({ slotNumber: "", location: "", type: "general", vehicleNumber: "" }); setShowModal(true); }}
              className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors cursor-pointer"
            >
              <FaPlus /> Add Slot
            </button>
          )}
        </div>

        {/* Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm text-center">
            <p className="text-3xl font-bold text-slate-800">{slots.length}</p>
            <p className="text-sm text-slate-500 mt-1">Total Slots</p>
          </div>
          <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-100 text-center">
            <p className="text-3xl font-bold text-emerald-600">{slots.filter((s) => s.status === "available").length}</p>
            <p className="text-sm text-emerald-700 mt-1">Available</p>
          </div>
          <div className="bg-red-50 rounded-2xl p-5 border border-red-100 text-center">
            <p className="text-3xl font-bold text-red-600">{slots.filter((s) => s.status === "taken").length}</p>
            <p className="text-sm text-red-700 mt-1">Taken</p>
          </div>
          <div className="bg-indigo-50 rounded-2xl p-5 border border-indigo-100 text-center">
            <p className="text-3xl font-bold text-indigo-600">{generalSlots.length}</p>
            <p className="text-sm text-indigo-700 mt-1">General</p>
          </div>
        </div>

        {/* General Parking */}
        <div className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <FaCar className="text-indigo-500" /> General Parking
          </h2>
          {generalSlots.length === 0 ? (
            <p className="text-slate-400 text-sm">No general parking slots available.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {generalSlots.map(renderSlot)}
            </div>
          )}
        </div>

        {/* Faculty Parking */}
        <div>
          <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <FaCar className="text-indigo-500" /> Faculty Parking
          </h2>
          {facultySlots.length === 0 ? (
            <p className="text-slate-400 text-sm">No faculty parking slots available.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {facultySlots.map(renderSlot)}
            </div>
          )}
        </div>

        {/* Add/Edit Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
            <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-lg font-bold text-slate-800 mb-4">{editingSlot ? "Edit Slot" : "Add New Slot"}</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Slot Number</label>
                  <input type="text" value={form.slotNumber} onChange={(e) => setForm({ ...form, slotNumber: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
                  <input type="text" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" required placeholder="e.g. Block A, Near Gate" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="general">General</option>
                    <option value="faculty">Faculty Only</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Vehicle Number (optional)</label>
                  <input type="text" value={form.vehicleNumber} onChange={(e) => setForm({ ...form, vehicleNumber: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="e.g. BA 1 KHA 1234" />
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 cursor-pointer">Cancel</button>
                  <button type="submit" className="flex-1 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 cursor-pointer">{editingSlot ? "Update" : "Create"}</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Toggle Status Modal */}
        {toggleModal && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setToggleModal(null)}>
            <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-lg font-bold text-slate-800 mb-2">
                {toggleModal.status === "available" ? "Mark as Taken" : "Mark as Available"}
              </h3>
              <p className="text-sm text-slate-500 mb-4">
                Slot: <strong>{toggleModal.slotNumber}</strong> ({toggleModal.location})
              </p>
              {toggleModal.status === "available" && (
                <div className="mb-4">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Vehicle Number</label>
                  <input type="text" value={vehicleNumber} onChange={(e) => setVehicleNumber(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="e.g. BA 1 KHA 1234" />
                </div>
              )}
              <div className="flex gap-3">
                <button onClick={() => setToggleModal(null)} className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 cursor-pointer">Cancel</button>
                <button onClick={handleToggle} className={`flex-1 px-4 py-2.5 rounded-xl text-white text-sm font-semibold cursor-pointer ${toggleModal.status === "available" ? "bg-red-600 hover:bg-red-700" : "bg-emerald-600 hover:bg-emerald-700"}`}>
                  {toggleModal.status === "available" ? "Mark Taken" : "Mark Available"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Parking;
