"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "À propos", href: "/about" },
  ];

  const isActive = (href) => pathname === href;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          
          {/* LOGO */}
          <Link
            href="/"
            className="text-2xl font-semibold text-[#1E1B4B]"
          >
            NextVibe
          </Link>

          {/* NAV DESKTOP */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors font-medium ${
                  isActive(item.href)
                    ? "text-[#06B6D4]"
                    : "text-gray-500 hover:text-[#06B6D4]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              className="bg-[#06B6D4] hover:bg-[#06B6D4]/90 text-white px-6 py-2 rounded-xl font-medium transition"
            >
              Contact
            </Link>
          </div>

          {/* MENU MOBILE */}
          <button
            className="md:hidden p-2"
            onClick={() => {
              document
                .getElementById("mobile-menu")
                ?.classList.toggle("hidden");
            }}
          >
            <svg
              className="w-6 h-6 text-[#1E1B4B]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* MENU MOBILE */}
        <div id="mobile-menu" className="hidden md:hidden pb-4">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() =>
                  document
                    .getElementById("mobile-menu")
                    ?.classList.add("hidden")
                }
                className={`py-2 font-medium ${
                  isActive(item.href)
                    ? "text-[#06B6D4]"
                    : "text-gray-500 hover:text-[#06B6D4]"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/contact"
              className="mt-4 bg-[#06B6D4] text-white py-3 rounded-xl text-center font-medium"
            >
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
