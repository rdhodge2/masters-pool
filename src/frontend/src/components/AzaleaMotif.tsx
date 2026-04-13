import { Link } from "@tanstack/react-router";

interface AzaleaMotifProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  opacity?: number;
}

export function AzaleaMotif({
  className = "",
  size = "md",
  opacity = 0.6,
}: AzaleaMotifProps) {
  const sizes = { sm: 60, md: 100, lg: 160 };
  const dim = sizes[size];

  return (
    <svg
      width={dim}
      height={dim}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ opacity }}
      aria-hidden="true"
    >
      {/* Central stamens — Masters Gold */}
      <circle cx="50" cy="50" r="6" fill="oklch(0.70 0.12 67)" />
      <circle cx="50" cy="50" r="3" fill="oklch(0.82 0.14 67)" />

      {/* Petals — soft azalea pink */}
      <ellipse
        cx="50"
        cy="28"
        rx="9"
        ry="16"
        fill="oklch(0.82 0.06 12 / 0.9)"
        stroke="oklch(0.75 0.08 12 / 0.4)"
        strokeWidth="0.5"
      />
      <ellipse
        cx="68"
        cy="36"
        rx="9"
        ry="16"
        fill="oklch(0.79 0.07 355 / 0.85)"
        stroke="oklch(0.72 0.08 355 / 0.4)"
        strokeWidth="0.5"
        transform="rotate(72 68 36)"
      />
      <ellipse
        cx="63"
        cy="68"
        rx="9"
        ry="16"
        fill="oklch(0.84 0.05 10 / 0.9)"
        stroke="oklch(0.77 0.07 10 / 0.4)"
        strokeWidth="0.5"
        transform="rotate(144 63 68)"
      />
      <ellipse
        cx="37"
        cy="68"
        rx="9"
        ry="16"
        fill="oklch(0.81 0.06 5 / 0.85)"
        stroke="oklch(0.74 0.07 5 / 0.4)"
        strokeWidth="0.5"
        transform="rotate(216 37 68)"
      />
      <ellipse
        cx="32"
        cy="36"
        rx="9"
        ry="16"
        fill="oklch(0.83 0.05 15 / 0.9)"
        stroke="oklch(0.76 0.07 15 / 0.4)"
        strokeWidth="0.5"
        transform="rotate(288 32 36)"
      />

      {/* Stamen details — gold */}
      <line
        x1="50"
        y1="50"
        x2="50"
        y2="37"
        stroke="oklch(0.70 0.12 67)"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <line
        x1="50"
        y1="50"
        x2="58"
        y2="41"
        stroke="oklch(0.70 0.12 67)"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <line
        x1="50"
        y1="50"
        x2="42"
        y2="41"
        stroke="oklch(0.70 0.12 67)"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="50" cy="36" r="1.5" fill="oklch(0.82 0.14 67)" />
      <circle cx="58" cy="40" r="1.5" fill="oklch(0.82 0.14 67)" />
      <circle cx="42" cy="40" r="1.5" fill="oklch(0.82 0.14 67)" />

      {/* Small leaf accents — Masters green */}
      <ellipse
        cx="22"
        cy="22"
        rx="5"
        ry="10"
        fill="oklch(0.38 0.12 155 / 0.7)"
        transform="rotate(-45 22 22)"
      />
      <ellipse
        cx="78"
        cy="22"
        rx="5"
        ry="10"
        fill="oklch(0.38 0.12 155 / 0.7)"
        transform="rotate(45 78 22)"
      />
    </svg>
  );
}

export function AzaleaCorner({
  className = "",
  flip = false,
}: { className?: string; flip?: boolean }) {
  return (
    <div
      className={`pointer-events-none select-none ${className}`}
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
      aria-hidden="true"
    >
      <div className="relative w-20 h-20">
        <AzaleaMotif
          size="sm"
          className="absolute top-0 left-0"
          opacity={0.5}
        />
        <AzaleaMotif
          size="sm"
          className="absolute top-4 left-8"
          opacity={0.35}
        />
      </div>
    </div>
  );
}

/**
 * Top-right azalea corner with a hidden admin bud.
 * Visually identical to AzaleaCorner flip — one tiny secondary bud
 * in the cluster is secretly a link to /admin. No visual distinction.
 */
export function AzaleaCornerWithAdminBud({
  className = "",
}: { className?: string }) {
  return (
    <div
      className={`pointer-events-none select-none ${className}`}
      style={{ transform: "scaleX(-1)" }}
      aria-hidden="true"
    >
      <div className="relative w-20 h-20">
        {/* Primary motif — purely decorative */}
        <AzaleaMotif
          size="sm"
          className="absolute top-0 left-0"
          opacity={0.5}
        />
        {/* Secondary overlapping motif — purely decorative */}
        <AzaleaMotif
          size="sm"
          className="absolute top-4 left-8"
          opacity={0.35}
        />
        {/*
          Hidden admin bud — a small petal-shaped SVG sitting inside the cluster.
          Visually: same pink/opacity as the surrounding azalea buds.
          Functionally: pointer-events-auto makes it the only clickable spot.
          No hover effect, no tooltip, aria-hidden keeps it invisible to screen readers.
        */}
        <AdminBud />
      </div>
    </div>
  );
}

/** A tiny flower bud shape that secretly links to /admin. */
function AdminBud() {
  return (
    <Link
      to="/admin"
      data-ocid="nav-admin"
      aria-hidden="true"
      tabIndex={-1}
      className="absolute top-1 left-10 pointer-events-auto focus-visible:outline-none"
      style={{ display: "block", width: 14, height: 14 }}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Small bud — matches secondary petal coloring exactly */}
        <ellipse
          cx="7"
          cy="4"
          rx="3"
          ry="5"
          fill="oklch(0.82 0.06 12 / 0.9)"
          stroke="oklch(0.75 0.08 12 / 0.4)"
          strokeWidth="0.5"
        />
        <ellipse
          cx="7"
          cy="4"
          rx="3"
          ry="5"
          fill="oklch(0.79 0.07 355 / 0.85)"
          stroke="oklch(0.72 0.08 355 / 0.4)"
          strokeWidth="0.5"
          transform="rotate(72 7 4)"
        />
        <circle cx="7" cy="7" r="2" fill="oklch(0.70 0.12 67)" />
        <circle cx="7" cy="7" r="1" fill="oklch(0.82 0.14 67)" />
      </svg>
    </Link>
  );
}
