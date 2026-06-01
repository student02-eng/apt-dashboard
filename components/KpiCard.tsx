"use client";

interface KpiCardProps {
  icon: string;
  label: string;
  value: string | number;
  unit: string;
  sub: string;
  accent: { color: string; bg: string };
}

export default function KpiCard({ icon, label, value, unit, sub, accent }: KpiCardProps) {
  return (
    <div className="card fade-up" style={{ padding: "20px 22px", display: "flex", flexDirection: "column", gap: 14, flex: 1, minWidth: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 34, height: 34, borderRadius: 10, background: accent.bg, display: "grid", placeItems: "center", fontSize: 17 }}>
          {icon}
        </div>
        <span style={{ fontSize: 13, fontWeight: 700, color: "var(--gray-600)" }}>{label}</span>
      </div>
      <div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
          <span className="num" style={{ fontSize: 30, fontWeight: 800, color: "var(--ink)", lineHeight: 1 }}>{value}</span>
          <span style={{ fontSize: 15, fontWeight: 700, color: "var(--gray-500)" }}>{unit}</span>
        </div>
        <div style={{ fontSize: 12, fontWeight: 600, color: accent.color, marginTop: 8 }}>{sub}</div>
      </div>
    </div>
  );
}
