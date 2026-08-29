import type { Doctor } from "@/features/doctors/type";

interface DoctorsResponse {
  data: Doctor[];
}

export async function getDoctors(baseUrl: string): Promise<Doctor[]> {
  const response = await fetch(`${baseUrl}/api/doctors`);

  if (!response.ok) {
    throw new Error("Unable to load doctors");
  }

  const body: DoctorsResponse = await response.json();

  return body.data;
}

export async function getDoctor(
  id: string,
  baseUrl: string
): Promise<Doctor> {
  const response = await fetch(`${baseUrl}/api/doctors/${id}`);

  if (!response.ok) {
    throw new Error("Unable to load doctor");
  }

  const body: { data: Doctor } = await response.json();

  return body.data;
}