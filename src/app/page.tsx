import { Siren } from "lucide-react";
import { ContactsSummary } from "@/components/dashboard/ContactsSummary";
import { LocationPanel } from "@/components/location/LocationPanel";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { sampleActivity, sampleUser } from "@/lib/sample-data";

export default function Dashboard() {
  return (
    <div className="mx-auto max-w-[90rem]">
      <PageHeader title={`Welcome, ${sampleUser.firstName}!`} subtitle="No active emergency." />
      <p className="mb-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm">
        Prototype: it cannot send an alert yet. If you are in danger, call 112.
      </p>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_22rem] xl:items-start">
        <div className="min-w-0 space-y-4">
          <LocationPanel />
        </div>
        <aside className="order-first space-y-4 xl:order-none">
          <section className="rounded-2xl bg-navy p-6 text-center text-white">
            <h2 className="text-xl font-bold">Emergency SOS</h2>
            <button
              disabled
              className="mx-auto mt-4 flex size-44 cursor-not-allowed flex-col items-center justify-center rounded-full bg-danger ring-8 ring-danger/30"
            >
              <Siren className="size-12" aria-hidden />
              <span className="text-3xl font-bold">SOS</span>
            </button>
            <p className="mt-4 text-sm text-white/80">Not working yet (Step 5).</p>
          </section>
          <ContactsSummary />
          <Card>
            <h2 className="text-lg font-semibold">Recent activity (sample)</h2>
            <ul className="mt-3 space-y-2">
              {sampleActivity.map((a) => (
                <li key={a.id}>
                  <p className="font-medium">{a.title}</p>
                  <p className="text-sm text-ink/70">{a.time}</p>
                </li>
              ))}
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}
