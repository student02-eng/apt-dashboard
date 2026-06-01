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
import { WinnerAreaStat } from "@/lib/api";

interface WinnerStatsProps {
  data: WinnerAreaStat[];
  loading: boolean;
}

export default function WinnerStats({ data, loading }: WinnerStatsProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
        <h2 className="font-semibold text-slate-800 mb-4">지역별 당첨자 연령 분포</h2>
        <div className="h-64 flex items-center justify-center text-slate-400 text-sm">
          <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin mr-2" />
          로딩 중...
        </div>
      </div>
    );
  }

  // 지역별 당첨자 합산 집계
  const regionMap: Record<string, { nm: string; age30: number; age40: number; age50: number; age60: number }> = {};
  data.forEach((item) => {
    const code = item.SUBSCRPT_AREA_CODE;
    if (!regionMap[code]) {
      regionMap[code] = { nm: item.SUBSCRPT_AREA_CODE_NM, age30: 0, age40: 0, age50: 0, age60: 0 };
    }
    regionMap[code].age30 += Number(item.AGE_30) || 0;
    regionMap[code].age40 += Number(item.AGE_40) || 0;
    regionMap[code].age50 += Number(item.AGE_50) || 0;
    regionMap[code].age60 += Number(item.AGE_60) || 0;
  });

  const chartData = Object.values(regionMap)
    .sort((a, b) => (b.age30 + b.age40 + b.age50 + b.age60) - (a.age30 + a.age40 + a.age50 + a.age60))
    .slice(0, 10)
    .map((r) => ({
      name: r.nm,
      "30대↓": r.age30,
      "40대": r.age40,
      "50대": r.age50,
      "60대↑": r.age60,
    }));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
      <h2 className="font-semibold text-slate-800 mb-1">지역별 당첨자 연령 분포</h2>
      <p className="text-xs text-slate-400 mb-4">지역별 연령대별 당첨자 수</p>
      {chartData.length === 0 ? (
        <div className="h-64 flex items-center justify-center text-slate-400 text-sm">
          데이터 없음
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={chartData} margin={{ bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} angle={-30} textAnchor="end" height={50} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip
              formatter={(value) => [Number(value).toLocaleString() + "건", ""]}
              contentStyle={{ fontSize: 12 }}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="30대↓" fill="#6366f1" radius={[4, 4, 0, 0]} stackId="a" />
            <Bar dataKey="40대" fill="#3b82f6" radius={[0, 0, 0, 0]} stackId="a" />
            <Bar dataKey="50대" fill="#60a5fa" radius={[0, 0, 0, 0]} stackId="a" />
            <Bar dataKey="60대↑" fill="#bfdbfe" radius={[4, 4, 0, 0]} stackId="a" />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
