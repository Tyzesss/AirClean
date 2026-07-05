import { SITE_NAME, LOGO_URL } from "@/lib/site";

type SiteLogoProps = {
  className?: string;
  onClick?: () => void;
};

export function SiteLogo({ className = "", onClick }: SiteLogoProps) {
  if (LOGO_URL) {
    return (
      <img
        src={LOGO_URL}
        alt={SITE_NAME}
        width={160}
        height={48}
        className={`h-10 w-auto max-w-[11rem] object-contain object-left md:h-11 md:max-w-[12rem] ${className}`}
        decoding="async"
      />
    );
  }

  return (
    <span className={`text-lg font-bold tracking-tight text-foreground ${className}`}>
      {SITE_NAME}
    </span>
  );
}
