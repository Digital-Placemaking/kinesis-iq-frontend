"use client";

import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

const drift = { stiffness: 95, damping: 22 };

export function Skyline() {
  const scene = useRef<HTMLDivElement>(null);
  // Measure the stationary frame so moving the artwork cannot change its scroll progress.
  const { scrollY, scrollYProgress } = useScroll({
    target: scene,
    offset: ["start 80px", "end 80px"],
  });
  // A little overscan keeps the edges covered throughout the pointer drift.
  const x = useSpring(0, drift);
  const tilt = useSpring(0, drift);
  const y = useTransform(() => `${scrollYProgress.get() * 40 + tilt.get()}%`);
  const scale = useTransform(scrollY, [0, 800], [1.045, 1.12]);

  useEffect(() => {
    const hero = scene.current?.closest<HTMLElement>(".kiq-hero");
    if (!hero) return;

    const enabled = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );

    function move(event: PointerEvent) {
      if (!enabled.matches || event.pointerType !== "mouse") return;
      const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
      const dx = (event.clientX - rect.left) / rect.width - 0.5;
      const dy = (event.clientY - rect.top) / rect.height - 0.5;
      x.set(-dx * Math.min(48, rect.width * 0.035));
      tilt.set(-dy * 3);
    }

    function centre() {
      x.set(0);
      tilt.set(0);
    }

    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", centre);
    enabled.addEventListener("change", centre);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", centre);
      enabled.removeEventListener("change", centre);
    };
  }, [x, tilt]);

  return (
    <div ref={scene} className="kiq-scene" aria-hidden="true">
      <motion.div className="kiq-sky" style={{ x, y, scale }}>
        <Image
          src="/images/kinesisiq/toronto.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          unoptimized
        />
        <svg viewBox="0 0 1774 887" preserveAspectRatio="none">
          <circle className="kiq-beacon" cx="1405" cy="92" r="5" />
          <path
            pathLength="100"
            d="M450 670 C930 610 1030 475 1190 480 S1450 322 1774 214"
          />
          <path
            pathLength="100"
            d="M720 900 C897 650 991 889 1190 673 S1590 693 1790 688"
          />
          <path
            pathLength="100"
            d="M747 598 C1100 602 985 442 1190 480 S1663 247 1774 122"
          />
        </svg>
      </motion.div>
    </div>
  );
}
