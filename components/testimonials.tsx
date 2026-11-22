import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/section-heading";

const testimonials = [
  {
    name: "Mr. Rahman",
    initials: "MR",
    image: "/images/user-1.png",
    quote: "MediCare Buddy helps me remember my medicine. It's so easy to use!",
  },
  {
    name: "Ayesha Rahman",
    initials: "AR",
    image: "/images/user-2.png",
    quote:
      "Now my mother's dosage is never missed. The caregiver alerts are a lifesaver!",
  },
  {
    name: "Tanvir Islam",
    initials: "TI",
    image: "/images/user-3.png",
    quote: "A simple app with a huge impact. Highly recommended!",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-20 bg-teal-50/60 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          title="What Our Users Say"
          subtitle="Trusted by patients and families across the community."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.name} className="border-teal-100 shadow-md">
              <CardContent className="flex flex-col items-center text-center">
                <Avatar className="size-20">
                  <AvatarImage src={t.image} alt={t.name} />
                  <AvatarFallback className="bg-teal-100 text-lg font-semibold text-teal-700">
                    {t.initials}
                  </AvatarFallback>
                </Avatar>
                <p className="mt-5 text-slate-700">“{t.quote}”</p>
                <p className="mt-4 text-sm font-semibold text-slate-800">
                  — {t.name}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}