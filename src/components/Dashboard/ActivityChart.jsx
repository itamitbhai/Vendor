// src/components/ActivityChart.jsx
import React, { useMemo, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../UI/Card";

/**
 * Clean SVG Bar Chart — minimal & crisp
 * Props: days = [..], data = [..], height (px)
 *
 * Usage: <ActivityChart data={[100,200,...]} days={['Sun','Mon',...']} height={320} />
 */

export default function ActivityChart({
  days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  data = [100, 200, 800, 40, 130, 220, 150],
  height = 320,
}) {
  const max = Math.max(...data, 1);
  const padding = { top: 28, right: 16, bottom: 52, left: 52 };
  const innerHeight = height - padding.top - padding.bottom;
  const barGap = 12;

  const [hover, setHover] = useState(null);

  // compute layout
  const layout = useMemo(() => {
    const w = 700; // svg viewBox width (keeps ratio)
    const innerW = w - padding.left - padding.right;
    const barWidth = (innerW - barGap * (data.length - 1)) / data.length;
    return { w, innerW, barWidth };
  }, [data.length]);

  const ticks = 4;
  const tickVals = Array.from({ length: ticks + 1 }, (_, i) =>
    Math.round((max / ticks) * (ticks - i))
  );

  return (
    <Card
      style={{
        background:
          "radial-gradient(circle at top, rgba(51,65,85,0.35), rgba(15,23,42,0.9))",
        borderRadius: 14,
        boxShadow: "0 10px 30px rgba(2,6,23,0.06)",
      }}
    >
      <CardHeader className="flex items-center justify-between">
        <CardTitle>Order Statistic</CardTitle>
        <div className="text-xs text-slate-500">This Week</div>
      </CardHeader>

      <CardContent>
        <div style={{ width: "100%", overflow: "hidden" }}>
          <svg
            viewBox={`0 0 ${layout.w} ${height}`}
            width="100%"
            height={height}
            role="img"
            aria-label="Weekly order statistics"
            style={{ display: "block" }}
          >
            {/* background grid lines */}
            <g transform={`translate(${padding.left}, ${padding.top})`}>
              <defs>
                <linearGradient id="barGrad" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="55%" stopColor="#0ea5e9" />
                  <stop offset="100%" stopColor="#eaf7ff" stopOpacity="0.06" />
                </linearGradient>
              </defs>

              {/* horizontal grid + ticks */}
              {tickVals.map((t, i) => {
                const y = (innerHeight / ticks) * i;
                return (
                  <g key={t}>
                    <line
                      x1={-padding.left}
                      x2={layout.innerW + padding.right}
                      y1={y}
                      y2={y}
                      stroke="#E6EEF8"
                      strokeOpacity={0.08}
                      strokeWidth={1}
                    />
                    <text
                      x={-padding.left + 6}
                      y={y + 4}
                      fill="#6b7280"
                      fontSize="11"
                      alignmentBaseline="middle"
                    >
                      {t}
                    </text>
                  </g>
                );
              })}

              {/* bars */}
              <g transform={`translate(0,0)`}>
                {data.map((v, idx) => {
                  const x = idx * (layout.barWidth + barGap);
                  const h = (v / max) * innerHeight;
                  const y = innerHeight - h;
                  const isHover = hover === idx;
                  return (
                    <g key={idx} transform={`translate(${x}, 0)`}>
                      {/* shadow (subtle) */}
                      <rect
                        x={-2}
                        y={y + 6}
                        rx={10}
                        width={layout.barWidth + 4}
                        height={h}
                        fill="rgba(14,165,233,0.08)"
                      />
                      {/* main bar */}
                      <rect
                        x={0}
                        y={y}
                        rx={10}
                        width={layout.barWidth}
                        height={h}
                        fill="url(#barGrad)"
                        style={{ transition: "all 600ms cubic-bezier(.2,1,.22,1)" }}
                        onMouseEnter={() => setHover(idx)}
                        onMouseLeave={() => setHover(null)}
                        role="button"
                        aria-label={`${days[idx]} ${v} orders`}
                        tabIndex={0}
                        onFocus={() => setHover(idx)}
                        onBlur={() => setHover(null)}
                      />

                      {/* top cap (white dot) */}
                      <circle
                        cx={layout.barWidth / 2}
                        cy={y - 6}
                        r={isHover ? 6.5 : 5}
                        fill="#fff"
                        fillOpacity={isHover ? 1 : 0.9}
                        stroke="#e6eef8"
                        strokeWidth={isHover ? 0.8 : 0.6}
                        style={{ transition: "all 200ms ease" }}
                      />

                      {/* tooltip-like white card */}
                      {isHover && (
                        <g transform={`translate(${layout.barWidth / 2}, ${y - 56})`} pointerEvents="none">
                          <foreignObject x={-60} y={-10} width={120} height={44}>
                            <div
                              xmlns="http://www.w3.org/1999/xhtml"
                              style={{
                                background: "#fff",
                                color: "#0b1220",
                                padding: "8px 10px",
                                borderRadius: 10,
                                boxShadow: "0 8px 24px rgba(2,6,23,0.12)",
                                fontSize: 12,
                                fontWeight: 600,
                                textAlign: "center",
                              }}
                            >
                              <div>Orders Total</div>
                              <div style={{ fontSize: 11, fontWeight: 500, color: "#6b7280" }}>{v} Products</div>
                            </div>
                          </foreignObject>
                        </g>
                      )}

                      {/* day label */}
                      <text
                        x={layout.barWidth / 2}
                        y={innerHeight + 20}
                        textAnchor="middle"
                        fill="#374151"
                        fontSize="12"
                      >
                        {days[idx]}
                      </text>
                    </g>
                  );
                })}
              </g>
            </g>
          </svg>
        </div>
      </CardContent>
    </Card>
  );
}
