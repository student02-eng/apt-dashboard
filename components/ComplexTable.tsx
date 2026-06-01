"use client";
import { Complex } from "@/lib/transform";
import StatusBadge from "./StatusBadge";

const fmt = (n: number) => n.toLocaleString("ko-KR");
const fmtRate = (n: number) => (n >= 100 ? Math.round(n) : n.toFixed(1));

function RateChip({ v }: { v: number }) {
  const hot = v >= 100, warm = v >= 40;
  const color = hot ? "var(--hot)" : warm ? "#C77700" : "var(--primary)";
  const bg = hot ? "var(--hot-soft)" : warm ? "var(--amber-soft)" : "var(--primary-soft)";
  return (
    <span className="num" style={{ display: "inline-flex", alignItems: "baseline", gap: 2, padding: "4px 9px", borderRadius: 8, background: bg, color, fontSize: 13, fontWeight: 800 }}>
      {fmtRate(v)}<span style={{ fontSize: 10, fontWeight: 700, opacity: .8 }}>:1</span>
      {hot && <span style={{ marginLeft: 2, fontSize: 10 }}>🔥</span>}
    </span>
  );
}

interface Props {
  rows: Complex[];
  loading: boolean;
  activeId: string | null;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
  sort: { key: string; dir: "asc" | "desc" };
  setSort: (fn: (s: { key: string; dir: "asc" | "desc" }) => { key: string; dir: "asc" | "desc" }) => void;
}

const COLS = [
  { k: "name",     label: "단지명",      w: "minmax(200px,1.6fr)", r: false },
  { k: "sido",     label: "위치",        w: "90px",               r: false },
  { k: "type",     label: "유형",        w: "70px",               r: false },
  { k: "units",    label: "공급세대",    w: "88px",               r: true  },
  { k: "rate1",    label: "1순위 경쟁률", w: "112px",              r: true  },
  { k: "schedule", label: "청약일정",    w: "118px",              r: false },
  { k: "status",   label: "상태",        w: "86px",               r: false },
];

export default function ComplexTable({ rows, loading, activeId, onHover, onSelect, sort, setSort }: Props) {
  const grid = COLS.map((c) => c.w).join(" ");
  return (
    <div className="card fade-up" style={{ overflow: "hidden" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px 14px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800, color: "var(--ink)" }}>분양 단지 목록</h2>
          <span className="num" style={{ fontSize: 13, fontWeight: 700, color: "var(--primary)", background: "var(--primary-soft)", padding: "2px 9px", borderRadius: 99 }}>{rows.length}</span>
        </div>
        <span style={{ fontSize: 12, fontWeight: 600, color: "var(--gray-400)" }}>행을 클릭하면 상세 정보가 열려요</span>
      </div>
      <div style={{ padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: grid, gap: 14, padding: "0 12px 10px", borderBottom: "1px solid var(--line)" }}>
          {COLS.map((c) => {
            const sortable = ["units", "rate1"].includes(c.k);
            const active = sort.key === c.k;
            return (
              <button key={c.k}
                onClick={() => sortable && setSort((s) => ({ key: c.k, dir: s.key === c.k && s.dir === "desc" ? "asc" : "desc" }))}
                style={{ display: "flex", alignItems: "center", gap: 4, justifyContent: c.r ? "flex-end" : "flex-start", fontSize: 12, fontWeight: 700, color: active ? "var(--primary)" : "var(--gray-500)", cursor: sortable ? "pointer" : "default", width: "100%", padding: 0 }}>
                {c.label}
                {sortable && <span style={{ fontSize: 9, opacity: active ? 1 : .4 }}>{active && sort.dir === "asc" ? "▲" : "▼"}</span>}
              </button>
            );
          })}
        </div>
      </div>
      <div style={{ padding: "6px 24px 16px", maxHeight: 460, overflowY: "auto" }}>
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} style={{ display: "grid", gridTemplateColumns: grid, gap: 14, padding: "14px 12px" }}>
              {COLS.map((c) => <div key={c.k} style={{ height: 18, borderRadius: 6, background: "var(--line-soft)", animation: "fadeUp .4s ease both" }} />)}
            </div>
          ))
        ) : rows.length === 0 ? (
          <div style={{ padding: "32px 0", textAlign: "center", fontSize: 13, color: "var(--gray-400)", fontWeight: 600 }}>해당 조건의 데이터가 없어요</div>
        ) : rows.map((r, i) => {
          const on = activeId === r.id;
          const fmtDate = (d: string) => d ? d.slice(5).replace("-", ".") : "-";
          return (
            <div key={r.id}
              onMouseEnter={() => onHover(r.id)} onMouseLeave={() => onHover(null)}
              onClick={() => onSelect(r.id)}
              style={{ display: "grid", gridTemplateColumns: grid, gap: 14, alignItems: "center", padding: "14px 12px", borderRadius: 12, cursor: "pointer", background: on ? "var(--primary-softer)" : "transparent", transition: "background .15s", animation: `fadeUp .4s ease ${Math.min(i * 0.03, .4)}s both` }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 3, minWidth: 0 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: "var(--ink)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.name}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: "var(--gray-500)" }}>{r.builder}</span>
              </div>
              <span style={{ fontSize: 13, fontWeight: 600, color: "var(--gray-700)" }}>{r.sido} {r.gu}</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: r.type === "민영" ? "var(--primary)" : "#15B86A", background: r.type === "민영" ? "var(--primary-soft)" : "var(--up-soft)", padding: "3px 8px", borderRadius: 7, justifySelf: "start" }}>{r.type}</span>
              <span className="num" style={{ fontSize: 14, fontWeight: 700, color: "var(--gray-900)", textAlign: "right" }}>{fmt(r.units)}</span>
              <div style={{ textAlign: "right" }}>
                {r.status === "예정" || r.rate1 === 0
                  ? <span style={{ fontSize: 12, fontWeight: 600, color: "var(--gray-400)" }}>—</span>
                  : <RateChip v={r.rate1} />}
              </div>
              <span className="num" style={{ fontSize: 12.5, fontWeight: 600, color: "var(--gray-600)" }}>{fmtDate(r.start)}~{fmtDate(r.end)}</span>
              <div style={{ justifySelf: "start" }}><StatusBadge status={r.status} /></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
