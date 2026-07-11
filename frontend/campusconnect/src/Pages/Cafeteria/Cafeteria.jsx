import React, { useState, useEffect } from "react";
import { FaUtensils, FaShoppingBag, FaClock, FaCheck, FaMinus, FaPlus, FaEdit, FaTrash, FaSpinner, FaClipboardList, FaBoxOpen } from "react-icons/fa";
import {
  getAllMenuItems,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
  placeCafeteriaOrder,
  getMyCafeteriaOrders,
  getAllCafeteriaOrders,
  updateCafeteriaOrderStatus,
  getCafeteriaStats,
} from "../../API/API";
import toast from "react-hot-toast";

const pickupSlots = [
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
  "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "3:00 PM", "3:30 PM", "4:00 PM",
];

const Cafeteria = () => {
  let userRole = "";
  try {
    const u = JSON.parse(localStorage.getItem("user"));
    userRole = u?.role || "";
  } catch (e) {}
  const isStaff = userRole === "admin" || userRole === "cafeteria_staff";
  const [items, setItems] = useState([]);
  const [myOrders, setMyOrders] = useState([]);
  const [allOrders, setAllOrders] = useState([]);
  const [stats, setStats] = useState({ ordersToday: 0, pendingOrders: 0, activeItems: 0 });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("menu");
  const [orderModal, setOrderModal] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [pickupTime, setPickupTime] = useState("");
  const [ordering, setOrdering] = useState(false);
  const [showItemModal, setShowItemModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState({ name: "", description: "", price: "", availableQuantity: "", category: "Snacks" });
  const [imageFile, setImageFile] = useState(null);

  const fetchData = async () => {
    try {
      const promises = [getAllMenuItems(), getMyCafeteriaOrders()];
      if (isStaff) {
        promises.push(getAllCafeteriaOrders(), getCafeteriaStats());
      }
      const results = await Promise.all(promises);
      setItems(results[0].data.data || []);
      setMyOrders(results[1].data.data || []);
      if (isStaff && results[2]) {
        setAllOrders(results[2].data.data || []);
        setStats(results[3]?.data.data || {});
      }
    } catch (err) {
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOrder = async () => {
    if (!pickupTime) return toast.error("Select a pickup time");
    setOrdering(true);
    try {
      await placeCafeteriaOrder({ itemId: orderModal.id, quantity, pickupTime });
      toast.success("Order placed!");
      setOrderModal(null);
      setQuantity(1);
      setPickupTime("");
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error placing order");
    } finally {
      setOrdering(false);
    }
  };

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
      setForm({ name: "", description: "", price: "", availableQuantity: "", category: "Snacks" });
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
    setForm({ name: item.name, description: item.description || "", price: item.price, availableQuantity: item.availableQuantity, category: item.category });
    setShowItemModal(true);
  };

  const categories = [...new Set(items.map((i) => i.category))];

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
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-700 px-5 py-2 rounded-full text-sm font-semibold mb-4">
            <FaUtensils /> Campus Cafeteria
          </div>
          <h1 className="text-3xl font-bold text-slate-800">Cafeteria</h1>
          <p className="text-slate-500 mt-2">Browse the menu and place your order</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-3 mb-8 justify-center flex-wrap">
          <button onClick={() => setActiveTab("menu")} className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${activeTab === "menu" ? "bg-indigo-600 text-white shadow-md" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"}`}>
            <FaUtensils className="inline mr-2" /> Menu
          </button>
          <button onClick={() => setActiveTab("orders")} className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${activeTab === "orders" ? "bg-indigo-600 text-white shadow-md" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"}`}>
            <FaShoppingBag className="inline mr-2" /> My Orders ({myOrders.length})
          </button>
          {isStaff && (
            <>
              <button onClick={() => setActiveTab("all-orders")} className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${activeTab === "all-orders" ? "bg-indigo-600 text-white shadow-md" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"}`}>
                <FaBoxOpen className="inline mr-2" /> All Orders ({allOrders.length})
              </button>
              <button onClick={() => setActiveTab("manage")} className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${activeTab === "manage" ? "bg-indigo-600 text-white shadow-md" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"}`}>
                <FaClipboardList className="inline mr-2" /> Manage Items
              </button>
            </>
          )}
        </div>

        {/* Menu Tab */}
        {activeTab === "menu" && (
          <div className="space-y-8">
            {categories.map((cat) => (
              <div key={cat}>
                <h2 className="text-lg font-bold text-slate-800 mb-4">{cat}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.filter((i) => i.category === cat).map((item) => (
                    <div key={item.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                      {item.image && <img src={`http://localhost:3000${item.image}`} alt={item.name} className="w-full h-40 object-cover" />}
                      <div className="p-5">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-bold text-slate-800">{item.name}</h3>
                          <span className="text-lg font-bold text-indigo-600">Rs.{item.price}</span>
                        </div>
                        {item.description && <p className="text-sm text-slate-500 mb-3">{item.description}</p>}
                        <div className="flex items-center justify-between">
                          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${item.availableQuantity > 0 ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>
                            Available: {item.availableQuantity}
                          </span>
                          <div className="flex items-center gap-2">
                            <button onClick={() => { setOrderModal(item); setQuantity(1); setPickupTime(""); }} disabled={item.availableQuantity === 0} className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors cursor-pointer">
                              Order
                            </button>
                            {isStaff && (
                              <div className="flex gap-1">
                                <button onClick={() => openEditItem(item)} className="p-2 rounded-lg hover:bg-slate-100 text-blue-600 cursor-pointer"><FaEdit /></button>
                                <button onClick={() => handleDeleteItem(item.id)} className="p-2 rounded-lg hover:bg-slate-100 text-red-600 cursor-pointer"><FaTrash /></button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {items.length === 0 && <p className="text-center text-slate-400 py-10">No menu items available yet.</p>}
          </div>
        )}

        {/* My Orders Tab */}
        {activeTab === "orders" && (
          <div className="space-y-4">
            {myOrders.length === 0 ? (
              <p className="text-center text-slate-400 py-10">No orders yet.</p>
            ) : (
              myOrders.map((order) => (
                <div key={order.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {order.item?.image && <img src={`http://localhost:3000${order.item.image}`} alt={order.item.name} className="w-14 h-14 rounded-xl object-cover" />}
                    <div>
                      <h3 className="font-bold text-slate-800">{order.item?.name}</h3>
                      <p className="text-sm text-slate-500">Qty: {order.quantity} &middot; Rs.{order.totalPrice}</p>
                      <p className="text-xs text-slate-400 flex items-center gap-1 mt-1"><FaClock /> Pickup: {order.pickupTime}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1.5 rounded-full capitalize ${statusColor(order.status)}`}>{order.status}</span>
                </div>
              ))
            )}
          </div>
        )}

        {/* All Orders Tab (staff/admin) */}
        {activeTab === "all-orders" && isStaff && (
          <div className="space-y-4">
            {allOrders.length === 0 ? (
              <p className="text-center text-slate-400 py-10">No orders yet.</p>
            ) : (
              allOrders.map((order) => (
                <div key={order.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 text-sm font-bold">{order.student?.username?.charAt(0)?.toUpperCase()}</div>
                      <div>
                        <p className="font-semibold text-slate-800">{order.student?.username}</p>
                        <p className="text-xs text-slate-400">{order.student?.email}</p>
                      </div>
                    </div>
                    <span className={`text-xs font-semibold px-3 py-1.5 rounded-full capitalize ${statusColor(order.status)}`}>{order.status}</span>
                  </div>
                  <div className="flex items-center justify-between bg-slate-50 rounded-xl p-3 mb-3">
                    <div className="flex items-center gap-3">
                      {order.item?.image && <img src={`http://localhost:3000${order.item.image}`} alt={order.item.name} className="w-10 h-10 rounded-lg object-cover" />}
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
                    {order.status === "preparing" && <button onClick={() => handleStatusChange(order.id, "ready")} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 cursor-pointer"><FaCheck className="inline mr-1" /> Mark Ready</button>}
                    {order.status === "ready" && <button onClick={() => handleStatusChange(order.id, "completed")} className="px-3 py-1.5 rounded-lg bg-slate-600 text-white text-xs font-semibold hover:bg-slate-700 cursor-pointer"><FaCheck className="inline mr-1" /> Mark Completed</button>}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Manage Items Tab (staff/admin) */}
        {activeTab === "manage" && isStaff && (
          <div>
            <div className="flex justify-end mb-4">
              <button onClick={() => { setEditingItem(null); setForm({ name: "", description: "", price: "", availableQuantity: "", category: "Snacks" }); setImageFile(null); setShowItemModal(true); }} className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors cursor-pointer">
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
                          {item.image ? <img src={`http://localhost:3000${item.image}`} alt={item.name} className="w-10 h-10 rounded-lg object-cover" /> : <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center text-orange-500"><FaUtensils /></div>}
                          <span className="font-medium text-slate-800">{item.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-slate-600">{item.category}</td>
                      <td className="px-5 py-3 font-semibold text-slate-800">Rs.{item.price}</td>
                      <td className="px-5 py-3"><span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${item.availableQuantity > 0 ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>{item.availableQuantity}</span></td>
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

        {/* Order Modal */}
        {orderModal && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setOrderModal(null)}>
            <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-lg font-bold text-slate-800 mb-1">Place Order</h3>
              <p className="text-sm text-slate-500 mb-5">{orderModal.name} — Rs.{orderModal.price}</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Quantity</label>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer"><FaMinus /></button>
                    <span className="text-lg font-bold w-8 text-center">{quantity}</span>
                    <button onClick={() => setQuantity(Math.min(orderModal.availableQuantity, quantity + 1))} className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer"><FaPlus /></button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Pickup Time</label>
                  <select value={pickupTime} onChange={(e) => setPickupTime(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="">Select time</option>
                    {pickupSlots.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="bg-slate-50 rounded-xl p-4 flex justify-between items-center">
                  <span className="text-sm text-slate-600">Total</span>
                  <span className="text-lg font-bold text-indigo-600">Rs.{orderModal.price * quantity}</span>
                </div>
              </div>
              <div className="flex gap-3 mt-5">
                <button onClick={() => setOrderModal(null)} className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 cursor-pointer">Cancel</button>
                <button onClick={handleOrder} disabled={ordering} className="flex-1 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50 cursor-pointer">{ordering ? "Ordering..." : "Confirm Order"}</button>
              </div>
            </div>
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

export default Cafeteria;
