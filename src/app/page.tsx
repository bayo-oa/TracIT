export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl bg-navy p-8 text-white shadow-lg">
        <h1 className="text-3xl font-bold">SafeTrack</h1>
        <p className="mt-1 text-lg">Be Safe. Get Help.</p>
        <p className="mt-6 text-sm text-white/80">
          Project setup is complete. Location tracking and SOS are not built yet,
          so this app cannot send any alert.
        </p>
      </div>
    </main>
  );
}
