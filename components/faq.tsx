import { HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import { SectionHeading } from "@/components/section-heading";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Is the app free?",
    answer: "Yes! MediCare Buddy is completely free to use.",
  },
  {
    question: "How does the caregiver alert work?",
    answer:
      "Add your family member or caregiver to your account. If a dose is not marked as taken after its reminder, they get a notification so they can check in.",
  },
  {
    question: "Can I add multiple caregivers?",
    answer:
      "Yes. You can add as many family members and caregivers as you need, and each of them can receive alerts.",
  },
  {
    question: "Is my data secure?",
    answer:
      "We take your privacy seriously. Your health information is kept private and is only shared with the caregivers you choose.",
  },
];

export function Faq() {
  return (
    <section
      id="faqs"
      className="scroll-mt-20 bg-gradient-to-b from-white to-teal-50 pt-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          title="Frequently Asked Questions"
          subtitle="Find answers to common questions."
        />

        <Accordion
          type="single"
          collapsible
          defaultValue="item-0"
          className="mt-10 space-y-3"
        >
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={`item-${index}`}
              className="rounded-xl border bg-white px-5 last:border-b data-[state=open]:border-teal-200 data-[state=open]:bg-teal-50"
            >
              <AccordionTrigger className="text-base font-semibold text-teal-900 hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-slate-700">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <div className="mt-16 border-t border-teal-100 bg-teal-50">
        <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
          <div className="flex items-center gap-4">
            <span className="flex size-12 items-center justify-center rounded-full bg-teal-600 text-white">
              <HelpCircle className="size-6" />
            </span>
            <div>
              <p className="font-semibold text-teal-900">Still have questions?</p>
              <p className="text-sm text-slate-600">
                Contact our support team for more help.
              </p>
            </div>
          </div>
          <a
            href="mailto:support@example.com"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "rounded-full border-teal-600 px-8 text-teal-700 hover:bg-white hover:text-teal-800"
            )}
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}