import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../UI/Card";
import Input from "../UI/Input";
import Button from "../UI/Button";
import { Building2, Mail, Phone, MapPin } from "lucide-react";

export default function BusinessInfo() {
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
          <Building2 className="h-5 w-5 text-emerald-400" />
          <CardTitle className="text-emerald-400 font-semibold tracking-wide">
            Business Information
          </CardTitle>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Update your business profile details
        </p>
      </CardHeader>

      <CardContent>
        <form className="space-y-4 mt-1">
          {/* Business Name */}
          <div className="relative">
            <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-400 h-4 w-4" />
            <Input
              placeholder="Business Name"
              className="
                pl-10 bg-white/5 border border-emerald-500/20
                text-slate-100 placeholder:text-slate-500
                focus:ring-2 focus:ring-emerald-400/40
              "
            />
          </div>

          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-300 h-4 w-4" />
            <Input
              placeholder="Contact Email"
              className="
                pl-10 bg-white/5 border border-emerald-400/20
                text-slate-100 placeholder:text-slate-500
                focus:ring-2 focus:ring-emerald-400/40
              "
            />
          </div>

          {/* Phone Number */}
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-400 h-4 w-4" />
            <Input
              placeholder="Phone Number"
              className="
                pl-10 bg-white/5 border border-emerald-500/20
                text-slate-100 placeholder:text-slate-500
                focus:ring-2 focus:ring-emerald-400/40
              "
            />
          </div>

          {/* Business Address */}
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-300 h-4 w-4" />
            <Input
              placeholder="Business Address"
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
