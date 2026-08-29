"use client";

import { useState } from "react";
import { createAppointment } from "@/features/appointments/api/appointments";

interface TimeSlot {
  id: string;
  label: string;
  startHour: number;
  endHour: number;
  bookedCount: number;
}

interface AppointmentSlotsProps {
  doctorName: string;
  specialty: string;
  slots: TimeSlot[];
}

export default function AppointmentSlots({
  doctorName,
  specialty,
  slots,
}: AppointmentSlotsProps) {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [isBooking, setIsBooking] = useState(false);
  const [message, setMessage] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  const handleBookAppointment = async () => {
    if (!selectedSlot) {
      setMessage("Please select a time slot first.");
      return;
    }

    const slot = slots.find((item) => item.id === selectedSlot);

    if (!slot) {
      return;
    }

    setIsBooking(true);
    setMessage("");

    try {
      const today = new Date();
      today.setHours(slot.startHour, 0, 0, 0);

      await createAppointment("http://localhost:3000", {
        doctorName,
        specialty,
        startsAt: today.toISOString(),
      });

      setMessage("Appointment booked successfully!");
      setSelectedSlot(null);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Unable to book appointment.",
      );
    } finally {
      setIsBooking(false);
    }
  };

  return (
    <section className="mt-8 rounded-2xl bg-white p-8 shadow-sm">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Book an Appointment
        </h2>

        <div className="mb-6 mt-5" >
          <label
            htmlFor="appointment-date"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Select Date
          </label>

          <input
            id="appointment-date"
            type="date"
            value={selectedDate}
            onChange={(e) => {
              setSelectedDate(e.target.value);
              setSelectedSlot(null);
              setMessage("");
            }}
            min={new Date().toISOString().split("T")[0]}
            className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>
        <p className="mt-1 text-sm text-gray-500">
          Select an available time slot.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {slots.map((slot) => {
          const isFull = slot.bookedCount >= 5;
          const isSelected = selectedSlot === slot.id;

          return (
            <button
              key={slot.id}
              type="button"
              disabled={isFull}
              onClick={() => {
                setSelectedSlot(slot.id);
                setMessage("");
              }}
              className={`rounded-xl border p-5 text-left transition ${
                isFull
                  ? "cursor-not-allowed border-gray-200 bg-gray-100"
                  : isSelected
                    ? "border-blue-600 bg-blue-50 ring-2 ring-blue-200"
                    : "border-gray-200 bg-white hover:border-blue-400 hover:bg-blue-50"
              }`}
            >
              <p className="font-semibold text-gray-900">{slot.label}</p>

              <p className="mt-2 text-sm text-gray-500">
                {slot.bookedCount}/5 appointments booked
              </p>

              {isFull && (
                <p className="mt-3 text-sm font-semibold text-red-600">
                  No appointment available
                </p>
              )}

              {!isFull && isSelected && (
                <p className="mt-3 text-sm font-semibold text-blue-600">
                  Selected
                </p>
              )}
            </button>
          );
        })}
      </div>

      {selectedSlot && (
        <button
          type="button"
          onClick={handleBookAppointment}
          disabled={isBooking}
          className="mt-6 w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isBooking ? "Booking..." : "Book Appointment"}
        </button>
      )}

      {message && (
        <p
          className={`mt-4 text-sm font-medium ${
            message.includes("successfully") ? "text-green-600" : "text-red-600"
          }`}
        >
          {message}
        </p>
      )}
    </section>
  );
}
