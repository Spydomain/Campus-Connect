import React, { useState, useEffect } from "react";
import { FaUtensils, FaClipboardList, FaPlus, FaEdit, FaTrash, FaBoxOpen, FaClock, FaCheck, FaSpinner } from "react-icons/fa";
import {
  getAllMenuItems,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
  getAllCafeteriaOrders,
  updateCafeteriaOrderStatus,
  getCafeteriaStats,
} from "../../API/API";
import toast from "react-hot-toast";

const CafeteriaStaff = () => {
  const [items, setItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({ ordersToday: 0, pendingOrders: 0, activeItems: 0 });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showItemModal, setShowItemModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState({ name: "", description: "", price: "", availableQuantity: "", category: "General" });
  const [imageFile, setImageFile] = useState(null);

  const fetchData = async () => {
    try {
      const [itemsRes, ordersRes, statsRes] = await Promise.all([
        getAllMenuItems(),
        getAllCafeteriaOrders(),
        getCafeteriaStats(),
      ]);
      setItems(itemsRes.data.data || []);
      setOrders(ordersRes.data.data || []);
      setStats(statsRes.data.data || {});
    } catch (err) {
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleItemSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("description", form.description);
    formData.append("price", form.price);
    formData.append("availableQuantity", form.availableQuantity);
    formData.append("category", form.category);
    if (imageFile) formData.append("image", imageFile);

    try {
      if (editingItem) {
        await updateMenuItem(editingItem.id, formData);
        toast.success("Item updated");
      } else {
        await createMenuItem(formData);
        toast.success("Item created");
      }
      setShowItemModal(false);
      setEditingItem(null);
      setForm({ name: "", description: "", price: "", availableQuantity: "", category: "General" });
      setImageFile(null);
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error");
    }
  };

  const handleDeleteItem = async (id) => {
    if (!window.confirm("Delete this item?")) return;
    try {
      await deleteMenuItem(id);
      toast.success("Item deleted");
      fetchData();
    } catch (err) {
      toast.error("Error deleting");
    }
  };

  const handleStatusChange = async (orderId, status) => {
    try {
      await updateCafeteriaOrderStatus(orderId, status);
      toast.success(`Order marked as ${status}`);
      fetchData();
    } catch (err) {
      toast.error("Error updating status");
    }
  };

  const openEditItem = (item) => {
    setEditingItem(item);
    setForm({
      name: item.name,
      description: item.description || "",
      price: item.price,
      availableQuantity: item.availableQuantity,
      category: item.category,
    });
    setShowItemModal(true);
  };

  const statusColor = (status) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-700";
      case "preparing": return "bg-blue-100 text-blue-700";
      case "ready": return "bg-emerald-100 text-emerald-700";
      case "completed": return "bg-slate-100 text-slate-600";
      case "cancelled": return "bg-red-100 text-red-700";
      default: return "bg-slate-100 text-slate-600";
    }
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
              <FaUtensils className="text-orange-500" /> Cafeteria Staff
            </h1>
            <p className="text-slate-500 text-sm mt-1">Manage menu and orders</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-3 mb-8">
          {[
            { key: "dashboard", label: "Dashboard", icon: <FaClipboardList /> },
            { key: "menu", label: "Menu Items", icon: <FaUtensils /> },
            { key: "orders", label: "Orders", icon: <FaBoxOpen /> },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === tab.key ? "bg-indigo-600 text-white shadow-md" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === "dashboard" && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 text-2xl"><FaClipboardList /></div>
                  <div>
                    <p className="text-3xl font-bold text-slate-800">{stats.ordersToday}</p>
                    <p className="text-sm text-slate-500">Orders Today</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-yellow-50 flex items-center justify-center text-yellow-600 text-2xl"><FaClock /></div>
                  <div>
                    <p className="text-3xl font-bold text-slate-800">{stats.pendingOrders}</p>
                    <p className="text-sm text-slate-500">Pending Orders</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 text-2xl"><FaUtensils /></div>
                  <div>
                    <p className="text-3xl font-bold text-slate-800">{stats.activeItems}</p>
                    <p className="text-sm text-slate-500">Active Items</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent orders */}
            <h3 className="text-lg font-bold text-slate-800 mb-4">Recent Orders</h3>
            <div className="space-y-3">
              {orders.slice(0, 5).map((order) => (
                <div key={order.id} className="bg-white rounded-xl border border-slate-100 p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 text-sm font-bold">
                      {order.student?.username?.charAt(0)?.toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{order.student?.username} — {order.item?.name}</p>
                      <p className="text-xs text-slate-400">Qty: {order.quantity} &middot; Rs.{order.totalPrice} &middot; Pickup: {order.pickupTime}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${statusColor(order.status)}`}>{order.status}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Menu Tab */}
        {activeTab === "menu" && (
          <div>
            <div className="flex justify-end mb-4">
              <button
                onClick={() => { setEditingItem(null); setForm({ name: "", description: "", price: "", availableQuantity: "", category: "General" }); setImageFile(null); setShowItemModal(true); }}
                className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors cursor-pointer"
              >
                <FaPlus /> Add Item
              </button>
            </div>
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="text-left px-5 py-3 font-semibold text-slate-600">Item</th>
                    <th className="text-left px-5 py-3 font-semibold text-slate-600">Category</th>
                    <th className="text-left px-5 py-3 font-semibold text-slate-600">Price</th>
                    <th className="text-left px-5 py-3 font-semibold text-slate-600">Stock</th>
                    <th className="text-right px-5 py-3 font-semibold text-slate-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          {item.image ? (
                            <img src={`http://localhost:3000${item.image}`} alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
                          ) : (
                            <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center text-orange-500"><FaUtensils /></div>
                          )}
                          <span className="font-medium text-slate-800">{item.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-slate-600">{item.category}</td>
                      <td className="px-5 py-3 font-semibold text-slate-800">Rs.{item.price}</td>
                      <td className="px-5 py-3">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${item.availableQuantity > 0 ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>
                          {item.availableQuantity}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <button onClick={() => openEditItem(item)} className="p-2 rounded-lg hover:bg-slate-100 text-blue-600 cursor-pointer"><FaEdit /></button>
                          <button onClick={() => handleDeleteItem(item.id)} className="p-2 rounded-lg hover:bg-slate-100 text-red-600 cursor-pointer"><FaTrash /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <p className="text-center text-slate-400 py-10">No orders yet.</p>
            ) : (
              orders.map((order) => (
                <div key={order.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 text-sm font-bold">
                        {order.student?.username?.charAt(0)?.toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800">{order.student?.username}</p>
                        <p className="text-xs text-slate-400">{order.student?.email}</p>
                      </div>
                    </div>
                    <span className={`text-xs font-semibold px-3 py-1.5 rounded-full capitalize ${statusColor(order.status)}`}>{order.status}</span>
                  </div>
                  <div className="flex items-center justify-between bg-slate-50 rounded-xl p-3 mb-3">
                    <div className="flex items-center gap-3">
                      {order.item?.image && (
                        <img src={`http://localhost:3000${order.item.image}`} alt={order.item.name} className="w-10 h-10 rounded-lg object-cover" />
                      )}
                      <div>
                        <p className="text-sm font-medium text-slate-800">{order.item?.name}</p>
                        <p className="text-xs text-slate-500">Qty: {order.quantity} &middot; Rs.{order.totalPrice}</p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-400 flex items-center gap-1"><FaClock /> {order.pickupTime}</p>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {order.status === "pending" && (
                      <>
                        <button onClick={() => handleStatusChange(order.id, "preparing")} className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 cursor-pointer"><FaSpinner className="inline mr-1" /> Start Preparing</button>
                        <button onClick={() => handleStatusChange(order.id, "cancelled")} className="px-3 py-1.5 rounded-lg bg-red-100 text-red-700 text-xs font-semibold hover:bg-red-200 cursor-pointer">Cancel</button>
                      </>
                    )}
                    {order.status === "preparing" && (
                      <button onClick={() => handleStatusChange(order.id, "ready")} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 cursor-pointer"><FaCheck className="inline mr-1" /> Mark Ready</button>
                    )}
                    {order.status === "ready" && (
                      <button onClick={() => handleStatusChange(order.id, "completed")} className="px-3 py-1.5 rounded-lg bg-slate-600 text-white text-xs font-semibold hover:bg-slate-700 cursor-pointer"><FaCheck className="inline mr-1" /> Mark Completed</button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Add/Edit Item Modal */}
        {showItemModal && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowItemModal(false)}>
            <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-lg font-bold text-slate-800 mb-4">{editingItem ? "Edit Item" : "Add Menu Item"}</h3>
              <form onSubmit={handleItemSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                  <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                  <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" rows="2" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Price (Rs.)</label>
                    <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" required min="0" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Quantity</label>
                    <input type="number" value={form.availableQuantity} onChange={(e) => setForm({ ...form, availableQuantity: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" required min="0" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="Snacks">Snacks</option>
                    <option value="Meals">Meals</option>
                    <option value="Drinks">Drinks</option>
                    <option value="General">General</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Image</label>
                  <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm" />
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowItemModal(false)} className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 cursor-pointer">Cancel</button>
                  <button type="submit" className="flex-1 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 cursor-pointer">{editingItem ? "Update" : "Create"}</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CafeteriaStaff;
