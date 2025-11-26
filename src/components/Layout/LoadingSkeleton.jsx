import React from "react";

function LoadingSkeleton() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        background:
          "radial-gradient(circle at top, rgba(56,189,248,0.18), transparent 65%), #020617",
        animation: "fadeIn 0.6s ease-out",
      }}
    >
      <div
        className="rounded-3xl p-8 shadow-xl border border-white/10 backdrop-blur-xl text-center"
        style={{
          width: "320px",
          background:
            "linear-gradient(180deg, rgba(15,23,42,0.75), rgba(15,23,42,0.45))",
        }}
      >
        <div className="text-slate-400 text-xs tracking-wide">
          Loading Vendor Hub...
        </div>

        <div className="mt-6 flex justify-center">
          <div className="relative h-16 w-16">
            <div
              className="absolute inset-0 rounded-full border-[4px]"
              style={{
                borderColor: "rgba(56,189,248,0.25)",
                borderTopColor: "#22d3ee", // cyan accent
                animation: "spin 1s linear infinite",
              }}
            />

            <div
              className="absolute inset-[6px] rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(56,189,248,0.28), transparent 70%)",
                filter: "blur(6px)",
              }}
            />
          </div>
        </div>

        <div className="mt-4 flex justify-center">
          <div
            className="h-2 w-2 rounded-full bg-emerald-400"
            style={{
              animation: "pulse 1.5s ease-in-out infinite",
              boxShadow: "0 0 14px rgba(16,185,129,0.5)",
            }}
          ></div>
        </div>

        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }

          @keyframes pulse {
            0%, 100% {
              transform: scale(1);
              opacity: 0.8;
            }
            50% {
              transform: scale(1.4);
              opacity: 1;
            }
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(8px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </div>
    </div>
  );
}

export default LoadingSkeleton;
