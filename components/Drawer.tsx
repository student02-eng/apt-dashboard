"use client";
import { useEffect } from "react";
import { Complex } from "@/lib/transform";
import StatusBadge from "./StatusBadge";

const fmt = (n: number) => n.toLocaleString("ko-KR");
const fmtRate = (n: number) => (n >= 100 ? Math.round(n) : n.toFixed(1));

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "13px 0", borderBottom: "1px solid var(--line-soft)" }}>
      <span style={{ fontSize: 13, fontWeight: 600, color: "var(--gray-600)" }}>{label}</span>
      <span style={{ fontSize: 14, fontWeight: 700, color: "var(--ink)" }}>{value}</span>
    </div>
  );
}

export default function Drawer({ item, onClose }: { item: Complex | null; onClose: () => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  if (!item) return null;

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 50 }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(23,23,28,.32)", animation: "overlayIn .25s ease both" }} />
      <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: 440, maxWidth: "92vw", background: "var(--card)", boxShadow: "var(--shadow-pop)", animation: "slideIn .32s cubic-bezier(.22,.61,.36,1) both", display: "flex", flexDirection: "column" }}>
        {/* 헤더 */}
        <div style={{ padding: "26px 28px 22px", background: "linear-gradient(135deg,#4F46E5,#6366F1)", color: "#fff", position: "relative" }}>
          <button onClick={onClose} style={{ position: "absolute", top: 18, right: 18, width: 32, height: 32, borderRadius: 99, background: "rgba(255,255,255,.18)", color: "#fff", fontSize: 18, lineHeight: 1, display: "grid", placeItems: "center" }}>×</button>
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            <StatusBadge status={item.status} />
            <span style={{ fontSize: 12, fontWeight: 700, background: "rgba(255,255,255,.2)", color: "#fff", padding: "4px 9px", borderRadius: 99 }}>{item.type}</span>
          </div>
          <h3 style={{ margin: "0 0 6px", fontSize: 20, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.3 }}>{item.name}</h3>
          <p style={{ margin: 0, fontSize: 13.5, fontWeight: 600, color: "rgba(255,255,255,.82)" }}>{item.builder} · {item.sido} {item.gu}</p>
        </div>
        {/* 본문 */}
        <div style={{ padding: "4px 28px 28px", overflowY: "auto", flex: 1 }}>
          {/* 핵심 지표 */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, margin: "20px 0 8px" }}>
            <div style={{ background: "var(--primary-softer)", borderRadius: 14, padding: "16px 18px" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--gray-600)" }}>1순위 경쟁률</div>
              <div className="num" style={{ fontSize: 24, fontWeight: 800, color: "var(--primary)", marginTop: 6 }}>
                {item.status === "예정" || item.rate1 === 0 ? "—" : `${fmtRate(item.rate1)}:1`}
              </div>
            </div>
            <div style={{ background: "var(--line-soft)", borderRadius: 14, padding: "16px 18px" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--gray-600)" }}>총 접수 건수</div>
              <div className="num" style={{ fontSize: 24, fontWeight: 800, color: "var(--ink)", marginTop: 6 }}>
                {item.status === "예정" || item.applicants === 0 ? "—" : fmt(item.applicants)}
              </div>
            </div>
          </div>
          {/* 정보 */}
          <div style={{ marginTop: 14 }}>
            <Row label="공급 세대수" value={`${fmt(item.units)}세대`} />
            <Row label="모집공고일" value={item.announceDate || "-"} />
            <Row label="청약 접수" value={item.start && item.end ? `${item.start} ~ ${item.end.slice(5).replace("-", ".")}` : "-"} />
            <Row label="당첨자 발표" value={item.winnerDate || "-"} />
          </div>
          {/* 경쟁률 강도 */}
          {item.rate1 > 0 && (
            <div style={{ marginTop: 20, padding: "16px 18px", borderRadius: 14, background: item.rate1 >= 100 ? "var(--hot-soft)" : item.rate1 >= 40 ? "var(--amber-soft)" : "var(--primary-soft)" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--gray-600)", marginBottom: 6 }}>경쟁률 분석</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: item.rate1 >= 100 ? "var(--hot)" : item.rate1 >= 40 ? "#C77700" : "var(--primary)" }}>
                {item.rate1 >= 100 ? "🔥 매우 높은 경쟁률 (100:1 이상)" : item.rate1 >= 40 ? "⚡ 높은 경쟁률 (40:1 이상)" : "📊 일반 경쟁률"}
              </div>
            </div>
          )}
        </div>
        {/* 푸터 */}
        <div style={{ padding: "16px 28px", borderTop: "1px solid var(--line)" }}>
          <button onClick={onClose} style={{ width: "100%", padding: "15px", borderRadius: 14, background: "var(--primary)", color: "#fff", fontSize: 15, fontWeight: 800, boxShadow: "0 6px 16px rgba(79,70,229,.3)" }}>닫기</button>
        </div>
      </div>
    </div>
  );
}
