import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../UI/Card";
import Input from "../UI/Input";
import Button from "../UI/Button";
import { Landmark, User, Hash, Building2 } from "lucide-react";

export default function BankDetails() {
  return (
    <Card
      className="
        backdrop-blur-xl 
        border border-emerald-500/10 
        bg-gradient-to-br from-slate-900/70 via-slate-900/40 to-emerald-900/20
        shadow-lg shadow-emerald-500/5
      "
    >
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          <Landmark className="h-5 w-5 text-emerald-400 drop-shadow" />
          <CardTitle
            className="
              text-lg font-semibold 
              bg-gradient-to-r from-emerald-400 to-cyan-400 
              bg-clip-text text-transparent
            "
          >
            Bank Details
          </CardTitle>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Securely manage your payout bank information.
        </p>
      </CardHeader>

      <CardContent className="mt-3">
        <form className="space-y-4">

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

          {/* IFSC */}
          <div className="relative">
            <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-300 h-4 w-4" />
            <Input
              placeholder="IFSC Code"
              className="
                pl-10 bg-white/5 border border-emerald-500/20 
                text-slate-100 placeholder:text-slate-500
                focus:ring-2 focus:ring-emerald-400/40
              "
            />
          </div>

          {/* Bank Name */}
         <div className="relative group">
  <Landmark
    className="
      absolute left-3 top-1/2 -translate-y-1/2 
      h-4 w-4 text-emerald-300 
      transition-opacity duration-200
      group-hover:text-emerald-400
    "
  />

  <Input
    placeholder="Bank Name"
    className="
      pl-10 
      bg-white/5 
      border border-emerald-500/20 
      text-slate-200 
      placeholder:text-slate-500
      transition-all duration-300

      hover:border-emerald-400/30 hover:bg-white/10

      focus:ring-2 focus:ring-emerald-400/50
      focus:border-emerald-400
      focus:bg-white/10
    "
  />
</div>


          {/* Save Button */}
        <Button
  size="sm"
  className="
    mt-3
    bg-gradient-to-r from-emerald-500 to-teal-500 
    text-white font-semibold
    shadow-md shadow-emerald-600/20
    transition-all duration-300 ease-out

    hover:from-teal-400 hover:to-emerald-500
    hover:shadow-xl hover:shadow-emerald-500/40
    hover:scale-[1.03]

    active:scale-[0.97]
  "
>
  Save Changes
</Button>

        </form>
      </CardContent>
    </Card>
  );
}
