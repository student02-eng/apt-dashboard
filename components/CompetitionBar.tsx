"use client";
import { Complex } from "@/lib/transform";

const fmtRate = (n: number) => (n >= 100 ? Math.round(n) : n.toFixed(1));
const color = (r: number) => r >= 100 ? "var(--hot)" : r >= 40 ? "#F6A609" : "var(--primary)";
const soft = (r: number) => r >= 100 ? "var(--hot-soft)" : r >= 40 ? "var(--amber-soft)" : "var(--primary-soft)";

interface Props {
  data: Complex[];
  activeId: string | null;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
}

export default function CompetitionBar({ data, activeId, onHover, onSelect }: Props) {
  const rows = [...data].filter((r) => r.rate1 > 0).sort((a, b) => b.rate1 - a.rate1).slice(0, 8);
  const max = Math.max(...rows.map((r) => r.rate1), 1);

  if (rows.length === 0) {
    return <div style={{ padding: "28px 0", textAlign: "center", fontSize: 13, color: "var(--gray-400)", fontWeight: 600 }}>경쟁률 데이터 없음</div>;
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {rows.map((r, i) => {
        const w = Math.max((r.rate1 / max) * 100, 2);
        const on = activeId === r.id;
        return (
          <div key={r.id}
            onMouseEnter={() => onHover(r.id)} onMouseLeave={() => onHover(null)}
            onClick={() => onSelect(r.id)}
            style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr 60px", alignItems: "center", gap: 12, cursor: "pointer", opacity: activeId && !on ? 0.4 : 1, transition: "opacity .2s" }}>
            <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--gray-700)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.name}</div>
            <div style={{ height: 22, background: "var(--line-soft)", borderRadius: 7, overflow: "hidden", position: "relative" }}>
              <div style={{ width: `${w}%`, height: "100%", background: color(r.rate1), borderRadius: 7, transformOrigin: "left", animation: `growBar .6s cubic-bezier(.22,.61,.36,1) ${i * 0.05}s both`, boxShadow: on ? `0 0 0 3px ${soft(r.rate1)}` : "none" }} />
            </div>
            <div className="num" style={{ fontSize: 14, fontWeight: 800, color: color(r.rate1), textAlign: "right" }}>
              {fmtRate(r.rate1)}<span style={{ fontSize: 11, fontWeight: 600, color: "var(--gray-500)" }}>:1</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
