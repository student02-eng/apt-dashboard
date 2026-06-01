"use client";

interface SegmentedProps {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}

export function Segmented({ label, options, value, onChange }: SegmentedProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
      <span style={{ fontSize: 11.5, fontWeight: 700, color: "var(--gray-500)", paddingLeft: 2 }}>{label}</span>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {options.map((o) => {
          const on = value === o;
          return (
            <button key={o} onClick={() => onChange(o)} style={{
              padding: "8px 14px", borderRadius: 10, fontSize: 13, fontWeight: 700,
              color: on ? "#fff" : "var(--gray-700)",
              background: on ? "var(--primary)" : "var(--card)",
              boxShadow: on ? "0 4px 12px rgba(79,70,229,.28)" : "inset 0 0 0 1px var(--line)",
              transition: "all .15s", whiteSpace: "nowrap",
            }}>{o}</button>
          );
        })}
      </div>
    </div>
  );
}

interface FilterBarProps {
  sido: string; onSido: (v: string) => void;
  type: string; onType: (v: string) => void;
  status: string; onStatus: (v: string) => void;
  q: string; onQ: (v: string) => void;
  activeFilters: number;
  onReset: () => void;
  sidoOptions: string[];
}

export default function FilterBar({ sido, onSido, type, onType, status, onStatus, q, onQ, activeFilters, onReset, sidoOptions }: FilterBarProps) {
  return (
    <div className="card" style={{ padding: "20px 24px", marginBottom: 22, display: "flex", gap: 28, alignItems: "flex-end", flexWrap: "wrap" }}>
      <Segmented label="지역" options={sidoOptions} value={sido} onChange={onSido} />
      <Segmented label="청약 유형" options={["전체", "민영", "국민"]} value={type} onChange={onType} />
      <Segmented label="진행 상태" options={["전체", "접수중", "예정", "마감"]} value={status} onChange={onStatus} />
      <div style={{ display: "flex", flexDirection: "column", gap: 7, flex: 1, minWidth: 200 }}>
        <span style={{ fontSize: 11.5, fontWeight: 700, color: "var(--gray-500)", paddingLeft: 2 }}>검색</span>
        <div style={{ position: "relative" }}>
          <svg style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)" }} width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="7" stroke="var(--gray-400)" strokeWidth="2"/>
            <path d="m20 20-3.5-3.5" stroke="var(--gray-400)" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <input value={q} onChange={(e) => onQ(e.target.value)} placeholder="단지명 · 건설사 · 자치구"
            style={{ width: "100%", padding: "10px 14px 10px 38px", borderRadius: 10, border: "none", boxShadow: "inset 0 0 0 1px var(--line)", fontSize: 13.5, fontWeight: 600, fontFamily: "inherit", color: "var(--ink)", outline: "none", background: "var(--card)" }}
            onFocus={(e) => (e.target.style.boxShadow = "inset 0 0 0 2px var(--primary)")}
            onBlur={(e) => (e.target.style.boxShadow = "inset 0 0 0 1px var(--line)")}
          />
        </div>
      </div>
      {activeFilters > 0 && (
        <button onClick={onReset} style={{ padding: "10px 16px", borderRadius: 10, fontSize: 13, fontWeight: 700, color: "var(--gray-600)", boxShadow: "inset 0 0 0 1px var(--line)", whiteSpace: "nowrap" }}>
          초기화 ({activeFilters})
        </button>
      )}
    </div>
  );
}
