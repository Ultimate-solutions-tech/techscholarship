import { cn } from '../utils/cn';

interface LogoProps {
  className?: string;
  /** Fill color for the logo mark. Defaults to brand blue. */
  color?: string;
}

/**
 * Adspire Digital brand mark.
 * A stylised "A" silhouette with an upward arrow carved into the negative space,
 * rendered as a single scalable SVG using an even-odd fill rule so the arrow
 * is genuinely transparent and works on any background.
 */
export default function Logo({ className, color = '#2563EB' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('block', className)}
      role="img"
      aria-label="Adspire Digital logo"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M50 4 L97 96 L59 96 L59 62 L73 62 L50 32 L27 62 L41 62 L41 96 L3 96 Z"
        fill={color}
      />
    </svg>
  );
}
