"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { AptInfo } from "@/lib/api";

interface SpecialSupplyChartProps {
  data: AptInfo[];
  loading: boolean;
}

export default function SpecialSupplyChart({ data, loading }: SpecialSupplyChartProps) {
  // 지역별 총 공급세대 집계
  const regionMap: Record<string, number> = {};
  data.forEach((item) => {
    const region = item.SUBSCRPT_AREA_CODE_NM || "기타";
    regionMap[region] = (regionMap[region] || 0) + (Number(item.TOT_SUPLY_HSHLDCO) || 0);
  });

  const chartData = Object.entries(regionMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([name, 공급세대]) => ({ name, 공급세대 }));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
      <h2 className="font-semibold text-slate-800 mb-1">지역별 공급세대 현황</h2>
      <p className="text-xs text-slate-400 mb-4">지역별 총 공급세대수</p>
      {loading ? (
        <div className="h-64 flex items-center justify-center text-slate-400 text-sm">
          <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin mr-2" />
          로딩 중...
        </div>
      ) : chartData.length === 0 ? (
        <div className="h-64 flex items-center justify-center text-slate-400 text-sm">데이터 없음</div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={chartData} margin={{ bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} angle={-30} textAnchor="end" height={50} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip
              formatter={(value) => [`${Number(value).toLocaleString()}세대`, "공급세대"]}
              contentStyle={{ fontSize: 12 }}
            />
            <Bar dataKey="공급세대" fill="#6366f1" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
