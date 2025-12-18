import React, { useState, useEffect } from "react"; // Import useEffect
import {
  Users,
  Plus,
  Shield,
  Flame,
  Activity,
  Search,
  Edit,
  Power,
  Loader2, // Import a loading icon
} from "lucide-react";
import AdminSidebar from "../../../../components/Admin/AdminSidebar";

// Modals
import CreateUserModal from "../../../../components/Admin/Modals/CreateUserModal";
import EditUserDrawer from "../../../../components/Admin/Modals/EditUserDrawer";
import DeactivateUserModal from "../../../../components/Admin/Modals/DeactivateUserModal";

export default function AdminUserManagement() {
  // 1. Initialize with EMPTY array (No mock data)
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true); // Loading state

  // Modal States
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [deactivatingUser, setDeactivatingUser] = useState(null);

  // --- FETCH USERS FROM DB ---
  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("http://localhost:3000/api/auth/users");
      const data = await response.json();

      if (response.ok) {
        // Map DB data to UI format if needed (e.g., _id to id)
        const formattedUsers = data.map((u) => ({
          ...u,
          id: u._id, // Ensure we use _id from MongoDB
          status: "Active", // Default status if not in DB
        }));
        setUsers(formattedUsers);
      } else {
        console.error("Failed to fetch users");
      }
    } catch (error) {
      console.error("Error connecting to server:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Run this when the page loads
  useEffect(() => {
    fetchUsers();
  }, []);

  // --- 1. CREATE USER ---
  const handleCreateUser = async (newUser) => {
    try {
      const response = await fetch("http://localhost:3000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });

      const data = await response.json();

      if (response.ok) {
        // Refresh the list from the server to ensure we have the exact DB state
        fetchUsers();
        setIsCreateOpen(false);
        alert(`User created successfully!`);
      } else {
        alert("Failed to create user: " + data.message);
      }
    } catch (error) {
      alert("Server connection failed.");
    }
  };

  // --- 2. UPDATE USER (Placeholder) ---
  const handleUpdateUser = (updatedData) => {
    setUsers(
      users.map((u) => (u.id === updatedData.id ? { ...u, ...updatedData } : u))
    );
    setEditingUser(null);
  };

  // --- 3. DEACTIVATE USER ---
  const handleDeactivateConfirm = () => {
    setUsers(
      users.map((u) =>
        u.id === deactivatingUser.id ? { ...u, status: "Disabled" } : u
      )
    );
    setDeactivatingUser(null);
  };

  // --- HELPERS ---
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRoleBadge = (role) => {
    if (role === "Admin")
      return (
        <span className="bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-1 rounded text-xs font-bold flex items-center gap-1 w-fit">
          <Shield className="w-3 h-3" /> Admin
        </span>
      );
    if (role === "Dispatcher")
      return (
        <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-1 rounded text-xs font-bold flex items-center gap-1 w-fit">
          <Activity className="w-3 h-3" /> Dispatch
        </span>
      );
    return (
      <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-1 rounded text-xs font-bold flex items-center gap-1 w-fit">
        <Flame className="w-3 h-3" /> {role}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">User Management</h1>
            <p className="text-zinc-500 text-sm">
              Manage system access and roles.
            </p>
          </div>
          <div className="flex gap-3">
            <div className="relative w-64">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
              />
            </div>
            <button
              onClick={() => setIsCreateOpen(true)}
              className="bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-violet-900/20"
            >
              <Plus className="w-4 h-4" /> Add User
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
          {isLoading ? (
            <div className="p-12 flex justify-center text-zinc-500">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-900/50 text-zinc-500 font-bold uppercase text-xs border-b border-zinc-800">
                <tr>
                  <th className="p-4">User Identity</th>
                  <th className="p-4">Role & Dept</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-zinc-800/30 transition-colors group"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-xs font-bold text-zinc-400 group-hover:text-white group-hover:border-zinc-600 transition-colors">
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-white">{user.name}</p>
                          <p className="text-xs text-zinc-500 font-mono">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">{getRoleBadge(user.role)}</td>
                    <td className="p-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border ${
                          user.status === "Active"
                            ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                            : "bg-zinc-800 text-zinc-500 border-zinc-700"
                        }`}
                      >
                        {user.status || "Active"}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => setEditingUser(user)}
                          className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeactivatingUser(user)}
                          className="p-2 hover:bg-red-500/10 rounded-lg text-zinc-400 hover:text-red-500"
                        >
                          <Power className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {!isLoading && filteredUsers.length === 0 && (
            <div className="p-12 text-center text-zinc-500">
              <Users className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p>No users found in database.</p>
            </div>
          )}
        </div>
      </main>

      {/* Modals remain the same */}
      <CreateUserModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreate={handleCreateUser}
      />
      <EditUserDrawer
        isOpen={!!editingUser}
        onClose={() => setEditingUser(null)}
        user={editingUser}
        onSave={handleUpdateUser}
      />
      <DeactivateUserModal
        isOpen={!!deactivatingUser}
        onClose={() => setDeactivatingUser(null)}
        user={deactivatingUser}
        onConfirm={handleDeactivateConfirm}
      />
    </div>
  );
}
