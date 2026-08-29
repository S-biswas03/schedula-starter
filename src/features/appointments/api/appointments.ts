import type { Appointment } from "@/types/appointment";

interface AppointmentsResponse {
  data: Appointment[];
}

export async function getAppointments(baseUrl: string): Promise<Appointment[]> {
  const response = await fetch(`${baseUrl}/api/appointments`);

  if (!response.ok) {
    throw new Error("Unable to load appointments");
  }

  const body: AppointmentsResponse = await response.json();

  return body.data;
}

export async function createAppointment(
  baseUrl: string,
  appointment: {
    doctorName: string;
    specialty: string;
    startsAt: string;
  },
) {
  const response = await fetch(`${baseUrl}/api/appointments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(appointment),
  });

  const body = await response.json();

  if (!response.ok) {
    throw new Error(body.message || "Unable to book appointment");
  }

  return body;
}