
// import React, { useRef, useEffect } from "react";
// import { NavLink } from "react-router-dom";
// import {
//   LayoutDashboard,
//   Package,
//   ShoppingBag,
//   Wallet2,
//   BarChart3,
//   User2,
//   LifeBuoy,
//   X,
//   Search,
// } from "lucide-react";
// import { gsap } from "gsap";

// const navItems = [
//   { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
//   { label: "Listings", to: "/listings", icon: Package },
//   { label: "Orders", to: "/orders", icon: ShoppingBag },
//   { label: "Payments", to: "/payments", icon: Wallet2 },
//   { label: "Analytics", to: "/analytics", icon: BarChart3 },
//   { label: "Profile", to: "/profile", icon: User2 },
//   { label: "Support", to: "/support", icon: LifeBuoy },
// ];

// function Sidebar({ open, setOpen }) {
//   const containerRef = useRef(null);
//   const navRef = useRef([]);
//   const overlayRef = useRef(null);

//   useEffect(() => {
//     // Entry animation for desktop container (subtle)
//     if (containerRef.current) {
//       gsap.fromTo(
//         containerRef.current,
//         { autoAlpha: 0, y: 8, scale: 0.995 },
//         { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, ease: "power2.out" }
//       );
//     }
//   }, []);

//   useEffect(() => {
//     // Stagger nav items when sidebar opens (mobile overlay)
//     if (open) {
//       gsap.fromTo(
//         navRef.current,
//         { y: 8, autoAlpha: 0 },
//         {
//           y: 0,
//           autoAlpha: 1,
//           duration: 0.42,
//           stagger: 0.04,
//           ease: "power3.out",
//         }
//       );
//       if (overlayRef.current) {
//         gsap.to(overlayRef.current, {
//           autoAlpha: 1,
//           duration: 0.28,
//           ease: "power2.out",
//         });
//       }
//     } else {
//       // hide overlay quickly
//       if (overlayRef.current) {
//         gsap.to(overlayRef.current, { autoAlpha: 0, duration: 0.18 });
//       }
//     }
//   }, [open]);

//   // keyboard accessibility: close on esc when mobile open
//   useEffect(() => {
//     function onKey(e) {
//       if (e.key === "Escape" && open) setOpen(false);
//     }
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [open, setOpen]);

//   return (
//     <>
//       {/* Desktop */}
//       <aside className="hidden md:flex md:flex-col md:w-72 xl:w-80 h-full p-4" aria-label="Primary">
//         <div
//           ref={containerRef}
//           className="h-full rounded-3xl border border-white/8 bg-slate-900/65 shadow-[0_18px_45px_rgba(2,6,23,0.7)] backdrop-blur-xl flex flex-col overflow-hidden"
//           role="navigation"
//         >
//           {/* header */}
//           <div className="px-5 pt-5 pb-3">
//             <div className="flex items-center justify-between gap-3">
//               <div className="flex items-center gap-3">
//                 <div
//                   className="h-11 w-11 rounded-2xl flex items-center justify-center"
//                   style={{
//                     background: "linear-gradient(135deg,#22c55e,#0ea5e9)",
//                     boxShadow: "0 8px 26px rgba(34,197,94,0.12)",
//                   }}
//                 >
//                   <div className="text-white font-extrabold">VH</div>
//                 </div>

//                 <div>
//                   <div className="text-sm font-semibold text-slate-50">Vendor Hub</div>
//                   <div className="text-[11px] text-slate-400">Seller control panel</div>
//                 </div>
//               </div>

//               <button
//                 aria-label="Toggle sidebar"
//                 className="inline-flex items-center justify-center p-1.5 rounded-lg hover:bg-white/4 transition"
//                 onClick={() => setOpen && setOpen((v) => !v)}
//                 title="Collapse"
//               >
//                 <X className="h-4 w-4 text-slate-200" />
//               </button>
//             </div>

//             {/* compact search */}
//             <div className="mt-4">
//               <label htmlFor="sidebar-search" className="sr-only">
//                 Search
//               </label>
//               <div className="flex items-center gap-2 bg-white/3 rounded-xl px-3 py-2">
//                 <Search className="h-4 w-4 text-slate-200" />
//                 <input
//                   id="sidebar-search"
//                   type="search"
//                   placeholder="Search listings, orders..."
//                   className="bg-transparent flex-1 text-sm text-slate-100 placeholder:text-slate-400 outline-none"
//                   aria-label="Search in sidebar"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* navigation */}
//           <nav className="flex-1 px-3 py-3 space-y-1 overflow-y-auto" role="menu" aria-label="Main navigation">
//             {navItems.map((item, idx) => (
//               <NavLink
//                 ref={(el) => (navRef.current[idx] = el)}
//                 key={item.to}
//                 to={item.to}
//                 className={({ isActive }) =>
//                   [
//                     // canonical order for gradient: direction first, then from, then to
//                     "group flex items-center gap-3 px-4 py-3 rounded-2xl text-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-emerald-400",
//                     "hover:bg-white/4 hover:text-white",
//                     isActive
//                       ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-md shadow-emerald-900/40 border-l-4 border-emerald-400"
//                       : "text-slate-400",
//                   ].join(" ")
//                 }
//                 aria-current={(match) => (match ? "page" : undefined)}
//               >
//                 <div className="flex items-center justify-center w-9 h-9 rounded-lg shrink-0 bg-white/2 group-hover:bg-white/4 transition-colors">
//                   <item.icon className="h-4 w-4 text-slate-200 group-hover:text-white" />
//                 </div>
//                 <span className="flex-1">{item.label}</span>
//               </NavLink>
//             ))}
//           </nav>

//           {/* footer */}
//           <div className="px-4 pb-4 pt-2">
//             <div className="rounded-2xl border border-emerald-500/18 bg-emerald-500/4 px-3 py-3">
//               <div className="flex items-center justify-between gap-3">
//                 <div className="flex-1">
//                   <div className="text-xs font-medium text-slate-200">Store health</div>
//                   <p className="mt-1 text-[11px] text-slate-400">Respond quickly to keep your rating high.</p>
//                 </div>

//                 <div className="flex flex-col items-end gap-2">
//                   <span className="inline-flex items-center gap-2 rounded-full bg-emerald-600/15 px-3 py-1 text-[11px] font-semibold text-emerald-300">
//                     <span className="h-2 w-2 rounded-full bg-emerald-400" />
//                     Good
//                   </span>

//                   <div className="flex items-center gap-2">
//                     <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-500 to-sky-400 flex items-center justify-center text-xs font-bold text-white shadow-sm">
//                       A
//                     </div>
//                     <div className="text-xs text-slate-200">
//                       <div className="font-medium">Amit</div>
//                       <div className="text-[11px] text-slate-400">Owner</div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </aside>
       
//       {open && (
//         <div className="fixed inset-0 z-50 flex md:hidden" role="dialog" aria-modal="true" aria-label="Sidebar">
//           <div
//             ref={overlayRef}
//             className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
//             onClick={() => setOpen(false)}
//             aria-hidden
//             style={{ opacity: 0 }}
//           />

//           <div className="relative z-50 w-80 max-w-[86%] h-full p-4">
//             <div className="h-full rounded-3xl border border-white/8 bg-slate-900/90 shadow-2xl flex flex-col overflow-hidden">
//               <div className="flex items-center justify-between px-4 pt-4 pb-3">
//                 <div className="flex items-center gap-3">
//                   <div className="h-9 w-9 rounded-2xl bg-gradient-to-tr from-indigo-500 to-sky-400 flex items-center justify-center text-xs font-bold text-white">
//                     VH
//                   </div>
//                   <div>
//                     <div className="text-sm font-semibold text-slate-50">Vendor Hub</div>
//                     <div className="text-[11px] text-slate-400">Vendor panel</div>
//                   </div>
//                 </div>

//                 <button
//                   onClick={() => setOpen(false)}
//                   className="h-9 w-9 inline-flex items-center justify-center rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 transition"
//                   aria-label="Close menu"
//                 >
//                   <X className="h-4 w-4" />
//                 </button>
//               </div>

//               <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
//                 {navItems.map((item) => (
//                   <NavLink
//                     key={item.to}
//                     to={item.to}
//                     onClick={() => setOpen(false)}
//                     className={({ isActive }) =>
//                       [
//                         "flex items-center gap-3 px-3 py-3 rounded-2xl text-sm transition-all",
//                         "hover:bg-slate-800/80 hover:text-slate-50",
//                         isActive ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-md" : "text-slate-400",
//                       ].join(" ")
//                     }
//                   >
//                     <item.icon className="h-4 w-4" />
//                     <span>{item.label}</span>
//                   </NavLink>
//                 ))}
//               </nav>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// export default Sidebar;










// src/components/Layout/Sidebar.jsx
import React, { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Wallet2,
  BarChart3,
  User2,
  LifeBuoy,
  X,
  Search,
  Bell,
} from "lucide-react";

// Use your uploaded preview image (dev requested exact local path)
const previewImage = "/mnt/data/Screenshot 2025-11-25 232015.png";

const navItems = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "Listings", to: "/listings", icon: Package },
  { label: "Orders", to: "/orders", icon: ShoppingBag },
  { label: "Payments", to: "/payments", icon: Wallet2 },
  { label: "Analytics", to: "/analytics", icon: BarChart3 },
  { label: "Profile", to: "/profile", icon: User2 },
  { label: "Support", to: "/support", icon: LifeBuoy },
];

export default function Sidebar({ open, setOpen }) {
  const containerRef = useRef(null);
  const overlayRef = useRef(null);
  const navRef = useRef([]);
  const [search, setSearch] = useState("");
  const [gsapReady, setGsapReady] = useState(false);
  const gsapRef = useRef(null);

  // Dynamic import of GSAP — safe (won't crash if not installed)
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const mod = await import("gsap");
        if (!mounted) return;
        gsapRef.current = mod.gsap || mod.default || mod;
        setGsapReady(true);
      } catch {
        gsapRef.current = null;
        setGsapReady(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // initial desktop entrance
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (gsapRef.current) {
      gsapRef.current.fromTo(
        el,
        { autoAlpha: 0, y: 8, scale: 0.996 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.46, ease: "power2.out" }
      );
    } else {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  }, [gsapReady]);

  // mobile overlay open/close animation (stagger nav items)
  useEffect(() => {
    const overlay = overlayRef.current;
    const nodes = navRef.current.filter(Boolean);
    if (open && gsapRef.current && overlay) {
      gsapRef.current.set(overlay, { autoAlpha: 0 });
      gsapRef.current.to(overlay, { autoAlpha: 1, duration: 0.22, ease: "power2.out" });
      gsapRef.current.fromTo(
        nodes,
        { y: 10, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.4, stagger: 0.04, ease: "power3.out" }
      );
    } else if (overlay && gsapRef.current) {
      gsapRef.current.to(overlay, { autoAlpha: 0, duration: 0.16 });
    }
  }, [open, gsapReady]);

  // keyboard: close mobile on ESC
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape" && open) setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  // compact search clear
  function clearSearch() {
    setSearch("");
  }

  // helper to assign refs for nav items
  const setNavRef = (el, idx) => {
    navRef.current[idx] = el;
  };

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className="hidden md:flex md:flex-col md:w-64 xl:w-72 h-full p-4"
        aria-label="Primary"
      >
        <div
          ref={containerRef}
          className="h-full rounded-2xl border border-white/8 bg-slate-900/65 shadow-[0_18px_45px_rgba(2,6,23,0.7)] backdrop-blur-xl flex flex-col overflow-hidden"
          role="navigation"
        >
          {/* Header */}
          <div className="px-4 pt-4 pb-2">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                {/* logo with preview image */}
                <div
                  className="h-10 w-10 rounded-xl overflow-hidden flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg,#0ea5e9,#22c55e)",
                    boxShadow: "0 10px 30px rgba(34,197,94,0.08)",
                    flexShrink: 0,
                  }}
                  aria-hidden
                  title="Vendor Hub"
                >
                  <img
                    src={previewImage}
                    alt="Vendor Hub"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    loading="lazy"
                  />
                </div>

                <div>
                  <div className="text-sm font-semibold text-[#433c2c]">Vendor Hub</div>
                  <div className="text-[11px] text-[#433c2c]">Seller control panel</div>
                </div>
              </div>

              <button
                aria-label="Toggle sidebar"
                className="inline-flex items-center justify-center p-1.5 rounded-lg hover:bg-white/4 transition"
                onClick={() => setOpen && setOpen((v) => !v)}
                title="Collapse sidebar"
              >
                <X className="h-4 w-4 text-slate-200" />
              </button>
            </div>

            {/* Search */}
            <div className="mt-3">
              <label htmlFor="sidebar-search" className="sr-only">Search</label>
              <div
                className="flex items-center gap-2 rounded-xl px-3 py-2"
                style={{ background: "rgba(255,255,255,0.03)" }}
              >
                <Search className="h-4 w-4 text-slate-300" />
                <input
                  id="sidebar-search"
                  type="search"
                  placeholder="Search listings, orders..."
                  className="bg-transparent flex-1 text-sm text-slate-100 placeholder:text-slate-400 outline-none"
                  aria-label="Search in sidebar"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                {search ? (
                  <button
                    onClick={clearSearch}
                    aria-label="Clear search"
                    className="text-slate-400 hover:text-slate-200 transition"
                    title="Clear"
                  >
                    ✕
                  </button>
                ) : null}
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex-1 px-3 py-3 space-y-2 overflow-y-auto" role="menu" aria-label="Main navigation">
            {navItems
              .filter((it) => (search ? it.label.toLowerCase().includes(search.toLowerCase()) : true))
              .map((item, idx) => (
                <NavLink
                  ref={(el) => setNavRef(el, idx)}
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    [
                      "group flex items-center gap-3 px-4 py-3 rounded-2xl text-sm transition-all duration-200 focus:outline-none",
                      "hover:bg-white/5 hover:text-white",
                      isActive
                        ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-md border-l-4 border-emerald-400"
                        : "text-slate-300",
                    ].join(" ")
                  }
                  aria-current={(match) => (match ? "page" : undefined)}
                >
                  <div
                    className="flex items-center justify-center w-9 h-9 rounded-lg shrink-0"
                    style={{ background: "rgba(255,255,255,0.02)" }}
                    aria-hidden
                  >
                    <item.icon className="h-4 w-4 text-slate-100" />
                  </div>

                  <span className="flex-1 truncate text-white">{item.label}</span>

                  <div className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400">
                  </div>
                </NavLink>
              ))}
          </nav>

          {/* Footer */}
          <div className="px-4 pb-4 pt-2">
            <div className="rounded-2xl border border-emerald-500/16 bg-gradient-to-b from-emerald-500/6 to-transparent px-3 py-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex-1">
                  <div className="text-xs font-medium text-slate-200">Store health</div>
                  <p className="mt-1 text-[11px] text-slate-400">Respond quickly to keep your rating high.</p>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-emerald-600/14 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Good
                  </span>

                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-500 to-sky-400 flex items-center justify-center text-xs font-bold text-white shadow-sm">
                      A
                    </div>
                    <div className="text-xs text-slate-200">
                      <div className="font-medium">Amit</div>
                      <div className="text-[11px] text-slate-400">Owner</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* small action row */}
              <div className="mt-3 flex items-center gap-2">
                <button
                  aria-label="Notifications"
                  className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900/80 border border-white/8 text-slate-200 hover:bg-slate-800/80 transition"
                  title="Notifications"
                >
                  <Bell className="h-5 w-5 text-slate-200" />
                  <span
                    aria-hidden
                    className="absolute -top-1 -right-1 flex items-center justify-center h-4 w-4 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 text-[10px] font-bold text-white ring-2 ring-slate-900 shadow-md"
                    style={{ transform: "translate(25%, -25%)" }}
                  >
                    3
                  </span>
                </button>

                <button
                  className="flex-1 inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/3 text-slate-100 text-sm hover:bg-white/4 transition"
                  onClick={() => alert("Open store settings (demo)")}
                >
                  View store
                </button>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile overlay sidebar */}
      {open && (
        <div className="fixed inset-0 z-50 flex md:hidden" role="dialog" aria-modal="true" aria-label="Sidebar">
          <div
            ref={overlayRef}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden
            style={{ opacity: 0 }}
          />

          <div className="relative z-50 w-80 max-w-[86%] h-full p-4">
            <div className="h-full rounded-2xl border border-white/8 bg-slate-900/95 shadow-2xl flex flex-col overflow-hidden">
              <div className="flex items-center justify-between px-4 pt-4 pb-3">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-2xl bg-gradient-to-tr from-indigo-500 to-sky-400 flex items-center justify-center text-xs font-bold text-white">
                    VH
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-50">Vendor Hub</div>
                    <div className="text-[11px] text-slate-400">Vendor panel</div>
                  </div>
                </div>

                 <button
  onClick={() => setOpen(false)}
  className="h-9 w-9 inline-flex items-center justify-center rounded-lg 
             bg-slate-800 text-white hover:bg-slate-700 
             border border-white/10 shadow-sm transition"
  aria-label="Close menu"
>
  <X className="h-4 w-4" />
</button>

              </div>

              <nav className="flex-1 px-3 py-2 space-y-2 overflow-y-auto">
                {navItems.map((item, idx) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    ref={(el) => (navRef.current[idx] = el)}
                    className={({ isActive }) =>
                      [
                        "flex items-center gap-3 px-3 py-3 rounded-2xl text-sm transition-all",
                        "hover:bg-slate-800/80 hover:text-slate-50",
                        isActive ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-md" : "text-slate-400",
                      ].join(" ")
                    }
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </nav>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
