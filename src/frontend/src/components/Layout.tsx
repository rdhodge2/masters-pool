import {
  AzaleaCorner,
  AzaleaCornerWithAdminBud,
} from "@/components/AzaleaMotif";
import { Navigation } from "@/components/Navigation";
import { useLeaderboard, useRefreshLeaderboard } from "@/hooks/useLeaderboard";
import { type ReactNode, useEffect } from "react";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  // Wire live leaderboard polling (60s refetch interval built into the hook)
  // The hook itself syncs loading state into the store
  useLeaderboard();

  // Trigger a fresh fetch immediately on mount — bypasses stale cache so the
  // first page load always gets up-to-date scores from masters.com.
  // If the actor isn't ready yet, useRefreshLeaderboard silently skips.
  const refresh = useRefreshLeaderboard();
  const refreshMutate = refresh.mutate;
  useEffect(() => {
    // Small delay to let the actor initialize before attempting refresh
    const t = setTimeout(() => refreshMutate(), 1_500);
    return () => clearTimeout(t);
  }, [refreshMutate]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header — Masters Green */}
      <header
        className="relative overflow-hidden"
        style={{ backgroundColor: "oklch(0.38 0.12 155)" }}
        data-ocid="site-header"
      >
        {/* Decorative shimmer overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-100 header-shimmer"
          aria-hidden="true"
        />

        {/* Azalea corners — decorative */}
        <AzaleaCorner className="absolute top-0 left-0 -translate-x-2 -translate-y-2 opacity-30" />
        <AzaleaCornerWithAdminBud className="absolute top-0 right-0 translate-x-2 -translate-y-2 opacity-30" />

        <div className="relative max-w-5xl mx-auto px-4 pt-7 pb-5 text-center">
          {/* Masters flag icon */}
          <div className="flex justify-center mb-3" aria-hidden="true">
            <svg
              width="32"
              height="32"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              <circle
                cx="14"
                cy="14"
                r="13"
                fill="oklch(0.38 0.12 155)"
                stroke="oklch(0.70 0.12 67)"
                strokeWidth="1.5"
              />
              <path
                d="M9 8 L9 20 M9 8 L19 11 L9 14"
                stroke="oklch(0.70 0.12 67)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          </div>

          <h1 className="font-display font-bold tracking-wide text-2xl sm:text-3xl text-[#C9A84C] uppercase leading-tight">
            Masters Pool
          </h1>
          <p
            className="font-display text-sm sm:text-base tracking-[0.2em] uppercase mt-0.5"
            style={{ color: "oklch(0.70 0.12 67 / 0.9)" }}
          >
            Live Leaderboard
          </p>

          {/* Gold divider */}
          <div className="gold-divider w-40 mx-auto my-3" />

          {/* Navigation */}
          <Navigation />
        </div>
      </header>

      {/* Main content — Ivory background */}
      <main className="flex-1 bg-background fade-in" data-ocid="main-content">
        <div className="max-w-5xl mx-auto px-4 py-6">{children}</div>
      </main>

      {/* Footer */}
      <footer
        className="border-t relative overflow-hidden"
        style={{
          backgroundColor: "oklch(0.38 0.12 155 / 0.06)",
          borderColor: "oklch(0.70 0.12 67 / 0.20)",
        }}
        data-ocid="site-footer"
      >
        <AzaleaCorner className="absolute bottom-0 left-0 -translate-x-2 translate-y-2 opacity-20 rotate-180" />
        <AzaleaCorner
          className="absolute bottom-0 right-0 translate-x-2 translate-y-2 opacity-20 rotate-180"
          flip
        />
        <div className="gold-divider" />
        <div className="relative max-w-5xl mx-auto px-4 py-4 text-center">
          <p className="text-xs text-muted-foreground font-body">
            © {new Date().getFullYear()}.{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-smooth underline underline-offset-2"
            >
              Built with love using caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
