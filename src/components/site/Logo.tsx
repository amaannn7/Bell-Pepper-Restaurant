import Image from "next/image";
import Link from "next/link";
import { href, type Locale } from "@/i18n/config";
import { brand } from "@/content/brand";

/**
 * The official Bell Pepper logo lockup (Arabic name, "Bell Pepper" script, "RESTAURANT"), transparent,
 * drawn for dark grounds: every place it appears (hero header, floating bar, menu panel, footer,
 * admin) is dark. Never mirrored in Arabic. `tone` and `stacked` are accepted for API parity with
 * the shared design system; the lockup already contains both names.
 */
export function Logo({
  locale,
  className = "",
  size = "md",
  priority = false,
}: {
  locale: Locale;
  className?: string;
  size?: "sm" | "md" | "lg";
  tone?: "light" | "dark";
  stacked?: boolean;
  priority?: boolean;
}) {
  const h = size === "lg" ? 72 : size === "sm" ? 42 : 58;
  const w = Math.round((h * brand.logo.width) / brand.logo.height);
  return (
    <Link
      href={href(locale)}
      dir="ltr"
      className={`inline-flex min-h-11 items-center ${className}`}
      aria-label={locale === "ar" ? "مطعم أبراج المدينة لتقديم الوجبات (Bell Pepper)، الصفحة الرئيسية" : "Bell Pepper Restaurant, home"}
    >
      <Image src={brand.logo.src} alt="" width={w} height={h} preload={priority} className="max-w-none shrink-0" style={{ width: w, height: h }} />
    </Link>
  );
}
