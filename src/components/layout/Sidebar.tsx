"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, House, LogOut, MapPin, Settings, Shield, Users } from "lucide-react";

const links = [
  { href: "/", label: "Dashboard", icon: House },
  { href: "/alerts", label: "Alerts", icon: Bell },
  { href: "/contacts", label: "Trusted Contacts", short: "Contacts", icon: Users },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Logo() {
  return (
    <div className="flex items-center gap-3 md:flex-col md:gap-1">
      <span className="relative text-brand-bright" aria-hidden>
        <Shield className="size-9 md:size-16" />
        <MapPin className="absolute inset-0 m-auto size-4 md:size-7" />
      </span>
      <div className="md:text-center">
        <p className="text-xl font-bold md:text-2xl">
          Safe<span className="text-brand-bright">Track</span>
        </p>
        <p className="text-xs text-white/70">Be Safe. Get Help.</p>
      </div>
    </div>
  );
}

export function Sidebar() {
  const path = usePathname();
  return (
    <>
      <header className="bg-navy p-4 text-white md:hidden">
        <Logo />
      </header>
      <aside className="fixed inset-x-0 bottom-0 z-[1100] bg-navy pb-[env(safe-area-inset-bottom)] text-white md:sticky md:top-0 md:flex md:h-screen md:w-60 md:shrink-0 md:flex-col md:p-3">
        <div className="hidden py-5 md:block">
          <Logo />
        </div>
        <nav aria-label="Main" className="flex md:flex-col md:gap-2">
          {links.map(({ href, label, short, icon: Icon }) => {
            const active = path === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex flex-1 flex-col items-center gap-1 rounded-xl p-3 text-xs focus-visible:outline-2 focus-visible:outline-white md:flex-none md:flex-row md:gap-4 md:text-base ${active ? "bg-brand" : "hover:bg-white/10"}`}
              >
                <Icon className="size-5" aria-hidden />
                <span className="md:hidden">{short ?? label}</span>
                <span className="hidden md:inline">{label}</span>
              </Link>
            );
          })}
        </nav>
        <button
          disabled
          className="mt-auto hidden cursor-not-allowed items-center gap-4 border-t border-white/15 p-3 text-white/50 md:flex"
        >
          <LogOut className="size-5" aria-hidden />
          Logout <span className="text-xs">(not yet)</span>
        </button>
      </aside>
    </>
  );
}
