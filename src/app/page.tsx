import Link from "next/link";
import { Clock, MapPin, ShieldCheck, Siren, Signal, Users } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { sampleActivity, sampleContacts, sampleUser } from "@/lib/sample-data";

const stats = [
  { label: "System status", value: "Preview only", note: "Alerts cannot be sent yet", icon: ShieldCheck },
  { label: "Current location", value: "Not tracking", note: "Last update: none", icon: MapPin },
  { label: "GPS accuracy", value: "Unknown", note: "Waiting for Step 4", icon: Signal },
];

function CardTitle({ icon: Icon, children }: { icon: typeof Users; children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-2 text-lg font-semibold">
      <Icon className="size-5 text-brand" aria-hidden />
      {children}
    </h2>
  );
}

export default function Dashboard() {
  return (
    <>
      <PageHeader title={`Welcome, ${sampleUser.firstName}!`} subtitle="Your safety is our priority." />
      <p className="mb-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm">
        Prototype with sample names and activity. It cannot track you or send an alert.
        If you are in danger, call 112.
      </p>

      <div className="grid gap-4 lg:grid-cols-3">
        {stats.map(({ label, value, note, icon: Icon }) => (
          <Card key={label} className="flex items-center gap-4">
            <Icon className="size-9 text-brand" aria-hidden />
            <div>
              <p className="text-sm">{label}</p>
              <p className="text-xl font-bold">{value}</p>
              <p className="text-sm text-ink/70">{note}</p>
            </div>
          </Card>
        ))}

        <Card className="lg:col-span-2">
          <CardTitle icon={MapPin}>Your live location</CardTitle>
          <div className="mt-3 flex min-h-64 items-center justify-center rounded-xl bg-mist text-ink/70">
            The map arrives in Step 4.
          </div>
        </Card>

        <Card className="order-first flex flex-col items-center justify-center gap-3 text-center lg:order-none">
          <p className="text-2xl font-bold">No active emergency</p>
          <button
            disabled
            className="flex w-full cursor-not-allowed flex-col items-center rounded-2xl bg-danger p-6 text-white opacity-60"
          >
            <Siren className="size-10" aria-hidden />
            <span className="text-xl font-bold">Activate SOS</span>
            <span className="text-sm">Not working yet (Step 5)</span>
          </button>
        </Card>

        <Card className="lg:col-span-2">
          <CardTitle icon={Users}>Trusted contacts ({sampleContacts.length})</CardTitle>
          <ul className="mt-3 divide-y divide-brand/10">
            {sampleContacts.map((c) => (
              <li key={c.id} className="flex justify-between py-2">
                <span className="font-medium">{c.name}</span>
                <span className="text-ink/70">{c.relationship}</span>
              </li>
            ))}
          </ul>
          <Link href="/contacts" className="mt-2 inline-block font-medium text-brand">Manage contacts</Link>
        </Card>

        <Card>
          <CardTitle icon={Clock}>Recent activity</CardTitle>
          <ul className="mt-3 space-y-3 border-l-2 border-brand/20 pl-4">
            {sampleActivity.map((a) => (
              <li key={a.id}>
                <p className="font-medium">{a.title}</p>
                <p className="text-sm text-ink/70">{a.time}</p>
              </li>
            ))}
          </ul>
          <Link href="/alerts" className="mt-3 inline-block font-medium text-brand">View all</Link>
        </Card>
      </div>
    </>
  );
}
