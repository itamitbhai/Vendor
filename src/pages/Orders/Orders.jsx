// src/pages/OrdersPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { gsap } from "gsap";
import Button from "../../components/UI/Button";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/UI/Card";
import OrderFilters from "../../components/Orders/OrderFilters";
import OrderCard from "../../components/Orders/OrderCard";
import ordersData from "../../data/orders";
import { Search, List, Grid } from "lucide-react";

export default function OrdersPage() {
  const navigate = useNavigate();
  const [filters, setFilters] = React.useState({ search: "", status: "all" });
  const [view, setView] = React.useState("list"); // 'list' | 'grid'
  const [debouncedSearch, setDebouncedSearch] = React.useState("");

  const cardsRef = React.useRef(null);

  // debounce search (300ms)
  React.useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(filters.search || ""), 300);
    return () => clearTimeout(t);
  }, [filters.search]);

  // filtered orders memoized
  const filtered = React.useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    return ordersData.filter((o) => {
      const bySearch = !q || o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q);
      const byStatus = filters.status === "all" || o.status === filters.status;
      return bySearch && byStatus;
    });
  }, [debouncedSearch, filters.status]);

  // GSAP stagger animation whenever filtered or view changes
  React.useEffect(() => {
    const el = cardsRef.current;
    if (!el) return;
    const nodes = Array.from(el.querySelectorAll("[data-animate='order-card']"));
    gsap.killTweensOf(nodes);
    gsap.fromTo(
      nodes,
      { y: 10, autoAlpha: 0, scale: 0.995 },
      { y: 0, autoAlpha: 1, scale: 1, duration: 0.56, ease: "power2.out", stagger: 0.06 }
    );
  }, [filtered.length, view]);

  return (
    <div
      className="space-y-6 min-h-screen"
      style={{
        padding: 20,
        // premium soft-slate glass background for the whole page
        background:
          "radial-gradient(circle at 10% 10%, rgba(14,165,233,0.04), transparent 20%), linear-gradient(180deg,#0b1220 0%, #0f1724 100%)",
        color: "#e6eef8",
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1
            className="text-3xl font-extrabold"
            style={{
              // premium gradient heading
              background: "linear-gradient(90deg,#22c55e,#0ea5e9)",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            Orders
          </h1>
          <p style={{ color: "#94a3b8", marginTop: 6 }}>
            Track and manage your orders — clear, fast and premium.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => window.print()}>
            Print
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              // placeholder export
              alert("Export started");
            }}
          >
            Export
          </Button>

          <Button size="sm" onClick={() => navigate("/orders/new")}>
            New Order
          </Button>
        </div>
      </div>

      {/* Top controls: single search + single status filter + toggle (clean) */}
      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        {/* Search input (single) */}
        <div style={{ flex: 1, minWidth: 260 }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 12px",
            borderRadius: 12,
            background: "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
            border: "1px solid rgba(255,255,255,0.04)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.02)"
          }}>
            <Search className="text-slate-400" />
            <input
              aria-label="Search orders"
              value={filters.search}
              onChange={(e) => setFilters((p) => ({ ...p, search: e.target.value }))}
              placeholder="Search by order id or customer..."
              style={{
                flex: 1,
                background: "transparent",
                border: "none",
                outline: "none",
                color: "#e6eef8",
                fontSize: 14,
                padding: "6px 4px"
              }}
            />
          </div>
        </div>

        {/* Single status filter (compact) */}
        <div style={{ minWidth: 180 }}>
          <select
            value={filters.status}
            onChange={(e) => setFilters((p) => ({ ...p, status: e.target.value }))}
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.04)",
              background: "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
              color: "#e6eef8",
              fontSize: 14
            }}
            aria-label="Filter by status"
          >
            <option value="all">All statuses</option>
            <option value="confirmed">Confirmed</option>
            <option value="pending">Pending</option>
            <option value="shipped">Shipped</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {/* View toggle (polished) */}
        <div style={{ marginLeft: "auto" }}>
          <div style={{
            display: "inline-flex",
            background: "linear-gradient(90deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
            padding: 6,
            borderRadius: 999,
            border: "1px solid rgba(255,255,255,0.04)",
            boxShadow: "0 6px 18px rgba(2,6,23,0.12)"
          }}>
            <button
              onClick={() => setView("list")}
              aria-pressed={view === "list"}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 14px",
                borderRadius: 10,
                border: view === "list" ? "none" : "1px solid rgba(255,255,255,0.02)",
                background: view === "list" ? "linear-gradient(90deg,#22c55e,#0ea5e9)" : "transparent",
                color: view === "list" ? "#fff" : "#cbd5e1",
                boxShadow: view === "list" ? "0 10px 30px rgba(14,165,233,0.12)" : "none",
                cursor: "pointer",
                fontWeight: 600,
                fontSize: 14
              }}
            >
              <List className="text-white" />
              List
            </button>

            <button
              onClick={() => setView("grid")}
              aria-pressed={view === "grid"}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 14px",
                marginLeft: 6,
                borderRadius: 10,
                border: view === "grid" ? "none" : "1px solid rgba(255,255,255,0.02)",
                background: view === "grid" ? "linear-gradient(90deg,#22c55e,#0ea5e9)" : "transparent",
                color: view === "grid" ? "#fff" : "#cbd5e1",
                boxShadow: view === "grid" ? "0 10px 30px rgba(14,165,233,0.12)" : "none",
                cursor: "pointer",
                fontWeight: 600,
                fontSize: 14
              }}
            >
              <Grid className="text-white" />
              Grid
            </button>
          </div>
        </div>
      </div>

      {/* Orders listing */}
      <div>
        <Card style={{
          background: "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
          border: "1px solid rgba(255,255,255,0.04)"
        }}>
          <CardHeader>
            <CardTitle style={{ color: "#e6eef8" }}>
              All Orders <span style={{ marginLeft: 8, color: "#94a3b8", fontSize: 13 }}>({filtered.length})</span>
            </CardTitle>
          </CardHeader>

          <CardContent>
            {filtered.length === 0 ? (
              <div style={{ padding: 36, textAlign: "center", color: "#94a3b8" }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: "#cbd5e1" }}>No orders found</div>
                <p style={{ marginTop: 8 }}>Try adjusting your filters or create a new order.</p>
                <div style={{ marginTop: 12 }}>
                  <Button size="sm" onClick={() => navigate("/orders/new")}>Create first order</Button>
                </div>
              </div>
            ) : (
              <div
                ref={cardsRef}
                className={view === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" : "flex flex-col gap-3"}
              >
                {filtered.map((order) => (
                  <div key={order.id} data-animate="order-card" style={{ transition: "transform .18s ease" }}>
                    <OrderCard
                      order={order}
                      onClick={() => navigate(`/orders/${order.id}`)}
                      view={view}
                      style={{
                        borderRadius: 12,
                        border: "1px solid rgba(255,255,255,0.03)",
                        padding: 12,
                        background: "linear-gradient(180deg, rgba(255,255,255,0.015), rgba(255,255,255,0.01))",
                        boxShadow: "0 8px 30px rgba(2,6,23,0.06)"
                      }}
                    />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
