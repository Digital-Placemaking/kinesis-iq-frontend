import Link from "next/link";
import { Brand, navigation } from "./marketing/Brand";

export default function Footer() {
  return (
    <footer className="kiq kiq-footer">
      <div className="kiq-wrap">
        <div className="kiq-footer-row">
          <Brand />
          <nav aria-label="Footer">
            {navigation.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="kiq-footer-row">
          <span>
            © {new Date().getFullYear()} KinesisIQ Inc. All rights reserved.
          </span>
          <Link href="/admin/login">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
