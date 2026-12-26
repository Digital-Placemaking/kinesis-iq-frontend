import Image from "next/image";
import Link from "next/link";

export const navigation = [
  ["Platform", "/#platform"],
  ["How It Works", "/how-it-works"],
  ["Applications", "/how-it-works#applications"],
  ["Demo", "/demo/reporting"],
  ["About", "/about-us"],
  ["Contact", "/contact"],
];

export function Brand() {
  return (
    <Link className="kiq-brand" href="/" aria-label="KinesisIQ Inc. home">
      <Image src="/images/kinesisiq/mark.png" width={48} height={48} alt="" />
      <span>
        KinesisIQ <small>Inc.</small>
      </span>
    </Link>
  );
}
