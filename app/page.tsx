"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getAptInfo, getCompetition, getWinners } from "@/lib/api";
import FilterBar from "@/components/FilterBar";
import AptList from "@/components/AptList";
import CompetitionChart from "@/components/CompetitionChart";
import SpecialSupplyChart from "@/components/SpecialSupplyChart";
import WinnerStats from "@/components/WinnerStats";

export default function DashboardPage() {
  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // 분양정보 파라미터
  const aptParams: Record<string, string> = { perPage: "50" };
  if (search) aptParams["house_nm"] = search;
  if (startDate) aptParams["rcrit_pblanc_de_gte"] = startDate;
  if (endDate) aptParams["rcrit_pblanc_de_lte"] = endDate;

  // 당첨자 통계 파라미터 (최근 6개월)
  const now = new Date();
  const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 6, 1);
  const statGte = `${sixMonthsAgo.getFullYear()}${String(sixMonthsAgo.getMonth() + 1).padStart(2, "0")}`;
  const statLte = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}`;
  const winnerParams: Record<string, string> = {
    perPage: "100",
    stat_de_gte: statGte,
    stat_de_lte: statLte,
  };

  const { data: aptRes, isLoading: aptLoading } = useQuery({
    queryKey: ["apt-info", aptParams],
    queryFn: () => getAptInfo(aptParams),
    staleTime: 1000 * 60 * 5,
  });

  const { data: compRes, isLoading: compLoading } = useQuery({
    queryKey: ["competition"],
    queryFn: () => getCompetition({ perPage: "100" }),
    staleTime: 1000 * 60 * 5,
  });

  const { data: winnerRes, isLoading: winnerLoading } = useQuery({
    queryKey: ["winners", statGte, statLte],
    queryFn: () => getWinners(winnerParams),
    staleTime: 1000 * 60 * 5,
  });

  const aptData = aptRes?.data ?? [];
  const compData = compRes?.data ?? [];
  const winnerData = winnerRes?.data ?? [];

  const totalSupply = aptData.reduce(
    (s, d) => s + (Number(d.TOT_SUPLY_HSHLDCO) || 0),
    0
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* 헤더 */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm font-bold">청</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-800">청약 대시보드</h1>
            <p className="text-xs text-slate-400">한국부동산원 청약홈 공공데이터 기반</p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        {/* 필터 */}
        <FilterBar
          search={search}
          onSearchChange={setSearch}
          startDate={startDate}
          endDate={endDate}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
        />

        {/* 요약 카드 */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <SummaryCard
            label="분양 단지 수"
            value={aptRes?.totalCount ?? aptData.length}
            unit="건"
            loading={aptLoading}
            color="blue"
          />
          <SummaryCard
            label="총 공급세대"
            value={totalSupply}
            unit="세대"
            loading={aptLoading}
            color="indigo"
          />
          <SummaryCard
            label="경쟁률 데이터"
            value={compRes?.totalCount ?? compData.length}
            unit="건"
            loading={compLoading}
            color="violet"
          />
          <SummaryCard
            label="당첨자 통계"
            value={winnerRes?.totalCount ?? winnerData.length}
            unit="건"
            loading={winnerLoading}
            color="sky"
          />
        </div>

        {/* 차트 2개 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CompetitionChart data={compData} loading={compLoading} />
          <WinnerStats data={winnerData} loading={winnerLoading} />
        </div>

        {/* 지역별 공급현황 */}
        <SpecialSupplyChart data={aptData} loading={aptLoading} />

        {/* 단지 목록 */}
        <AptList data={aptData} loading={aptLoading} total={aptRes?.totalCount ?? 0} />
      </main>

      <footer className="text-center py-6 text-xs text-slate-400">
        데이터 출처: 공공데이터포털 한국부동산원 청약홈
      </footer>
    </div>
  );
}

function SummaryCard({
  label,
  value,
  unit,
  loading,
  color,
}: {
  label: string;
  value: number;
  unit: string;
  loading: boolean;
  color: "blue" | "indigo" | "violet" | "sky";
}) {
  const colors = {
    blue: "text-blue-600",
    indigo: "text-indigo-600",
    violet: "text-violet-600",
    sky: "text-sky-600",
  };
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
      <p className="text-xs text-slate-400 mb-1">{label}</p>
      {loading ? (
        <div className="h-8 w-24 bg-slate-100 animate-pulse rounded" />
      ) : (
        <p className={`text-2xl font-bold ${colors[color]}`}>
          {value.toLocaleString()}
          <span className="text-sm font-normal text-slate-400 ml-1">{unit}</span>
        </p>
      )}
    </div>
  );
}
