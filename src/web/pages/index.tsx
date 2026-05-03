import { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useScrollReveal } from "../hooks/useReveal";
import { Link } from "wouter";

/* ===================== WATER ANIMATION ===================== */
function WaterAnimation() {
  return (
    <div className="relative w-72 h-72 md:w-96 md:h-96 mx-auto">
      {/* Trash bin SVG */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 0 160 200" width="160" height="200" xmlns="http://www.w3.org/2000/svg">
          {/* Bin body */}
          <rect x="20" y="55" width="120" height="130" rx="8" fill="#0f2d18" stroke="#16a34a" strokeWidth="2"/>
          <rect x="20" y="55" width="120" height="130" rx="8" fill="url(#binGrad)" opacity="0.7"/>
          {/* Stripes */}
          <rect x="20" y="55" width="120" height="6" rx="2" fill="#16a34a" opacity="0.4"/>
          {/* Lid */}
          <rect x="12" y="42" width="136" height="18" rx="6" fill="#16a34a"/>
          {/* Handle */}
          <rect x="62" y="35" width="36" height="14" rx="4" fill="#14532d" stroke="#4ade80" strokeWidth="1.5"/>
          {/* Lines on bin */}
          <line x1="55" y1="70" x2="55" y2="175" stroke="#16a34a" strokeWidth="1.5" opacity="0.4"/>
          <line x1="105" y1="70" x2="105" y2="175" stroke="#16a34a" strokeWidth="1.5" opacity="0.4"/>
          {/* Shine */}
          <rect x="30" y="65" width="12" height="80" rx="6" fill="white" opacity="0.06"/>
          <defs>
            <linearGradient id="binGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#16a34a" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="#0a1f0f" stopOpacity="0"/>
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Pressure washer nozzle */}
      <div
        className="absolute animate-float"
        style={{ top: "5%", right: "5%", zIndex: 10 }}
      >
        <svg viewBox="0 0 60 100" width="50" height="80">
          <rect x="20" y="0" width="20" height="50" rx="4" fill="#14532d" stroke="#4ade80" strokeWidth="1.5"/>
          <rect x="10" y="50" width="40" height="12" rx="4" fill="#16a34a"/>
          <rect x="0" y="56" width="60" height="8" rx="4" fill="#14532d" stroke="#4ade80" strokeWidth="1"/>
          <rect x="25" y="62" width="10" height="30" rx="3" fill="#16a34a"/>
        </svg>
      </div>

      {/* Animated spray droplets */}
      {[...Array(14)].map((_, i) => (
        <div
          key={i}
          className="spray-dot"
          style={{
            top: `${20 + Math.random() * 40}%`,
            right: `${10 + Math.random() * 25}%`,
            "--sx": `${-20 - Math.random() * 60}px`,
            "--sy": `${10 + Math.random() * 40}px`,
            animationDelay: `${i * 0.15}s`,
            animationDuration: `${1.2 + Math.random() * 0.8}s`,
            width: `${3 + Math.random() * 4}px`,
            height: `${3 + Math.random() * 4}px`,
            opacity: 0.7 + Math.random() * 0.3,
          } as React.CSSProperties}
        />
      ))}

      {/* Water drops falling */}
      {[...Array(6)].map((_, i) => (
        <div
          key={`drop-${i}`}
          className="water-drop"
          style={{
            left: `${30 + i * 10}%`,
            top: "40%",
            animationDelay: `${i * 0.35}s`,
            animationDuration: `${1.5 + i * 0.1}s`,
          }}
        />
      ))}

      {/* Ripple rings at bottom */}
      <div style={{ position: "absolute", bottom: "5%", left: "50%", transform: "translateX(-50%)" }}>
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="ripple-ring"
            style={{
              width: `${60 + i * 30}px`,
              height: `${20 + i * 10}px`,
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              animationDelay: `${i * 0.8}s`,
            }}
          />
        ))}
      </div>

      {/* Glow under bin */}
      <div
        style={{
          position: "absolute",
          bottom: "8%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "140px",
          height: "30px",
          background: "radial-gradient(ellipse, rgba(74,222,128,0.4) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />
    </div>
  );
}

/* ===================== STAT COUNTER ===================== */
function StatCounter({ end, label, suffix = "" }: { end: number; label: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const step = end / 60;
        const timer = setInterval(() => {
          start += step;
          if (start >= end) { setCount(end); clearInterval(timer); }
          else setCount(Math.floor(start));
        }, 25);
      }
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [end]);

  return (
    <div ref={ref} className="text-center">
      <div className="stat-number">{count}{suffix}</div>
      <div className="text-sm mt-1" style={{ color: "rgba(255,255,255,0.6)", fontFamily: "DM Sans, sans-serif" }}>{label}</div>
    </div>
  );
}

/* ===================== HOME PAGE ===================== */
export default function Home() {
  useScrollReveal();

  return (
    <div style={{ background: "#fff" }}>
      <Navbar />

      {/* ===== HERO ===== */}
      <section className="hero-bg min-h-screen flex items-center pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <div className="flex items-center gap-3 mb-6 reveal">
                <img src="/logo-transparent.png" alt="Green Bin Clean" className="w-12 h-12 object-contain" />
                <span className="font-bold text-white text-lg" style={{ fontFamily: "Syne, sans-serif" }}>
                  Green Bin <span className="text-gradient-green">Clean</span>
                </span>
              </div>

              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm mb-6 reveal"
                style={{
                  background: "rgba(74,222,128,0.1)",
                  border: "1px solid rgba(74,222,128,0.3)",
                  color: "#4ade80",
                  fontFamily: "DM Sans, sans-serif",
                }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: "#4ade80", boxShadow: "0 0 8px #4ade80" }}
                />
                Now Serving All of Houston
              </div>

              <h1
                className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 reveal delay-100"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                Eco-Friendly{" "}
                <span className="text-gradient-green">Trash Bin</span>{" "}
                Cleaning in Houston
              </h1>

              <p className="text-lg mb-8 leading-relaxed reveal delay-200" style={{ color: "rgba(255,255,255,0.7)" }}>
                We clean, sanitize, and deodorize your bins so your home stays fresh and bacteria-free. Professional service. Eco-safe products. Unbeatable results.
              </p>

              <div className="flex flex-wrap gap-4 mb-10 reveal delay-300">
                <button className="btn-glow text-base px-8 py-4">Book Now</button>
                <button className="btn-outline-white text-base px-8 py-4">Get a Quote</button>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-6 reveal delay-400">
                {["🌿 Eco-Safe Products", "⚡ Same-Day Service", "✅ 100% Satisfaction"].map((b) => (
                  <div key={b} className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
                    {b}
                  </div>
                ))}
              </div>
            </div>

            {/* Right – Water Animation */}
            <div className="flex justify-center reveal-right">
              <div className="relative">
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: "radial-gradient(circle, rgba(74,222,128,0.15) 0%, transparent 70%)",
                    filter: "blur(30px)",
                  }}
                />
                <WaterAnimation />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="section-mid-dark py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCounter end={500} suffix="+" label="Bins Cleaned" />
            <StatCounter end={98} suffix="%" label="Satisfaction Rate" />
            <StatCounter end={100} suffix="%" label="Eco-Safe Products" />
            <StatCounter end={24} suffix="/7" label="Customer Support" />
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="section-dark py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold mb-3 reveal" style={{ color: "#4ade80", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.1em" }}>
              WHY GREEN BIN CLEAN
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white reveal delay-100" style={{ fontFamily: "Syne, sans-serif" }}>
              Why Choose <span className="text-gradient-green">Us?</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "🌿",
                title: "Eco-Friendly Solutions",
                desc: "We use 100% biodegradable, non-toxic cleaning agents that are safe for your family, pets, and the planet.",
                delay: "delay-100",
              },
              {
                icon: "💰",
                title: "Affordable Pricing",
                desc: "Starting at just $20/visit. Professional bin cleaning that fits every household budget.",
                delay: "delay-200",
              },
              {
                icon: "⚡",
                title: "Fast & Reliable",
                desc: "We show up on schedule, every time. Quick service that fits around your trash collection day.",
                delay: "delay-300",
              },
              {
                icon: "🦠",
                title: "Kills Odor & Bacteria",
                desc: "High-pressure hot water + eco sanitizer eliminates 99.9% of bacteria, mold, and foul odors.",
                delay: "delay-400",
              },
            ].map((item) => (
              <div key={item.title} className={`card-dark p-7 reveal ${item.delay}`}>
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-5"
                  style={{ background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.2)" }}
                >
                  {item.icon}
                </div>
                <h3 className="font-bold text-white text-lg mb-3" style={{ fontFamily: "Syne, sans-serif" }}>
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES PREVIEW ===== */}
      <section className="py-20" style={{ background: "#f0fdf4" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold mb-3 reveal" style={{ color: "#16a34a", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.1em" }}>
              OUR SERVICES
            </p>
            <h2 className="text-4xl md:text-5xl font-bold reveal delay-100" style={{ fontFamily: "Syne, sans-serif", color: "#0a1f0f" }}>
              Simple, Transparent <span style={{ color: "#16a34a" }}>Pricing</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { plan: "One-Time", price: "$25", period: "per visit", icon: "🗑️", features: ["Single deep clean", "Full sanitization", "Odor removal"], popular: false },
              { plan: "Weekly", price: "$20", period: "per visit", icon: "📅", features: ["Weekly cleaning", "Priority scheduling", "Ongoing freshness"], popular: true },
              { plan: "Monthly", price: "$30", period: "per visit", icon: "🗓️", features: ["Monthly service", "Full deodorize", "Bacteria elimination"], popular: false },
              { plan: "Commercial", price: "Custom", period: "pricing", icon: "🏢", features: ["Multi-bin service", "Business contracts", "Dedicated team"], popular: false },
            ].map((s) => (
              <div
                key={s.plan}
                className="relative rounded-2xl p-8 reveal transition-all duration-300"
                style={{
                  background: s.popular ? "linear-gradient(135deg, #16a34a, #14532d)" : "white",
                  border: s.popular ? "none" : "1px solid #e5e7eb",
                  boxShadow: s.popular ? "0 20px 50px rgba(22,163,74,0.3)" : "none",
                  transform: s.popular ? "scale(1.05)" : "scale(1)",
                }}
                onMouseEnter={(e) => { if (!s.popular) { (e.currentTarget as HTMLElement).style.transform = "translateY(-8px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 40px rgba(22,163,74,0.15)"; } }}
                onMouseLeave={(e) => { if (!s.popular) { (e.currentTarget as HTMLElement).style.transform = "none"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; } }}
              >
                {s.popular && (
                  <div
                    className="absolute -top-3 left-1/2 text-xs font-bold px-4 py-1 rounded-full"
                    style={{ transform: "translateX(-50%)", background: "#4ade80", color: "#0a1f0f", fontFamily: "Syne, sans-serif" }}
                  >
                    MOST POPULAR
                  </div>
                )}
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3
                  className="font-bold text-xl mb-2"
                  style={{ fontFamily: "Syne, sans-serif", color: s.popular ? "white" : "#0a1f0f" }}
                >
                  {s.plan}
                </h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold" style={{ fontFamily: "Syne, sans-serif", color: s.popular ? "#4ade80" : "#16a34a" }}>
                    {s.price}
                  </span>
                  <span className="text-sm ml-1" style={{ color: s.popular ? "rgba(255,255,255,0.6)" : "#6b7280" }}>
                    /{s.period}
                  </span>
                </div>
                <ul className="space-y-2 mb-8">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm" style={{ color: s.popular ? "rgba(255,255,255,0.8)" : "#374151" }}>
                      <span style={{ color: s.popular ? "#4ade80" : "#16a34a" }}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  className="w-full py-3 rounded-xl font-bold text-sm transition-all duration-300"
                  style={{
                    fontFamily: "Syne, sans-serif",
                    background: s.popular ? "rgba(255,255,255,0.2)" : "#16a34a",
                    color: "white",
                    border: s.popular ? "1px solid rgba(255,255,255,0.3)" : "none",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = s.popular ? "rgba(255,255,255,0.3)" : "#14532d"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = s.popular ? "rgba(255,255,255,0.2)" : "#16a34a"; }}
                >
                  {s.price === "Custom" ? "Contact Us" : "Book This Plan"}
                </button>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/services">
              <button className="btn-outline-green">View All Services →</button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== BEFORE / AFTER ===== */}
      <section className="section-dark py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold mb-3 reveal" style={{ color: "#4ade80", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.1em" }}>
              RESULTS SPEAK LOUDER
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white reveal delay-100" style={{ fontFamily: "Syne, sans-serif" }}>
              Before <span className="text-gradient-green">&</span> After
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Before */}
            <div className="reveal-left">
              <div
                className="rounded-2xl overflow-hidden"
                style={{ border: "1px solid rgba(239,68,68,0.3)" }}
              >
                <div
                  className="h-64 flex flex-col items-center justify-center gap-4"
                  style={{ background: "linear-gradient(135deg, #1c0a0a, #2d1a1a)" }}
                >
                  <div className="text-6xl">🗑️</div>
                  <div className="text-center">
                    <div className="font-bold text-red-400 text-lg mb-1" style={{ fontFamily: "Syne, sans-serif" }}>BEFORE</div>
                    <div className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>Dirty, smelly, bacteria-ridden</div>
                  </div>
                  <div className="flex gap-2 text-xs flex-wrap justify-center px-4">
                    {["🦠 Bacteria", "🤢 Odor", "🪲 Maggots", "🤮 Grime"].map(b => (
                      <span key={b} className="px-2 py-1 rounded" style={{ background: "rgba(239,68,68,0.15)", color: "#f87171" }}>{b}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* After */}
            <div className="reveal-right">
              <div
                className="rounded-2xl overflow-hidden"
                style={{ border: "1px solid rgba(74,222,128,0.3)" }}
              >
                <div
                  className="h-64 flex flex-col items-center justify-center gap-4"
                  style={{ background: "linear-gradient(135deg, #0a1f0f, #0f2d18)" }}
                >
                  <div className="text-6xl animate-float">✨</div>
                  <div className="text-center">
                    <div className="font-bold text-lg mb-1 text-gradient-green" style={{ fontFamily: "Syne, sans-serif" }}>AFTER</div>
                    <div className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>Spotless, fresh, sanitized</div>
                  </div>
                  <div className="flex gap-2 text-xs flex-wrap justify-center px-4">
                    {["💚 Clean", "🌿 Fresh", "✅ Sanitized", "😊 Odor-Free"].map(b => (
                      <span key={b} className="px-2 py-1 rounded" style={{ background: "rgba(74,222,128,0.15)", color: "#4ade80" }}>{b}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20" style={{ background: "#f9fafb" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold mb-3 reveal" style={{ color: "#16a34a", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.1em" }}>
              WHAT CUSTOMERS SAY
            </p>
            <h2 className="text-4xl md:text-5xl font-bold reveal delay-100" style={{ fontFamily: "Syne, sans-serif", color: "#0a1f0f" }}>
              Real <span style={{ color: "#16a34a" }}>Reviews</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Maria T.",
                location: "Katy, TX",
                rating: 5,
                text: "Green Bin Clean transformed my disgusting trash cans into something I'm not embarrassed about anymore. The odor is completely gone and they used eco-friendly products — love that!",
                avatar: "M",
                delay: "delay-100",
              },
              {
                name: "James R.",
                location: "Sugar Land, TX",
                rating: 5,
                text: "I signed up for the weekly plan and it's been amazing. They're always on time, super professional, and my bins have never smelled better. Worth every penny.",
                avatar: "J",
                delay: "delay-200",
              },
              {
                name: "Sandra L.",
                location: "The Woodlands, TX",
                rating: 5,
                text: "As a mom of three, keeping bins clean was a nightmare. This service is a game changer. Affordable, fast, and they actually care about the environment. Highly recommend!",
                avatar: "S",
                delay: "delay-300",
              },
            ].map((review) => (
              <div key={review.name} className={`card-light p-8 reveal ${review.delay}`}>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <span key={i} style={{ color: "#16a34a" }}>★</span>
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-6" style={{ color: "#374151", fontStyle: "italic" }}>
                  "{review.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm"
                    style={{ background: "linear-gradient(135deg, #16a34a, #4ade80)", fontFamily: "Syne, sans-serif" }}
                  >
                    {review.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-sm" style={{ color: "#0a1f0f", fontFamily: "Syne, sans-serif" }}>{review.name}</div>
                    <div className="text-xs" style={{ color: "#6b7280" }}>{review.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #16a34a, #14532d)" }}
      >
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, rgba(74,222,128,0.5) 0%, transparent 70%)", transform: "translate(30%, -30%)" }}
        />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 reveal" style={{ fontFamily: "Syne, sans-serif" }}>
            Ready for a <span style={{ color: "#4ade80" }}>Fresher Home?</span>
          </h2>
          <p className="text-lg mb-10 reveal delay-100" style={{ color: "rgba(255,255,255,0.85)" }}>
            Book your first bin cleaning today and experience the Green Bin Clean difference. Houston's most trusted eco-friendly bin service.
          </p>
          <div className="flex flex-wrap gap-4 justify-center reveal delay-200">
            <button
              className="px-10 py-4 rounded-xl font-bold text-lg transition-all duration-300"
              style={{
                background: "white",
                color: "#16a34a",
                fontFamily: "Syne, sans-serif",
                boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "none"; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(0,0,0,0.2)"; }}
            >
              Book Now →
            </button>
            <button className="btn-outline-white px-10 py-4 text-lg">Get a Free Quote</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
