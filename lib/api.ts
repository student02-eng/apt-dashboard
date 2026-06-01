import axios from "axios";

export interface AptInfo {
  HOUSE_NM: string;
  HOUSE_MANAGE_NO: string;
  PBLANC_NO: string;
  HSSPLY_ADRES: string;
  TOT_SUPLY_HSHLDCO: number;
  RCRIT_PBLANC_DE: string;
  PRZWNER_PRESNATN_DE: string;
  CNTRCT_CNCLS_BGNDE: string;
  CNTRCT_CNCLS_ENDDE: string;
  SUBSCRPT_AREA_CODE_NM: string;
  BSNS_MBY_NM: string;
}

export interface CompetitionInfo {
  HOUSE_NM: string;
  HOUSE_MANAGE_NO: string;
  PBLANC_NO: string;
  UPR_RANK_COMPET_RATE: number;
  LWR_RANK_COMPET_RATE: number;
  SPSPLY_RCEPTDE_BGNDE: string;
  SPSPLY_RCEPTDE_ENDDE: string;
  GNRL_RCEPTDE_BGNDE: string;
  GNRL_RCEPTDE_ENDDE: string;
}

export interface WinnerInfo {
  HOUSE_NM: string;
  HOUSE_MANAGE_NO: string;
  PBLANC_NO: string;
  UPR_RANK_COMPET_RATE: number;
  MAX_POINT: number;
  MIN_POINT: number;
  AVG_POINT: number;
  HSHLDCO: number;
}

async function fetchAPI<T>(url: string, params?: Record<string, string>): Promise<T[]> {
  const res = await axios.get<{ response?: { body?: { items?: { item?: T | T[] } } } }>(url, { params });
  const items = res.data?.response?.body?.items?.item;
  if (!items) return [];
  return Array.isArray(items) ? items : [items];
}

export async function getAptInfo(params?: Record<string, string>): Promise<AptInfo[]> {
  return fetchAPI<AptInfo>("/api/apt-info", params);
}

export async function getCompetition(params?: Record<string, string>): Promise<CompetitionInfo[]> {
  return fetchAPI<CompetitionInfo>("/api/competition", params);
}

export async function getWinners(params?: Record<string, string>): Promise<WinnerInfo[]> {
  return fetchAPI<WinnerInfo>("/api/winners", params);
}
