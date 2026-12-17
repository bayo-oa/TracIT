import { ComingSoon } from "@/components/ui/ComingSoon";
import { PageHeader } from "@/components/ui/PageHeader";

export default function Contacts() {
  return (
    <>
      <PageHeader title="Trusted Contacts" subtitle="Who should receive your emergency alerts." />
      <ComingSoon step={7}>You will add and manage contacts here.</ComingSoon>
    </>
  );
}
