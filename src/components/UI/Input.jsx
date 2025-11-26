import React from "react";

function Input({ className = "", ...props }) {
  return (
    <input
      className={`h-9 w-full rounded-md border border-slate-600/70 bg-slate-950/60 px-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${className}`}
      {...props}
    />
  );
}

export default Input;
