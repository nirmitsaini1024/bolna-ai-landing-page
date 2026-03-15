"use client";

import { useState } from "react";
import Link from "next/link";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="sticky top-0 z-50 bg-blur bg-black/30 backdrop-blur-md">
      <header className="w-full border-0">
        <nav className="relative w-full font-mono">
          <div className="px-6 lg:px-8 w-full">
            <div className="mx-auto max-w-2xl lg:max-w-[1400px] xl:max-w-[1600px]">
              <div className="flex h-16 items-center justify-between">
                {/* Logo */}
                <div className="flex items-center">
                  <Link href="/" className="flex items-center">
                    <img
                      src="https://www.bolna.ai/logos/logo-white.svg"
                      alt="Bolna Voice AI logo"
                      className="h-10 h-16 w-auto"
                    />
                  </Link>
                </div>

                {/* Medium screens navigation (md:flex lg:hidden) */}
                <div className="hidden md:flex lg:hidden md:items-center md:space-x-3">
                  <Link
                    href="/pricing"
                    className="transition-colors duration-200 text-xs font-medium whitespace-nowrap text-white hover:text-blue-300"
                  >
                    Pricing
                  </Link>
                  <Link
                    href="/bolna-pilots"
                    className="transition-colors duration-200 text-xs font-medium whitespace-nowrap text-white hover:text-blue-300"
                  >
                    Pilots
                  </Link>
                  <Link
                    href="/newsroom"
                    className="transition-colors duration-200 text-xs font-medium whitespace-nowrap text-white hover:text-blue-300"
                  >
                    News
                  </Link>
                  <a
                    href="https://www.bolna.ai/docs"
                    className="transition-colors duration-200 text-xs font-medium whitespace-nowrap text-white hover:text-blue-300 flex items-center gap-1"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Documentation
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                      className="h-3 w-3"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.22 14.78a.75.75 0 0 0 1.06 0l7.22-7.22v5.69a.75.75 0 0 0 1.5 0v-7.5a.75.75 0 0 0-.75-.75h-7.5a.75.75 0 0 0 0 1.5h5.69l-7.22 7.22a.75.75 0 0 0 0 1.06Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </a>
                </div>

                {/* Large screens navigation */}
                <div className="hidden lg:flex lg:items-center lg:space-x-6 xl:space-x-8">
                  <Link
                    href="/#how-it-works"
                    className="transition-colors duration-200 text-sm font-medium whitespace-nowrap text-white hover:text-blue-300"
                  >
                    How it Works
                  </Link>
                  <Link
                    href="/#features"
                    className="transition-colors duration-200 text-sm font-medium whitespace-nowrap text-white hover:text-blue-300"
                  >
                    Features
                  </Link>
                  <Link
                    href="/#use-cases"
                    className="transition-colors duration-200 text-sm font-medium whitespace-nowrap text-white hover:text-blue-300"
                  >
                    Case Studies
                  </Link>
                  <Link
                    href="/pricing"
                    className="transition-colors duration-200 text-sm font-medium whitespace-nowrap text-white hover:text-blue-300"
                  >
                    Pricing
                  </Link>
                  <Link
                    href="/bolna-pilots"
                    className="transition-colors duration-200 text-sm font-medium whitespace-nowrap text-white hover:text-blue-300"
                  >
                    Pilots
                  </Link>
                  <Link
                    href="/newsroom"
                    className="transition-colors duration-200 text-sm font-medium whitespace-nowrap text-white hover:text-blue-300"
                  >
                    News
                  </Link>
                  <a
                    href="https://www.bolna.ai/docs"
                    className="transition-colors duration-200 text-sm font-medium whitespace-nowrap text-white hover:text-blue-300 flex items-center gap-1"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Documentation
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                      className="h-3 w-3"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.22 14.78a.75.75 0 0 0 1.06 0l7.22-7.22v5.69a.75.75 0 0 0 1.5 0v-7.5a.75.75 0 0 0-.75-.75h-7.5a.75.75 0 0 0 0 1.5h5.69l-7.22 7.22a.75.75 0 0 0 0 1.06Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </a>
                  <a
                    href="https://jobs.gem.com/bolna"
                    className="transition-colors duration-200 text-sm font-medium whitespace-nowrap text-white hover:text-blue-300 flex items-center gap-1"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Careers
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                      className="h-3 w-3"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.22 14.78a.75.75 0 0 0 1.06 0l7.22-7.22v5.69a.75.75 0 0 0 1.5 0v-7.5a.75.75 0 0 0-.75-.75h-7.5a.75.75 0 0 0 0 1.5h5.69l-7.22 7.22a.75.75 0 0 0 0 1.06Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </a>
                </div>

                {/* CTA buttons (hidden on mobile) */}
                <div className="hidden lg:flex lg:items-center lg:space-x-4 xl:space-x-6 mr-4">
                  <a
                    href="https://platform.bolna.ai/login"
                    className="bg-[#28272C] px-3 py-1.5 lg:px-3 lg:py-1.5 xl:px-4 xl:py-2 border border-[#3C3C40] text-white hover:text-blue-300 transition-colors duration-200 text-sm font-medium"
                  >
                    Login
                  </a>
                  <button
                    className="bg-primary/70 px-3 py-1.5 lg:px-3 lg:py-1.5 xl:px-4 xl:py-2 text-sm border border-primary/70 text-white shadow-sm hover:bg-primary/70 transition-colors duration-200 font-medium whitespace-nowrap"
                    data-testid="tf-v1-slider"
                  >
                    Book a Demo
                  </button>
                </div>

                {/* Mobile menu button */}
                <div className="flex lg:hidden">
                  <button
                    type="button"
                    className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  >
                    <span className="sr-only">Open main menu</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      aria-hidden="true"
                      className="h-6 w-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-black/95 backdrop-blur-md border-t border-white/10">
          <div className="px-6 py-4 space-y-4">
            <Link
              href="/#how-it-works"
              className="block text-sm font-medium text-white hover:text-blue-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              How it Works
            </Link>
            <Link
              href="/#features"
              className="block text-sm font-medium text-white hover:text-blue-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Features
            </Link>
            <Link
              href="/#use-cases"
              className="block text-sm font-medium text-white hover:text-blue-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Case Studies
            </Link>
            <Link
              href="/pricing"
              className="block text-sm font-medium text-white hover:text-blue-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Pricing
            </Link>
            <Link
              href="/bolna-pilots"
              className="block text-sm font-medium text-white hover:text-blue-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Pilots
            </Link>
            <Link
              href="/newsroom"
              className="block text-sm font-medium text-white hover:text-blue-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              News
            </Link>
            <a
              href="https://www.bolna.ai/docs"
              className="block text-sm font-medium text-white hover:text-blue-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              Documentation
            </a>
            <a
              href="https://jobs.gem.com/bolna"
              className="block text-sm font-medium text-white hover:text-blue-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              Careers
            </a>
            <div className="pt-4 space-y-3 border-t border-white/10">
              <a
                href="https://platform.bolna.ai/login"
                className="block text-center bg-[#28272C] px-4 py-2 border border-[#3C3C40] text-white hover:text-blue-300 transition-colors duration-200 text-sm font-medium"
              >
                Login
              </a>
              <button className="block w-full bg-primary/70 px-4 py-2 text-sm border border-primary/70 text-black shadow-sm hover:bg-primary/70 transition-colors duration-200 font-medium">
                Book a Demo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
