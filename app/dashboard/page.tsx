"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Bell, ClipboardList, LogOut, Pill } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getSession, logout } from "@/lib/demo-auth";
import type { Session } from "@/lib/demo-auth";

const actions = [
  { icon: Pill, title: "Add a medicine", text: "Add your medicines and doses." },
  { icon: Bell, title: "Set reminders", text: "Choose when you want to be reminded." },
  { icon: ClipboardList, title: "Dose log", text: "See your medicine history." },
];

export default function DashboardPage() {
  const router = useRouter();
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    const current = getSession();
    if (!current) {
      router.replace("/login");
      return;
    }
    setSession(current);
  }, [router]);

  function handleLogout() {
    logout();
    router.push("/login");
  }

  if (!session) {
    return (
      <main className="flex min-h-screen items-center justify-center text-slate-600">
        Loading...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-teal-50">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5 sm:px-6">
        <Logo />
        <Button
          variant="outline"
          onClick={handleLogout}
          className="rounded-full border-teal-600 text-teal-700 hover:bg-white hover:text-teal-800"
        >
          <LogOut className="size-4" />
          Log out
        </Button>
      </header>

      <section className="mx-auto max-w-5xl px-4 pb-16 pt-6 sm:px-6">
        <h1 className="text-3xl font-extrabold text-teal-900 sm:text-4xl">
          Welcome, {session.name}
        </h1>
        <p className="mt-2 text-slate-600">
          Logged in as {session.email} ({session.role}). Let&apos;s get started.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {actions.map((action) => (
            <Card key={action.title} className="border-teal-100 shadow-sm">
              <CardContent className="flex flex-col items-center text-center">
                <action.icon className="size-10 text-teal-600" />
                <h2 className="mt-4 text-lg font-bold text-teal-900">
                  {action.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600">{action.text}</p>
                <span className="mt-3 text-xs font-medium text-teal-700">
                  Coming soon
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}