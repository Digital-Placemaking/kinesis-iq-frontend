import Image from "next/image";
import Link from "next/link";

export const navigation = [
  ["Platform", "/#platform"],
  ["How It Works", "/how-it-works"],
  ["Applications", "/how-it-works#applications"],
  ["Demo", "/demo/business-sentiment"],
  ["About", "/about-us"],
  ["Contact", "/contact"],
];

export function Brand() {
  return (
    <Link className="kiq-brand" href="/" aria-label="KinesisIQ Inc. home">
      <Image src="/images/kinesisiq/kinesisiq-logo.png" width={48} height={48} alt="" />
      <span>
        KinesisIQ <small>Inc.</small>
      </span>
    </Link>
  );
}

export function HeroLogos() {
  return (
    <svg
      className="kiq-hero-logos"
      viewBox="0 0 378 62"
      role="img"
      aria-label="KinesisIQ and Aporia"
    >
      <defs>
        {/* Frame the lettering inside the circular KinesisIQ artwork. */}
        <clipPath id="kiq-lettering">
          <rect width="200" height="62" />
        </clipPath>
        {/* Make the white paper in the handout transparent while retaining both ink colours. */}
        <filter id="aporia-ink" colorInterpolationFilters="sRGB">
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -1.2 0 -1.2 2.3 0" />
        </filter>
      </defs>
      <image
        href="/images/kinesisiq/kinesisiq-hero-logo.webp"
        x="-23"
        y="-95"
        width="246"
        height="246"
        clipPath="url(#kiq-lettering)"
        style={{ mixBlendMode: "screen" }}
      />
      <path d="M210 28h18m-9-9v18" stroke="currentColor" strokeWidth="1.6" />
      <image
        href="/images/kinesisiq/aporia-logo.webp"
        x="221"
        y="-2"
        width="176"
        height="65.5"
        filter="url(#aporia-ink)"
      />
    </svg>
  );
}
