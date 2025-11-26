import React from "react";
import "../../styles/components.css";

function Button({ variant = "primary", size = "md", className = "", ...props }) {
  const base =
    "inline-flex items-center justify-center rounded-full font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020617]";
  const variants = {
    primary: "bg-gradient-primary text-white hover:opacity-90",
    outline:
      "border border-slate-500/70 bg-transparent text-slate-200 hover:bg-slate-800/60",
    ghost: "bg-transparent text-slate-200 hover:bg-slate-800/60",
    subtle:
      "bg-slate-800/80 text-slate-100 border border-slate-700 hover:bg-slate-700/80",
  };
  const sizes = {
    sm: "h-8 px-3 text-xs",
    md: "h-9 px-4 text-sm",
    lg: "h-10 px-6 text-sm",
    icon: "h-9 w-9 text-sm",
  };

  return (
    <button
      className={`${base} ${variants[variant] || ""} ${
        sizes[size] || ""
      } ${className}`}
      {...props}
    />
  );
}

export default Button;
