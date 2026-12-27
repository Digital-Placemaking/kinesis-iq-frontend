"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { mountWaterfront } from "./waterfront";

export function Skyline() {
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = scene.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dispose: (() => void) | undefined;
    function syncMotion() {
      dispose?.();
      dispose = reduced.matches ? undefined : mountWaterfront(element!);
    }
    syncMotion();
    reduced.addEventListener("change", syncMotion);
    return () => {
      reduced.removeEventListener("change", syncMotion);
      dispose?.();
    };
  }, []);

  return (
    <div ref={scene} className="kiq-scene" aria-hidden="true">
      <Image
        src="/images/kinesisiq/toronto-waterfront.webp"
        alt=""
        fill
        priority
        quality={85}
        sizes="(max-width: 520px) 173vw, (max-width: 740px) 158vw, (max-aspect-ratio: 4/5) 158vw, (min-aspect-ratio: 19/10) and (min-width: 1200px) 94vw, max(98vw, 162svh, 1220px)"
      />
    </div>
  );
}
