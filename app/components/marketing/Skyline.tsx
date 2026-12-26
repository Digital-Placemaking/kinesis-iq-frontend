"use client";

import Image from "next/image";
import Link from "next/link";
import { Crosshair, Mouse, Pause, Play } from "lucide-react";
import { useState } from "react";

export function Skyline() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="kiq-scene" data-paused={paused}>
      <div className="kiq-sky">
        <Image
          src="/images/kinesisiq/toronto.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          unoptimized
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1774 887"
          preserveAspectRatio="none"
        >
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
      </div>
      <div className="kiq-wrap kiq-instruments">
        <Link className="kiq-scroll" href="#platform">
          <Mouse size={18} /> Scroll to explore
        </Link>
        <div className="kiq-caption">
          <div className="kiq-signal">
            <strong>Emerging Patterns</strong>Turn signals into strategy
          </div>
          <Crosshair size={16} /> Toronto, ON{" "}
          <span>43.6532° N &nbsp; 79.3832° W</span>
          <button
            aria-label={paused ? "Play animation" : "Pause animation"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
        </div>
      </div>
    </div>
  );
}
