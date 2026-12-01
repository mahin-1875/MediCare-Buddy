import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/logo";

export function FeaturePage({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-teal-50">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-4 py-5 sm:px-6">
        <Link href="/dashboard" aria-label="Dashboard">
          <Logo />
        </Link>
        <Link
          href="/dashboard"
          className="flex items-center gap-1 text-sm font-medium text-teal-700 hover:underline"
        >
          <ArrowLeft className="size-4" />
          Dashboard
        </Link>
      </header>

      <section className="mx-auto max-w-3xl px-4 pb-16 sm:px-6">
        <h1 className="text-3xl font-extrabold text-teal-900 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 text-slate-600">{subtitle}</p>
        <div className="mt-8 space-y-6">{children}</div>
      </section>
    </main>
  );
}