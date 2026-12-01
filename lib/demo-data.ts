"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSession } from "@/lib/demo-auth";
import type { Session } from "@/lib/demo-auth";

export type Medicine = { id: string; name: string; dose: string };

export type Reminder = { id: string; medicineId: string; time: string };

export type LogEntry = {
  id: string;
  reminderId: string;
  medicineName: string;
  scheduledTime: string;
  date: string;
  status: "taken" | "missed";
};

export type AppData = {
  medicines: Medicine[];
  reminders: Reminder[];
  log: LogEntry[];
};

const EMPTY: AppData = { medicines: [], reminders: [], log: [] };

export function todayString() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

// "08:00" -> "8:00 AM"
export function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function useDemoData() {
  const router = useRouter();
  const [session, setSession] = useState<Session | null>(null);
  const [data, setData] = useState<AppData>(EMPTY);

  useEffect(() => {
    const current = getSession();
    if (!current) {
      router.replace("/login");
      return;
    }
    setSession(current);
    try {
      const raw = window.localStorage.getItem(`mcb_data_${current.email}`);
      if (raw) setData({ ...EMPTY, ...JSON.parse(raw) });
    } catch {
      // ignore broken saved data and start fresh
    }
  }, [router]);

  function update(change: (d: AppData) => AppData) {
    const next = change(data);
    setData(next);
    if (session) {
      window.localStorage.setItem(
        `mcb_data_${session.email}`,
        JSON.stringify(next)
      );
    }
  }

  return { session, data, update };
}