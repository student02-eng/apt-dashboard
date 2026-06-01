import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

// 한국부동산원_청약홈 청약 신청·당첨자 정보 조회 서비스
// 지역별 청약 당첨자 정보 조회
const BASE_URL =
  "https://api.odcloud.kr/api/ApplyhomeStatSvc/v1/getAPTPrzwnerAreaStat";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = searchParams.get("page") || "1";
  const perPage = searchParams.get("perPage") || "20";
  const statDeGte = searchParams.get("stat_de_gte") || "";
  const statDeLte = searchParams.get("stat_de_lte") || "";
  const subscrptAreaCode = searchParams.get("subscrpt_area_code") || "";

  const apiKey = process.env.PUBLIC_DATA_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "API key not configured" }, { status: 500 });
  }

  const params: Record<string, string> = {
    page,
    perPage,
    serviceKey: apiKey,
  };
  if (statDeGte) params["cond[STAT_DE::GTE]"] = statDeGte;
  if (statDeLte) params["cond[STAT_DE::LTE]"] = statDeLte;
  if (subscrptAreaCode) params["cond[SUBSCRPT_AREA_CODE::EQ]"] = subscrptAreaCode;

  try {
    const response = await axios.get(BASE_URL, {
      params,
      paramsSerializer: (p) => {
        return Object.entries(p)
          .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
          .join("&");
      },
    });
    return NextResponse.json(response.data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("[winners] API error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
