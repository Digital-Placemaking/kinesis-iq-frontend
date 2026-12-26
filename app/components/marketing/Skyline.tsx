import Image from "next/image";

export function Skyline() {
  return (
    <div className="kiq-scene" aria-hidden="true">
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
    </div>
  );
}
