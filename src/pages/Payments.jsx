// import React from "react";
// import WalletBalance from "../components/Payments/WalletBalance";
// import PayoutHistory from "../components/Payments/PayoutHistory";
// import RequestPayoutForm from "../components/Payments/RequestPayoutForm";
// import BankDetails from "../components/Payments/BankDetails";

// function PaymentsPage() {
//   return (
//     <div className="space-y-4">
//       <div>
//         <h1 className="text-xl font-semibold">Payments</h1>
//         <p className="muted text-xs">
//           Track wallet balance, payouts and bank details.
//         </p>
//       </div>

//       <WalletBalance />

//       <div className="grid" style={{ gap: 16, gridTemplateColumns: "1.2fr 1fr" }}>
//         <PayoutHistory />
//         <RequestPayoutForm />
//       </div>

//       <BankDetails />
//     </div>
//   );
// }

// export default PaymentsPage;




// src/pages/PaymentsPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { gsap } from "gsap";
import Button from "../components/UI/Button";
import { Card, CardHeader, CardTitle, CardContent } from "../components/UI/Card";
import WalletBalance from "../components/Payments/WalletBalance";
import PayoutHistory from "../components/Payments/PayoutHistory";
import RequestPayoutForm from "../components/Payments/RequestPayoutForm";
import BankDetails from "../components/Payments/BankDetails";
import { ArrowUp, RefreshCw } from "lucide-react";

/**
 * PaymentsPage - Live / production style layout
 * - polished header + quick actions
 * - live wallet card with small animated spark
 * - 2-column grid (responsive)
 * - compact card styles applied via wrapper props or inline style
 */

export default function PaymentsPage() {
  const navigate = useNavigate();
  const cardsRef = React.useRef(null);

  React.useEffect(() => {
    // subtle entrance animation for cards using GSAP (safe if gsap installed)
    if (!gsap || !cardsRef.current) return;
    const nodes = cardsRef.current.querySelectorAll("[data-animate='payout-card']");
    gsap.fromTo(
      nodes,
      { y: 8, autoAlpha: 0, scale: 0.995 },
      { y: 0, autoAlpha: 1, scale: 1, duration: 0.52, ease: "power2.out", stagger: 0.06 }
    );
  }, []);

  const handleRequestPayout = (payload) => {
    // placeholder: wire your API here
    console.log("Requesting payout", payload);
    // e.g. show toast, refresh wallet/payout list, etc.
  };

  return (
    <div
      className="space-y-6"
      style={{
        padding: 20,
        minHeight: "calc(100vh - 120px)",
        // subtle page background vignette - premium look
        background:
          "radial-gradient(circle at 10% 10%, rgba(14,165,233,0.02), transparent 20%), linear-gradient(180deg,#0b1220 0%, #0f1724 100%)",
        color: "#e6eef8",
      }}
    >
      {/* Page header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1
            className="text-2xl font-extrabold"
            style={{
              background: "linear-gradient(90deg,#22c55e,#0ea5e9)",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            Payments
          </h1>
          <p style={{ color: "#94a3b8", marginTop: 6 }}>
            Track wallet balance, payouts, and bank details — manage cash flow in one place.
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
              alert("Exporting transactions...");
            }}
          >
            Export
          </Button>

          <Button size="sm" onClick={() => navigate("/payments/request")}>
            New Payout
          </Button>
        </div>
      </div>

      {/* Wallet + quick actions */}
      <div ref={cardsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Wallet card - larger column */}
        <div data-animate="payout-card" className="lg:col-span-2">
          <Card
            style={{
              padding: 18,
              borderRadius: 14,
              background: "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
              border: "1px solid rgba(255,255,255,0.04)",
              boxShadow: "0 12px 36px rgba(2,6,23,0.08)",
            }}
          >
            <CardHeader className="flex items-start justify-between gap-4">
              <div>
                <CardTitle style={{ color: "#e6eef8" }}>Wallet Balance</CardTitle>
                <div style={{ color: "#94a3b8", marginTop: 6 }}>Available balance and quick actions</div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  aria-label="Refresh wallet"
                  title="Refresh"
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg"
                  style={{
                    border: "1px solid rgba(255,255,255,0.04)",
                    background: "transparent",
                    color: "#cbd5e1",
                  }}
                  onClick={() => {
                    // placeholder refresh logic
                    alert("Refreshing wallet...");
                  }}
                >
                  <RefreshCw className="h-4 w-4" />
                </button>

                <Button
                  size="sm"
                  onClick={() => navigate("/payments/request")}
                  style={{
                    background: "linear-gradient(135deg,#22c55e,#0ea5e9)",
                    border: "none",
                    boxShadow: "0 8px 26px rgba(14,165,233,0.14)",
                  }}
                >
                  Request Payout
                </Button>
              </div>
            </CardHeader>

            <CardContent>
              {/* WalletBalance component - pass compact=false for full view */}
              <WalletBalance />
            </CardContent>
          </Card>
        </div>

        {/* Quick summary / actions (right column) */}
        <div data-animate="payout-card">
          <Card style={{ padding: 14, borderRadius: 12 }}>
            <CardHeader>
              <CardTitle style={{ fontSize: 14 }}>Quick Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div style={{ display: "grid", gap: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 13, color: "#94a3b8" }}>Pending Payouts</div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>₹ 8,450</div>
                  </div>
                  <div style={{
                    background: "linear-gradient(135deg,#22c55e,#06b6d4)",
                    color: "#042317",
                    padding: "8px 10px",
                    borderRadius: 10,
                    fontWeight: 700
                  }}>
                    View
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 13, color: "#94a3b8" }}>Last payout</div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>₹ 12,000</div>
                    <div style={{ fontSize: 12, color: "#9CA3AF" }}>2 days ago</div>
                  </div>
                  <div style={{ color: "#34d399", fontWeight: 700 }}>
                    <ArrowUp className="inline-block" />
                  </div>
                </div>

                <div style={{ display: "flex", gap: 8 }}>
                  <Button variant="outline" size="sm">Payout settings</Button>
                  <Button size="sm" onClick={() => navigate("/payments/history")}>Full history</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Main grid: PayoutHistory + RequestPayoutForm */}
      <div ref={cardsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div data-animate="payout-card" className="lg:col-span-2">
          <PayoutHistory compact={false} />
        </div>

        <div data-animate="payout-card">
          <RequestPayoutForm onSubmit={handleRequestPayout} />
        </div>
      </div>

      {/* Bank details */}
      <div data-animate="payout-card">
        <BankDetails />
      </div>
    </div>
  );
}
