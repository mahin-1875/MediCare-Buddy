"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { Bell, Trash2 } from "lucide-react";
import { FeaturePage } from "@/components/feature-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatTime, useDemoData } from "@/lib/demo-data";

export default function RemindersPage() {
  const { session, data, update } = useDemoData();
  const [medicineId, setMedicineId] = useState("");
  const [time, setTime] = useState("08:00");

  if (!session) {
    return <p className="p-8 text-slate-600">Loading...</p>;
  }

  const selected = medicineId || data.medicines[0]?.id || "";

  function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!selected || !time) return;
    update((d) => ({
      ...d,
      reminders: [
        ...d.reminders,
        { id: crypto.randomUUID(), medicineId: selected, time },
      ].sort((a, b) => a.time.localeCompare(b.time)),
    }));
  }

  function handleDelete(id: string) {
    update((d) => ({
      ...d,
      reminders: d.reminders.filter((r) => r.id !== id),
    }));
  }

  return (
    <FeaturePage
      title="Set reminders"
      subtitle="Choose when you want to be reminded. Reminders repeat every day."
    >
      {data.medicines.length === 0 ? (
        <Card className="border-teal-100 shadow-sm">
          <CardContent className="text-center text-slate-700">
            Add a medicine first, then come back to set a reminder.
            <div className="mt-3">
              <Link
                href="/dashboard/medicines"
                className="font-semibold text-teal-700 hover:underline"
              >
                Add a medicine
              </Link>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-teal-100 shadow-sm">
          <CardContent>
            <form onSubmit={handleAdd} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="medicine">Medicine</Label>
                <select
                  id="medicine"
                  value={selected}
                  onChange={(e) => setMedicineId(e.target.value)}
                  className="h-9 w-full rounded-md border border-input bg-white px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                >
                  {data.medicines.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                      {m.dose ? ` (${m.dose})` : ""}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Time</Label>
                <Input
                  id="time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />
              </div>
              <Button
                type="submit"
                className="h-10 rounded-full bg-teal-600 px-8 hover:bg-teal-700"
              >
                Add Reminder
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="space-y-3">
        <h2 className="text-lg font-bold text-teal-900">Your reminders</h2>
        {data.reminders.length === 0 && (
          <p className="text-sm text-slate-600">No reminders set yet.</p>
        )}
        {data.reminders.map((reminder) => {
          const medicine = data.medicines.find(
            (m) => m.id === reminder.medicineId
          );
          return (
            <Card key={reminder.id} className="border-teal-100 py-4 shadow-sm">
              <CardContent className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Bell className="size-6 text-amber-500" />
                  <div>
                    <p className="font-semibold text-teal-900">
                      {medicine?.name ?? "Unknown medicine"}
                    </p>
                    <p className="text-sm text-slate-600">
                      Every day at {formatTime(reminder.time)}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(reminder.id)}
                  aria-label="Delete reminder"
                  className="text-slate-500 hover:text-red-600"
                >
                  <Trash2 className="size-4" />
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </FeaturePage>
  );
}