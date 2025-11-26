
import React from "react";
import { Menu, Bell, Search } from "lucide-react";

function TopBar({ setSidebarOpen }) {
  return (
    <div className="bg-slate-800/90">
      <header className="flex items-start justify-between gap-4 px-4 pt-4 pb-3">
      <div className="flex items-start gap-3 ">
        <button
          aria-label="Open sidebar"
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/80 border border-slate-700/70 text-slate-200 hover:bg-slate-800/80 transition"
          onClick={() => setSidebarOpen(true)}
          title="Open sidebar"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/80 px-3 py-[3px]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
            <span className="text-[11px] text-slate-300">Live • Store online</span>
          </div>

          <h1 className="mt-2 text-lg font-semibold text-emerald-400">Welcome back, guys</h1>
          <p className="text-xs text-slate-400 mt-1">

          Take a quick look at how your vendor performance is shaping up today.

          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 ">
        <div className="hidden md:flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/80 px-3 py-1.5 transition">
          <Search className="h-3.5 w-3.5 text-slate-500" />
          <label htmlFor="topbar-search" className="sr-only">Search orders and listings</label>
          <input
            id="topbar-search"
            type="search"
            placeholder="Search orders, listings..."
            className="bg-transparent border-none outline-none text-xs text-slate-100 placeholder:text-slate-500 w-44 focus:ring-0"
            aria-label="Search orders and listings"
          />
        </div>

        <button
          aria-label="Search"
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/80 border border-slate-700/70 text-slate-200 hover:bg-slate-800/80 transition"
        >
          <Search className="h-4 w-4" />
        </button>

     

           <button
          aria-label="Notifications"
          title="Notifications"
  className="
    relative inline-flex h-10 w-10 items-center justify-center 
    rounded-xl bg-slate-900/80 border border-white/10 
    text-slate-200 hover:bg-slate-800/80 transition-all duration-200
    shadow-[0_4px_16px_rgba(0,0,0,0.35)] hover:shadow-[0_6px_22px_rgba(0,0,0,0.45)]
  "
>
  <Bell className="h-5 w-5 text-slate-300" />

  <span
    aria-hidden
    className="
      absolute -top-1 -right-1
      flex items-center justify-center
      h-5 w-5 rounded-full
      bg-gradient-to-br from-emerald-400 to-teal-500
      text-[11px] font-bold text-white
      ring-2 ring-slate-900 shadow-lg
    "
    style={{
      transform: "translate(25%, -25%)",
    }}
  >
    3
  </span>
</button>



        <div
          className="h-9 w-9 rounded-full bg-gradient-to-tr from-indigo-500 via-sky-400 to-emerald-400 flex items-center justify-center text-xs font-semibold text-white shadow-lg"
          role="img"
          aria-label="User avatar"
          title="Amit"
        >
          AK
        </div>
      </div>
    </header>
  </div>
  );
}

export default TopBar;

    