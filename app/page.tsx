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

  const aptParams: Record<string, string> = { numOfRows: "50" };
  if (startDate) aptParams.startDate = startDate.replace(/-/g, "");
  if (endDate) aptParams.endDate = endDate.replace(/-/g, "");

  const compParams: Record<string, string> = { numOfRows: "20" };
  if (search) compParams.houseNm = search;

  const winnerParams: Record<string, string> = { numOfRows: "20" };
  if (search) winnerParams.houseNm = search;

  const { data: aptData = [], isLoading: aptLoading } = useQuery({
    queryKey: ["apt-info", aptParams],
    queryFn: () => getAptInfo(aptParams),
  });

  const { data: compData = [], isLoading: compLoading } = useQuery({
    queryKey: ["competition", compParams],
    queryFn: () => getCompetition(compParams),
  });

  const { data: winnerData = [], isLoading: winnerLoading } = useQuery({
    queryKey: ["winners", winnerParams],
    queryFn: () => getWinners(winnerParams),
  });

  const filteredApt = search
    ? aptData.filter((d) => d.HOUSE_NM?.includes(search))
    : aptData;

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-6 py-4">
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
        <FilterBar
          search={search}
          onSearchChange={setSearch}
          startDate={startDate}
          endDate={endDate}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
        />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "분양 단지 수", value: aptData.length, unit: "건" },
            {
              label: "총 공급세대",
              value: aptData
                .reduce((s, d) => s + (Number(d.TOT_SUPLY_HSHLDCO) || 0), 0)
                .toLocaleString(),
              unit: "세대",
            },
            { label: "경쟁률 데이터", value: compData.length, unit: "건" },
            { label: "당첨자 데이터", value: winnerData.length, unit: "건" },
          ].map((card) => (
            <div
              key={card.label}
              className="bg-white rounded-xl shadow-sm border border-slate-100 p-4"
            >
              <p className="text-xs text-slate-400 mb-1">{card.label}</p>
              <p className="text-2xl font-bold text-slate-800">
                {card.value}
                <span className="text-sm font-normal text-slate-400 ml-1">{card.unit}</span>
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CompetitionChart data={compData} loading={compLoading} />
          <WinnerStats data={winnerData} loading={winnerLoading} />
        </div>

        <SpecialSupplyChart data={aptData} loading={aptLoading} />

        <AptList data={filteredApt} loading={aptLoading} />
      </main>

      <footer className="text-center py-6 text-xs text-slate-400">
        데이터 출처: 공공데이터포털 한국부동산원 청약홈
      </footer>
    </div>
  );
}
