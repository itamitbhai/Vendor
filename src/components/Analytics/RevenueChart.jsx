import React, { useEffect, useMemo, useRef, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../UI/Card";
import { CalendarDays } from "lucide-react";



const referenceImage = "/mnt/data/Screenshot 2025-11-25 232015.png";

export default function RevenueChart({
  className = "",
  days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  values = [1200, 4500, 3800, 7000, 6800, 5400, 4600],
}) {
  const padding = { top: 28, right: 36, bottom: 44, left: 36 };
  const viewW = 800;
  const viewH = 320;

  // compute points and max safely
  const { points, max } = useMemo(() => {
    const safeMax = Math.max(...values, 1);
    const innerW = viewW - padding.left - padding.right;
    const innerH = viewH - padding.top - padding.bottom;
    const pts = values.map((v, i) => {
      const x = padding.left + (i / (values.length - 1)) * innerW;
      const y = padding.top + innerH - (v / safeMax) * innerH;
      return { x, y, v, day: days[i] };
    });
    return { points: pts, max: safeMax };
  }, [values, days]);

  // Catmull-Rom to cubic bezier smoothing (stable)
  function buildSmoothPath(pts) {
    if (!pts.length) return "";
    if (pts.length === 1) return `M ${pts[0].x} ${pts[0].y}`;
    const d = [`M ${pts[0].x} ${pts[0].y}`];
    const tension = 0.32; // control smoothness
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const pPrev = pts[i - 1] || p0;
      const pNext = pts[i + 2] || p1;

      const cp1x = p0.x + (p1.x - pPrev.x) * tension;
      const cp1y = p0.y + (p1.y - pPrev.y) * tension;
      const cp2x = p1.x - (pNext.x - p0.x) * tension;
      const cp2y = p1.y - (pNext.y - p0.y) * tension;

      d.push(`C ${cp1x} ${cp1y} ${cp2x} ${cp2y} ${p1.x} ${p1.y}`);
    }
    return d.join(" ");
  }

  const pathD = useMemo(() => buildSmoothPath(points), [points]);

  const areaD = useMemo(() => {
    if (!points.length) return "";
    const baselineY = viewH - padding.bottom;
    const start = `M ${points[0].x} ${baselineY} L ${points[0].x} ${points[0].y}`;
    const mids = points.slice(1).map((p) => `L ${p.x} ${p.y}`).join(" ");
    const end = `L ${points[points.length - 1].x} ${baselineY} Z`;
    return `${start} ${mids} ${end}`;
  }, [points]);

  const [hoverIndex, setHoverIndex] = useState(null);
  const svgRef = useRef(null);
  const pathRef = useRef(null);

  // line draw animation (CSS-friendly & performant)
  useEffect(() => {
    const el = pathRef.current;
    if (!el) return;
    const len = Math.round(el.getTotalLength());
    el.style.strokeDasharray = `${len}`;
    el.style.strokeDashoffset = `${len}`;
    void el.getBoundingClientRect();
    el.style.transition = "stroke-dashoffset 900ms cubic-bezier(.2,.9,.2,1)";
    el.style.strokeDashoffset = "0";
  }, [pathD]);

  function handlePointer(e) {
    const evt = e.touches ? e.touches[0] : e;
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const px = evt.clientX - rect.left;
    let best = 0;
    let bestDist = Infinity;
    points.forEach((p, i) => {
      const d = Math.abs(p.x - px);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setHoverIndex(best);
  }

  function clearHover() {
    setHoverIndex(null);
  }

  const colors = {
    line: "#7c3aed",
    accent: "#7dd3fc",
    grid: "rgba(255,255,255,0.06)",
    textPrimary: "#f1f5f9",
    textMuted: "#9aa6b8",
    areaStart: "rgba(124,58,237,0.14)",
    areaEnd: "rgba(14,165,233,0.04)",
    tooltipBg: "#ffffff",
    tooltipText: "#0b1220",
  };

  function fmt(n) {
    return n.toLocaleString();
  }

  return (
    <Card className={`backdrop-blur-xl border border-white/8 bg-gradient-to-br from-slate-900/70 to-slate-900/40 ${className}`}>
      <CardHeader className="flex items-center justify-between">
        <div>
          <CardTitle style={{ color: colors.textPrimary }}>Traffic overview</CardTitle>
          <div style={{ marginTop: 6, color: colors.textMuted, fontSize: 13 }}>
            <span style={{ color: "#10b981", fontWeight: 700 }}>▲ 15% </span>
            <span style={{ marginLeft: 8 }}>from last month</span>
          </div>
        </div>

        <button
          className="text-xs bg-slate-800/70 border border-white/10 px-3 py-1.5 rounded-lg flex items-center gap-2"
          style={{ color: colors.textPrimary }}
        >
          <CalendarDays size={13} />
          Last 7 days
        </button>
      </CardHeader>

      <CardContent>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 36, fontWeight: 800, color: colors.textPrimary, lineHeight: 1 }}>
              25,821
            </div>
            <div style={{ color: colors.textMuted, marginTop: 6 }}>Visitors</div>

            <div style={{ marginTop: 12 }}>
              <svg
                ref={svgRef}
                width="100%"
                height={viewH}
                viewBox={`0 0 ${viewW} ${viewH}`}
                onMouseMove={handlePointer}
                onMouseLeave={clearHover}
                onTouchStart={handlePointer}
                onTouchMove={handlePointer}
                onTouchEnd={clearHover}
                role="img"
                aria-label="Traffic overview line chart"
                style={{ display: "block", overflow: "visible" }}
              >
                <defs>
                  <linearGradient id="areaGrad" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor={colors.areaStart} />
                    <stop offset="65%" stopColor={colors.areaEnd} />
                    <stop offset="100%" stopColor="rgba(10,10,12,0)" />
                  </linearGradient>
                </defs>

                {/* grid lines */}
                {[0, 1, 2, 3].map((i) => {
                  const y = padding.top + (i / 4) * (viewH - padding.top - padding.bottom);
                  return (
                    <line
                      key={i}
                      x1={padding.left}
                      x2={viewW - padding.right}
                      y1={y}
                      y2={y}
                      stroke={colors.grid}
                      strokeWidth="1"
                    />
                  );
                })}

                {/* area fill */}
                <path d={areaD} fill="url(#areaGrad)" stroke="none" opacity="0.95" />

                {/* main line */}
                <path
                  ref={pathRef}
                  d={pathD}
                  fill="none"
                  stroke={colors.line}
                  strokeWidth={3.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* subtle glow line */}
                <path d={pathD} fill="none" stroke={colors.accent} strokeWidth={0.9} opacity={0.22} />

                {/* points */}
                {points.map((p, i) => (
                  <g key={i} opacity={hoverIndex === null || hoverIndex === i ? 1 : 0.28}>
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={hoverIndex === i ? 5.6 : 3.6}
                      fill="#ffffff"
                      stroke={colors.line}
                      strokeWidth={hoverIndex === i ? 2.6 : 1.6}
                      style={{ transition: "all 160ms ease" }}
                    />
                  </g>
                ))}

                {/* vertical indicator + tooltip */}
                {hoverIndex !== null && points[hoverIndex] && (
                  <>
                    <line
                      x1={points[hoverIndex].x}
                      x2={points[hoverIndex].x}
                      y1={padding.top - 8}
                      y2={viewH - padding.bottom + 8}
                      stroke={colors.line}
                      strokeDasharray="6"
                      strokeWidth={1.6}
                      opacity={0.6}
                    />

                    <foreignObject
                      x={Math.max(padding.left, Math.min(viewW - padding.right - 160, points[hoverIndex].x - 80))}
                      y={points[hoverIndex].y - 82}
                      width={160}
                      height={68}
                    >
                      <div xmlns="http://www.w3.org/1999/xhtml" style={{
                        fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
                        background: colors.tooltipBg,
                        borderRadius: 12,
                        padding: "8px 10px",
                        boxShadow: "0 10px 30px rgba(2,6,23,0.12)",
                        color: colors.tooltipText,
                        fontSize: 13,
                        border: "1px solid rgba(2,6,23,0.06)"
                      }}>
                        <div style={{ fontSize: 11, color: "#6b7280" }}>Date</div>
                        <div style={{ marginTop: 4, fontWeight: 700, color: "#0f172a" }}>
                          {points[hoverIndex].day} • {fmt(points[hoverIndex].v)} visitors
                        </div>
                      </div>
                    </foreignObject>
                  </>
                )}

                {/* day labels */}
                {points.map((p, i) => (
                  <text key={i} x={p.x} y={viewH - padding.bottom + 22} textAnchor="middle" fontSize={12} fill={colors.textMuted}>
                    {p.day}
                  </text>
                ))}

                {/* left axis rough ticks (k units) */}
                {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
                  const y = padding.top + t * (viewH - padding.top - padding.bottom);
                  const val = Math.round((1 - t) * max);
                  return (
                    <text key={i} x={8} y={y + 4} fontSize={11} fill={colors.textMuted}>
                      {Math.round(val / 1000)}k
                    </text>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 12, color: colors.textMuted, fontSize: 13 }}>
          Overview of visitors this week — hover the line to inspect values.
        </div>

        {/* hidden reference preview (local path) */}
        <img src={referenceImage} alt="traffic reference" style={{ width: 1, height: 1, opacity: 0, position: "absolute", pointerEvents: "none" }} aria-hidden="true" />
      </CardContent>
    </Card>
  );

  // helper
  function fmt(n) {
    return n.toLocaleString();
  }
}
