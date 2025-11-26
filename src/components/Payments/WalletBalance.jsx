import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../UI/Card";
import { Wallet2 } from "lucide-react";

export default function WalletBalance() {
  return (
    <Card
      className="
        relative overflow-hidden
        backdrop-blur-xl 
        border border-white/10 
        bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-slate-900/40
        hover:bg-gradient-to-br hover:from-emerald-500/20 hover:via-emerald-500/10 hover:to-slate-900/50
        transition-all duration-300
        shadow-[0_8px_32px_rgba(0,0,0,0.25)]
      "
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 rounded-full blur-3xl"></div>

      <CardHeader className="relative z-10 flex items-center gap-2">
        <Wallet2 className="h-5 w-5 text-emerald-400" />
        <CardTitle className="text-emerald-400 font-semibold tracking-wide">
          Wallet Balance
        </CardTitle>
      </CardHeader>

      <CardContent className="relative z-10">
        <div
          className="
            text-3xl font-bold text-white tracking-tight 
            drop-shadow-[0_2px_6px_rgba(16,185,129,0.35)]
          "
        >
          ₹12,450
        </div>

        <p className="text-xs text-slate-400 mt-2">
          Next payout scheduled for <span className="text-emerald-300">24 Nov 2025</span>.
        </p>

        <button
          className="
            mt-4 px-4 py-1.5 text-xs rounded-lg font-medium
            bg-emerald-600/20 border border-emerald-400/20
            text-emerald-300 
            hover:bg-emerald-600/30 hover:border-emerald-400/30
            transition-all duration-200
          "
        >
          View Details
        </button>
      </CardContent>
    </Card>
  );
}
