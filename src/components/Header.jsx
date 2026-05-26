import { useState } from "react";
import Logo from "./Logo";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Jobs", href: "#jobs" },
  { label: "News", href: "#news" },
  { label: "Contacts", href: "#contacts" },
];

function SocialIcon({ children }) {
  return (
    <a
      href="#"
      className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-orange"
      aria-label="Social link"
    >
      {children}
    </a>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-navy text-sm text-white/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 lg:px-8">
          <div className="flex flex-wrap items-center gap-4">
            <a href="tel:+15551234567" className="flex items-center gap-2 hover:text-orange">
              <svg className="h-4 w-4 text-orange" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              +1 (555) 123-4567
            </a>
            <a href="mailto:info@caravanchain.com" className="flex items-center gap-2 hover:text-orange">
              <svg className="h-4 w-4 text-orange" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              info@caravanchain.com
            </a>
          </div>
          <div className="flex items-center gap-2">
            <SocialIcon>
              <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 4.557a9.93 9.93 0 01-2.828.775 4.932 4.932 0 001.652-2.715 9.864 9.864 0 01-3.127 1.195 4.916 4.916 0 00-3.594-1.555c-2.702 0-4.892 2.19-4.892 4.892 0 .384.044.757.127 1.115C7.691 8.094 4.066 6.13 1.64 3.161c-.337.578-.53 1.25-.53 1.962 0 1.355.689 2.548 1.737 3.248-.642-.02-1.245-.197-1.773-.49v.049c0 1.893 1.347 3.474 3.135 3.834-.328.089-.674.137-1.03.137-.252 0-.497-.025-.735-.07.497 1.554 1.938 2.686 3.647 2.718-1.335 1.047-3.015 1.67-4.843 1.67-.315 0-.625-.018-.93-.053 1.725 1.106 3.773 1.752 5.977 1.752 7.173 0 11.1-5.942 11.1-11.099 0-.17-.004-.339-.011-.505A7.956 7.956 0 0024 4.557z" />
              </svg>
            </SocialIcon>
            <SocialIcon>
              <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.333v21.333C0 23.403.597 24 1.325 24H12.82v-9.294H9.692v-3.622h3.127V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.403 24 24 23.403 24 22.675V1.333C24 .597 23.403 0 22.675 0z" />
              </svg>
            </SocialIcon>
            <SocialIcon>
              <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 114.126 0 2.063 2.063 0 01-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </SocialIcon>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="border-b border-gray-100 bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
          <a href="#home">
            <Logo />
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-gray-600 transition hover:text-orange"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#callback"
            className="hidden rounded bg-orange px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-dark lg:inline-block"
          >
            Request a call
          </a>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded p-2 text-navy lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-gray-100 bg-white px-4 py-4 lg:hidden">
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="block py-1 text-sm font-medium text-gray-700 hover:text-orange"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#callback"
                  className="mt-2 inline-block rounded bg-orange px-5 py-2.5 text-sm font-semibold text-white"
                  onClick={() => setMenuOpen(false)}
                >
                  Request a call
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
