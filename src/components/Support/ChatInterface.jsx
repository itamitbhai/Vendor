import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../UI/Card";
import Input from "../UI/Input";
import Button from "../UI/Button";
import { SendHorizonal } from "lucide-react";

export default function ChatInterface() {
  return (
    <Card
      className="
        backdrop-blur-xl border border-white/10
        bg-gradient-to-b from-slate-900/70 to-slate-900/40
        transition-all duration-300
        hover:border-emerald-400/20 hover:shadow-[0_0_35px_rgba(16,185,129,0.1)]
      "
    >
      <CardHeader>
        <CardTitle className="text-emerald-400">Live Chat</CardTitle>
      </CardHeader>

      <CardContent>
        {/* Chat Window */}
        <div
          className="
            rounded-xl p-4 text-sm
            border border-white/10
            bg-gradient-to-br from-slate-900/60 to-slate-900/30
          "
          style={{
            height: 180,
            overflowY: "auto",
          }}
        >
          {/* status bubble */}
          <div
            className="
              text-xs text-slate-400
              bg-white/5 px-3 py-2 rounded-lg w-fit
            "
          >
            Support agent is currently offline 💤
          </div>

          {/* small spacing for future messages */}
          <div className="mt-3 text-slate-500 text-xs italic">
            (Your messages will appear here)
          </div>
        </div>

        {/* Input Section */}
        <div className="flex items-center gap-2 mt-4">
          <div className="relative flex-1">
            <Input
              placeholder="Type your message..."
              className="
                bg-white/5 border-white/10 text-slate-100
                placeholder:text-slate-500
                pr-12
              "
            />
          </div>

          <Button
            size="sm"
            className="
              bg-gradient-to-r from-emerald-500 to-cyan-500
              text-white font-semibold
              shadow-[0_4px_14px_rgba(6,182,212,0.28)]
              hover:shadow-[0_6px_18px_rgba(6,182,212,0.38)]
              transition-all
            "
          >
            <SendHorizonal className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
