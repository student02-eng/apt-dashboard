"use client";

import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getAptInfo, getCompetition, getWinners } from "@/lib/api";
import { buildComplexes, buildTrend, Complex } from "@/lib/transform";
import FilterBar from "@/components/FilterSegmented";
import KpiCard from "@/components/KpiCard";
import ComplexTable from "@/components/ComplexTable";
import CompetitionBar from "@/components/CompetitionBar";
import RegionBar from "@/components/RegionBar";
import AgeStatsPanel from "@/components/AgeStatsPanel";
import TrendLine from "@/components/TrendLine";
import Drawer from "@/components/Drawer";

const fmt = (n: number) => n.toLocaleString("ko-KR");
const fmtRate = (n: number) => (n >= 100 ? Math.round(n) : n.toFixed(1));
const today = new Date().toLocaleDateString("ko-KR", { year: "numeric", month: "2-digit", day: "2-digit" }).replace(/\. /g, ".").replace(/\.$/, "");

function PanelHead({ title, hint }: { title: string; hint?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 18 }}>
      <h2 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: "var(--ink)" }}>{title}</h2>
      {hint && <span style={{ fontSize: 12, fontWeight: 600, color: "var(--gray-400)" }}>{hint}</span>}
    </div>
  );
}

export default function DashboardPage() {
  const [sido, setSido] = useState("전체");
  const [type, setType] = useState("전체");
  const [status, setStatus] = useState("전체");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<{ key: string; dir: "asc" | "desc" }>({ key: "rate1", dir: "desc" });
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [selId, setSelId] = useState<string | null>(null);

  // 당첨자 통계 파라미터 (최근 12개월)
  const now = new Date();
  const twelveMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 12, 1);
  const statGte = `${twelveMonthsAgo.getFullYear()}${String(twelveMonthsAgo.getMonth() + 1).padStart(2, "0")}`;
  const statLte = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}`;

  const { data: aptRes, isLoading: aptLoading } = useQuery({
    queryKey: ["apt-info"],
    queryFn: () => getAptInfo({ perPage: "100" }),
    staleTime: 1000 * 60 * 5,
  });

  const { data: compRes, isLoading: compLoading } = useQuery({
    queryKey: ["competition"],
    queryFn: () => getCompetition({ perPage: "200" }),
    staleTime: 1000 * 60 * 5,
  });

  const { data: winnerRes, isLoading: winnerLoading } = useQuery({
    queryKey: ["winners", statGte, statLte],
    queryFn: () => getWinners({ perPage: "200", stat_de_gte: statGte, stat_de_lte: statLte }),
    staleTime: 1000 * 60 * 5,
  });

  const aptData = aptRes?.data ?? [];
  const compData = compRes?.data ?? [];
  const winnerData = winnerRes?.data ?? [];

  // 데이터 변환
  const allComplexes = useMemo(() => buildComplexes(aptData, compData), [aptData, compData]);
  const trendData = useMemo(() => buildTrend(winnerData), [winnerData]);

  // 지역 옵션 (실제 데이터 기반)
  const sidoOptions = useMemo(() => {
    const set = new Set(allComplexes.map((c) => c.sido));
    return ["전체", ...Array.from(set).filter(Boolean).sort()];
  }, [allComplexes]);

  // 필터링 + 정렬
  const filtered = useMemo(() => {
    let r = allComplexes.filter((c) =>
      (sido === "전체" || c.sido === sido) &&
      (type === "전체" || c.type === type) &&
      (status === "전체" || c.status === status) &&
      (q.trim() === "" || c.name.includes(q.trim()) || c.builder.includes(q.trim()) || c.gu.includes(q.trim()))
    );
    const sign = sort.dir === "asc" ? 1 : -1;
    r = [...r].sort((a, b) => ((a[sort.key as keyof Complex] as number) - (b[sort.key as keyof Complex] as number)) * sign);
    return r;
  }, [allComplexes, sido, type, status, q, sort]);

  // KPI 계산
  const kpi = useMemo(() => {
    const n = filtered.length;
    const units = filtered.reduce((s, c) => s + c.units, 0);
    const rated = filtered.filter((c) => c.rate1 > 0);
    const avgRate = rated.length ? rated.reduce((s, c) => s + c.rate1, 0) / rated.length : 0;
    const open = filtered.filter((c) => c.status === "접수중").length;
    const totalApplicants = rated.reduce((s, c) => s + c.applicants, 0);
    return { n, units, avgRate, open, totalApplicants };
  }, [filtered]);

  const selected = allComplexes.find((c) => c.id === selId) ?? null;
  const activeFilters = (sido !== "전체" ? 1 : 0) + (type !== "전체" ? 1 : 0) + (status !== "전체" ? 1 : 0) + (q.trim() !== "" ? 1 : 0);
  const resetAll = () => { setSido("전체"); setType("전체"); setStatus("전체"); setQ(""); };
  const loading = aptLoading || compLoading;

  return (
    <div style={{ maxWidth: 1320, margin: "0 auto", padding: "32px 32px 64px" }}>
      {/* 헤더 */}
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 26 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
          <div style={{ width: 42, height: 42, borderRadius: 13, background: "linear-gradient(135deg,#4F46E5,#6366F1)", display: "grid", placeItems: "center", boxShadow: "0 6px 16px rgba(79,70,229,.35)" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M4 11.5 12 5l8 6.5" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M6 10.5V19h12v-8.5" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"/>
              <rect x="10.2" y="13.5" width="3.6" height="5.5" rx="1" fill="#fff"/>
            </svg>
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: 21, fontWeight: 800, letterSpacing: "-0.03em", color: "var(--ink)" }}>청약 대시보드</h1>
            <p style={{ margin: "2px 0 0", fontSize: 13, fontWeight: 600, color: "var(--gray-500)" }}>전국 분양 단지 · 경쟁률 · 당첨 통계 한눈에</p>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 12.5, fontWeight: 600, color: "var(--gray-500)" }}>기준 {today}</span>
          <div style={{ width: 38, height: 38, borderRadius: 99, background: "var(--primary-soft)", display: "grid", placeItems: "center", fontSize: 16, fontWeight: 800, color: "var(--primary)" }}>청</div>
        </div>
      </header>

      {/* 필터 바 */}
      <FilterBar
        sido={sido} onSido={setSido}
        type={type} onType={setType}
        status={status} onStatus={setStatus}
        q={q} onQ={setQ}
        activeFilters={activeFilters}
        onReset={resetAll}
        sidoOptions={sidoOptions}
      />

      {/* KPI */}
      <div style={{ display: "flex", gap: 16, marginBottom: 22 }}>
        <KpiCard icon="🏢" label="분양 단지" value={loading ? "—" : fmt(kpi.n)} unit="곳"
          sub={loading ? "로딩 중..." : `현재 접수중 ${kpi.open}곳`}
          accent={{ color: "var(--primary)", bg: "var(--primary-soft)" }} />
        <KpiCard icon="🏠" label="총 공급 세대" value={loading ? "—" : fmt(kpi.units)} unit="세대"
          sub="전체 공급세대 합산"
          accent={{ color: "var(--blue)", bg: "var(--blue-soft)" }} />
        <KpiCard icon="🔥" label="평균 1순위 경쟁률" value={loading ? "—" : kpi.avgRate ? `${fmtRate(kpi.avgRate)}` : "—"} unit=":1"
          sub="마감·접수중 단지 기준"
          accent={{ color: "var(--hot)", bg: "var(--hot-soft)" }} />
        <KpiCard icon="📋" label="총 청약 접수" value={loading ? "—" : fmt(kpi.totalApplicants)} unit="건"
          sub="경쟁률 집계 기준"
          accent={{ color: "var(--up)", bg: "var(--up-soft)" }} />
      </div>

      {/* 테이블 + 경쟁률 */}
      <div style={{ display: "grid", gridTemplateColumns: "1.55fr 1fr", gap: 16, marginBottom: 16 }}>
        <ComplexTable
          rows={filtered} loading={loading}
          activeId={hoverId} onHover={setHoverId} onSelect={setSelId}
          sort={sort} setSort={setSort}
        />
        <div className="card fade-up" style={{ padding: "22px 24px" }}>
          <PanelHead title="1순위 경쟁률 TOP 8" hint="단지 클릭 → 상세" />
          <CompetitionBar data={filtered} activeId={hoverId} onHover={setHoverId} onSelect={setSelId} />
        </div>
      </div>

      {/* 하단 3패널 */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
        <div className="card fade-up" style={{ padding: "22px 24px" }}>
          <PanelHead title="지역별 공급세대" hint="세대수 기준" />
          <RegionBar data={filtered} />
        </div>
        <div className="card fade-up" style={{ padding: "22px 24px" }}>
          <PanelHead title="당첨자 연령 분포" hint="최근 12개월" />
          <AgeStatsPanel data={winnerData} />
        </div>
        <div className="card fade-up" style={{ padding: "22px 24px" }}>
          <PanelHead title="월별 당첨자 추이" hint="전국 · 백 건" />
          <TrendLine data={trendData} />
        </div>
      </div>

      <Drawer item={selected} onClose={() => setSelId(null)} />
    </div>
  );
}
