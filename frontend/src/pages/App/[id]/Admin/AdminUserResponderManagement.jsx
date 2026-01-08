import { useState, useEffect } from "react";
import {
  Shield,
  Flame,
  Activity,
  Plus,
  Search,
  Pen,
  Trash2,
  Loader2,
  MapPin,
  Phone,
  Anchor,
  Users,
  Badge,
} from "lucide-react";
import AdminSidebar from "../../../../components/Admin/AdminSidebar";
import { api } from "../../../../utils/api";
import RegisterResponderModal from "../../../../components/Admin/Modals/RegisterResponderModal";
import EditResponderModal from "../../../../components/Admin/Modals/EditResponderModal";

export default function AdminUserResponderManagement() {
  const [activeTab, setActiveTab] = useState("users"); 
  const [users, setUsers] = useState([]);
  const [responders, setResponders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [deptFilter, setDeptFilter] = useState("All");

  
  const [isRegisterResponderOpen, setIsRegisterResponderOpen] = useState(false);
  const [editingResponder, setEditingResponder] = useState(null);
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [usersData, respondersData] = await Promise.all([
        api.users.getAll(),
        api.responders.getAll(),
      ]);
      setUsers(usersData);
      setResponders(respondersData);
    } catch (error) {
      console.error("Failed to fetch data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  
  const handleAddUser = async (data) => {
    try {
      await api.users.create(data);
      await fetchData();
      setIsAddUserOpen(false);
    } catch (error) {
      alert("Failed to create user: " + error.message);
    }
  };

  const handleDeleteUser = async (id, name) => {
    if (!window.confirm(`Delete user ${name}? This cannot be undone.`)) return;
    try {
      await api.users.delete(id);
      await fetchData();
    } catch (error) {
      alert("Failed to delete user: " + error.message);
    }
  };

  
  const handleRegisterResponder = async (data) => {
    try {
      await api.responders.create(data);
      await fetchData();
      setIsRegisterResponderOpen(false);
    } catch (error) {
      alert("Failed to register responder: " + error.message);
    }
  };

  const handleUpdateResponder = async (updatedData) => {
    try {
      await api.responders.update(editingResponder._id, updatedData);
      await fetchData();
      setEditingResponder(null);
    } catch (error) {
      alert("Failed to update responder: " + error.message);
    }
  };

  const handleDeleteResponder = async (id, name) => {
    if (!window.confirm(`Delete responder ${name}? This cannot be undone.`))
      return;
    try {
      await api.responders.delete(id);
      await fetchData();
    } catch (error) {
      alert("Failed to delete responder: " + error.message);
    }
  };

  
  const filteredUsers = users.filter((u) => {
    if (u.role === "Responder") return false; 
    const matchesRole = roleFilter === "All" || u.role === roleFilter;
    const matchesSearch =
      (u.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (u.email || "").toLowerCase().includes(search.toLowerCase()) ||
      (u.dept || "").toLowerCase().includes(search.toLowerCase());
    return matchesRole && matchesSearch;
  });

  const filteredResponders = responders.filter((r) => {
    const matchesDept = deptFilter === "All" || r.department === deptFilter;
    const matchesSearch =
      (r.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (r.role || "").toLowerCase().includes(search.toLowerCase()) ||
      (r.contact || "").toLowerCase().includes(search.toLowerCase());
    return matchesDept && matchesSearch;
  });

  const getDepartmentIcon = (dept) => {
    switch (dept) {
      case "Police":
        return Shield;
      case "Fire":
        return Flame;
      case "Medical":
        return Activity;
      case "Coast Guard":
        return Anchor;
      default:
        return Shield;
    }
  };

  const getDepartmentColor = (dept) => {
    switch (dept) {
      case "Police":
        return "text-indigo-400 bg-indigo-500/10 border-indigo-500/20";
      case "Fire":
        return "text-red-400 bg-red-500/10 border-red-500/20";
      case "Medical":
        return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
      case "Coast Guard":
        return "text-cyan-400 bg-cyan-500/10 border-cyan-500/20";
      default:
        return "text-zinc-400 bg-zinc-500/10 border-zinc-500/20";
    }
  };

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case "Admin":
        return "bg-violet-500/10 text-violet-400 border-violet-500/20";
      case "Dispatcher":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      case "Responder":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      default:
        return "bg-zinc-500/10 text-zinc-400 border-zinc-500/20";
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <AdminSidebar />

      <main className="flex-1 ml-64 p-8">
        {}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">
              User & Responder Management
            </h1>
            <p className="text-zinc-500 text-sm">
              Manage system users and emergency responders
            </p>
          </div>
          <button
            onClick={() =>
              activeTab === "users"
                ? setIsAddUserOpen(true)
                : setIsRegisterResponderOpen(true)
            }
            className="bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-violet-900/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            {activeTab === "users" ? "Add User" : "Register Responder"}
          </button>
        </div>

        {}
        <div className="flex gap-2 mb-6 bg-zinc-900/50 border border-zinc-800 p-1 rounded-xl w-fit">
          <button
            onClick={() => setActiveTab("users")}
            className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${
              activeTab === "users"
                ? "bg-zinc-800 text-white shadow-lg"
                : "text-zinc-500 hover:text-white"
            }`}
          >
            <Users className="w-4 h-4" />
            Users ({users.length})
          </button>
          <button
            onClick={() => setActiveTab("responders")}
            className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${
              activeTab === "responders"
                ? "bg-zinc-800 text-white shadow-lg"
                : "text-zinc-500 hover:text-white"
            }`}
          >
            <Shield className="w-4 h-4" />
            Responders ({responders.length})
          </button>
        </div>

        {}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          {activeTab === "users" ? (
            <div className="bg-zinc-900/50 border border-zinc-800 p-1 rounded-xl flex gap-1">
              {["All", "Admin", "Dispatcher"].map((f) => (
                <button
                  key={f}
                  onClick={() => setRoleFilter(f)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    roleFilter === f
                      ? "bg-zinc-800 text-white"
                      : "text-zinc-500"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          ) : (
            <div className="bg-zinc-900/50 border border-zinc-800 p-1 rounded-xl flex gap-1 flex-wrap">
              {["All", "Police", "Fire", "Medical", "Coast Guard"].map((f) => (
                <button
                  key={f}
                  onClick={() => setDeptFilter(f)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                    deptFilter === f
                      ? "bg-zinc-800 text-white"
                      : "text-zinc-500"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          )}

          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder={
                activeTab === "users"
                  ? "Search users..."
                  : "Search responders..."
              }
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
            />
          </div>
        </div>

        {}
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-8 h-8 text-violet-500 animate-spin" />
          </div>
        ) : (
          <>
            {activeTab === "users" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredUsers.map((user) => (
                  <div
                    key={user._id}
                    className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-all"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-white font-bold">
                          {user.name?.charAt(0) || "U"}
                        </div>
                        <div>
                          <h3 className="font-bold text-white">{user.name}</h3>
                          <p className="text-xs text-zinc-500">{user.email}</p>
                        </div>
                      </div>
                      <div
                        className={`px-2 py-1 rounded-lg text-[10px] font-bold border ${getRoleBadgeColor(
                          user.role
                        )}`}
                      >
                        {user.role}
                      </div>
                    </div>

                    {user.dept && (
                      <div className="flex items-center gap-2 mb-4 p-3 bg-zinc-950/50 rounded-xl">
                        <Badge className="w-4 h-4 text-zinc-500" />
                        <span className="text-sm text-zinc-300">
                          {user.dept} Department
                        </span>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleDeleteUser(user._id, user.name)}
                        className="flex-1 flex items-center justify-center gap-2 py-2 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 hover:bg-red-500/20"
                      >
                        <Trash2 className="w-3 h-3" /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredResponders.map((responder) => {
                  const DeptIcon = getDepartmentIcon(responder.department);
                  return (
                    <div
                      key={responder._id}
                      className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-all"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-3 rounded-xl border ${getDepartmentColor(
                              responder.department
                            )}`}
                          >
                            <DeptIcon className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="font-bold text-white text-sm">
                              {responder.name}
                            </h3>
                            <p className="text-xs text-zinc-500">
                              {responder.role}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 mb-4 p-3 bg-zinc-950/50 rounded-xl text-xs">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3 h-3 text-zinc-500" />
                          <span className="text-zinc-300 truncate">
                            {responder.stationLocation?.name || "No station"}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-3 h-3 text-zinc-500" />
                          <span className="text-zinc-400">
                            {responder.contact || "N/A"}
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => setEditingResponder(responder)}
                          className="flex-1 flex items-center justify-center gap-2 py-2 bg-zinc-800 rounded-xl text-xs font-bold hover:bg-zinc-700"
                        >
                          <Pen className="w-3 h-3" /> Edit
                        </button>
                        <button
                          onClick={() =>
                            handleDeleteResponder(responder._id, responder.name)
                          }
                          className="px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 hover:bg-red-500/20"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </main>

      {}
      <RegisterResponderModal
        isOpen={isRegisterResponderOpen}
        onClose={() => setIsRegisterResponderOpen(false)}
        onRegister={handleRegisterResponder}
      />

      <EditResponderModal
        isOpen={!!editingResponder}
        onClose={() => setEditingResponder(null)}
        responder={editingResponder}
        onSave={handleUpdateResponder}
      />

      {}
      {isAddUserOpen && (
        <AddUserModal
          onClose={() => setIsAddUserOpen(false)}
          onSave={handleAddUser}
        />
      )}
    </div>
  );
}


function AddUserModal({ onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "Dispatcher",
    dept: "N/A",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-zinc-900 rounded-2xl border border-zinc-800 w-full max-w-md p-6">
        <h2 className="text-xl font-bold text-white mb-4">Add New User</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-zinc-400 mb-2">Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-sm text-zinc-400 mb-2">Email</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-sm text-zinc-400 mb-2">Password</label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-sm text-zinc-400 mb-2">Role</label>
            <select
              value={formData.role}
              onChange={(e) =>
                setFormData({ ...formData, role: e.target.value })
              }
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-white"
            >
              <option value="Dispatcher">Dispatcher</option>
              <option value="Admin">Admin</option>
            </select>
          </div>
          <div className="flex gap-2 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white py-2 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-violet-600 hover:bg-violet-500 text-white py-2 rounded-lg font-bold"
            >
              Create User
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

//responder modal Done