import Link from "next/link";
import type { Doctor } from "@/features/doctors/type";

interface DoctorCardProps {
  doctor: Doctor;
}

export default function DoctorCard({ doctor }: DoctorCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-md">
      <div className="relative h-64 w-full bg-gray-100">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="p-5">
        <h2 className="text-xl font-semibold text-gray-900">{doctor.name}</h2>

        <p className="mt-1 text-sm font-medium text-blue-600">
          {doctor.specialization}
        </p>

        <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
          <span>{doctor.experience} years experience</span>
          <span>★ {doctor.rating}</span>
        </div>

        <Link
          href={`/doctors/${doctor.id}`}
          className="mt-5 block w-full rounded-lg bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          View Profile
        </Link>
      </div>
    </article>
  );
}
