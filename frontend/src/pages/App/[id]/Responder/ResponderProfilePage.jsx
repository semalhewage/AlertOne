import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  User,
  Save,
  Shield,
  Award,
 FileCheck,
  Mail,
  Phone,
  Edit2,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import ResponderSidebar from "../../../../components/Responder/ResponderSidebar";
import { api } from "../../../../utils/api";

export default function ResponderProfilePage() {
  const { id } = useParams();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [userData, setUserData] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    dept: "",
  });
  const [stats, setStats] = useState({
    monthlyIncidents: 0,
    totalIncidents: 0,
    avgResponseTime: "0m 0s",
  });

  useEffect(() => {
    fetchUserData();
    fetchStats();
  }, [id]);

  const fetchUserData = async () => {
    try {
      setIsLoading(true);
      const user = await api.users.getById(id);
      setUserData(user);
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        dept: user.dept || "",
      });
    } catch (error) {
      console.error("Failed to fetch user data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const incidents = await api.incidents.getAll();
      const myIncidents = incidents.filter((inc) =>
        inc.assignedResponders?.some((r) => r._id === id || r === id)
      );

      const now = new Date();
      const thisMonth = myIncidents.filter((inc) => {
        const incDate = new Date(inc.createdAt);
        return (
          incDate.getMonth() === now.getMonth() &&
          incDate.getFullYear() === now.getFullYear()
        );
      });

      setStats({
        monthlyIncidents: thisMonth.length,
        totalIncidents: myIncidents.length,
        avgResponseTime: "4m 30s", 
      });
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (isSaving) return;

    setIsSaving(true);
    try {
      await api.users.update(id, formData);
      setIsEditing(false);
      await fetchUserData();
      alert("Profile updated successfully!");
    } catch (error) {
      console.error("Failed to update profile:", error);
      alert("Failed to update profile: " + error.message);
    } finally {
      setIsSaving(false);
    }
  };

  const getInitials = (name) => {
    if (!name) return "R";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex">
        <ResponderSidebar />
        <main className="flex-1 ml-64 p-12 flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <ResponderSidebar />
      <main className="flex-1 ml-64 p-6 lg:p-8">
        {}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-white">Responder Profile</h1>
          <button
            onClick={() =>
              isEditing
                ? document.getElementById("profile-form").requestSubmit()
                : setIsEditing(true)
            }
            disabled={isSaving}
            className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all disabled:opacity-50 ${
              isEditing
                ? "bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-500/20"
                : "bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white"
            }`}
          >
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Saving...
              </>
            ) : isEditing ? (
              <>
                <Save className="w-4 h-4" /> Save Changes
              </>
            ) : (
              <>
                <Edit2 className="w-4 h-4" /> Edit Profile
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-emerald-900/20 to-transparent" />

              <div className="relative">
                <div className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold text-white border-4 border-zinc-900 shadow-xl">
                  {getInitials(formData.name)}
                </div>
                <h2 className="text-xl font-bold text-white">
                  {formData.name || "Responder"}
                </h2>
                <p className="text-zinc-500 text-sm mb-4">
                  {userData?.role || "Responder"} • {formData.dept || "Department"}
                </p>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-xs font-bold uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Active Duty
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-zinc-800 pt-6">
                <div className="text-center">
                  <p className="text-zinc-500 text-xs uppercase font-bold">
                    User ID
                  </p>
                  <p className="text-white font-mono font-bold text-sm mt-1">
                    {id.slice(-8)}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-zinc-500 text-xs uppercase font-bold">
                    Status
                  </p>
                  <p className="text-emerald-400 font-bold text-sm mt-1">Online</p>
                </div>
              </div>
            </div>

            {}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4">
              <h3 className="text-xs font-bold text-zinc-500 uppercase mb-4 px-2">
                Performance Stats
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-zinc-950 rounded-xl border border-zinc-800">
                  <span className="text-sm text-zinc-400">
                    Monthly Incidents
                  </span>
                  <span className="text-white font-bold">{stats.monthlyIncidents}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-zinc-950 rounded-xl border border-zinc-800">
                  <span className="text-sm text-zinc-400">
                    Total Incidents
                  </span>
                  <span className="text-white font-bold">{stats.totalIncidents}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-zinc-950 rounded-xl border border-zinc-800">
                  <span className="text-sm text-zinc-400">
                    Avg Response
                  </span>
                  <span className="text-emerald-400 font-bold">{stats.avgResponseTime}</span>
                </div>
              </div>
            </div>
          </div>

          {}
          <div className="lg:col-span-2 space-y-8">
            {}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-500">
                  <User className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-white">Personal Information</h3>
              </div>

              <form
                id="profile-form"
                onSubmit={handleSave}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div>
                  <label className="block text-xs font-bold text-zinc-500 uppercase mb-2 ml-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-4 h-4 text-zinc-600" />
                    <input
                      disabled={!isEditing}
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white disabled:opacity-60 disabled:cursor-not-allowed focus:border-emerald-500 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-500 uppercase mb-2 ml-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-4 h-4 text-zinc-600" />
                    <input
                      disabled={!isEditing}
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white disabled:opacity-60 disabled:cursor-not-allowed focus:border-emerald-500 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-500 uppercase mb-2 ml-1">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 w-4 h-4 text-zinc-600" />
                    <input
                      disabled={!isEditing}
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white disabled:opacity-60 disabled:cursor-not-allowed focus:border-emerald-500 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-500 uppercase mb-2 ml-1">
                    Department
                  </label>
                  <div className="relative">
                    <Shield className="absolute left-3 top-3 w-4 h-4 text-zinc-600" />
                    <input
                      disabled={!isEditing}
                      type="text"
                      value={formData.dept}
                      onChange={(e) =>
                        setFormData({ ...formData, dept: e.target.value })
                      }
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white disabled:opacity-60 disabled:cursor-not-allowed focus:border-emerald-500 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-zinc-500 uppercase mb-2 ml-1">
                    Role
                  </label>
                  <div className="relative">
                    <Award className="absolute left-3 top-3 w-4 h-4 text-zinc-600" />
                    <input
                      disabled
                      type="text"
                      value={userData?.role || "Responder"}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-500 cursor-not-allowed"
                    />
                  </div>
                  <p className="text-xs text-zinc-600 mt-2 ml-1">
                    Role cannot be changed. Contact administrator for role updates.
                  </p>
                </div>
              </form>
            </div>

            {}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                  <FileCheck className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-white">Account Status</h3>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-zinc-950 rounded-xl">
                  <span className="text-sm text-zinc-400">Account Created</span>
                  <span className="text-white text-sm">
                    {new Date(userData?.createdAt || Date.now()).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-zinc-950 rounded-xl">
                  <span className="text-sm text-zinc-400">Last Updated</span>
                  <span className="text-white text-sm">
                    {new Date(userData?.updatedAt || Date.now()).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-emerald-950/30 border border-emerald-500/20 rounded-xl">
                  <span className="text-sm text-emerald-400 inline-flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Account Status
                  </span>
                  <span className="text-emerald-400 text-sm font-bold">Verified</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
