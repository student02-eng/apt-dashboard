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
  const chartData = data.slice(0, 10).map((item) => ({
    name: item.HOUSE_NM?.length > 10 ? item.HOUSE_NM.slice(0, 10) + "…" : item.HOUSE_NM,
    "1순위": Number(item.UPR_RANK_COMPET_RATE) || 0,
    "2순위": Number(item.LWR_RANK_COMPET_RATE) || 0,
  }));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
      <h2 className="font-semibold text-slate-800 mb-1">경쟁률 현황</h2>
      <p className="text-xs text-slate-400 mb-4">단지별 1·2순위 청약 경쟁률 (상위 10개)</p>
      {loading ? (
        <div className="h-64 flex items-center justify-center text-slate-400 text-sm">로딩 중...</div>
      ) : chartData.length === 0 ? (
        <div className="h-64 flex items-center justify-center text-slate-400 text-sm">데이터 없음</div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 20 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 11 }} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={100} />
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
