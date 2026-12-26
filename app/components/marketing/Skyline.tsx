"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function Skyline() {
  const scene = useRef<HTMLDivElement>(null);
  // Measure the stationary frame so moving the artwork cannot change its scroll progress.
  const { scrollYProgress } = useScroll({
    target: scene,
    offset: ["start 80px", "end 80px"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  return (
    <div ref={scene} className="kiq-scene" aria-hidden="true">
      <motion.div className="kiq-sky" style={{ y }}>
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
