"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Brand, navigation } from "./marketing/Brand";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="kiq kiq-header"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="kiq-wrap kiq-bar">
        {["/", "/how-it-works", "/about-us", "/contact"].includes(pathname) && (
          <a className="kiq-skip" href="#main">
            Skip to content
          </a>
        )}
        <Brand />
        <button
          className="kiq-menu"
          ref={toggle}
          aria-controls="kiq-nav"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="kiq-nav"
          className="kiq-nav"
          aria-label="Main"
          data-open={open}
        >
          {navigation.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={pathname === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact?interest=demo"
          className="kiq-button kiq-outline"
          onClick={() => setOpen(false)}
        >
          Request a Demo
        </Link>
      </div>
    </header>
  );
}
