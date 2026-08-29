import { NextResponse } from "next/server";
import { doctors } from "@/lib/mock-data/doctors";

export async function GET() {
  return NextResponse.json({
    data: doctors,
  });
}
