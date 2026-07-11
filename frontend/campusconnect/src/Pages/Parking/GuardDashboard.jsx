import React, { useState, useEffect } from "react";
import { FaParking, FaPlus, FaEdit, FaTrash, FaToggleOn, FaToggleOff, FaCar } from "react-icons/fa";
import {
  getAllParkingSlots,
  createParkingSlot,
  updateParkingSlot,
  deleteParkingSlot,
  toggleParkingSlot,
} from "../../API/API";
import toast from "react-hot-toast";

const GuardDashboard = () => {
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
      toast.error("Failed to load slots");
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
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
              <FaParking className="text-indigo-600" /> Parking Management
            </h1>
            <p className="text-slate-500 text-sm mt-1">Manage parking slots and availability</p>
          </div>
          <button
            onClick={() => { setEditingSlot(null); setForm({ slotNumber: "", location: "", type: "general" }); setShowModal(true); }}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors cursor-pointer"
          >
            <FaPlus /> Add Slot
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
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
            <p className="text-3xl font-bold text-indigo-600">{slots.filter((s) => s.type === "faculty").length}</p>
            <p className="text-sm text-indigo-700 mt-1">Faculty</p>
          </div>
        </div>

        {/* Slots Table */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left px-5 py-3 font-semibold text-slate-600">Slot</th>
                  <th className="text-left px-5 py-3 font-semibold text-slate-600">Location</th>
                  <th className="text-left px-5 py-3 font-semibold text-slate-600">Type</th>
                  <th className="text-left px-5 py-3 font-semibold text-slate-600">Status</th>
                  <th className="text-left px-5 py-3 font-semibold text-slate-600">Vehicle</th>
                  <th className="text-right px-5 py-3 font-semibold text-slate-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {slots.map((slot) => (
                  <tr key={slot.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-3 font-medium text-slate-800">{slot.slotNumber}</td>
                    <td className="px-5 py-3 text-slate-600">{slot.location}</td>
                    <td className="px-5 py-3">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        slot.type === "faculty" ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"
                      }`}>
                        {slot.type}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <span className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full w-fit ${
                        slot.status === "available" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                      }`}>
                        {slot.status === "available" ? <FaCheckCircle /> : <FaTimesCircle />}
                        {slot.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-slate-600">{slot.vehicleNumber || "-"}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => { setToggleModal(slot); setVehicleNumber(""); }} className="p-2 rounded-lg hover:bg-slate-100 text-indigo-600 cursor-pointer" title="Toggle Status">
                          {slot.status === "available" ? <FaToggleOn /> : <FaToggleOff />}
                        </button>
                        <button onClick={() => openEdit(slot)} className="p-2 rounded-lg hover:bg-slate-100 text-blue-600 cursor-pointer" title="Edit">
                          <FaEdit />
                        </button>
                        <button onClick={() => handleDelete(slot.id)} className="p-2 rounded-lg hover:bg-slate-100 text-red-600 cursor-pointer" title="Delete">
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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

const FaCheckCircle = () => <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>;
const FaTimesCircle = () => <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/></svg>;

export default GuardDashboard;
