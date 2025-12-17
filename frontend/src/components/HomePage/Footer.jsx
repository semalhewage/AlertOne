import React from "react";
import { ShieldAlert } from "lucide-react";

const Footer = () => (
  <footer className="bg-slate-950 border-t border-slate-900 py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex items-center gap-2">
        <ShieldAlert className="w-6 h-6 text-slate-600" />
        <span className="text-slate-600 font-bold">ResponderOS</span>
      </div>
      <div className="text-slate-600 text-sm">
        © 2025 Emergency Services Management System. Authorized Personnel Only.
      </div>
    </div>
  </footer>
);

export default Footer;
