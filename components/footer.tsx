import { Logo } from "@/components/logo";

export function Footer() {
  return (
    <footer className="border-t border-teal-100 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-600 sm:flex-row sm:px-6">
        <Logo />
        <p>© {new Date().getFullYear()} MediCare Buddy. All rights reserved.</p>
      </div>
    </footer>
  );
}