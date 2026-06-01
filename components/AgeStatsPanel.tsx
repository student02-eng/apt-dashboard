"use client";
import { WinnerAreaStat } from "@/lib/api";

const fmt = (n: number) => n.toLocaleString("ko-KR");
const PALETTE = { "30대↓": "#4F46E5", "40대": "#2F6BFF", "50대": "#15B86A", "60대↑": "#F6A609" };

export default function AgeStatsPanel({ data }: { data: WinnerAreaStat[] }) {
  if (data.length === 0) return <div style={{ padding: "28px 0", textAlign: "center", fontSize: 13, color: "var(--gray-400)", fontWeight: 600 }}>데이터 없음</div>;

  const totals = {
    "30대↓": data.reduce((s, d) => s + (Number(d.AGE_30) || 0), 0),
    "40대":  data.reduce((s, d) => s + (Number(d.AGE_40) || 0), 0),
    "50대":  data.reduce((s, d) => s + (Number(d.AGE_50) || 0), 0),
    "60대↑": data.reduce((s, d) => s + (Number(d.AGE_60) || 0), 0),
  };
  const sum = Object.values(totals).reduce((s, v) => s + v, 0);
  const max = Math.max(...Object.values(totals), 1);
  const dominant = Object.entries(totals).sort((a, b) => b[1] - a[1])[0][0];

  return (
    <div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 4 }}>
        <span className="num" style={{ fontSize: 34, fontWeight: 800, color: "var(--primary)", lineHeight: 1 }}>{dominant}</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: "var(--gray-500)" }}>최다 당첨 연령대</span>
      </div>
      <div style={{ display: "flex", height: 8, borderRadius: 99, overflow: "hidden", margin: "14px 0 20px", background: "var(--line-soft)" }}>
        {Object.entries(totals).map(([k, v]) => (
          <div key={k} style={{ width: `${(v / sum) * 100}%`, background: PALETTE[k as keyof typeof PALETTE] }} />
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {Object.entries(totals).map(([label, val], i) => (
          <div key={label} style={{ display: "grid", gridTemplateColumns: "52px 1fr 80px", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: "var(--gray-700)" }}>{label}</span>
            <div style={{ height: 12, background: "var(--line-soft)", borderRadius: 99, overflow: "hidden" }}>
              <div style={{ width: `${Math.max((val / max) * 100, 2)}%`, height: "100%", background: PALETTE[label as keyof typeof PALETTE], borderRadius: 99, transformOrigin: "left", animation: `growBar .6s cubic-bezier(.22,.61,.36,1) ${i * 0.06}s both` }} />
            </div>
            <div style={{ textAlign: "right" }}>
              <span className="num" style={{ fontSize: 13.5, fontWeight: 800, color: "var(--ink)" }}>{fmt(val)}</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: "var(--gray-400)", marginLeft: 3 }}>{sum ? Math.round((val / sum) * 100) : 0}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
