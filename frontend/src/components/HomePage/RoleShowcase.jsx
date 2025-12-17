import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, ChevronRight } from "lucide-react";

const RoleShowcase = () => {
  const [activeTab, setActiveTab] = useState("citizen");

  const content = {
    citizen: {
      title: "For Citizens",
      headline: "Report in Seconds. Get Help Fast.",
      points: [
        "No complex login required",
        "GPS location auto-detection",
        "Real-time status tracking",
      ],
      image:
        "https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?auto=format&fit=crop&q=80&w=800",
    },
    dispatcher: {
      title: "For Dispatchers",
      headline: "Total Situational Awareness.",
      points: [
        "Multi-screen command dashboard",
        "Drag-and-drop resource assignment",
        "Instant cross-agency comms",
      ],
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    },
    responder: {
      title: "For Responders",
      headline: "Mission Data on the Move.",
      points: [
        "Mobile-first tactical view",
        "Live routing & incident details",
        "One-tap status updates",
      ],
      image:
        "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=800",
    },
  };

  return (
    <section className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white">
            Built for Every Stakeholder
          </h2>
        </div>

        <div className="flex justify-center mb-12">
          <div className="bg-slate-950 p-1 rounded-xl border border-slate-800 inline-flex">
            {["citizen", "dispatcher", "responder"].map((role) => (
              <button
                key={role}
                onClick={() => setActiveTab(role)}
                className={`px-6 py-3 rounded-lg text-sm font-semibold capitalize transition-all ${
                  activeTab === role
                    ? "bg-slate-800 text-white shadow-lg"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center bg-slate-950 rounded-3xl p-8 border border-slate-800">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-blue-500 font-bold uppercase tracking-widest text-sm">
              {content[activeTab].title}
            </h3>
            <h4 className="text-4xl font-bold text-white">
              {content[activeTab].headline}
            </h4>
            <ul className="space-y-4">
              {content[activeTab].points.map((point, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                  {point}
                </li>
              ))}
            </ul>
            <button className="mt-6 flex items-center gap-2 text-white font-semibold hover:gap-3 transition-all">
              Learn more <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>

          <motion.div
            key={`${activeTab}-img`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="relative h-[400px] rounded-2xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10" />
            <img
              src={content[activeTab].image}
              alt={activeTab}
              className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-700"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default RoleShowcase;
