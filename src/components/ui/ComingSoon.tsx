import { Card } from "./Card";

export function ComingSoon({ step, children }: { step: number; children: React.ReactNode }) {
  return (
    <Card>
      <p className="font-semibold">Not built yet (Step {step})</p>
      <p className="mt-1 text-ink/70">{children}</p>
    </Card>
  );
}
