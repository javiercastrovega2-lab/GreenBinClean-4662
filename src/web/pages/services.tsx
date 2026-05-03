import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useScrollReveal } from "../hooks/useReveal";

const services = [
  {
    id: "one-time",
    icon: "🗑️",
    title: "One-Time Cleaning",
    price: "$25",
    period: "per visit",
    badge: "No Commitment",
    badgeColor: "#3b82f6",
    description:
      "Perfect for a one-off deep clean. We'll blast your bin with hot high-pressure water, scrub every surface, apply our eco-safe sanitizer, and deodorize completely.",
    features: [
      "High-pressure hot water wash",
      "Full interior & exterior scrub",
      "Eco-safe sanitizer application",
      "Complete odor elimination",
      "Bacteria removal (99.9%)",
      "No recurring commitment",
    ],
  },
  {
    id: "weekly",
    icon: "📅",
    title: "Weekly Cleaning",
    price: "$20",
    period: "per visit",
    badge: "Most Popular",
    badgeColor: "#16a34a",
    description:
      "Our most popular plan. Weekly service ensures your bins never get a chance to build up bacteria, mold, or odors. Stay fresh all year round.",
    features: [
      "Weekly scheduled cleaning",
      "Priority booking slot",
      "Ongoing odor prevention",
      "Bacteria elimination every visit",
      "Discounted per-visit rate",
      "Flexible cancellation",
    ],
    popular: true,
  },
  {
    id: "monthly",
    icon: "🗓️",
    title: "Monthly Cleaning",
    price: "$30",
    period: "per visit",
    badge: "Great Value",
    badgeColor: "#f59e0b",
    description:
      "Monthly deep cleaning for homeowners who want their bins professionally maintained without frequent visits. Great for smaller households.",
    features: [
      "Monthly scheduled service",
      "Full deep clean each visit",
      "Premium deodorizer treatment",
      "Lid and handle sanitization",
      "Rinse & dry finish",
      "Service reminder notifications",
    ],
  },
  {
    id: "commercial",
    icon: "🏢",
    title: "Commercial Cleaning",
    price: "Custom",
    period: "pricing",
    badge: "Enterprise",
    badgeColor: "#8b5cf6",
    description:
      "Tailored cleaning packages for businesses, restaurants, offices, and multi-unit properties. We handle high-volume bin cleaning with dedicated service.",
    features: [
      "Multiple bins per location",
      "Custom cleaning frequency",
      "Business contract available",
      "Dedicated service team",
      "Invoice & billing options",
      "Compliance-ready reporting",
    ],
  },
];

const process = [
  { step: "01", icon: "📞", title: "Book Online or Call", desc: "Choose your service and schedule a time that works for you. Takes less than 2 minutes." },
  { step: "02", icon: "🚚", title: "We Arrive On-Time", desc: "Our team arrives with all equipment ready — pressure washer, eco-safe supplies, everything." },
  { step: "03", icon: "🌊", title: "Deep Clean & Sanitize", desc: "High-pressure hot water blast, full scrub, sanitizer application, and deodorize treatment." },
  { step: "04", icon: "✨", title: "Fresh & Done", desc: "Your bin is returned spotless, odor-free, and bacteria-eliminated. You won't believe the difference." },
];

export default function Services() {
  useScrollReveal();

  return (
    <div>
      <Navbar />

      {/* Hero */}
      <section className="hero-bg pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm font-semibold mb-4" style={{ color: "#4ade80", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.1em" }}>
            WHAT WE OFFER
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6" style={{ fontFamily: "Syne, sans-serif" }}>
            Our <span className="text-gradient-green">Services</span>
          </h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.7)" }}>
            We deep clean, sanitize, and deodorize your trash bins using high-pressure equipment and eco-friendly solutions. Houston's best bin cleaning service.
          </p>
        </div>
      </section>

      {/* Service Cards */}
      <section className="section-dark py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, i) => (
              <div
                key={service.id}
                className={`card-dark p-8 reveal delay-${(i + 1) * 100} relative overflow-hidden`}
                style={service.popular ? { border: "1px solid rgba(74,222,128,0.5)", boxShadow: "0 10px 40px rgba(22,163,74,0.2)" } : {}}
              >
                {/* Background glow for popular */}
                {service.popular && (
                  <div
                    className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none"
                    style={{ background: "radial-gradient(circle, rgba(74,222,128,0.08) 0%, transparent 70%)", transform: "translate(30%, -30%)" }}
                  />
                )}

                <div className="flex items-start justify-between mb-6">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                    style={{ background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.2)" }}
                  >
                    {service.icon}
                  </div>
                  <span
                    className="px-3 py-1.5 rounded-full text-xs font-bold"
                    style={{
                      background: `${service.badgeColor}20`,
                      color: service.badgeColor,
                      border: `1px solid ${service.badgeColor}40`,
                      fontFamily: "Syne, sans-serif",
                    }}
                  >
                    {service.badge}
                  </span>
                </div>

                <h3 className="font-bold text-2xl text-white mb-2" style={{ fontFamily: "Syne, sans-serif" }}>
                  {service.title}
                </h3>

                <div className="mb-4">
                  <span
                    className="text-4xl font-bold"
                    style={{ fontFamily: "Syne, sans-serif", color: "#4ade80" }}
                  >
                    {service.price}
                  </span>
                  <span className="text-sm ml-2" style={{ color: "rgba(255,255,255,0.5)" }}>/{service.period}</span>
                </div>

                <p className="text-sm leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.65)" }}>
                  {service.description}
                </p>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-8">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>
                      <span
                        className="w-4 h-4 rounded-full flex items-center justify-center text-xs flex-shrink-0"
                        style={{ background: "#16a34a", color: "white" }}
                      >
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  className="btn-glow w-full py-3 text-sm"
                  style={{ background: service.popular ? "linear-gradient(135deg, #16a34a, #4ade80)" : "rgba(22,163,74,0.2)", boxShadow: "none" }}
                >
                  {service.price === "Custom" ? "Request Custom Quote →" : `Book ${service.title} →`}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20" style={{ background: "#f0fdf4" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold mb-3 reveal" style={{ color: "#16a34a", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.1em" }}>
              THE PROCESS
            </p>
            <h2 className="text-4xl md:text-5xl font-bold reveal delay-100" style={{ fontFamily: "Syne, sans-serif", color: "#0a1f0f" }}>
              How It <span style={{ color: "#16a34a" }}>Works</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {process.map((step, i) => (
              <div key={step.step} className={`text-center reveal delay-${(i + 1) * 100} relative`}>
                {i < process.length - 1 && (
                  <div
                    className="hidden md:block absolute top-10 left-1/2 w-full h-0.5"
                    style={{ background: "linear-gradient(90deg, #16a34a, transparent)", zIndex: 0 }}
                  />
                )}
                <div className="relative z-10">
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4"
                    style={{ background: "white", border: "2px solid #16a34a", boxShadow: "0 8px 20px rgba(22,163,74,0.15)" }}
                  >
                    {step.icon}
                  </div>
                  <div
                    className="text-xs font-bold mb-2"
                    style={{ color: "#16a34a", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.1em" }}
                  >
                    STEP {step.step}
                  </div>
                  <h4 className="font-bold text-base mb-2" style={{ fontFamily: "Syne, sans-serif", color: "#0a1f0f" }}>
                    {step.title}
                  </h4>
                  <p className="text-sm leading-relaxed" style={{ color: "#6b7280" }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment we use */}
      <section className="section-dark py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold mb-3 reveal" style={{ color: "#4ade80", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.1em" }}>
              OUR TOOLS
            </p>
            <h2 className="text-4xl font-bold text-white reveal delay-100" style={{ fontFamily: "Syne, sans-serif" }}>
              Professional <span className="text-gradient-green">Equipment</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: "💧", title: "High-Pressure Washer", desc: "Industrial-grade pressure washing for deep cleaning" },
              { icon: "🌿", title: "Eco-Safe Sanitizer", desc: "100% biodegradable, family & pet safe" },
              { icon: "🔥", title: "Hot Water System", desc: "Hot water kills bacteria on contact" },
              { icon: "💨", title: "Deodorizer Spray", desc: "Commercial-grade odor elimination" },
            ].map((item) => (
              <div key={item.title} className="card-dark p-6 text-center reveal">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4 mx-auto"
                  style={{ background: "rgba(74,222,128,0.1)" }}
                >
                  {item.icon}
                </div>
                <h4 className="font-bold text-white text-sm mb-2" style={{ fontFamily: "Syne, sans-serif" }}>{item.title}</h4>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.55)" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
