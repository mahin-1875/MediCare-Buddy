"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Pill, Trash2 } from "lucide-react";
import { FeaturePage } from "@/components/feature-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useDemoData } from "@/lib/demo-data";

export default function MedicinesPage() {
  const { session, data, update } = useDemoData();
  const [name, setName] = useState("");
  const [dose, setDose] = useState("");

  if (!session) {
    return <p className="p-8 text-slate-600">Loading...</p>;
  }

  function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim()) return;
    update((d) => ({
      ...d,
      medicines: [
        ...d.medicines,
        { id: crypto.randomUUID(), name: name.trim(), dose: dose.trim() },
      ],
    }));
    setName("");
    setDose("");
  }

  function handleDelete(id: string) {
    update((d) => ({
      ...d,
      medicines: d.medicines.filter((m) => m.id !== id),
      reminders: d.reminders.filter((r) => r.medicineId !== id),
    }));
  }

  return (
    <FeaturePage
      title="Add a medicine"
      subtitle="Add your medicines and doses."
    >
      <Card className="border-teal-100 shadow-sm">
        <CardContent>
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Medicine name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Paracetamol"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dose">Dose</Label>
              <Input
                id="dose"
                value={dose}
                onChange={(e) => setDose(e.target.value)}
                placeholder="e.g. 500 mg, 1 tablet"
              />
            </div>
            <Button
              type="submit"
              className="h-10 rounded-full bg-teal-600 px-8 hover:bg-teal-700"
            >
              Add Medicine
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <h2 className="text-lg font-bold text-teal-900">Your medicines</h2>
        {data.medicines.length === 0 && (
          <p className="text-sm text-slate-600">No medicines added yet.</p>
        )}
        {data.medicines.map((medicine) => (
          <Card key={medicine.id} className="border-teal-100 py-4 shadow-sm">
            <CardContent className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Pill className="size-6 text-teal-600" />
                <div>
                  <p className="font-semibold text-teal-900">{medicine.name}</p>
                  {medicine.dose && (
                    <p className="text-sm text-slate-600">{medicine.dose}</p>
                  )}
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleDelete(medicine.id)}
                aria-label={`Delete ${medicine.name}`}
                className="text-slate-500 hover:text-red-600"
              >
                <Trash2 className="size-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </FeaturePage>
  );
}