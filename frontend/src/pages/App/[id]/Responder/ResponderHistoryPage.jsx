import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Calendar,
  Clock,
  ChevronRight,
  CheckCircle2,
  History,
  Loader2,
  MapPin,
} from "lucide-react";
import ResponderSidebar from "../../../../components/Responder/ResponderSidebar";
import { api } from "../../../../utils/api";

export default function ResponderHistoryPage() {
  const { id } = useParams();
  const [incidents, setIncidents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetchHistory();
  }, [id]);

  const fetchHistory = async () => {
    try {
      setIsLoading(true);
      const [allIncidents, allResponders] = await Promise.all([
        api.incidents.getAll(),
        api.responders.getAll(),
      ]);

      
      
      const myResponder = allResponders.find(
        (r) => String(r.userId?._id || r.userId) === String(id)
      );

      if (!myResponder) {
        console.warn("Responder profile not found for user", id);
        setIncidents([]);
        return;
      }

      
      const myIncidents = allIncidents.filter((inc) =>
        inc.assignedResponders?.some(
          (r) =>
            String(r._id || r) === String(myResponder._id) ||
            String(r._id || r) === String(id) 
        )
      );

      
      const sorted = myIncidents.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );

      setIncidents(sorted);
    } catch (error) {
      console.error("Failed to fetch history:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredIncidents = incidents.filter((inc) => {
    if (filter === "All") return true;
    if (filter === "Completed")
      return ["Resolved", "Closed"].includes(inc.status);
    if (filter === "Active")
      return !["Resolved", "Closed"].includes(inc.status);
    return true;
  });

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Resolved":
      case "Closed":
        return "text-emerald-500";
      case "On Scene":
      case "In Progress":
        return "text-purple-500";
      case "Dispatched":
      case "En Route":
        return "text-blue-500";
      default:
        return "text-zinc-500";
    }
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
          <div className="flex items-center gap-4">
            <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-2xl">
              <History className="w-6 h-6 text-emerald-500" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">
                Incident History
              </h1>
              <p className="text-zinc-500 text-sm">
                {filteredIncidents.length} incidents on record
              </p>
            </div>
          </div>

          {}
          <div className="flex bg-zinc-900 p-1 rounded-xl border border-zinc-800">
            {["All", "Active", "Completed"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  filter === f
                    ? "bg-zinc-800 text-white shadow-sm"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {}
        {filteredIncidents.length > 0 ? (
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden">
            {filteredIncidents.map((incident) => (
              <Link
                key={incident._id}
                to={`/app/${id}/responder/incident/${incident._id}`}
                className="block p-5 border-b border-zinc-800 last:border-0 hover:bg-zinc-900/50 transition-colors cursor-pointer group"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-10 h-10 rounded-full bg-zinc-950 border border-zinc-800 flex items-center justify-center shrink-0">
                      <Calendar className="w-5 h-5 text-zinc-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-white text-sm mb-1">
                        {incident.description || `${incident.type} Emergency`}
                      </p>
                      <div className="flex items-center gap-3 text-xs text-zinc-500 flex-wrap">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {incident.location?.address || "Unknown location"}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {formatDate(incident.createdAt)} at{" "}
                          {formatTime(incident.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 md:ml-4">
                    <div className="text-right">
                      <p className="text-sm font-bold text-white capitalize">
                        {incident.type}
                      </p>
                      <div className="flex items-center gap-1 justify-end mt-0.5">
                        <CheckCircle2
                          className={`w-3 h-3 ${getStatusColor(
                            incident.status
                          )}`}
                        />
                        <p
                          className={`text-xs font-bold ${getStatusColor(
                            incident.status
                          )}`}
                        >
                          {incident.status}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-zinc-600 group-hover:text-white transition-colors" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl p-12 text-center">
            <History className="w-16 h-16 mx-auto mb-4 text-zinc-700" />
            <h3 className="text-lg font-bold text-white mb-2">
              No Incidents Found
            </h3>
            <p className="text-zinc-500">
              {filter === "All"
                ? "You have no incident history yet"
                : `No ${filter.toLowerCase()} incidents found`}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
