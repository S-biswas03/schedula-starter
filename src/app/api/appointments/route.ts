import { NextResponse } from "next/server";
import { appointments } from "@/lib/mock-data/appointments";

export async function GET() {
  return NextResponse.json({
    data: appointments,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.doctorName || !body.startsAt) {
      return NextResponse.json(
        {
          message: "Doctor and appointment time are required",
        },
        { status: 400 }
      );
    }

    const doctorAppointments = appointments.filter(
      (appointment) =>
        appointment.clinician === body.doctorName &&
        appointment.status !== "cancelled"
    );

    const selectedHour = new Date(body.startsAt).getHours();

    const bookedCount = doctorAppointments.filter((appointment) => {
      const appointmentHour = new Date(
        appointment.startsAt
      ).getHours();

      return appointmentHour === selectedHour;
    }).length;

    if (bookedCount >= 5) {
      return NextResponse.json(
        {
          message:
            "No appointment available for this time slot",
        },
        { status: 409 }
      );
    }

    const newAppointment = {
      id: `apt-${Date.now()}`,
      patient: {
        name: "Current Patient",
        initials: "CP",
        age: 0,
      },
      clinician: body.doctorName,
      specialty: body.specialty,
      startsAt: body.startsAt,
      durationMinutes: 60,
      status: "confirmed" as const,
      reason: "Doctor appointment",
      room: "To be assigned",
    };

    appointments.push(newAppointment);

    return NextResponse.json(
      {
        data: newAppointment,
        message: "Appointment booked successfully",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        message: "Unable to create appointment",
      },
      { status: 500 }
    );
  }
}