import { NextResponse } from "next/server";
import axios from "axios";

export async function GET() {
  const apiKey = process.env.PUBLIC_DATA_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ status: "❌ API 키 없음 - Vercel 환경변수 미설정" });
  }

  try {
    const url = "https://api.odcloud.kr/api/ApplyhomeInfoDetailSvc/v1/getAPTLttotPblancDetail";
    const response = await axios.get(url, {
      params: { page: 1, perPage: 1, serviceKey: apiKey },
      paramsSerializer: (p) =>
        Object.entries(p)
          .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
          .join("&"),
    });
    return NextResponse.json({
      status: "✅ API 정상",
      totalCount: response.data.totalCount,
      sampleName: response.data.data?.[0]?.HOUSE_NM,
      keyPrefix: apiKey.slice(0, 10) + "...",
    });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ status: "❌ API 호출 실패", error: msg, keyPrefix: apiKey.slice(0, 10) + "..." });
  }
}
