import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../UI/Card";
import Button from "../UI/Button";
import { Mail, Phone, Copy } from "lucide-react";


const previewImage = "/mnt/data/Screenshot 2025-11-25 232015.png";

export default function SupportCard() {
  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      alert("Copied to clipboard");
    } catch (err) {
      alert("Copy failed");
    }
  };

  return (
    <Card
      className="p-card"
      style={{
        borderRadius: 14,
        padding: 12,
        background: "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
        border: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      <CardHeader style={{ padding: 0 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center", width: "100%" }}>
          {/* avatar / preview */}
          <div
            style={{
              width: 62,
              height: 62,
              borderRadius: 12,
              overflow: "hidden",
              flexShrink: 0,
              boxShadow: "0 10px 26px rgba(2,6,23,0.18)",
            }}
            aria-hidden
          >
            <img
              src={previewImage}
              alt="support preview"
              loading="lazy"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <CardTitle style={{ margin: 0, fontSize: 16, color: "#f1f5f9" }}>Support</CardTitle>
            <div style={{ marginTop: 6, color: "#9aa6b8", fontSize: 13 }}>
              For urgent issues about payouts or account suspension contact:
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent style={{ paddingTop: 12 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {/* Email row */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center", minWidth: 0 }}>
              <Mail className="h-4 w-4" style={{ color: "#9aa6b8" }} />
              <div style={{ fontSize: 14, color: "#f1f5f9", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                support@vendorhub.com
              </div>
            </div>

            <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
              <Button
                variant="outline"
                size="sm"
                onClick={() => copy("support@vendorhub.com")}
                style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
              >
                <Copy className="h-3 w-3" /> Copy
              </Button>

              <a href="mailto:support@vendorhub.com" style={{ textDecoration: "none" }}>
                <Button size="sm" className="p-btn-ghost">Email</Button>
              </a>
            </div>
          </div>

          {/* Phone row */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center", minWidth: 0 }}>
              <Phone className="h-4 w-4" style={{ color: "#9aa6b8" }} />
              <div style={{ fontSize: 14, color: "#f1f5f9", fontWeight: 600 }}>
                +91 98765 43210
              </div>
            </div>

            <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
              <Button
                variant="outline"
                size="sm"
                onClick={() => copy("+91 98765 43210")}
                style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
              >
                <Copy className="h-3 w-3" /> Copy
              </Button>

              <a href="tel:+919876543210" style={{ textDecoration: "none" }}>
                <Button size="sm" className="p-btn-ghost">Call</Button>
              </a>
            </div>
          </div>

          {/* small helper */}
          <div style={{ marginTop: 6, color: "#9aa6b8", fontSize: 13 }}>
            Business hours: Mon–Fri, 9:00–18:00 IST. For faster support, mention your order ID.
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
