"use client";

import { usePathname } from "next/navigation";

/**
 * Schlüssel pro Route. Kein Framer-Fade beim Start — der blendete die Seite
 * vor der Hydration aus und wirkte wie „nichts passiert“.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="flex flex-1 flex-col">
      {children}
    </div>
  );
}
