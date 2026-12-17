"use client";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { useContacts } from "@/lib/contacts";

export function ContactsSummary() {
  const chosen = useContacts().contacts.filter((c) => c.selected);
  return (
    <Card>
      <h2 className="text-lg font-semibold">Alert contacts ({chosen.length})</h2>
      <p className="mt-2 text-ink/70">{chosen.map((c) => c.name).join(", ") || "Nobody selected yet."}</p>
      <Link href="/contacts" className="mt-3 inline-block font-medium text-brand">Manage contacts</Link>
    </Card>
  );
}
