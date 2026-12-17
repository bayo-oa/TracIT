import { ComingSoon } from "@/components/ui/ComingSoon";
import { PageHeader } from "@/components/ui/PageHeader";

export default function Dashboard() {
  return (
    <>
      <PageHeader title="Dashboard" subtitle="Your safety overview." />
      <ComingSoon step={3}>Location tracking and SOS do not work yet. No alert can be sent.</ComingSoon>
    </>
  );
}
