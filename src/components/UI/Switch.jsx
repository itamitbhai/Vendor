import React from "react";

function Switch({ checked, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange && onChange(!checked)}
      className={`inline-flex h-5 w-9 items-center rounded-full border border-slate-600/70 px-0.5 transition-colors ${
        checked ? "bg-emerald-500/70" : "bg-slate-800"
      }`}
    >
      <span
        className={`h-4 w-4 rounded-full bg-white shadow-sm transform transition-transform ${
          checked ? "translate-x-4" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export default Switch;
