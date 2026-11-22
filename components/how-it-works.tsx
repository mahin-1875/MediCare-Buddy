import { Fragment } from "react";
import { AlarmClock, ArrowRight, BellRing, UserPlus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { SectionHeading } from "@/components/section-heading";
import { cn } from "@/lib/utils";

const steps = [
  {
    icon: UserPlus,
    title: "Create an Account",
    description: "Sign up in minutes as a patient, family member or caregiver.",
  },
  {
    icon: AlarmClock,
    title: "Set Reminders",
    description: "Add your medicines and choose reminder times.",
  },
  {
    icon: BellRing,
    title: "Stay Informed",
    description: "Get alerts and let your caregiver know if a dose is missed.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 bg-teal-50/60 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          title="How It Works"
          subtitle="Get started in just a few simple steps."
        />

        <div className="mt-14 flex flex-col items-center gap-10 md:flex-row md:items-start md:justify-center">
          {steps.map((step, index) => (
            <Fragment key={step.title}>
              <div className="flex max-w-[15rem] flex-col items-center text-center">
                <div className="flex size-28 items-center justify-center rounded-full bg-white shadow-sm ring-8 ring-teal-100/70">
                  <step.icon className="size-12 text-teal-600" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-teal-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  {step.description}
                </p>
              </div>
              {index < steps.length - 1 && (
                <ArrowRight className="mt-10 hidden size-8 shrink-0 text-teal-300 md:block" />
              )}
            </Fragment>
          ))}
        </div>

        <div className="mt-14 text-center">
          <a
            href="#download"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 rounded-full bg-teal-600 px-10 text-base hover:bg-teal-700"
            )}
          >
            Get Started Today
          </a>
        </div>
      </div>
    </section>
  );
}