"use client";
import { Complex } from "@/lib/transform";

const fmt = (n: number) => n.toLocaleString("ko-KR");

export default function RegionBar({ data }: { data: Complex[] }) {
  const map: Record<string, number> = {};
  for (const c of data) {
    map[c.sido] = (map[c.sido] || 0) + c.units;
  }
  const rows = Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const max = Math.max(...rows.map((r) => r[1]), 1);
  const COLORS = ["#4F46E5","#2F6BFF","#15B86A","#F6A609","#F0445A","#8B94A3","#6366F1","#06B6D4"];

  if (rows.length === 0) return <div style={{ padding: "28px 0", textAlign: "center", fontSize: 13, color: "var(--gray-400)", fontWeight: 600 }}>데이터 없음</div>;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {rows.map(([region, units], i) => (
        <div key={region} style={{ display: "grid", gridTemplateColumns: "52px 1fr 90px", alignItems: "center", gap: 12 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--gray-700)" }}>{region}</div>
          <div style={{ height: 14, background: "var(--line-soft)", borderRadius: 99, overflow: "hidden" }}>
            <div style={{ width: `${Math.max((units / max) * 100, 2)}%`, height: "100%", background: COLORS[i % COLORS.length], borderRadius: 99, transformOrigin: "left", animation: `growBar .6s cubic-bezier(.22,.61,.36,1) ${i * 0.06}s both` }} />
          </div>
          <div style={{ textAlign: "right" }}>
            <span className="num" style={{ fontSize: 13.5, fontWeight: 800, color: "var(--ink)" }}>{fmt(units)}</span>
            <span style={{ fontSize: 11, fontWeight: 600, color: "var(--gray-500)", marginLeft: 3 }}>세대</span>
          </div>
        </div>
      ))}
    </div>
  );
}
