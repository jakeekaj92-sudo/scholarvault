import { NextRequest, NextResponse } from "next/server";
import { getSearchSuggestions } from "@/lib/ai-suggestions";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q") || "";
  return NextResponse.json({ suggestions: await getSearchSuggestions(query) });
}
