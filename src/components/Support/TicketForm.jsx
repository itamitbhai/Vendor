// src/components/Support/TicketForm.jsx
import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../UI/Card";
import Input from "../UI/Input";
import Button from "../UI/Button";
import Select from "../UI/Select";
import { FileText, Tag } from "lucide-react";

export default function TicketForm() {
  const [form, setForm] = useState({ subject: "", category: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("New ticket:", form);
    setForm({ subject: "", category: "" });
  }

  return (
    <Card
      className="transition-all duration-200"
      style={{
        borderRadius: 14,
        border: "1px solid rgba(255,255,255,0.06)",
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.015))",
        boxShadow: "0 10px 28px rgba(2,6,23,0.14)",
      }}
    >
      <CardHeader>
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-emerald-400" />
          <CardTitle className="text-slate-100">Raise a Ticket</CardTitle>
        </div>
      </CardHeader>

      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* SUBJECT */}
          <div className="relative">
            <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
            <Input
              name="subject"
              placeholder="Describe your issue..."
              value={form.subject}
              onChange={handleChange}
              className="
                pl-10 text-slate-100 placeholder:text-slate-500 
                bg-white/5 border border-white/10 rounded-xl
                focus:ring-2 focus:ring-emerald-400/40
              "
            />
          </div>

          {/* CATEGORY */}
          <div className="relative">
            <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
            <Select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="
                pl-10 bg-black border border-white/10 rounded-xl 
                text-white/10 placeholder:text-slate-500
                focus:ring-2 focus:ring-emerald-400/40
              "
            >
              <option value="">Select category</option>
              <option value="orders">Orders</option>
              <option value="payments">Payments</option>
              <option value="listings">Listings</option>
              <option value="technical">Technical</option>
            </Select>
          </div>

          <Button
            type="submit"
            className="w-full font-semibold"
            style={{
              borderRadius: 10,
              background: "linear-gradient(135deg,#22c55e,#0ea5e9)",
              boxShadow: "0 8px 20px rgba(14,165,233,0.18)",
              color: "white",
              paddingTop: 10,
              paddingBottom: 10,
            }}
          >
            Submit Ticket
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
