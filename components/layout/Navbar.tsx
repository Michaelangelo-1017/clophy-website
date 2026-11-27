"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import { BOOK_LINK, NAV_LINKS } from "@/data/navigation";
import { Logo } from "@/components/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { navbarDrop } from "@/lib/animations";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <motion.header
        variants={navbarDrop}
        initial="hidden"
        animate="visible"
        className="fixed inset-x-0 top-0 z-50 border-b border-border/80 bg-cream/95 backdrop-blur"
      >
        <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-8 px-5 sm:h-20 sm:px-6 lg:gap-12 lg:px-8">
          <Logo variant="dark" className="shrink-0" />

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  data-active={isActive ? "true" : undefined}
                  className="nav-link-underline text-xs font-semibold uppercase tracking-label text-navy/70 transition-colors hover:text-navy"
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto hidden lg:flex">
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <Link
                href={BOOK_LINK.href}
                className="inline-flex items-center rounded-full bg-amber px-5 py-2.5 text-xs font-semibold uppercase tracking-label text-ink transition-colors hover:bg-amber-600"
              >
                {BOOK_LINK.label}
              </Link>
            </motion.div>
          </div>

          <button
            type="button"
            className="ml-auto rounded-full p-2 text-navy transition hover:bg-navy/5 lg:hidden"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </motion.header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
