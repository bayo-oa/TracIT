import { ComingSoon } from "@/components/ui/ComingSoon";
import { PageHeader } from "@/components/ui/PageHeader";

export default function Alerts() {
  return (
    <>
      <PageHeader title="Alerts &amp; History" subtitle="Your emergency alerts and past activity." />
      <ComingSoon step={6}>Your alert history will appear here.</ComingSoon>
    </>
  );
}
