import { Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DEMO_EMAIL, DEMO_PASSWORD } from "@/lib/demo-auth";

export function DemoCredentials({ onUse }: { onUse: () => void }) {
  return (
    <div className="rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-slate-700">
      <p className="flex items-center gap-2 font-semibold text-teal-900">
        <Info className="size-4" />
        Demo account
      </p>
      <p className="mt-2">
        Email: <code className="font-semibold">{DEMO_EMAIL}</code>
      </p>
      <p>
        Password: <code className="font-semibold">{DEMO_PASSWORD}</code>
      </p>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={onUse}
        className="mt-3 rounded-full border-teal-600 text-teal-700 hover:bg-white hover:text-teal-800"
      >
        Use demo credentials
      </Button>
    </div>
  );
}