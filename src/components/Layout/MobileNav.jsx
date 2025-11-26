import React from "react";
import { NavLink } from "react-router-dom";

const tabs = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/listings", label: "Listings" },
  { to: "/orders", label: "Orders" },
  { to: "/payments", label: "Payments" },
];

function MobileNav() {
  return (
    <div className="mobile-nav">
      {tabs.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          className={({ isActive }) =>
            `text-xs px-3 py-1 rounded-full border ${
              isActive
                ? "bg-indigo-600/80 border-indigo-400 text-white"
                : "bg-slate-900/80 border-slate-600/60 text-slate-300"
            }`
          }
        >
          {tab.label}
        </NavLink>
      ))}
    </div>
  );
}

export default MobileNav;
