import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Save,
  Shield,
  Award,
  FileCheck,
  CreditCard,
  Phone,
  Truck,
  Edit2,
  Activity,
  Trash2,
  Plus,
  X,
} from "lucide-react";
import ResponderSidebar from "../../../../components/Responder/ResponderSidebar";

// --- Mock Data ---
const INITIAL_DATA = {
  name: "Sgt. John Miller",
  id: "P-104",
  role: "Patrol Sergeant",
  phone: "555-0199",
  email: "j.miller@police.city.gov",
  bloodType: "O+",
  vehicle: "Ford Explorer (P-104)",
  certifications: [
    {
      name: "Advanced First Aid",
      issuer: "Red Cross",
      status: "Valid",
      expires: "Dec 2025",
    },
    {
      name: "Tactical Response",
      issuer: "Police Academy",
      status: "Valid",
      expires: "Jun 2026",
    },
    {
      name: "Hazardous Materials",
      issuer: "FEMA",
      status: "Expiring Soon",
      expires: "Nov 2023",
    },
  ],
};

// --- Animations ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

export default function ResponderProfilePage() {
  const { id } = useParams();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(INITIAL_DATA);

  // --- Actions ---

  const handleSave = (e) => {
    e.preventDefault();
    setIsEditing(false);
    // In a real app, you would send formData to your API here
    console.log("Saving Profile Data:", formData);
    alert("Profile Updated Successfully");
  };

  // Update specific certification field
  const handleCertChange = (index, field, value) => {
    const updatedCerts = [...formData.certifications];
    updatedCerts[index] = { ...updatedCerts[index], [field]: value };
    setFormData({ ...formData, certifications: updatedCerts });
  };

  // Create new certification
  const addCertification = () => {
    const newCert = { name: "", issuer: "", status: "Valid", expires: "" };
    setFormData({
      ...formData,
      certifications: [...formData.certifications, newCert],
    });
  };

  // Delete certification
  const removeCertification = (index) => {
    const updatedCerts = formData.certifications.filter((_, i) => i !== index);
    setFormData({ ...formData, certifications: updatedCerts });
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <ResponderSidebar />
      <main className="flex-1 ml-64 p-6 lg:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-white">Responder Profile</h1>
          <button
            onClick={() =>
              isEditing
                ? document.getElementById("profile-form").requestSubmit()
                : setIsEditing(true)
            }
            className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${
              isEditing
                ? "bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-500/20"
                : "bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white"
            }`}
          >
            {isEditing ? (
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

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* LEFT: Identity Card */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-zinc-800 to-transparent opacity-20" />

              <div className="relative">
                <div className="w-24 h-24 bg-zinc-800 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold text-zinc-600 border-4 border-zinc-900 shadow-xl">
                  JM
                </div>
                <h2 className="text-xl font-bold text-white">
                  {formData.name}
                </h2>
                <p className="text-zinc-500 text-sm mb-4">{formData.role}</p>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-xs font-bold uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Active Duty
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-zinc-800 pt-6">
                <div className="text-center">
                  <p className="text-zinc-500 text-xs uppercase font-bold">
                    Unit ID
                  </p>
                  <p className="text-white font-mono font-bold text-lg">
                    {formData.id}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-zinc-500 text-xs uppercase font-bold">
                    Station
                  </p>
                  <p className="text-white font-bold text-lg">HQ-01</p>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4">
              <h3 className="text-xs font-bold text-zinc-500 uppercase mb-4 px-2">
                Performance
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-zinc-950 rounded-xl border border-zinc-800">
                  <span className="text-sm text-zinc-400">
                    Monthly Incidents
                  </span>
                  <span className="text-white font-bold">42</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-zinc-950 rounded-xl border border-zinc-800">
                  <span className="text-sm text-zinc-400">
                    Response Time Avg
                  </span>
                  <span className="text-emerald-400 font-bold">4m 12s</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Form & Certs */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-2 space-y-8"
          >
            {/* Personal Info Form */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                  <User className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-white">Personal Information</h3>
              </div>

              <form
                id="profile-form"
                onSubmit={handleSave}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {[
                  {
                    label: "Full Name",
                    value: formData.name,
                    key: "name",
                    icon: User,
                  },
                  {
                    label: "Phone Number",
                    value: formData.phone,
                    key: "phone",
                    icon: Phone,
                  },
                  {
                    label: "Assigned Vehicle",
                    value: formData.vehicle,
                    key: "vehicle",
                    icon: Truck,
                  },
                  {
                    label: "Blood Type",
                    value: formData.bloodType,
                    key: "bloodType",
                    icon: Activity,
                  },
                  {
                    label: "Email Address",
                    value: formData.email,
                    key: "email",
                    icon: CreditCard,
                  },
                  {
                    label: "Rank / Role",
                    value: formData.role,
                    key: "role",
                    icon: Shield,
                  },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="block text-xs font-bold text-zinc-500 uppercase mb-2 ml-1">
                      {field.label}
                    </label>
                    <div className="relative">
                      <field.icon className="absolute left-3 top-3 w-4 h-4 text-zinc-600" />
                      <input
                        disabled={!isEditing}
                        type="text"
                        value={field.value}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            [field.key]: e.target.value,
                          })
                        }
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white disabled:opacity-60 disabled:cursor-not-allowed focus:border-blue-500 focus:outline-none transition-all"
                      />
                    </div>
                  </div>
                ))}
              </form>
            </div>

            {/* Certifications List (CRUD ENABLED) */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-500/10 rounded-lg text-purple-500">
                    <Award className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white">Certifications</h3>
                </div>
                {isEditing && (
                  <button
                    onClick={addCertification}
                    className="text-xs bg-zinc-800 hover:bg-zinc-700 text-white px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors"
                  >
                    <Plus className="w-3 h-3" /> Add New
                  </button>
                )}
              </div>

              <div className="space-y-3">
                <AnimatePresence>
                  {formData.certifications.map((cert, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-zinc-950 border border-zinc-800 rounded-xl group hover:border-zinc-700 transition-colors gap-4"
                    >
                      <div className="flex items-start gap-4 flex-1">
                        <div className="bg-zinc-900 p-2 rounded-lg text-zinc-500 mt-1">
                          <FileCheck className="w-5 h-5" />
                        </div>

                        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-2">
                          {isEditing ? (
                            <>
                              <input
                                type="text"
                                placeholder="Certification Name"
                                value={cert.name}
                                onChange={(e) =>
                                  handleCertChange(i, "name", e.target.value)
                                }
                                className="bg-zinc-900 border border-zinc-700 rounded px-2 py-1 text-sm text-white focus:outline-none focus:border-blue-500"
                              />
                              <input
                                type="text"
                                placeholder="Issuer"
                                value={cert.issuer}
                                onChange={(e) =>
                                  handleCertChange(i, "issuer", e.target.value)
                                }
                                className="bg-zinc-900 border border-zinc-700 rounded px-2 py-1 text-xs text-zinc-300 focus:outline-none focus:border-blue-500"
                              />
                            </>
                          ) : (
                            <div>
                              <p className="font-bold text-white text-sm">
                                {cert.name}
                              </p>
                              <p className="text-xs text-zinc-500">
                                {cert.issuer}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-3">
                        <div className="text-right">
                          {isEditing ? (
                            <div className="flex flex-col gap-1">
                              <select
                                value={cert.status}
                                onChange={(e) =>
                                  handleCertChange(i, "status", e.target.value)
                                }
                                className="bg-zinc-900 border border-zinc-700 rounded px-2 py-1 text-xs text-white focus:outline-none"
                              >
                                <option value="Valid">Valid</option>
                                <option value="Expiring Soon">
                                  Expiring Soon
                                </option>
                                <option value="Expired">Expired</option>
                              </select>
                              <input
                                type="text"
                                placeholder="Expiry (e.g. Dec 2025)"
                                value={cert.expires}
                                onChange={(e) =>
                                  handleCertChange(i, "expires", e.target.value)
                                }
                                className="bg-zinc-900 border border-zinc-700 rounded px-2 py-1 text-[10px] text-zinc-400 focus:outline-none w-24 text-right"
                              />
                            </div>
                          ) : (
                            <>
                              <span
                                className={`text-xs font-bold px-2 py-1 rounded border ${
                                  cert.status === "Valid"
                                    ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                                    : "bg-orange-500/10 text-orange-500 border-orange-500/20"
                                }`}
                              >
                                {cert.status}
                              </span>
                              <p className="text-[10px] text-zinc-500 mt-1">
                                Exp: {cert.expires}
                              </p>
                            </>
                          )}
                        </div>

                        {isEditing && (
                          <button
                            onClick={() => removeCertification(i)}
                            className="p-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {isEditing && formData.certifications.length === 0 && (
                  <div className="text-center p-4 border-2 border-dashed border-zinc-800 rounded-xl text-zinc-500 text-sm">
                    No certifications listed. Click "Add New" to start.
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
