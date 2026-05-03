import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="section-dark pt-16 pb-8" style={{ borderTop: "1px solid rgba(74,222,128,0.1)" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo-transparent.png"
                alt="Green Bin Clean logo"
                className="w-12 h-12 object-contain"
              />
              <div>
                <div className="text-white text-xl font-bold" style={{ fontFamily: "Syne, sans-serif" }}>
                  Green Bin <span className="text-gradient-green">Clean</span>
                </div>
                <div className="text-sm" style={{ color: "#4ade80" }}>Houston, TX</div>
              </div>
            </div>
            <p className="mb-6 text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.6)", maxWidth: "340px" }}>
              Eco-friendly trash bin cleaning for Houston homes and businesses. We clean, sanitize, and deodorize — so you don't have to.
            </p>
            <div className="flex gap-3">
              {["f", "in", "tw", "ig"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold transition-all duration-300"
                  style={{
                    background: "rgba(74,222,128,0.1)",
                    color: "#4ade80",
                    border: "1px solid rgba(74,222,128,0.2)",
                    fontFamily: "Syne, sans-serif",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "#16a34a";
                    (e.currentTarget as HTMLElement).style.color = "white";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(74,222,128,0.1)";
                    (e.currentTarget as HTMLElement).style.color = "#4ade80";
                  }}
                >
                  {s.toUpperCase()}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4" style={{ fontFamily: "Syne, sans-serif" }}>Quick Links</h4>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "Services" },
                { href: "/about", label: "About Founder" },
                { href: "/structure", label: "Business Structure" },
                { href: "/plan", label: "Business Plan" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>
                    <span
                      className="text-sm cursor-pointer transition-colors duration-200"
                      style={{ color: "rgba(255,255,255,0.6)" }}
                      onMouseEnter={(e) => (e.target as HTMLElement).style.color = "#4ade80"}
                      onMouseLeave={(e) => (e.target as HTMLElement).style.color = "rgba(255,255,255,0.6)"}
                    >
                      {l.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-4" style={{ fontFamily: "Syne, sans-serif" }}>Contact Us</h4>
            <ul className="space-y-3">
              {[
                { icon: "📍", text: "Houston, Texas" },
                { icon: "📞", text: "(713) 555-0198" },
                { icon: "✉️", text: "hello@greenbinclean.com" },
                { icon: "🕗", text: "Mon–Sat, 7AM–6PM" },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
                  <span>{item.icon}</span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 text-xs"
          style={{ borderTop: "1px solid rgba(74,222,128,0.1)", color: "rgba(255,255,255,0.4)" }}
        >
          <span>© 2025 Green Bin Clean. All rights reserved. Houston, TX.</span>
          <div className="flex items-center gap-2">
            <span
              className="px-2 py-0.5 rounded text-xs"
              style={{ background: "rgba(74,222,128,0.15)", color: "#4ade80", fontFamily: "JetBrains Mono, monospace" }}
            >
              Eco-Certified
            </span>
            <span>Privacy Policy · Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
