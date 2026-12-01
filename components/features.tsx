import Link from "next/link";
import {
  ArrowRight,
  Bell,
  CalendarDays,
  ClipboardList,
  Heart,
  Pill,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/section-heading";

const features = [
  {
    icon: Pill,
    title: "Medicine Reminders",
    description: "Get timely alerts for your medicines.",
    color: "text-rose-500",
    href: "/dashboard/reminders",
  },
  {
    icon: Bell,
    title: "Caregiver Alerts",
    description: "Notify your family or caregiver if a dose is missed.",
    color: "text-amber-500",
    href: "/dashboard/log",
  },
  {
    icon: ClipboardList,
    title: "Dose Log",
    description: "Keep track of your medicine history.",
    color: "text-teal-600",
    href: "/dashboard/log",
  },
  {
    icon: Users,
    title: "Multiple Users",
    description: "Support patients, family and caregivers.",
    color: "text-teal-600",
  },
  {
    icon: CalendarDays,
    title: "Flexible Schedules",
    description: "Set custom times and dates.",
    color: "text-teal-500",
  },
  {
    icon: ShieldCheck,
    title: "Easy & Accessible",
    description: "Simple design for everyone.",
    color: "text-emerald-600",
  },
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          title="Key Features"
          subtitle="Everything you need for a safer, healthier life."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const card = (
              <Card
                className={`h-full border-0 bg-teal-50/70 shadow-none ${
                  feature.href
                    ? "transition hover:-translate-y-1 hover:bg-teal-100/70"
                    : ""
                }`}
              >
                <CardContent className="flex flex-col items-center text-center">
                  <feature.icon className={`size-10 ${feature.color}`} />
                  <h3 className="mt-4 text-lg font-bold text-teal-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    {feature.description}
                  </p>
                  {feature.href && (
                    <span className="mt-3 flex items-center gap-1 text-sm font-semibold text-teal-700">
                      Try the demo
                      <ArrowRight className="size-4" />
                    </span>
                  )}
                </CardContent>
              </Card>
            );

            return feature.href ? (
              <Link
                key={feature.title}
                href={feature.href}
                className="block h-full"
              >
                {card}
              </Link>
            ) : (
              <div key={feature.title} className="h-full">
                {card}
              </div>
            );
          })}
        </div>

        <p className="mt-12 flex items-center justify-center gap-2 text-center font-semibold text-teal-900">
          A healthier tomorrow, together.
          <Heart className="size-5 text-teal-500" />
        </p>
      </div>
    </section>
  );
}