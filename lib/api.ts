import axios from "axios";

// ─── 응답 공통 타입 ───────────────────────────────
interface OdcloudResponse<T> {
  currentCount: number;
  data: T[];
  matchCount: number;
  page: number;
  perPage: number;
  totalCount: number;
}

// ─── 분양정보 (ApplyhomeInfoDetailSvc) ───────────
export interface AptInfo {
  HOUSE_MANAGE_NO: string;
  PBLANC_NO: string;
  HOUSE_NM: string;
  HOUSE_SECD_NM: string;
  HOUSE_DTL_SECD_NM: string;
  SUBSCRPT_AREA_CODE_NM: string;
  HSSPLY_ADRES: string;
  TOT_SUPLY_HSHLDCO: number;
  RCRIT_PBLANC_DE: string;
  PRZWNER_PRESNATN_DE: string;
  RCEPT_BGNDE: string;
  RCEPT_ENDDE: string;
  CNTRCT_CNCLS_BGNDE: string;
  CNTRCT_CNCLS_ENDDE: string;
  BSNS_MBY_NM: string;
  CNSTRCT_ENTRPS_NM: string;
  PBLANC_URL: string;
}

// ─── 경쟁률 (ApplyhomeInfoCmpetRtSvc) ───────────
export interface CompetitionInfo {
  HOUSE_MANAGE_NO: string;
  PBLANC_NO: string;
  HOUSE_TY: string;
  SUPLY_HSHLDCO: number;
  SUBSCRPT_RANK_CODE: number;
  RESIDE_SENM: string;
  REQ_CNT: string;
  CMPET_RATE: string;
}

// ─── 당첨자 통계 (ApplyhomeStatSvc) ─────────────
export interface WinnerAreaStat {
  STAT_DE: string;
  SUBSCRPT_AREA_CODE: string;
  SUBSCRPT_AREA_CODE_NM: string;
  AGE_30: number;
  AGE_40: number;
  AGE_50: number;
  AGE_60: number;
}

// ─── 공통 fetch 함수 ──────────────────────────────
async function fetchAPI<T>(
  url: string,
  params?: Record<string, string>
): Promise<OdcloudResponse<T>> {
  const res = await axios.get<OdcloudResponse<T>>(url, { params });
  return res.data;
}

// ─── API 호출 함수 ────────────────────────────────
export async function getAptInfo(
  params?: Record<string, string>
): Promise<OdcloudResponse<AptInfo>> {
  return fetchAPI<AptInfo>("/api/apt-info", params);
}

export async function getCompetition(
  params?: Record<string, string>
): Promise<OdcloudResponse<CompetitionInfo>> {
  return fetchAPI<CompetitionInfo>("/api/competition", params);
}

export async function getWinners(
  params?: Record<string, string>
): Promise<OdcloudResponse<WinnerAreaStat>> {
  return fetchAPI<WinnerAreaStat>("/api/winners", params);
}
