import { ComingSoon } from "@/components/ui/ComingSoon";
import { PageHeader } from "@/components/ui/PageHeader";

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" subtitle="Your account and preferences." />
      <ComingSoon step={8}>Profile, location, notification and privacy settings will appear here.</ComingSoon>
    </>
  );
}
