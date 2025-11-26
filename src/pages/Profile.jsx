// src/pages/ProfilePage.jsx
import React from "react";
import VerificationStatus from "../components/Profile/VerificationStatus";
import BusinessInfo from "../components/Profile/BusinessInfo";
import BankDetailsForm from "../components/Profile/BankDetailsForm";
import KYCDocuments from "../components/Profile/KYCDocuments";

// reference image (you can remove if not required)
const referencePreview = "/mnt/data/Screenshot 2025-11-25 232015.png";

export default function ProfilePage() {
  return (
    <div
      className="app-page"
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "24px",
        width: "100%",
        scrollbarGutter: "stable",
      }}
    >
      {/* HEADER */}
      <div style={{ marginBottom: 20 }}>
        <h1
          className="text-2xl font-extrabold tracking-tight"
          style={{
            background: "linear-gradient(90deg,#22c55e,#0ea5e9)",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          Profile
        </h1>

        <p className="text-sm text-slate-400 mt-1">
          Manage your business details, banking and KYC.
        </p>
      </div>

      {/* STATUS CARD */}
      <div
        style={{
          borderRadius: 16,
          marginBottom: 20,
          padding: 20,
          background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))",
          border: "1px solid rgba(255,255,255,0.05)",
          boxShadow: "0 8px 30px rgba(2,6,23,0.2)",
        }}
      >
        <VerificationStatus />
      </div>

      {/* GRID LAYOUT */}
      <div
        className="profile-grid"
        style={{
          display: "flex",
          gap: 24,
          alignItems: "flex-start",
          width: "100%",
        }}
      >
        {/* LEFT SIDE — FLEXIBLE */}
        <main
          className="profile-left"
          style={{
            flex: "1 1 auto",
            display: "flex",
            flexDirection: "column",
            gap: 24,
            minWidth: 0,
          }}
        >
          {/* Business Info */}
          <div
            style={{
              borderRadius: 16,
              padding: 20,
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.015))",
              border: "1px solid rgba(255,255,255,0.05)",
              boxShadow: "0 6px 24px rgba(2,6,23,0.18)",
            }}
          >
            <BusinessInfo />
          </div>

          {/* Add any additional left-side items here */}
        </main>

        {/* RIGHT SIDE — FIXED WIDTH COLUMN */}
        <aside
          className="profile-right"
          style={{
            flex: "0 0 360px",
            maxWidth: "360px",
            minWidth: "320px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
            alignSelf: "flex-start",
          }}
        >
          {/* Bank Details */}
          <div
            style={{
              borderRadius: 16,
              padding: 20,
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.015))",
              border: "1px solid rgba(255,255,255,0.05)",
              boxShadow: "0 6px 24px rgba(2,6,23,0.18)",
            }}
          >
            <BankDetailsForm />
          </div>

          {/* KYC Docs */}
          <div
            style={{
              borderRadius: 16,
              padding: 20,
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.015))",
              border: "1px solid rgba(255,255,255,0.05)",
              boxShadow: "0 6px 24px rgba(2,6,23,0.18)",
            }}
          >
            <KYCDocuments />
          </div>

          {/* Help box */}
          <div
            style={{
              borderRadius: 14,
              padding: 16,
              fontSize: 13,
              color: "#cbd5e1",
              background: "rgba(15,23,42,0.55)",
              border: "1px solid rgba(255,255,255,0.03)",
              boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
              lineHeight: "1.4",
            }}
          >
            Need help updating your business details?  
            Contact support anytime.
          </div>
        </aside>
      </div>

      {/* hidden preview image */}
      <img
        src={referencePreview}
        alt="preview"
        style={{
          width: 1,
          height: 1,
          opacity: 0,
          position: "absolute",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
