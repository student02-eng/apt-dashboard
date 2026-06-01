import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

// 한국부동산원_청약홈 분양정보 조회 서비스
const BASE_URL =
  "https://apis.data.go.kr/B551014/APTInfoService2/getAPTLttotPblancDetail";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const pageNo = searchParams.get("pageNo") || "1";
  const numOfRows = searchParams.get("numOfRows") || "20";
  const startDate = searchParams.get("startDate") || "";
  const endDate = searchParams.get("endDate") || "";

  const apiKey = process.env.PUBLIC_DATA_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "API key not configured" }, { status: 500 });
  }

  try {
    const response = await axios.get(BASE_URL, {
      params: {
        serviceKey: apiKey,
        pageNo,
        numOfRows,
        startDate,
        endDate,
        _type: "json",
      },
    });

    const data = response.data;
    return NextResponse.json(data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
