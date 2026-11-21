// Avenlume "Shield A" mark. variant="dark" is for dark backgrounds.
export default function LogoMark({
  size = 34,
  variant = "dark",
}: {
  size?: number;
  variant?: "dark" | "light";
}) {
  const stroke = variant === "dark" ? "#FFFFFF" : "#0B1324";
  const dot = variant === "dark" ? "#F5B83D" : "#E0A21F";
  const sw = size < 30 ? 5 : 4.5;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path
        d="M32 5 L54 13 V31 C54 45.5 44.5 54.5 32 59 C19.5 54.5 10 45.5 10 31 V13 Z"
        stroke={stroke}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <path
        d="M22 47 L32 21 L42 47"
        stroke={stroke}
        strokeWidth={sw}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="39" r="3.8" fill={dot} />
    </svg>
  );
}
