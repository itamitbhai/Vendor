import React from "react";

function Select({ className = "", children, ...props }) {
  return (
    <select
      className={`h-9 w-full rounded-md border border-slate-600/70 bg-slate-950/60 px-3 text-sm text-slate-100 outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${className}`}
      {...props}
    >
      {children}
    </select>
  );
}

export default Select;
