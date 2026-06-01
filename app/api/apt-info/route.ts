import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

// 한국부동산원_청약홈 분양정보 조회 서비스
const BASE_URL =
  "https://api.odcloud.kr/api/ApplyhomeInfoDetailSvc/v1/getAPTLttotPblancDetail";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = searchParams.get("page") || "1";
  const perPage = searchParams.get("perPage") || "20";
  const houseNm = searchParams.get("house_nm") || "";
  const subscrptAreaCodeNm = searchParams.get("subscrpt_area_code_nm") || "";
  const rcritPblancDeGte = searchParams.get("rcrit_pblanc_de_gte") || "";
  const rcritPblancDeLte = searchParams.get("rcrit_pblanc_de_lte") || "";

  const apiKey = process.env.PUBLIC_DATA_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "API key not configured" }, { status: 500 });
  }

  // cond[FIELD::OP]=value 형식의 파라미터 구성
  const params: Record<string, string> = {
    page,
    perPage,
    serviceKey: apiKey,
  };
  if (houseNm) params["cond[HOUSE_NM::LIKE]"] = houseNm;
  if (subscrptAreaCodeNm) params["cond[SUBSCRPT_AREA_CODE_NM::EQ]"] = subscrptAreaCodeNm;
  if (rcritPblancDeGte) params["cond[RCRIT_PBLANC_DE::GTE]"] = rcritPblancDeGte;
  if (rcritPblancDeLte) params["cond[RCRIT_PBLANC_DE::LTE]"] = rcritPblancDeLte;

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
    console.error("[apt-info] API error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
