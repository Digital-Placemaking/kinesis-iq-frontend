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
          <a href="https://app.kinesisiq.ca/">Workspace access</a>
          <Link href="/admin/login">Admin sign-in</Link>
        </div>
      </div>
    </footer>
  );
}
