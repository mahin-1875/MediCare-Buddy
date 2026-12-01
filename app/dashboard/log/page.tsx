"use client";

import Link from "next/link";
import { FeaturePage } from "@/components/feature-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatTime, todayString, useDemoData } from "@/lib/demo-data";
import type { Reminder } from "@/lib/demo-data";

function StatusBadge({ status }: { status: "taken" | "missed" }) {
  return status === "taken" ? (
    <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-800">
      Taken
    </span>
  ) : (
    <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
      Missed
    </span>
  );
}

export default function DoseLogPage() {
  const { session, data, update } = useDemoData();

  if (!session) {
    return <p className="p-8 text-slate-600">Loading...</p>;
  }

  const today = todayString();
  const todaysReminders = [...data.reminders].sort((a, b) =>
    a.time.localeCompare(b.time)
  );

  function mark(reminder: Reminder, status: "taken" | "missed") {
    const medicine = data.medicines.find((m) => m.id === reminder.medicineId);
    if (!medicine) return;
    update((d) => ({
      ...d,
      log: [
        {
          id: crypto.randomUUID(),
          reminderId: reminder.id,
          medicineName: medicine.name,
          scheduledTime: reminder.time,
          date: today,
          status,
        },
        ...d.log,
      ],
    }));
  }

  return (
    <FeaturePage
      title="Dose log"
      subtitle="Mark today's doses and see your medicine history."
    >
      <div className="space-y-3">
        <h2 className="text-lg font-bold text-teal-900">Today</h2>
        {todaysReminders.length === 0 && (
          <p className="text-sm text-slate-600">
            No reminders yet.{" "}
            <Link
              href="/dashboard/reminders"
              className="font-semibold text-teal-700 hover:underline"
            >
              Set a reminder
            </Link>
          </p>
        )}
        {todaysReminders.map((reminder) => {
          const medicine = data.medicines.find(
            (m) => m.id === reminder.medicineId
          );
          if (!medicine) return null;
          const entry = data.log.find(
            (l) => l.reminderId === reminder.id && l.date === today
          );
          return (
            <Card key={reminder.id} className="border-teal-100 py-4 shadow-sm">
              <CardContent className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-teal-900">{medicine.name}</p>
                  <p className="text-sm text-slate-600">
                    {formatTime(reminder.time)}
                    {medicine.dose ? ` · ${medicine.dose}` : ""}
                  </p>
                </div>
                {entry ? (
                  <StatusBadge status={entry.status} />
                ) : (
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => mark(reminder, "taken")}
                      className="rounded-full bg-teal-600 hover:bg-teal-700"
                    >
                      Taken
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => mark(reminder, "missed")}
                      className="rounded-full border-red-300 text-red-600 hover:bg-red-50 hover:text-red-700"
                    >
                      Missed
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="space-y-3">
        <h2 className="text-lg font-bold text-teal-900">History</h2>
        {data.log.length === 0 && (
          <p className="text-sm text-slate-600">Nothing logged yet.</p>
        )}
        {data.log.map((entry) => (
          <Card key={entry.id} className="border-teal-100 py-4 shadow-sm">
            <CardContent className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-teal-900">
                  {entry.medicineName}
                </p>
                <p className="text-sm text-slate-600">
                  {entry.date} at {formatTime(entry.scheduledTime)}
                </p>
                {entry.status === "missed" && (
                  <p className="mt-1 text-xs text-red-600">
                    Caregiver notified (demo)
                  </p>
                )}
              </div>
              <StatusBadge status={entry.status} />
            </CardContent>
          </Card>
        ))}
      </div>
    </FeaturePage>
  );
}