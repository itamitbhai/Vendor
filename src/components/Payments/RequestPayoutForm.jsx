// src/components/Payments/RequestPayoutForm.jsx
import React, { useState, useRef, useEffect } from "react";
import { Check, Loader2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../UI/Card";
import Input from "../UI/Input";
import Button from "../UI/Button";


export default function RequestPayoutForm({ onRequest }) {
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const formRef = useRef(null);
  const submitBtnWrapperRef = useRef(null);
  const gsapRef = useRef(null); // hold loaded gsap instance if available

  // load GSAP dynamically when component mounts (safe)
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const m = await import("gsap");
        if (!mounted) return;
        gsapRef.current = m.gsap || m.default || m;
        if (gsapRef.current && formRef.current) {
          gsapRef.current.from(formRef.current, { y: 8, autoAlpha: 0, duration: 0.5, ease: "power2.out" });
        }
      } catch (err) {
        // gsap not installed — that's fine, we continue without animation
        gsapRef.current = null;
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  function validateAmount(val) {
    if (!val) return "Enter amount";
    const numeric = Number(String(val).replace(/[, ]+/g, ""));
    if (Number.isNaN(numeric) || numeric <= 0) return "Enter a valid amount";
    if (numeric < 100) return "Minimum payout is ₹100";
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    const v = validateAmount(amount);
    if (v) {
      setError(v);
      // small shake with GSAP if available
      if (gsapRef.current && formRef.current) {
        gsapRef.current.fromTo(formRef.current, { x: -6 }, { x: 0, duration: 0.28, ease: "elastic.out(1,0.6)" });
      }
      return;
    }

    const numeric = Number(String(amount).replace(/[, ]+/g, ""));

    try {
      setLoading(true);
      if (onRequest) {
        await onRequest(numeric);
      } else {
        // simulate network request
        await new Promise((r) => setTimeout(r, 900));
      }

      setSuccessMsg(`Payout of ₹${numeric.toLocaleString()} requested`);
      setAmount("");
      // success pulse on submit button wrapper
      if (gsapRef.current && submitBtnWrapperRef.current) {
        gsapRef.current.fromTo(submitBtnWrapperRef.current, { scale: 0.98 }, { scale: 1.03, duration: 0.22, yoyo: true, repeat: 1, ease: "power1.inOut" });
      }
      setTimeout(() => setSuccessMsg(""), 3000);
    } catch (err) {
      setError("Request failed — try again");
    } finally {
      setLoading(false);
    }
  }

  // Format input visually while typing (keeps only numbers)
  function formatInput(value) {
    const onlyNums = String(value).replace(/[^0-9]/g, "");
    if (!onlyNums) return "";
    return onlyNums.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  return (
    <Card
      className="transition-all duration-250 ease-out"
      style={{
        borderRadius: 12,
        border: "1px solid rgba(255,255,255,0.04)",
        background: "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
        boxShadow: "0 10px 30px rgba(2,6,23,0.06)",
      }}
    >
      <CardHeader>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", width: "100%" }}>
          <div>
            <CardTitle>Request Payout</CardTitle>
            <div style={{ fontSize: 13, color: "#94a3b8", marginTop: 6 }}>Enter amount to transfer to your bank</div>
          </div>

          <div style={{ fontSize: 12, color: "#cbd5e1" }}>
            <span style={{ opacity: 0.6 }}>ref: UI</span>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <form ref={formRef} className="space-y-3" onSubmit={handleSubmit} noValidate>
          <div style={{ position: "relative" }}>
            <label htmlFor="payout-amount" style={{ display: "block", fontSize: 12, color: "#94a3b8", marginBottom: 6 }}>
              Amount (₹)
            </label>

            <Input
              id="payout-amount"
              placeholder="100"
              value={amount}
              onChange={(e) => {
                setAmount(formatInput(e.target.value));
                setError("");
              }}
              className="
                bg-white/5 border border-emerald-500/10 text-slate-100 placeholder:text-slate-500
                pl-4 pr-4 py-2 rounded-lg transition-all duration-200
              "
              inputMode="numeric"
              aria-invalid={!!error}
              aria-describedby={error ? "payout-error" : undefined}
            />

            <div style={{ position: "absolute", right: 12, top: 36, fontSize: 12, color: "#94a3b8" }}>
              Available: <strong style={{ color: "#e6eef8" }}>₹ 24,820</strong>
            </div>
          </div>

          {error && (
            <div id="payout-error" style={{ color: "#fecaca", fontSize: 13 }}>
              {error}
            </div>
          )}

          {successMsg && (
            <div style={{ color: "#bbf7d0", fontSize: 13, display: "flex", alignItems: "center", gap: 8 }}>
              <Check size={16} /> {successMsg}
            </div>
          )}

          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {/* wrapper div used to animate button safely even if Button doesn't forward refs */}
            <div ref={submitBtnWrapperRef} style={{ display: "inline-flex" }}>
              <Button
                type="submit"
                size="sm"
                disabled={loading}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "linear-gradient(135deg,#22c55e,#0ea5e9)",
                  border: "none",
                  color: "#fff",
                  padding: "8px 14px",
                  borderRadius: 10,
                  fontWeight: 700,
                  boxShadow: "0 8px 26px rgba(14,165,233,0.12)",
                  transformOrigin: "center",
                  cursor: loading ? "default" : "pointer",
                  opacity: loading ? 0.8 : 1,
                }}
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" />
                    Requesting...
                  </>
                ) : (
                  <>Request Payout</>
                )}
              </Button>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setAmount("");
                setError("");
                setSuccessMsg("");
              }}
              style={{
                padding: "8px 12px",
              }}
            >
              Reset
            </Button>

            <div style={{ marginLeft: "auto", fontSize: 12, color: "#94a3b8" }}>
              Note: payouts take 1–3 business days
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
