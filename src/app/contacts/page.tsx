"use client";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { toWhatsApp, useContacts } from "@/lib/contacts";

const empty = { id: "", name: "", phone: "", relationship: "" };
const fields = [
  { key: "name", label: "Name" },
  { key: "phone", label: "WhatsApp number (e.g. 0801 234 5678 or +44…)" },
  { key: "relationship", label: "Relationship" },
] as const;

export default function Contacts() {
  const { contacts, save } = useContacts();
  const [draft, setDraft] = useState(empty);
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const phone = toWhatsApp(draft.phone);
    if (!draft.name.trim() || !phone) return setError("Enter a name and a valid WhatsApp number.");
    if (!consent) return setError("Confirm that you have this person's permission.");
    const old = contacts.find((c) => c.id === draft.id);
    const contact = { ...draft, phone: "+" + phone, id: old?.id ?? String(Date.now()), selected: old?.selected ?? true };
    const next = old ? contacts.map((c) => (c.id === old.id ? contact : c)) : [...contacts, contact];
    if (!save(next)) return setError("Could not save. Your browser is blocking storage.");
    setDraft(empty);
    setConsent(false);
    setError("");
  }

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader title="Trusted Contacts" subtitle="People you want to reach on WhatsApp. Saved only in this browser." />
      <div className="grid gap-4 lg:grid-cols-[22rem_minmax(0,1fr)] lg:items-start">
        <Card>
          <form onSubmit={submit} className="space-y-3">
            <h2 className="text-lg font-semibold">{draft.id ? "Edit contact" : "Add contact"}</h2>
            {fields.map(({ key, label }) => (
              <label key={key} className="block text-sm font-medium">
                {label}
                <input
                  value={draft[key]}
                  onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-ink/20 p-2 text-base"
                />
              </label>
            ))}
            <label className="flex gap-2 text-sm">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
              This person agreed to be my emergency contact.
            </label>
            <p role="alert" className="text-sm text-danger">{error}</p>
            <button className="w-full rounded-lg bg-brand p-2 font-medium text-white">
              {draft.id ? "Save changes" : "Add contact"}
            </button>
            {draft.id && (
              <button type="button" onClick={() => setDraft(empty)} className="w-full text-sm">Cancel edit</button>
            )}
          </form>
        </Card>

        <Card>
          {contacts.length === 0 && <p>No contacts yet. Add someone you trust.</p>}
          <ul className="divide-y divide-brand/10">
            {contacts.map((c) => (
              <li key={c.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
                <div className="mr-auto">
                  <p className="font-semibold">{c.name}</p>
                  <p className="text-sm text-ink/70">{c.relationship || "Contact"}, {c.phone}</p>
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={c.selected}
                    onChange={() => save(contacts.map((x) => (x.id === c.id ? { ...x, selected: !x.selected } : x)))}
                  />
                  Gets alerts
                </label>
                <a
                  href={`https://wa.me/${c.phone.slice(1)}?text=${encodeURIComponent("This is a SafeTrack test message. No emergency.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-safe"
                >
                  Test on WhatsApp
                </a>
                <button onClick={() => { setDraft(c); setConsent(false); }} className="text-sm text-brand">Edit</button>
                <button
                  onClick={() => window.confirm(`Remove ${c.name}?`) && save(contacts.filter((x) => x.id !== c.id))}
                  className="text-sm text-danger"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
