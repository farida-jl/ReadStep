import Link from "next/link";

const navItems = [
  { href: "/", label: "Home", icon: "⌂" },
  { href: "/learn", label: "Learn", icon: "✦" },
  { href: "/practice", label: "Practice", icon: "✓" },
];

export function AppHeader() {
  return (
    <header className="border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-2 rounded-xl text-ink outline-none focus-visible:ring-4 focus-visible:ring-sky-100"
          aria-label="Word Builder home"
        >
          <span
            className="grid size-10 place-items-center rounded-xl bg-sunshine-300 text-xl shadow-button transition-transform group-hover:-rotate-3"
            aria-hidden="true"
          >
            W
          </span>
          <span className="hidden text-lg font-black tracking-tight min-[360px]:inline sm:text-xl">
            Word Builder
          </span>
        </Link>

        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex min-h-11 items-center gap-1.5 rounded-xl px-2.5 text-sm font-bold text-slate-600 outline-none transition hover:bg-sky-50 hover:text-sky-700 focus-visible:ring-4 focus-visible:ring-sky-100 sm:px-4 sm:text-base"
                >
                  <span aria-hidden="true">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
