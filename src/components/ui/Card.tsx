export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl border border-brand/15 bg-white p-5 shadow-sm ${className}`}>
      {children}
    </section>
  );
}
