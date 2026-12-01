"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";

const links = [
    { label: "Home", href: "#home" },
    { label: "Dashboard", href: "/dashboard" },
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "FAQs", href: "#faqs" },
];

const ctaClass = "h-10 rounded-full bg-teal-600 px-6 hover:bg-teal-700";

export function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-teal-100/60 bg-white/90 backdrop-blur">
            <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6">
                <a href="#home" aria-label="MediCare Buddy home">
                    <Logo />
                </a>

                <nav className="hidden items-center gap-8 md:flex">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-slate-700 transition-colors hover:text-teal-600"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <Link
                        href="/login"
                        className="hidden px-2 text-sm font-medium text-slate-700 hover:text-teal-600 sm:inline"
                    >
                        Log in
                    </Link>
                    <a
                        href="#download"
                        className={cn(buttonVariants(), ctaClass, "hidden sm:inline-flex")}
                    >
                        Get the App
                    </a>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="md:hidden"
                        onClick={() => setOpen(!open)}
                        aria-label="Toggle menu"
                    >
                        {open ? <X /> : <Menu />}
                    </Button>
                </div>
            </div>

            {open && (
                <div className="border-t border-teal-100 bg-white px-4 pb-4 md:hidden">
                    <nav className="flex flex-col">
                        {links.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="py-3 text-sm font-medium text-slate-700"
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link
                            href="/login"
                            onClick={() => setOpen(false)}
                            className="py-3 text-sm font-medium text-slate-700"
                        >
                            Log in
                        </Link>
                    </nav>
                    <a
                        href="#download"
                        onClick={() => setOpen(false)}
                        className={cn(buttonVariants(), ctaClass, "mt-2 w-full")}
                    >
                        Get the App
                    </a>
                </div>
            )}
        </header>
    );
}