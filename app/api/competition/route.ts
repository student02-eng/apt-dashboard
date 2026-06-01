import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

// 한국부동산원_청약홈 청약접수 경쟁률 및 특별공급 신청현황 조회 서비스
const BASE_URL =
  "https://api.odcloud.kr/api/ApplyhomeInfoCmpetRtSvc/v1/getAPTLttotPblancCmpet";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = searchParams.get("page") || "1";
  const perPage = searchParams.get("perPage") || "20";
  const houseManageNo = searchParams.get("house_manage_no") || "";
  const pblancNo = searchParams.get("pblanc_no") || "";

  const apiKey = process.env.PUBLIC_DATA_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "API key not configured" }, { status: 500 });
  }

  const params: Record<string, string> = {
    page,
    perPage,
    serviceKey: apiKey,
  };
  if (houseManageNo) params["cond[HOUSE_MANAGE_NO::EQ]"] = houseManageNo;
  if (pblancNo) params["cond[PBLANC_NO::EQ]"] = pblancNo;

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
    console.error("[competition] API error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
