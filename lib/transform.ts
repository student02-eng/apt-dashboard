import { AptInfo, CompetitionInfo, WinnerAreaStat } from "./api";

export type Status = "접수중" | "예정" | "마감";

export interface Complex {
  id: string;
  name: string;
  builder: string;
  sido: string;
  gu: string;
  type: string;
  units: number;
  rate1: number;
  applicants: number;
  start: string;
  end: string;
  status: Status;
  announceDate: string;
  winnerDate: string;
}

function deriveStatus(item: AptInfo): Status {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const s = item.RCEPT_BGNDE ? new Date(item.RCEPT_BGNDE) : null;
  const e = item.RCEPT_ENDDE ? new Date(item.RCEPT_ENDDE) : null;
  if (s && e && today >= s && today <= e) return "접수중";
  if (s && today < s) return "예정";
  return "마감";
}

function parseSido(nm: string): string {
  if (!nm) return "기타";
  const map: Record<string, string> = {
    서울: "서울", 경기: "경기", 인천: "인천", 부산: "부산",
    대전: "대전", 대구: "대구", 광주: "광주", 울산: "울산",
    세종: "세종", 강원: "강원", 충북: "충북", 충남: "충남",
    전북: "전북", 전남: "전남", 경북: "경북", 경남: "경남", 제주: "제주",
  };
  for (const [k, v] of Object.entries(map)) {
    if (nm.includes(k)) return v;
  }
  return nm;
}

function parseGu(addr: string): string {
  if (!addr) return "";
  const m = addr.match(/(\S+[시군구])/g);
  return m ? m[m.length - 1] : "";
}

export function buildComplexes(
  aptList: AptInfo[],
  compList: CompetitionInfo[]
): Complex[] {
  // 경쟁률 맵: house_manage_no → 1순위 최고 경쟁률 + 총 접수건수
  const rateMap: Record<string, { rate1: number; applicants: number }> = {};
  for (const c of compList) {
    const key = String(c.HOUSE_MANAGE_NO);
    const rate = parseFloat(c.CMPET_RATE) || 0;
    const req = parseInt(String(c.REQ_CNT)) || 0;
    if (!rateMap[key]) rateMap[key] = { rate1: 0, applicants: 0 };
    if (Number(c.SUBSCRPT_RANK_CODE) === 1 && rate > rateMap[key].rate1) {
      rateMap[key].rate1 = rate;
    }
    rateMap[key].applicants += req;
  }

  return aptList.map((item) => {
    const key = String(item.HOUSE_MANAGE_NO);
    const rm = rateMap[key] ?? { rate1: 0, applicants: 0 };
    return {
      id: key,
      name: item.HOUSE_NM ?? "-",
      builder: item.BSNS_MBY_NM ?? "",
      sido: parseSido(item.SUBSCRPT_AREA_CODE_NM ?? ""),
      gu: parseGu(item.HSSPLY_ADRES ?? ""),
      type: item.HOUSE_DTL_SECD_NM ?? "민영",
      units: Number(item.TOT_SUPLY_HSHLDCO) || 0,
      rate1: rm.rate1,
      applicants: rm.applicants,
      start: item.RCEPT_BGNDE ?? item.RCRIT_PBLANC_DE ?? "",
      end: item.RCEPT_ENDDE ?? item.PRZWNER_PRESNATN_DE ?? "",
      status: deriveStatus(item),
      announceDate: item.RCRIT_PBLANC_DE ?? "",
      winnerDate: item.PRZWNER_PRESNATN_DE ?? "",
    };
  });
}

// 월별 당첨자 추이 (WinnerAreaStat → TrendLine 데이터)
export interface TrendPoint {
  month: string;
  value: number;
}

export function buildTrend(winnerList: WinnerAreaStat[]): TrendPoint[] {
  const map: Record<string, number> = {};
  for (const w of winnerList) {
    const m = String(w.STAT_DE ?? "");
    if (m.length === 6) {
      const label = `${m.slice(2, 4)}.${m.slice(4, 6)}`;
      map[label] = (map[label] || 0) +
        (Number(w.AGE_30) || 0) +
        (Number(w.AGE_40) || 0) +
        (Number(w.AGE_50) || 0) +
        (Number(w.AGE_60) || 0);
    }
  }
  return Object.entries(map)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([month, value]) => ({ month, value: Math.round(value / 100) })); // 천 건 단위
}
