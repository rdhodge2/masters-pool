interface ScoreDisplayProps {
  score: number;
  className?: string;
  showPlus?: boolean;
  asBadge?: boolean;
}

export function ScoreDisplay({
  score,
  className = "",
  showPlus = true,
  asBadge = false,
}: ScoreDisplayProps) {
  const colorClass =
    score < 0
      ? "text-score-under"
      : score === 0
        ? "text-score-even"
        : "text-score-over";

  const label =
    score === 0
      ? "E"
      : score < 0
        ? String(score)
        : showPlus
          ? `+${score}`
          : String(score);

  if (asBadge) {
    const badgeClass =
      score < 0
        ? "score-badge-under"
        : score === 0
          ? "score-badge-even"
          : "score-badge-over";
    return (
      <span
        className={`inline-block px-2 py-0.5 rounded-full text-xs font-bold ${badgeClass} ${className}`}
      >
        {label}
      </span>
    );
  }

  return (
    <span className={`font-bold ${colorClass} ${className}`}>{label}</span>
  );
}
