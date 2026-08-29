import { notFound } from "next/navigation";
import { getDoctor } from "@/features/doctors/api/doctors";
import { getAppointments } from "@/features/appointments/api/appointments";
import AppointmentSlots from "@/features/appointments/components/AppointmentSlots";

interface DoctorDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

const timeSlots = [
  {
    id: "10-11",
    label: "10:00 AM - 11:00 AM",
    startHour: 10,
    endHour: 11,
  },
  {
    id: "11-12",
    label: "11:00 AM - 12:00 PM",
    startHour: 11,
    endHour: 12,
  },
  {
    id: "4-5",
    label: "4:00 PM - 5:00 PM",
    startHour: 16,
    endHour: 17,
  },
  {
    id: "5-6",
    label: "5:00 PM - 6:00 PM",
    startHour: 17,
    endHour: 18,
  },
  {
    id: "6-7",
    label: "6:00 PM - 7:00 PM",
    startHour: 18,
    endHour: 19,
  },
];

export default async function DoctorDetailsPage({
  params,
}: DoctorDetailsPageProps) {
  const { id } = await params;

  try {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    const doctor = await getDoctor(id, baseUrl);
    const appointments = await getAppointments(baseUrl);

    const doctorAppointments = appointments.filter(
      (appointment) =>
        appointment.clinician === doctor.name &&
        appointment.status !== "cancelled",
    );

    return (
      <main className="min-h-screen bg-gray-50 px-6 py-10">
        <div className="mx-auto max-w-5xl">
          {/* Doctor Details */}
          <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <div className="grid md:grid-cols-2">
              {/* Doctor Image */}
              <div className="h-96 bg-gray-100 md:h-full">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Doctor Information */}
              <div className="p-8">
                <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                  {doctor.specialization}
                </p>

                <h1 className="mt-2 text-3xl font-bold text-gray-900">
                  {doctor.name}
                </h1>

                <div className="mt-6 flex gap-8">
                  <div>
                    <p className="text-2xl font-bold text-gray-900">
                      {doctor.experience}
                    </p>
                    <p className="text-sm text-gray-500">Years Experience</p>
                  </div>

                  <div>
                    <p className="text-2xl font-bold text-gray-900">
                      ★ {doctor.rating}
                    </p>
                    <p className="text-sm text-gray-500">Rating</p>
                  </div>
                </div>

                <div className="mt-8">
                  <h2 className="text-lg font-semibold text-gray-900">
                    About Doctor
                  </h2>

                  <p className="mt-2 leading-7 text-gray-600">{doctor.about}</p>
                </div>
              </div>
            </div>
          </div>

          <AppointmentSlots
            doctorName={doctor.name}
            specialty={doctor.specialization}
            slots={timeSlots.map((slot) => {
              const bookedCount = doctorAppointments.filter((appointment) => {
                const appointmentHour = new Date(
                  appointment.startsAt,
                ).getHours();

                return (
                  appointmentHour >= slot.startHour &&
                  appointmentHour < slot.endHour
                );
              }).length;

              return {
                ...slot,
                bookedCount,
              };
            })}
          />
        </div>
      </main>
    );
  } catch {
    notFound();
  }
}
