import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/structure", label: "Business" },
  { href: "/plan", label: "Our Plan" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location]);

  return (
    <nav
      className="navbar fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{ boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.5)" : "none" }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <div className="flex items-center gap-3 cursor-pointer group">
            <img
              src="/logo-transparent.png"
              alt="Green Bin Clean logo"
              className="w-10 h-10 object-contain transition-transform duration-300 group-hover:scale-110"
            />
            <div>
              <div className="text-white font-bold text-lg leading-tight" style={{ fontFamily: "Syne, sans-serif" }}>
                Green Bin <span className="text-gradient-green">Clean</span>
              </div>
              <div className="text-xs" style={{ color: "#4ade80", fontFamily: "DM Sans, sans-serif" }}>
                Houston, TX
              </div>
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span
                className="cursor-pointer transition-all duration-200 font-medium text-sm"
                style={{
                  fontFamily: "DM Sans, sans-serif",
                  color: location === link.href ? "#4ade80" : "rgba(255,255,255,0.75)",
                  borderBottom: location === link.href ? "2px solid #4ade80" : "2px solid transparent",
                  paddingBottom: "2px",
                }}
                onMouseEnter={(e) => { if (location !== link.href) (e.target as HTMLElement).style.color = "#fff"; }}
                onMouseLeave={(e) => { if (location !== link.href) (e.target as HTMLElement).style.color = "rgba(255,255,255,0.75)"; }}
              >
                {link.label}
              </span>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/#quote">
            <button className="btn-outline-white text-sm px-5 py-2">Get a Quote</button>
          </Link>
          <Link href="/#book">
            <button className="btn-glow text-sm px-5 py-2">Book Now</button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className="block w-6 h-0.5 transition-all" style={{ background: "#4ade80", transform: open ? "rotate(45deg) translateY(8px)" : "none" }} />
          <span className="block w-6 h-0.5 transition-all" style={{ background: "#4ade80", opacity: open ? 0 : 1 }} />
          <span className="block w-6 h-0.5 transition-all" style={{ background: "#4ade80", transform: open ? "rotate(-45deg) translateY(-8px)" : "none" }} />
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="mobile-menu md:hidden px-6 pb-6 pt-2 animate-slideDown">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <div
                className="py-3 border-b text-base font-medium cursor-pointer"
                style={{
                  borderColor: "rgba(74,222,128,0.1)",
                  color: location === link.href ? "#4ade80" : "rgba(255,255,255,0.8)",
                  fontFamily: "Syne, sans-serif",
                }}
              >
                {link.label}
              </div>
            </Link>
          ))}
          <div className="flex flex-col gap-3 mt-4">
            <button className="btn-outline-white w-full">Get a Quote</button>
            <button className="btn-glow w-full">Book Now</button>
          </div>
        </div>
      )}
    </nav>
  );
}
