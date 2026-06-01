"use client";
import { TrendPoint } from "@/lib/transform";

export default function TrendLine({ data }: { data: TrendPoint[] }) {
  if (data.length < 2) return <div style={{ padding: "28px 0", textAlign: "center", fontSize: 13, color: "var(--gray-400)", fontWeight: 600 }}>데이터 없음</div>;

  const W = 520, H = 150, pad = 12;
  const max = Math.max(...data.map((d) => d.value));
  const min = Math.min(...data.map((d) => d.value));
  const x = (i: number) => pad + (i / (data.length - 1)) * (W - pad * 2);
  const y = (v: number) => H - pad - ((v - min) / (max - min || 1)) * (H - pad * 2 - 20);
  const pts = data.map((d, i) => [x(i), y(d.value)]);
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const area = `${line} L${x(data.length - 1)},${H - pad} L${x(0)},${H - pad} Z`;

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto", display: "block" }}>
        <defs>
          <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.16" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#trendFill)" />
        <path d={line} fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {pts.map((p, i) => (
          <g key={i} style={{ animation: `risePoint .5s ease ${0.3 + i * 0.05}s both` }}>
            <circle cx={p[0]} cy={p[1]} r={i === pts.length - 1 ? 5 : 3.5} fill="#fff" stroke="var(--primary)" strokeWidth="2.5" />
            <text x={p[0]} y={p[1] - 12} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--gray-700)" className="num">{data[i].value}</text>
          </g>
        ))}
      </svg>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "0 8px", marginTop: 4 }}>
        {data.map((d) => (
          <span key={d.month} style={{ fontSize: 11, fontWeight: 600, color: "var(--gray-500)" }}>{d.month}</span>
        ))}
      </div>
    </div>
  );
}
