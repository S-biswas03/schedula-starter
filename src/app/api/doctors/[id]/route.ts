import { NextResponse } from "next/server";
import { doctors } from "@/lib/mock-data/doctors";

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(_request: Request, { params }: RouteParams) {
  const { id } = await params;

  const doctor = doctors.find((doctor) => doctor.id === id);

  if (!doctor) {
    return NextResponse.json(
      {
        message: "Doctor not found",
      },
      { status: 404 },
    );
  }

  return NextResponse.json({
    data: doctor,
  });
}
