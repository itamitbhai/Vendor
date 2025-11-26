import React from "react";



const payouts = [
  { id: "PYT-001", amount: "₹4,200", date: "18 Nov 2025", status: "completed" },
  { id: "PYT-002", amount: "₹3,800", date: "12 Nov 2025", status: "completed" },
  { id: "PYT-003", amount: "₹1,250", date: "05 Nov 2025", status: "pending" },
];

function StatusPill({ status }) {
  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: "6px 10px",
    borderRadius: 999,
    fontSize: 13,
    fontWeight: 600,
  };

  if (status === "completed") {
    return (
      <span style={{ ...base, background: "linear-gradient(90deg,#ecfdf5,#dcfce7)", color: "#065f46", border: "1px solid rgba(16,185,129,0.12)" }}>
        ✓ Completed
      </span>
    );
  }

  return (
    <span style={{ ...base, background: "linear-gradient(90deg,#fffbeb,#fff7ed)", color: "#92400e", border: "1px solid rgba(245,158,11,0.12)" }}>
      ⏳ Pending
    </span>
  );
}

export default function PayoutHistoryStandalone() {
  const downloadCSV = () => {
    const rows = [["id", "amount", "date", "status"], ...payouts.map(p => [p.id, p.amount, p.date, p.status])];
    const csv = rows.map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "payouts.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const viewReceipt = (id) => {
    // placeholder - replace with modal or real logic
    alert(`Open receipt for ${id} (placeholder)`);
  };

  return (
    <div style={{
      borderRadius: 12,
      padding: 16,
      background: "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
      border: "1px solid rgba(255,255,255,0.04)",
      boxShadow: "0 10px 30px rgba(2,6,23,0.06)",
      color: "#e6eef8",
      maxWidth: 920,
      margin: "0 auto"
    }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
        <div>
          <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#e6eef8" }}>Payout History</h3>
          <div style={{ marginTop: 6, fontSize: 13, color: "#94a3b8" }}>Recent payouts to your bank</div>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button
            onClick={downloadCSV}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 12px",
              borderRadius: 8,
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.04)",
              color: "#cbd5e1",
              cursor: "pointer",
              fontWeight: 600
            }}
          >
            Export CSV
          </button>
        </div>
      </div>

      {/* List */}
      <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 12 }}>
        {payouts.map(p => (
          <div key={p.id}
               style={{
                 display: "flex",
                 justifyContent: "space-between",
                 alignItems: "center",
                 gap: 12,
                 padding: 12,
                 borderRadius: 10,
                 background: "linear-gradient(180deg, rgba(255,255,255,0.012), transparent)",
                 border: "1px solid rgba(255,255,255,0.02)"
               }}>
            <div style={{ minWidth: 0 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#e6eef8" }}>{p.amount}</div>
                <div style={{ fontSize: 12, color: "#94a3b8" }}>{p.id}</div>
              </div>
              <div style={{ marginTop: 6, fontSize: 12, color: "#94a3b8" }}>{p.date}</div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <StatusPill status={p.status} />
              <button
                onClick={() => viewReceipt(p.id)}
                style={{
                  padding: "8px 10px",
                  borderRadius: 8,
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.03)",
                  color: "#e6eef8",
                  cursor: "pointer",
                  fontWeight: 600
                }}
              >
                Receipt
              </button>
            </div>
          </div>
        ))}

        <div style={{ marginTop: 6, color: "#94a3b8", fontSize: 13 }}>
          Showing last {payouts.length} payouts
        </div>
      </div>
    </div>
  );
}
