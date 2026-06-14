import { Hero } from "@/components/Hero";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BackgroundField } from "@/components/BackgroundField";

export default function Home() {
  return (
    <main
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ backgroundColor: "var(--bg)", color: "var(--fg)" }}
    >
      <BackgroundField />

      {/* Nav */}
      <nav
        className="relative z-10 flex items-center justify-between px-6 py-5 md:px-10"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <span
          className="text-base font-semibold tracking-tight select-none"
          style={{ fontFamily: "var(--font-outfit), Outfit, sans-serif", letterSpacing: "-0.02em" }}
        >
          crumb<span style={{ color: "var(--orange)" }}>.</span>
        </span>
        <ThemeToggle />
      </nav>

      {/* Hero — animated client component */}
      <Hero />

      {/* Footer */}
      <footer
        className="relative z-10 flex items-center justify-between px-6 py-4 md:px-10 text-xs"
        style={{
          color: "var(--fg-subtle)",
          borderTop: "1px solid var(--border)",
        }}
      >
        <span>© 2026 Crumb</span>
        <a
          href="https://x.com/crumb_hq"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-opacity hover:opacity-100"
          style={{ color: "var(--fg-subtle)" }}
        >
          @crumb_hq
        </a>
      </footer>
    </main>
  );
}
