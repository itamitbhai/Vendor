// src/components/Analytics/BookingsChart.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../UI/Card";

// optional reference image (local)
// const referenceImage = "/mnt/data/6438f3ce-c6fd-4cef-aa4e-c2979bc1c491.png";

const LABELS = ["Homestays", "Tours", "Workshops"];
const VALUES = [55, 25, 20]; 
const R = 15.915;
const CIRC = 2 * Math.PI * R;

export default function BookingsChart({ className = "" }) {
  const total = useMemo(() => VALUES.reduce((a, b) => a + b, 0) || 1, []);
  const percents = useMemo(() => VALUES.map((v) => (v / total) * 100), [total]);

  const segments = useMemo(() => {
    let cum = 0;
    return percents.map((pct) => {
      const len = (pct / 100) * CIRC;
      const start = cum;
      cum += len;
      const startOffset = CIRC - start;
      return { pct, len, start, startOffset };
    });
  }, [percents]);

  const segRefs = useRef([]);
  segRefs.current = [];
  const addSegRef = (el) => {
    if (el && !segRefs.current.includes(el)) segRefs.current.push(el);
  };

  const countRefs = useRef([]);
  countRefs.current = [];
  const addCountRef = (el) => {
    if (el && !countRefs.current.includes(el)) countRefs.current.push(el);
  };

  const gsapRef = useRef(null);
  const [gsapReady, setGsapReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const mod = await import("gsap");
        if (!mounted) return;
        gsapRef.current = mod.gsap || mod.default || mod;
        setGsapReady(true);
      } catch (er) {
        gsapRef.current = null;
        setGsapReady(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    segRefs.current.forEach((el, i) => {
      const seg = segments[i];
      if (!el) return;
      el.style.strokeDasharray = `${seg.len} ${CIRC - seg.len}`;
      el.style.strokeDashoffset = `${CIRC}`;
    });

    if (gsapRef.current) {
      const g = gsapRef.current;
      g.fromTo(
        segRefs.current,
        { strokeDashoffset: CIRC },
        {
          strokeDashoffset: (i) => {
            const seg = segments[i];
            return seg.startOffset;
          },
          duration: 0.9,
          ease: "power2.out",
          stagger: 0.12,
        }
      );

      countRefs.current.forEach((el, i) => {
        const targetPct = Math.round(percents[i]);
        const obj = { v: 0 };
        g.to(obj, {
          v: targetPct,
          duration: 0.9,
          ease: "power2.out",
          onUpdate() {
            if (el) el.textContent = `${Math.round(obj.v)}%`;
          },
        });
      });
    } else {
      setTimeout(() => {
        segRefs.current.forEach((el, i) => {
          const seg = segments[i];
          if (!el) return;
          el.style.transition = "stroke-dashoffset 0.9s cubic-bezier(.2,.9,.2,1)";
          el.style.strokeDashoffset = seg.startOffset;
        });

        countRefs.current.forEach((el, i) => {
          const target = Math.round(percents[i]);
          let cur = 0;
          const step = Math.max(1, Math.round(target / 20));
          const t = setInterval(() => {
            cur += step;
            if (cur >= target) {
              if (el) el.textContent = `${target}%`;
              clearInterval(t);
            } else {
              if (el) el.textContent = `${cur}%`;
            }
          }, 30);
        });
      }, 70);
    }
  }, [gsapReady, segments, percents]);

  const gradA = "url(#gA)";
  const gradB = "url(#gB)";
  const gradC = "url(#gC)";
  const grads = [gradA, gradB, gradC];

  const COLORS = {
    primaryText: "#020617",   // headings / labels (brighter)
    secondaryText: "", // meta / muted
    strongText: "#e6eef8",    // counts / numbers
    accent: "#7dd3fc"         // small accent if needed
  };

  return (
    <Card className={`backdrop-blur-xl border border-white/10 bg-gradient-to-br from-slate-900/70 to-slate-900/30 ${className}`}>
      <CardHeader>
        <CardTitle style={{ color: COLORS.primaryText, fontWeight: 700 }}>Bookings Breakdown</CardTitle>
      </CardHeader>

      <CardContent>
        <div style={{ color: COLORS.secondaryText, fontSize: 13, marginBottom: 12 }}>Share of total bookings</div>

        <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
          <svg width="140" height="140" viewBox="0 0 42 42" style={{ flexShrink: 0 }}>
            <defs>
              <linearGradient id="gA" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#22c55e" />
                <stop offset="100%" stopColor="#0ea5e9" />
              </linearGradient>
              <linearGradient id="gB" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#fb923c" />
              </linearGradient>
              <linearGradient id="gC" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#818cf8" />
                <stop offset="100%" stopColor="#6366f1" />
              </linearGradient>
            </defs>

            <circle cx="21" cy="21" r={R} fill="none" stroke="#0f1724" strokeWidth="4" />

            {segments.map((seg, idx) => (
              <circle
                key={idx}
                cx="21"
                cy="21"
                r={R}
                fill="none"
                stroke={grads[idx] || gradC}
                strokeWidth="4"
                strokeLinecap="round"
                ref={addSegRef}
                style={{ transformOrigin: "50% 50%" }}
              />
            ))}

            <circle cx="21" cy="21" r={R - 4.5} fill="#061226" />
          </svg>

          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 10 }}>
            {LABELS.map((label, idx) => (
              <li key={label} style={{ display: "flex", gap: 12, alignItems: "center", justifyContent: "space-between", minWidth: 220 }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 999,
                      boxShadow: "0 4px 12px rgba(2,6,23,0.12)",
                      background: idx === 0 ? "linear-gradient(90deg,#22c55e,#0ea5e9)" : idx === 1 ? "linear-gradient(90deg,#f59e0b,#fb923c)" : "linear-gradient(90deg,#818cf8,#6366f1)",
                      display: "inline-block",
                    }}
                  />
                  <div style={{ color: COLORS.primaryText, fontWeight: 700 }}>{label}</div>
                </div>

                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <div style={{ color: COLORS.secondaryText, fontSize: 13 }}>
                    {Math.round((VALUES[idx] / 100) * total)} bookings
                  </div>
                  <div style={{ color: COLORS.strongText, fontWeight: 800 }} ref={addCountRef}>
                    0%
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
