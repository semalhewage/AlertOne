import React, { useState } from "react";
import {
  Users,
  MoreHorizontal,
  Plus,
  Shield,
  Flame,
  Activity,
  Search,
  Filter,
  Edit,
  Power,
} from "lucide-react";
import AdminSidebar from "../../../../components/Admin/AdminSidebar";

// Import the Modals & Drawers we created
import CreateUserModal from "../../../../components/Admin/Modals/CreateUserModal";
import EditUserDrawer from "../../../../components/Admin/Modals/EditUserDrawer";
import DeactivateUserModal from "../../../../components/Admin/Modals/DeactivateUserModal";

// Mock Data
const INITIAL_USERS = [
  {
    id: "USR-001",
    name: "Sgt. John Miller",
    email: "john.m@police.gov",
    role: "Responder",
    dept: "Police",
    status: "Active",
  },
  {
    id: "USR-002",
    name: "Sarah Connor",
    email: "sarah.c@dispatch.hq",
    role: "Dispatcher",
    dept: "HQ",
    status: "Active",
  },
  {
    id: "USR-003",
    name: "Mike Ross",
    email: "mike.r@fire.dept",
    role: "Responder",
    dept: "Fire",
    status: "Disabled",
  },
  {
    id: "USR-004",
    name: "Admin Sys",
    email: "root@admin.gov",
    role: "Admin",
    dept: "IT",
    status: "Active",
  },
];

export default function AdminUserManagement() {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [searchTerm, setSearchTerm] = useState("");

  // Modal States
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null); // If not null, Drawer is open
  const [deactivatingUser, setDeactivatingUser] = useState(null); // If not null, Warning Modal is open

  // --- HANDLERS ---

  // 1. Create User
  const handleCreateUser = (newUser) => {
    const userWithId = {
      ...newUser,
      id: `USR-${Math.floor(Math.random() * 1000)}`,
      status: "Active",
      dept: "General", // Default for now
    };
    setUsers([userWithId, ...users]);
    setIsCreateOpen(false);
  };

  // 2. Update User (Mock)
  const handleUpdateUser = () => {
    // In a real app, you'd pull the form data from the drawer here
    alert("User details updated successfully!");
    setEditingUser(null);
  };

  // 3. Deactivate User
  const handleDeactivateConfirm = () => {
    setUsers(
      users.map((u) =>
        u.id === deactivatingUser.id ? { ...u, status: "Disabled" } : u
      )
    );
    setDeactivatingUser(null);
  };

  // Filter Logic
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRoleBadge = (role, dept) => {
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

    // Responders
    const color =
      dept === "Fire"
        ? "text-red-400 border-red-500/20 bg-red-500/10"
        : "text-emerald-400 border-emerald-500/20 bg-emerald-500/10";
    return (
      <span
        className={`${color} border px-2 py-1 rounded text-xs font-bold flex items-center gap-1 w-fit`}
      >
        <Flame className="w-3 h-3" /> {role}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <AdminSidebar />

      <main className="flex-1 ml-64 p-8">
        {/* Header & Toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">User Management</h1>
            <p className="text-zinc-500 text-sm">
              Manage access, roles, and system security.
            </p>
          </div>

          <div className="flex gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
              />
            </div>
            <button
              onClick={() => setIsCreateOpen(true)}
              className="bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-violet-900/20 transition-all"
            >
              <Plus className="w-4 h-4" />{" "}
              <span className="hidden md:inline">Add User</span>
            </button>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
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
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-white">{user.name}</p>
                        <p className="text-xs text-zinc-500 font-mono">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">{getRoleBadge(user.role, user.dept)}</td>
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border ${
                        user.status === "Active"
                          ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                          : "bg-zinc-800 text-zinc-500 border-zinc-700"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => setEditingUser(user)}
                        className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors"
                        title="Edit Details"
                      >
                        <Edit className="w-4 h-4" />
                      </button>

                      {user.status === "Active" ? (
                        <button
                          onClick={() => setDeactivatingUser(user)}
                          className="p-2 hover:bg-red-500/10 rounded-lg text-zinc-400 hover:text-red-500 transition-colors"
                          title="Deactivate Account"
                        >
                          <Power className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => handleDeactivateConfirm()} // Re-activate logic (simplified)
                          className="p-2 hover:bg-emerald-500/10 rounded-lg text-zinc-400 hover:text-emerald-500 transition-colors"
                          title="Reactivate Account"
                        >
                          <Power className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredUsers.length === 0 && (
            <div className="p-12 text-center text-zinc-500">
              <Users className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p>No users found matching "{searchTerm}"</p>
            </div>
          )}
        </div>
      </main>

      {/* --- MODALS & DRAWERS --- */}

      {/* 1. Create User Modal */}
      <CreateUserModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreate={handleCreateUser}
      />

      {/* 2. Edit User Drawer */}
      <EditUserDrawer
        isOpen={!!editingUser}
        onClose={() => setEditingUser(null)}
        user={editingUser}
        onSave={handleUpdateUser}
      />

      {/* 3. Deactivate Warning */}
      <DeactivateUserModal
        isOpen={!!deactivatingUser}
        onClose={() => setDeactivatingUser(null)}
        user={deactivatingUser}
        onConfirm={handleDeactivateConfirm}
      />
    </div>
  );
}
