"use client";

import { WinnerInfo } from "@/lib/api";

interface WinnerStatsProps {
  data: WinnerInfo[];
  loading: boolean;
}

function StatCard({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-4 border border-blue-100">
      <p className="text-xs text-blue-400 font-medium mb-1">{label}</p>
      <p className="text-2xl font-bold text-blue-700">{value}</p>
      {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
    </div>
  );
}

export default function WinnerStats({ data, loading }: WinnerStatsProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
        <h2 className="font-semibold text-slate-800 mb-4">당첨자 통계</h2>
        <div className="text-center py-8 text-slate-400 text-sm">로딩 중...</div>
      </div>
    );
  }

  const avg = data.length
    ? (data.reduce((s, d) => s + (Number(d.AVG_POINT) || 0), 0) / data.length).toFixed(1)
    : "-";
  const maxPt = data.length ? Math.max(...data.map((d) => Number(d.MAX_POINT) || 0)) : "-";
  const minPt = data.length ? Math.min(...data.filter((d) => d.MIN_POINT).map((d) => Number(d.MIN_POINT))) : "-";
  const totalHshld = data.reduce((s, d) => s + (Number(d.HSHLDCO) || 0), 0);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
      <h2 className="font-semibold text-slate-800 mb-1">당첨자 통계</h2>
      <p className="text-xs text-slate-400 mb-4">청약 당첨 가점 및 세대수 통계</p>
      {data.length === 0 ? (
        <div className="text-center py-8 text-slate-400 text-sm">데이터 없음</div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <StatCard label="평균 가점" value={avg} sub="당첨자 평균" />
          <StatCard label="최고 가점" value={maxPt} sub="최고 당첨 가점" />
          <StatCard label="최저 가점" value={minPt} sub="최저 당첨 가점" />
          <StatCard label="총 공급세대" value={totalHshld.toLocaleString()} sub="당첨 세대수 합계" />
        </div>
      )}
    </div>
  );
}
