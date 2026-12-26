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
        src="/images/kinesisiq/waterfront.webp"
        alt=""
        fill
        priority
        unoptimized
      />
    </div>
  );
}
