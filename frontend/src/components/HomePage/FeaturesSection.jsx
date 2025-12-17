import React from "react";
import { motion } from "framer-motion";
import {
  Map,
  PhoneIncoming,
  ShieldCheck,
  Zap,
  Database,
  Globe,
} from "lucide-react";

const FeatureCard = ({ icon: Icon, title, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
      className="group relative p-8 rounded-2xl bg-slate-800/50 hover:bg-slate-800 transition-colors duration-300 border border-slate-700 hover:border-slate-600 overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Icon className="h-24 w-24 text-white transform group-hover:rotate-12 transition-transform duration-500" />
      </div>

      <div className="relative z-10">
        <div className="h-12 w-12 bg-gradient-to-br from-red-500 to-amber-600 rounded-lg flex items-center justify-center mb-6 shadow-lg shadow-red-500/20 group-hover:scale-110 transition-transform duration-300">
          <Icon className="h-6 w-6 text-white" />
        </div>
        <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
        <p className="text-slate-400 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
};

const FeaturesSection = () => {
  const features = [
    {
      icon: Map,
      title: "Real-Time Geospatial Tracking",
      description:
        "Live GPS monitoring of all deployed units and incident locations with integrated traffic and weather overlays.",
    },
    {
      icon: PhoneIncoming,
      title: "Intelligent Dispatch",
      description:
        "AI-assisted prioritization of incoming emergency calls to optimize unit response times and resource allocation.",
    },
    {
      icon: ShieldCheck,
      title: "Secure Evidence Locker",
      description:
        "Blockchain-backed chain of custody for digital evidence management and incident report logging.",
    },
    {
      icon: Zap,
      title: "Instant Alerts",
      description:
        "Sub-second latency notification system broadcasting critical updates to all connected mobile terminals.",
    },
    {
      icon: Database,
      title: "Historical Analytics",
      description:
        "Deep learning analysis of past incident data to predict hotspots and improve future patrolling routes.",
    },
    {
      icon: Globe,
      title: "Multi-Agency Interop",
      description:
        "Seamless bridge connection between Police, Fire, and EMS radio frequencies and data channels.",
    },
  ];

  return (
    <section className="py-24 bg-slate-950 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950 opacity-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Mission Critical Capabilities
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-lg text-slate-400"
          >
            Built for high-pressure environments where every second counts.
            Alert One provides the tools needed for modern emergency management.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <FeatureCard key={idx} index={idx} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
