import { Heart, Pill } from "lucide-react";
import Link from "next/link";

export function Logo() {
  return (
    <Link href={"/"} className="flex items-center gap-2">
      <span className="relative flex size-10 items-center justify-center">
        <Pill className="size-9 text-teal-500" strokeWidth={2.2} />
        <Heart className="absolute -bottom-0.5 -right-0.5 size-5 fill-red-500 text-red-500" />
      </span>
      <span className="text-lg font-bold leading-[1.05] text-teal-600">
        MediCare
        <br />
        Buddy
      </span>
    </Link>
  );
}