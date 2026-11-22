import Image from "next/image";
import { Bell, Heart, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

const highlights = [
  { icon: Bell, label: "Reminders On Time" },
  { icon: ShieldCheck, label: "Caregiver Alerts" },
  { icon: Heart, label: "Better Care, Together" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-white to-teal-50"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-12 sm:px-6 md:grid-cols-2 md:pt-20">
        <div>
          <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-teal-900 sm:text-6xl">
            Never miss
            <br />a dose.
          </h1>
          <p className="mt-6 max-w-md text-lg text-slate-700">
            MediCare Buddy helps you remember your medicine and keeps your
            loved ones informed.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/register"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 rounded-full bg-teal-600 px-8 text-base hover:bg-teal-700"
              )}
            >
              Get Started
            </Link>
            <a
              href="#features"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 rounded-full border-teal-600 px-8 text-base text-teal-700 hover:bg-teal-50 hover:text-teal-800"
              )}
            >
              Learn More
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -right-6 top-6 h-[85%] w-[85%] rounded-full bg-teal-100" />
          <Image
            src="/buri.png"
            alt="Smiling senior woman taking her medicine"
            width={600}
            height={700}
            priority
            className="relative z-10 h-auto w-full rounded-3xl object-cover"
          />
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-4 px-4 pb-12 pt-10 sm:grid-cols-3 sm:px-6">
        {highlights.map((item) => (
          <div
            key={item.label}
            className="flex flex-col items-center gap-3 rounded-2xl bg-white/80 p-6 text-center shadow-sm ring-1 ring-teal-100"
          >
            <item.icon className="size-8 text-teal-600" />
            <p className="font-semibold text-teal-900">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}