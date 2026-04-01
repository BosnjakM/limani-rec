"use client";

import Image from "next/image";
import { SITE } from "@/lib/site";
import { ASSETS } from "@/lib/assets";

type Variant = "nav" | "footer";

const config: Record<
  Variant,
  { width: number; height: number; className: string }
> = {
  nav: {
    width: 220,
    height: 56,
    className:
      "h-10 w-auto max-h-10 sm:h-11 sm:max-h-11 max-w-[min(200px,52vw)] object-contain object-left",
  },
  footer: {
    width: 200,
    height: 56,
    className: "h-9 w-auto max-w-[180px] object-contain object-left",
  },
};

type Props = {
  variant: Variant;
  className?: string;
  priority?: boolean;
};

/**
 * Logo immer mit object-contain — kein quadratisches Cover,
 * damit Wortmarke/Claim lesbar bleibt.
 */
export function BrandLogo({ variant, className = "", priority }: Props) {
  const c = config[variant];
  return (
    <Image
      src={ASSETS.logo}
      alt={SITE.name}
      width={c.width}
      height={c.height}
      className={`${c.className} ${className}`}
      priority={priority}
    />
  );
}
