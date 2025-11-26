// src/pages/SupportPage.jsx
import React from "react";
import TicketList from "../components/Support/TicketList";
import TicketForm from "../components/Support/TicketForm";
import ChatInterface from "../components/Support/ChatInterface";
import SupportCard from "../components/Support/SupportCard";

export default function SupportPage() {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1
            className="text-2xl font-extrabold tracking-tight"
            style={{
              background: "linear-gradient(90deg,#22c55e,#0ea5e9)",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            Support Center
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Raise tickets, track progress, and chat with our support team.
          </p>
        </div>
      </div>

      {/* Tickets + Support Info */}
      <div
        className="grid"
        style={{
          gap: 20,
          gridTemplateColumns: "1.2fr 1fr",
        }}
      >
        <div className="transition-all rounded-xl border border-white/5 bg-gradient-to-b from-slate-900/70 to-slate-900/40 p-1">
          <TicketList />
        </div>

        <div className="transition-all rounded-xl border border-white/5 bg-gradient-to-b from-slate-900/70 to-slate-900/40 p-1">
          <SupportCard />
        </div>
      </div>

      {/* Ticket Form + Chat */}
      <div
        className="grid"
        style={{
          gap: 20,
          gridTemplateColumns: "1.2fr 1fr",
        }}
      >
        <div className="transition-all rounded-xl border border-white/5 bg-gradient-to-b from-slate-900/70 to-slate-900/40 p-1">
          <TicketForm />
        </div>

        <div className="transition-all rounded-xl border border-white/5 bg-gradient-to-b from-slate-900/70 to-slate-900/40 p-1">
          <ChatInterface />
        </div>
      </div>
    </div>
  );
}
