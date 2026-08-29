import DoctorCard from "@/features/doctors/components/DoctorCard";
import { getDoctors } from "@/features/doctors/api/doctors";

export default async function DoctorsPage() {
  const doctors = await getDoctors(
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  );

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900">Find Your Doctor</h1>

          <p className="mt-2 text-gray-500">
            Choose from our experienced healthcare professionals.
          </p>
        </div>

        {doctors.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center">
            <p className="text-gray-500">No doctors are currently available.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
