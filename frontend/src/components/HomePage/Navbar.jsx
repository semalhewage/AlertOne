import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldAlert, Menu, X, Lock, Search } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/90 backdrop-blur-md border-b border-slate-800 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 cursor-pointer">
          <div className="bg-blue-600 p-2 rounded-lg shadow-lg shadow-blue-500/20">
            <ShieldAlert className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">
            Alert<span className="text-blue-500">ONE</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            to="/operations"
            className="text-slate-400 hover:text-white text-sm font-medium transition-colors"
          >
            Operations
          </Link>
          <Link
            to="/agencies"
            className="text-slate-400 hover:text-white text-sm font-medium transition-colors"
          >
            Agencies
          </Link>
          <Link
            to="/live-map"
            className="text-slate-400 hover:text-white text-sm font-medium transition-colors"
          >
            Live Map
          </Link>

          <div className="h-6 w-px bg-slate-800 mx-2" />

          {/* New Track Link */}
          <Link
            to="/reporttrack"
            className="flex items-center gap-2 text-slate-300 hover:text-white text-sm font-medium transition-colors"
          >
            <Search className="w-4 h-4" />
            Track Request
          </Link>

          {/* Staff Login */}
          <Link
            to="/login"
            className="flex items-center gap-2 text-slate-300 hover:text-white text-sm font-medium transition-colors"
          >
            <Lock className="w-4 h-4" />
            Staff Login
          </Link>

          {/* Emergency Button linked to /reportemergency */}
          <Link
            to="/reportemergency"
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-lg font-bold text-sm shadow-lg shadow-red-900/20 hover:shadow-red-600/40 transition-all flex items-center gap-2 animate-pulse"
          >
            REPORT EMERGENCY
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white p-2"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-900 border-b border-slate-800"
          >
            <div className="px-4 py-4 space-y-4">
              <Link
                to="/operations"
                className="block text-slate-300 hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                Operations
              </Link>
              <Link
                to="/agencies"
                className="block text-slate-300 hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                Agencies
              </Link>
              <Link
                to="/live-map"
                className="block text-slate-300 hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                Live Map
              </Link>

              <div className="border-t border-slate-800 my-2" />

              <Link
                to="/reporttrack"
                className="flex items-center gap-2 text-slate-300 hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Search className="w-4 h-4" />
                Track Request
              </Link>

              <Link
                to="/login"
                className="flex items-center gap-2 text-slate-300 hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Lock className="w-4 h-4" />
                Staff Login
              </Link>

              <Link
                to="/reportemergency"
                className="w-full block text-center bg-red-600 text-white py-3 rounded-lg font-bold mt-4"
                onClick={() => setMobileMenuOpen(false)}
              >
                REPORT EMERGENCY
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
