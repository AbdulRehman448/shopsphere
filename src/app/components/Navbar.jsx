
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { name: "Home", href: "/" },
    { name: "All Products", href: "/#products" },
    { name: "Add Product", href: "/add" },
  ];

  return (
    <header className="site-header">
      <nav className="navbar container">

        <Link
          href="/"
          className="brand"
          onClick={() => setMenuOpen(false)}
          aria-label="ShopSphere home"
        >
          <Image
            src="/shopsphere-logo.png"
            alt=""
            className="brand-logo"
            width={2172}
            height={724}
            sizes="(max-width: 480px) 42vw, 200px"
            priority
          />
        </Link>

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? "menu-active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {links.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : link.href === "/add"
                  ? pathname === "/add"
                  : false;

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`nav-link ${isActive ? "active" : ""}`}
                aria-current={isActive ? "page" : undefined}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        <Link href="/add" className="nav-cta">
          <span aria-hidden="true">+</span>
          Add Product
        </Link>

      </nav>
    </header>
  );
}
