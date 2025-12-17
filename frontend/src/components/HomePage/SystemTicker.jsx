import React from "react";
import { Users, Clock, CheckCircle } from "lucide-react";

const SystemTicker = () => {
  return (
    <div className="w-full bg-slate-950 border-y border-slate-800 py-3 overflow-hidden flex relative z-20">
      <div className="flex animate-scroll whitespace-nowrap gap-16 min-w-full">
        {[1, 2, 3, 4].map((i) => (
          <React.Fragment key={i}>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              SYSTEM OPERATIONAL
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Users className="w-3 h-3" />
              ACTIVE RESPONDERS: <span className="text-white">142</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Clock className="w-3 h-3" />
              AVG RESPONSE: <span className="text-white">04:12</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <CheckCircle className="w-3 h-3" />
              INCIDENTS RESOLVED (24H): <span className="text-white">89</span>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default SystemTicker;
