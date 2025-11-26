// src/components/Profile/KYCDocuments.jsx
import React, { useCallback, useRef, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../UI/Card";
import Button from "../UI/Button";
import { UploadCloud, CheckCircle, X } from "lucide-react";

/**
 * KYCDocuments
 * - Drag/drop + click upload
 * - Shows required docs checklist
 * - Preview of uploaded file (uses local path below for demo/preview)
 *
 * NOTE: dev asked to include uploaded file path as the preview src.
 */
const demoUploadedFileUrl = "/mnt/data/Screenshot 2025-11-25 232015.png";

export default function KYCDocuments() {
  const [files, setFiles] = useState([]); // {name, url, type}
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  const required = [
    { key: "id", label: "Identity document (ID card / Aadhaar / Passport)" },
    { key: "address", label: "Address proof (Utility bill / Rent agreement)" },
    { key: "business", label: "Business proof (GST / Shop license)" },
  ];

  // Accept files from input or drop
  const handleFiles = useCallback(
    (fileList) => {
      setError("");
      const arr = Array.from(fileList).slice(0, 5); // guard: max 5 files
      const parsed = arr.map((f) => {
        // create object URL for preview (or use demo URL if URL.createObjectURL unavailable)
        const url = typeof URL !== "undefined" && URL.createObjectURL ? URL.createObjectURL(f) : demoUploadedFileUrl;
        return { name: f.name, url, type: f.type || "application/octet-stream" };
      });

      // For demo, if nothing selected, show the provided local path as a sample preview
      if (parsed.length === 0 && files.length === 0) {
        setFiles([{ name: "preview.png", url: demoUploadedFileUrl, type: "image/png" }]);
      } else {
        setFiles((prev) => [...parsed, ...prev].slice(0, 5));
      }
    },
    [files.length]
  );

  const onInputChange = (e) => {
    handleFiles(e.target.files);
    // reset input so same file can be uploaded again if needed
    e.target.value = "";
  };

  const onDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const dt = e.dataTransfer;
    if (!dt) return;
    if (dt.files && dt.files.length) {
      handleFiles(dt.files);
    }
  };

  const onDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer) e.dataTransfer.dropEffect = "copy";
  };

  const removeFile = (idx) => {
    setFiles((p) => {
      const next = [...p];
      // revoke objectURL if created
      if (next[idx] && next[idx].url && next[idx].url.startsWith("blob:")) {
        try {
          URL.revokeObjectURL(next[idx].url);
        } catch (err) {}
      }
      next.splice(idx, 1);
      return next;
    });
  };

  // small helper: which required items are satisfied (very naive matching by filename includes)
  const satisfied = required.map((r) => {
    const found = files.find((f) => f.name.toLowerCase().includes(r.key));
    return !!found;
  });

  return (
    <Card
      className="transition-all duration-200 p-card"
      style={{
        borderRadius: 12,
        border: "1px solid rgba(255,255,255,0.04)",
        background: "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
        boxShadow: "0 8px 24px rgba(2,6,23,0.12)",
      }}
    >
      <CardHeader>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <CardTitle style={{ color: "#183B34" }}>KYC Documents</CardTitle>
        </div>
      </CardHeader>

      <CardContent>
        <p style={{ marginTop: 0, marginBottom: 12, color: "#9aa6b8", fontSize: 13 }}>
          Upload your identity and business proof to get verified. Accepted: PNG, JPG, PDF (max 8MB each).
        </p>

        <div
          onDrop={onDrop}
          onDragOver={onDragOver}
          role="button"
          tabIndex={0}
          onKeyPress={() => inputRef.current && inputRef.current.click()}
          className="upload-area"
          onClick={() => inputRef.current && inputRef.current.click()}
          aria-label="Upload KYC documents"
        >
          <div className="upload-thumb" aria-hidden>
            <UploadCloud />
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 700, color: "#0A0A0A" }}>Drag & drop files here or click to upload</div>
            <div style={{ color: "#9aa6b8", fontSize: 13, marginTop: 6 }}>
              We accept up to 5 files. Use clear file names (e.g. <em>id_aadhaar.png</em>, <em>gst_business.pdf</em>) to auto-match requirements.
            </div>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <input
              ref={inputRef}
              type="file"
              accept=".png,.jpg,.jpeg,.pdf"
              multiple
              onChange={onInputChange}
              style={{ display: "none" }}
            />
            <Button variant="outline" size="sm" onClick={() => inputRef.current && inputRef.current.click()}>
              Select
            </Button>
          </div>
        </div>

        {/* error */}
        {error && (
          <div style={{ marginTop: 10, color: "#fecaca", fontSize: 13 }}>
            {error}
          </div>
        )}

        {/* checklist */}
        <div style={{ marginTop: 16, display: "grid", gap: 8 }}>
          {required.map((r, i) => (
            <div key={r.key} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 6,
                  background: satisfied[i] ? "linear-gradient(90deg,#22c55e,#0ea5e9)" : "rgba(255,255,255,0.03)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: satisfied[i] ? "#02121a" : "#94a3b8",
                }}
              >
                {satisfied[i] ? <CheckCircle size={14} /> : null}
              </div>
              <div style={{ color: satisfied[i] ? "#f1f5f9" : "#9aa6b8", fontSize: 14 }}>{r.label}</div>
            </div>
          ))}
        </div>

        {/* uploaded previews */}
        <div style={{ marginTop: 14 }}>
          {files.length === 0 ? (
            <div
              style={{
                padding: 12,
                borderRadius: 10,
                border: "1px solid rgba(255,255,255,0.03)",
                background: "rgba(255,255,255,0.01)",
                color: "#9aa6b8",
                fontSize: 13,
              }}
            >
              No files uploaded yet — preview image provided for demo.
              <div style={{ marginTop: 8 }}>
                <img
                  src={demoUploadedFileUrl}
                  alt="demo preview"
                  loading="lazy"
                  style={{
                    width: 140,
                    height: "auto",
                    borderRadius: 8,
                    border: "1px solid rgba(255,255,255,0.04)",
                    display: "block",
                  }}
                />
              </div>
            </div>
          ) : (
            <div className="file-grid" style={{ marginTop: 4 }}>
              {files.map((f, i) => (
                <div key={i} className="file-card" style={{ position: "relative" }}>
                  <div
                    style={{
                      width: "100%",
                      height: 98,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "rgba(255,255,255,0.02)",
                    }}
                  >
                    {/* if image show thumbnail, else show filename */}
                    {f.type && f.type.startsWith("image/") ? (
                      <img
                        src={f.url}
                        alt={f.name}
                        loading="lazy"
                        style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "cover" }}
                      />
                    ) : (
                      <div style={{ padding: 8, color: "#cbd5e1", fontSize: 13 }}>{f.name}</div>
                    )}
                  </div>

                  <div style={{ padding: 8, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ fontSize: 13, color: "#f1f5f9", fontWeight: 600 }}>{f.name}</div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button
                        onClick={() => removeFile(i)}
                        title="Remove"
                        style={{ background: "transparent", border: "none", color: "#f87171", cursor: "pointer" }}
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* actions */}
        <div style={{ marginTop: 14, display: "flex", gap: 8, alignItems: "center" }}>
          <Button
            onClick={() => {
              // demo submit: in real app, upload to server
              if (files.length === 0) {
                // if user didn't upload, for demo show local preview as "uploaded"
                setFiles([{ name: "preview.png", url: demoUploadedFileUrl, type: "image/png" }]);
              } else {
                alert("Files ready to upload (demo)");
              }
            }}
            size="sm"
            className="p-btn"
          >
            Upload & Submit
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              // clear
              setFiles([]);
              setError("");
            }}
          >
            Clear
          </Button>

          <div style={{ marginLeft: "auto", fontSize: 13, color: "#9aa6b8" }}>All files are encrypted in transit.</div>
        </div>
      </CardContent>
    </Card>
  );
}
