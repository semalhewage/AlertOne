import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Search,
  User,
  Phone,
  MapPin,
  Shield,
  Flame,
  Activity,
  MessageSquare,
  Loader2,
  RefreshCw,
  Anchor,
} from "lucide-react";
import DispatcherSidebar from "../../../../components/Dispatcher/DispatcherSidebar";
import { api } from "../../../../utils/api";
import socketService from "../../../../utils/socket";

export default function DispatcherRespondersPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [responders, setResponders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");

  useEffect(() => {
    fetchResponders();

    
    const socket = socketService.connect(id);

    socket.on("responder-updated", (updatedResponder) => {
      setResponders((prev) =>
        prev.map((r) => (r._id === updatedResponder._id ? updatedResponder : r))
      );
    });

    return () => {
      socket.off("responder-updated");
    };
  }, [id]);

  const fetchResponders = async () => {
    setIsLoading(true);
    try {
      const data = await api.responders.getAll();
      setResponders(data);
    } catch (error) {
      console.error("Failed to fetch responders:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredResponders = responders.filter((r) => {
    const name = r.name || "";
    const responderId = r._id || "";
    const role = r.role || "";
    const contact = r.contact || "";
    const stationName = r.stationLocation?.name || "";

    const matchesSearch =
      name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      responderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stationName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDepartment =
      departmentFilter === "All" || r.department === departmentFilter;

    return matchesSearch && matchesDepartment;
  });

  const allCount = responders.length;
  const policeCount = responders.filter(
    (r) => r.department === "Police"
  ).length;
  const fireCount = responders.filter((r) => r.department === "Fire").length;
  const medicalCount = responders.filter(
    (r) => r.department === "Medical"
  ).length;
  const coastGuardCount = responders.filter(
    (r) => r.department === "Coast Guard"
  ).length;
  const availableCount = responders.filter(
    (r) => r.status === "Available" || r.status === "On Duty"
  ).length;

  const getDepartmentIcon = (department) => {
    switch (department) {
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

  const getDepartmentColor = (department) => {
    switch (department) {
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

  const getStatusBadge = (status) => {
    switch (status) {
      case "Available":
      case "On Duty":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case "En Route":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      case "On Scene":
      case "Deployed":
        return "bg-purple-500/10 text-purple-400 border-purple-500/20";
      case "Off Duty":
        return "bg-zinc-500/10 text-zinc-400 border-zinc-500/20";
      default:
        return "bg-orange-500/10 text-orange-400 border-orange-500/20";
    }
  };

  const handleMessageClick = (responder) => {
    if (responder.userId) {
      navigate(`/app/${id}/dispatcher/messages?chat=${responder.userId}`);
    } else {
      alert(
        "This responder does not have a linked user account for messaging."
      );
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200 flex">
      <DispatcherSidebar />

      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">
              Emergency Response Units
            </h1>
            <p className="text-zinc-500">
              Manage responder assignments and communications
            </p>
          </div>
          <button
            onClick={fetchResponders}
            className="p-2 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-400 hover:text-white transition-colors"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </header>

        {}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4">
            <p className="text-zinc-500 text-xs font-bold uppercase">Total</p>
            <p className="text-2xl font-bold text-white mt-1">{allCount}</p>
          </div>
          <div className="bg-zinc-900/50 border border-indigo-800/50 rounded-xl p-4">
            <p className="text-zinc-500 text-xs font-bold uppercase">Police</p>
            <p className="text-2xl font-bold text-indigo-400 mt-1">
              {policeCount}
            </p>
          </div>
          <div className="bg-zinc-900/50 border border-red-800/50 rounded-xl p-4">
            <p className="text-zinc-500 text-xs font-bold uppercase">Fire</p>
            <p className="text-2xl font-bold text-red-400 mt-1">{fireCount}</p>
          </div>
          <div className="bg-zinc-900/50 border border-emerald-800/50 rounded-xl p-4">
            <p className="text-zinc-500 text-xs font-bold uppercase">Medical</p>
            <p className="text-2xl font-bold text-emerald-400 mt-1">
              {medicalCount}
            </p>
          </div>
          <div className="bg-zinc-900/50 border border-cyan-800/50 rounded-xl p-4">
            <p className="text-zinc-500 text-xs font-bold uppercase">
              Coast Guard
            </p>
            <p className="text-2xl font-bold text-cyan-400 mt-1">
              {coastGuardCount}
            </p>
          </div>
          <div className="bg-zinc-900/50 border border-emerald-800/50 rounded-xl p-4">
            <p className="text-zinc-500 text-xs font-bold uppercase">
              Available
            </p>
            <p className="text-2xl font-bold text-emerald-400 mt-1">
              {availableCount}
            </p>
          </div>
        </div>

        {}
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, role, contact, or station..."
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="bg-zinc-900/50 border border-zinc-800 p-1 rounded-xl flex gap-1">
            {["All", "Police", "Fire", "Medical", "Coast Guard"].map(
              (filter) => (
                <button
                  key={filter}
                  onClick={() => setDepartmentFilter(filter)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                    departmentFilter === filter
                      ? "bg-zinc-800 text-white shadow-lg"
                      : "text-zinc-500 hover:text-white"
                  }`}
                >
                  {filter}
                </button>
              )
            )}
          </div>
        </div>

        {}
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
          </div>
        ) : filteredResponders.length === 0 ? (
          <div className="text-center text-zinc-500 py-16">
            <User className="w-16 h-16 mx-auto mb-4 text-zinc-700" />
            <p>No responders found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResponders.map((responder) => {
              const DepartmentIcon = getDepartmentIcon(responder.department);
              return (
                <div
                  key={responder._id}
                  className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 hover:border-zinc-700 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-3 rounded-xl border ${getDepartmentColor(
                            responder.department
                          )}`}
                        >
                          <DepartmentIcon className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-bold text-white text-sm">
                            {responder.name}
                          </h3>
                          <p className="text-xs text-zinc-500">
                            {responder.role || "Responder"}
                          </p>
                        </div>
                      </div>
                      <div
                        className={`px-2 py-1 rounded-lg text-xs font-bold border ${getStatusBadge(
                          responder.status
                        )}`}
                      >
                        {responder.status}
                      </div>
                    </div>

                    <div className="space-y-3 mb-4 p-3 bg-zinc-950/50 rounded-xl border border-zinc-800/50">
                      <div className="flex items-start gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-zinc-500 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-zinc-300 font-medium text-xs">
                            {responder.stationLocation?.name ||
                              "Station not set"}
                          </p>
                          {responder.stationLocation?.address && (
                            <p className="text-zinc-600 text-xs mt-0.5">
                              {responder.stationLocation.address}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex justify-between text-sm">
                        <span className="text-zinc-500 flex items-center gap-2">
                          <Phone className="w-3 h-3" /> Contact
                        </span>
                        <span className="text-zinc-300 font-mono text-xs">
                          {responder.contact || "N/A"}
                        </span>
                      </div>

                      {responder.assignedIncident && (
                        <div className="flex justify-between text-sm">
                          <span className="text-zinc-500 flex items-center gap-2">
                            <Activity className="w-3 h-3" /> Incident
                          </span>
                          <span className="text-blue-400 font-mono text-xs">
                            Active
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => handleMessageClick(responder)}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs font-bold text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all"
                  >
                    <MessageSquare className="w-4 h-4" /> Message Responder
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
