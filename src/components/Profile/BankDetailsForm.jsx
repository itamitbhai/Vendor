import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../UI/Card";
import Input from "../UI/Input";
import Button from "../UI/Button";
import { Landmark, User, Hash, Building2 } from "lucide-react";

export default function BankDetailsForm() {
  return (
    <Card
      className="transition-all duration-300 backdrop-blur-xl"
      style={{
        borderRadius: 16,
        border: "1px solid rgba(255,255,255,0.06)",
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.03), rgba(255,255,255,0.015))",
        boxShadow: "0 8px 28px rgba(0,0,0,0.35)",
      }}
    >
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          <Landmark className="h-5 w-5 text-emerald-400" />
          <CardTitle className="text-emerald-400 font-semibold tracking-wide">
            Bank Details
          </CardTitle>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Update your payout bank information
        </p>
      </CardHeader>

      <CardContent>
        <form className="space-y-4 mt-1">
          {/* Account Holder */}
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-400 h-4 w-4" />
            <Input
              placeholder="Account Holder Name"
              className="
                pl-10 bg-white/5 border border-emerald-500/20
                text-slate-100 placeholder:text-slate-500
                focus:ring-2 focus:ring-emerald-400/40
              "
            />
          </div>

          {/* Account Number */}
          <div className="relative">
            <Hash className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-400 h-4 w-4" />
            <Input
              placeholder="Account Number"
              className="
                pl-10 bg-white/5 border border-emerald-500/20
                text-slate-100 placeholder:text-slate-500
                focus:ring-2 focus:ring-emerald-400/40
              "
            />
          </div>

          {/* IFSC Code */}
          <div className="relative">
            <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-300 h-4 w-4" />
            <Input
              placeholder="IFSC Code"
              className="
                pl-10 bg-white/5 border border-emerald-400/20
                text-slate-100 placeholder:text-slate-500
                focus:ring-2 focus:ring-emerald-400/40
              "
            />
          </div>

          {/* Bank Name */}
          <div className="relative">
            <Landmark className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-300 h-4 w-4" />
            <Input
              placeholder="Bank Name"
              className="
                pl-10 bg-white/5 border border-emerald-400/20
                text-slate-100 placeholder:text-slate-500
                focus:ring-2 focus:ring-emerald-400/40
              "
            />
          </div>

          <Button
            variant="outline"
            size="sm"
            className="
              w-full border-emerald-500/40 text-emerald-300
              hover:bg-emerald-500/10 hover:text-emerald-200 transition
            "
          >
            Save Changes
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
