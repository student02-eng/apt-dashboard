"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { CompetitionInfo } from "@/lib/api";

interface CompetitionChartProps {
  data: CompetitionInfo[];
  loading: boolean;
}

export default function CompetitionChart({ data, loading }: CompetitionChartProps) {
  // 단지별 1순위/2순위 경쟁률 집계 (상위 10개)
  const grouped: Record<string, { rank1: number; rank2: number }> = {};
  data.forEach((item) => {
    const key = item.HOUSE_MANAGE_NO;
    if (!grouped[key]) grouped[key] = { rank1: 0, rank2: 0 };
    const rate = parseFloat(item.CMPET_RATE) || 0;
    if (Number(item.SUBSCRPT_RANK_CODE) === 1) grouped[key].rank1 = rate;
    if (Number(item.SUBSCRPT_RANK_CODE) === 2) grouped[key].rank2 = rate;
  });

  const chartData = Object.entries(grouped)
    .sort((a, b) => b[1].rank1 - a[1].rank1)
    .slice(0, 10)
    .map(([key, val]) => {
      const sample = data.find((d) => d.HOUSE_MANAGE_NO === key);
      const label = sample?.HOUSE_TY
        ? `${key.slice(-6)} (${sample.HOUSE_TY})`
        : key.slice(-6);
      return { name: label, "1순위": val.rank1, "2순위": val.rank2 };
    });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
      <h2 className="font-semibold text-slate-800 mb-1">경쟁률 현황</h2>
      <p className="text-xs text-slate-400 mb-4">단지별 1·2순위 청약 경쟁률 (상위 10개)</p>
      {loading ? (
        <div className="h-64 flex items-center justify-center text-slate-400 text-sm">
          <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin mr-2" />
          로딩 중...
        </div>
      ) : chartData.length === 0 ? (
        <div className="h-64 flex items-center justify-center text-slate-400 text-sm">
          단지 검색 후 경쟁률이 표시됩니다
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 30 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 11 }} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={110} />
            <Tooltip
              formatter={(value) => [`${Number(value).toFixed(2)}:1`, ""]}
              contentStyle={{ fontSize: 12 }}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="1순위" fill="#3b82f6" radius={[0, 4, 4, 0]} />
            <Bar dataKey="2순위" fill="#93c5fd" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
