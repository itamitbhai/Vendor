import React from "react";
import Button from "../UI/Button";

export default function QuickActions() {
  return (
    <div
      className="flex items-center justify-between gap-4"
      style={{
        padding: "16px 4px",
        borderRadius: 16,
      }}
    >
      {/* LEFT SIDE — Title Section */}
      <div>
        {/* Live pill */}
        <div
          className="inline-flex items-center gap-2 text-xs"
          style={{
            padding: "5px 12px",
            borderRadius: 999,
            border: "1px solid rgba(52,211,153,0.35)", // emerald-400 subtle
            background: "rgba(16,185,129,0.08)",
            backdropFilter: "blur(6px)",
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "#22c55e", // emerald-400
              boxShadow: "0 0 8px rgba(34,197,94,0.8)",
            }}
          />
          <span style={{ color: "#a7f3d0" /* emerald-200 */ }}>
            Live store overview
          </span>
        </div>

        {/* Heading */}
        <h1
          style={{
            marginTop: 12,
            fontSize: 26,
            fontWeight: 700,
            background: "linear-gradient(90deg,#22c55e,#0ea5e9)",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          Dashboard
        </h1>

        {/* Subtitle */}
        <p
          className="text-xs"
          style={{
            marginTop: 6,
            color: "rgba(148,163,184,0.7)",
            maxWidth: 380,
            lineHeight: 1.5,
          }}
        >
          Manage your orders, listings, payouts and performance from one modern
          dashboard.
        </p>
      </div>

      {/* RIGHT ACTION BUTTONS */}
      <div className="flex items-center gap-2">
        {/* Refresh Button */}
        <Button
          variant="outline"
          size="sm"
          style={{
            borderColor: "rgba(52,211,153,0.4)",
            color: "#34d399",
          }}
        >
          Refresh
        </Button>

        {/* Primary Button */}
        <Button
          size="sm"
          style={{
            background: "linear-gradient(135deg,#22c55e,#0ea5e9)",
            border: "none",
            boxShadow: "0 8px 20px rgba(14,165,233,0.25)",
          }}
        >
          Create listing
        </Button>
      </div>
    </div>
  );
}
