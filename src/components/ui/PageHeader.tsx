export function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header className="mb-6">
      <h1 className="text-3xl font-bold text-navy">{title}</h1>
      <p className="mt-1 text-ink/70">{subtitle}</p>
    </header>
  );
}
