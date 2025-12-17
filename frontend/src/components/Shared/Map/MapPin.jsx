import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, MapPin as PinIcon } from "lucide-react";

const MapPin = ({ data, isSelected, onClick, x, y }) => {
  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer"
      style={{ left: `${x}%`, top: `${y}%` }}
      onClick={() => onClick(data.id)}
    >
      <AnimatePresence>
        {isSelected && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="absolute bottom-full mb-3 -translate-x-1/2 left-1/2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 p-3 z-50 pointer-events-none"
          >
            <div className="relative aspect-video rounded-lg overflow-hidden mb-2 bg-slate-100">
              <img
                src={data.image}
                alt={data.title}
                className="w-full h-full object-cover"
              />
            </div>
            <h4 className="font-bold text-slate-800 text-sm truncate">
              {data.title}
            </h4>
            <p className="text-indigo-600 font-bold text-sm">
              ${data.price.toLocaleString()}
            </p>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-r border-b border-slate-100" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={`
          relative flex items-center justify-center w-10 h-10 rounded-full shadow-lg border-2 transition-colors duration-300
          ${
            isSelected
              ? "bg-indigo-600 border-white z-40"
              : "bg-white border-slate-200 hover:border-indigo-400 z-10"
          }
        `}
      >
        {isSelected ? (
          <Home size={16} className="text-white" />
        ) : (
          <span className="font-bold text-xs text-slate-700">
            ${data.price / 1000}k
          </span>
        )}
      </motion.div>
    </div>
  );
};

export default MapPin;
