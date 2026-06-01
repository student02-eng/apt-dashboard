"use client";

import { AptInfo } from "@/lib/api";

interface AptListProps {
  data: AptInfo[];
  loading: boolean;
  total: number;
}

export default function AptList({ data, loading, total }: AptListProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-slate-800">APT 분양 단지 목록</h2>
          <p className="text-xs text-slate-400 mt-0.5">청약 예정·진행 단지</p>
        </div>
        {total > 0 && (
          <span className="text-xs text-slate-400">전체 {total.toLocaleString()}건</span>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-xs">
              <th className="text-left px-4 py-3 font-medium">단지명</th>
              <th className="text-left px-4 py-3 font-medium">구분</th>
              <th className="text-left px-4 py-3 font-medium">지역</th>
              <th className="text-left px-4 py-3 font-medium">주소</th>
              <th className="text-right px-4 py-3 font-medium">공급세대</th>
              <th className="text-left px-4 py-3 font-medium">모집공고일</th>
              <th className="text-left px-4 py-3 font-medium">당첨발표일</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="text-center py-12 text-slate-400">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                    데이터 로딩 중...
                  </div>
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-12 text-slate-400">
                  조회된 데이터가 없습니다
                </td>
              </tr>
            ) : (
              data.map((item, idx) => (
                <tr
                  key={`${item.HOUSE_MANAGE_NO}-${idx}`}
                  className="border-t border-slate-50 hover:bg-blue-50 transition-colors"
                >
                  <td className="px-4 py-3 font-medium text-slate-800">{item.HOUSE_NM ?? "-"}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-xs">
                      {item.HOUSE_SECD_NM ?? "APT"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{item.SUBSCRPT_AREA_CODE_NM ?? "-"}</td>
                  <td className="px-4 py-3 text-slate-400 max-w-xs truncate text-xs">
                    {item.HSSPLY_ADRES ?? "-"}
                  </td>
                  <td className="px-4 py-3 text-right font-medium text-slate-700">
                    {item.TOT_SUPLY_HSHLDCO != null
                      ? Number(item.TOT_SUPLY_HSHLDCO).toLocaleString() + "세대"
                      : "-"}
                  </td>
                  <td className="px-4 py-3 text-slate-500 text-xs">{item.RCRIT_PBLANC_DE ?? "-"}</td>
                  <td className="px-4 py-3 text-slate-500 text-xs">{item.PRZWNER_PRESNATN_DE ?? "-"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
