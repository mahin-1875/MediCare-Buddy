import Image from "next/image";
import {
  Bell,
  CheckCircle2,
  ClipboardList,
  Smartphone,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";

const points = ["Timely Reminders", "Caregiver Notifications", "Easy Tracking"];

const miniTabs = [
  { icon: Bell, label: "Reminders" },
  { icon: ClipboardList, label: "Dose Log" },
  { icon: Users, label: "Caregiver Alerts" },
];

export function SmarterWay() {
  return (
    <section id="download" className="scroll-mt-20 overflow-hidden py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-teal-900 sm:text-4xl">
            A Smarter Way to Manage Medicines
          </h2>
          <p className="mt-4 max-w-md text-slate-700">
            MediCare Buddy makes medicine management simple, with real-time
            reminders and caregiver alerts.
          </p>

          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3">
                <CheckCircle2 className="size-5 fill-teal-600 text-white" />
                {point}
              </li>
            ))}
          </ul>

          <Button className="mt-8 h-12 rounded-full bg-teal-600 px-8 text-base hover:bg-teal-700">
            Download the App
          </Button>

          <div className="mt-8 flex items-center gap-4 text-sm text-slate-600">
            <span>Available on all major devices.</span>
            <span className="flex items-center gap-1 font-medium text-slate-800">
              <Smartphone className="size-4" /> Android
            </span>
            <span className="flex items-center gap-1 font-medium text-slate-800">
              <Smartphone className="size-4" /> iOS
            </span>
          </div>
        </div>

        {/* Phone mockup */}
        <div className="flex justify-center">
          <div className="relative w-64 rotate-6 rounded-[2.5rem] border-[10px] border-slate-900 bg-white shadow-2xl sm:w-72">
            <div className="absolute left-1/2 top-0 z-10 h-5 w-24 -translate-x-1/2 rounded-b-2xl bg-slate-900" />
            <div className="overflow-hidden rounded-[1.8rem] bg-gradient-to-b from-teal-50 to-white px-4 pb-5 pt-8">
              <div className="flex scale-75 justify-center">
                <Logo />
              </div>
              <Image
                src="/images/hero.png"
                alt=""
                width={300}
                height={300}
                className="mx-auto mt-2 h-40 w-full rounded-2xl object-cover object-top"
              />
              <p className="mt-3 text-center text-lg font-extrabold text-teal-900">
                Never miss a dose.
              </p>
              <div className="mt-3 rounded-full bg-teal-600 py-2 text-center text-sm font-semibold text-white">
                Get Started
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {miniTabs.map((tab) => (
                  <div
                    key={tab.label}
                    className="flex flex-col items-center gap-1 rounded-xl bg-white p-2 text-center text-[10px] font-medium text-teal-900 shadow-sm"
                  >
                    <tab.icon className="size-4 text-teal-600" />
                    {tab.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}