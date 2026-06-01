"use client";
import { Status } from "@/lib/transform";

const STYLE: Record<Status, { color: string; bg: string; dot: boolean }> = {
  접수중: { color: "#15B86A", bg: "#E7F8EF", dot: true },
  예정:   { color: "#2F6BFF", bg: "#EAF1FF", dot: false },
  마감:   { color: "#8B94A3", bg: "#F1F3F5", dot: false },
};

export default function StatusBadge({ status }: { status: Status }) {
  const s = STYLE[status];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: "4px 9px 4px 8px", borderRadius: 99,
      background: s.bg, color: s.color, fontSize: 12, fontWeight: 700,
    }}>
      {s.dot && (
        <span style={{
          width: 6, height: 6, borderRadius: 99, background: s.color,
          boxShadow: `0 0 0 3px ${s.color}22`,
        }} />
      )}
      {status}
    </span>
  );
}
