"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { SearchModal } from "@/components/search-modal";
import { Search, User } from "lucide-react";
import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";

export function Navbar() {
  const { data: session, status } = useSession();
  const [searchOpen, setSearchOpen] = useState(false);

  // CMD/CTRL + K to open search
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex h-24 items-center justify-between">
            <div className="flex items-center">
              <Link href="/" className="flex items-center gap-4 hover:opacity-80 transition-opacity">
                <div className="h-10 w-1 bg-deep-blue dark:bg-gold-accent rounded-full hidden sm:block" />
                <div className="flex flex-col">
                  <span className="text-2xl md:text-3xl font-black text-foreground tracking-tight leading-none uppercase">Bukhaari</span>
                  <span className="text-[10px] font-bold text-muted-foreground tracking-[0.3em] uppercase leading-none mt-1.5">Rugta Aqoonta</span>
                </div>
              </Link>
            </div>

            {/* Navigation Links */}
            <nav className="hidden md:flex items-center gap-5 lg:gap-8">
              {[
                { name: "HOY", href: "/" },
                { name: "MAQAALO", href: "/articles" },
                { name: "Ku Saabsan", href: "/about" },
                { name: "NAGALA SOO XIRIIR", href: "/contact" }
              ].map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Search & Actions */}
            <div className="flex items-center gap-4 sm:gap-6">
              <button
                aria-label="Raadi"
                onClick={() => setSearchOpen(true)}
                className="group flex items-center gap-2 hover:opacity-75 transition-opacity pt-1 hidden sm:flex"
              >
                <Search className="w-5 h-5 text-foreground stroke-[1.5]" />
              </button>

              <ThemeToggle />

              {status === "loading" ? (
                <div className="w-20 h-9 rounded-full bg-muted animate-pulse" />
              ) : status === "authenticated" ? (
                <Link href="/admin" className="flex items-center gap-2 bg-deep-blue text-white dark:bg-gold-accent dark:text-black px-4 py-2 rounded-full text-xs font-bold transition-all hover:scale-105 shadow-md">
                  <User className="h-3.5 w-3.5" />
                  ADMIN
                </Link>
              ) : (
                <Link href="/login" className="text-xs font-bold tracking-widest uppercase text-foreground border border-border px-5 py-2.5 rounded-full hover:bg-muted transition-all shadow-sm">
                  Soo Gal
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
