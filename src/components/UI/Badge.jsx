import React from "react";

function Badge({ variant = "default", className = "", children }) {
  const base =
    "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium border";
  const variants = {
    default: "bg-slate-800/80 text-slate-100 border-slate-700/80",
    success: "bg-emerald-500/15 text-emerald-300 border-emerald-500/40",
    warning: "bg-amber-500/15 text-amber-300 border-amber-500/40",
    danger: "bg-red-500/15 text-red-300 border-red-500/40",
    outline: "bg-transparent text-slate-200 border-slate-500/80",
  };
  return (
    <span className={`${base} ${variants[variant] || ""} ${className}`}>
      {children}
    </span>
  );
}

export default Badge;
