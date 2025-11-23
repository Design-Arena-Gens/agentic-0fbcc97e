import Image from "next/image";
import Link from "next/link";

export default function Page() {
  return (
    <>
      <header className="container nav">
        <Link href="#top" className="logo" aria-label="AquaFlow Pro home">
          <Image src="/logo.svg" alt="" width={28} height={28} />
          <span>AquaFlow Pro</span>
        </Link>
        <nav aria-label="Primary">
          <div className="footer-links">
            <a href="#features">Features</a>
            <a href="#specs">Specs</a>
            <a href="#testimonials">Reviews</a>
            <a href="#cta">Buy</a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container split">
            <div>
              <span className="pill">
                <span aria-hidden="true">??</span> New: Gen?3 magnetic drive
              </span>
              <h1>
                High?Efficiency Water Pump
                <br />
                Built for quiet, continuous flow
              </h1>
              <p className="subtle" style={{ maxWidth: 620 }}>
                From gardens to aquariums to home water systems, AquaFlow Pro
                delivers powerful performance with whisper?quiet operation and
                up to 45% energy savings.
              </p>
              <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
                <a className="button" href="#cta">
                  Shop Now
                </a>
                <a className="button secondary" href="#specs">
                  View Specs
                </a>
              </div>
              <div className="badges" style={{ marginTop: 18 }}>
                <span className="pill">2?year warranty</span>
                <span className="pill">IP68 waterproof</span>
                <span className="pill">CE & RoHS certified</span>
              </div>
            </div>
            <div className="card" style={{ padding: 0 }}>
              <Image
                src="/pump-hero.svg"
                alt="AquaFlow Pro Water Pump"
                width={960}
                height={720}
                priority
                style={{ borderRadius: "14px" }}
              />
            </div>
          </div>
        </section>

        <section id="features" className="features">
          <div className="container">
            <h2 style={{ fontSize: "28px", margin: "0 0 12px" }}>
              Why AquaFlow Pro
            </h2>
            <p className="subtle" style={{ marginTop: 0, marginBottom: 18 }}>
              Engineered for reliability, efficiency, and ease of use.
            </p>
            <div
              className="grid"
              style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}
            >
              {FEATURES.map((f) => (
                <article className="card" key={f.title}>
                  <h3 style={{ marginTop: 0 }}>{f.emoji} {f.title}</h3>
                  <p className="subtle" style={{ marginBottom: 0 }}>{f.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="specs" className="specs">
          <div className="container">
            <h2 style={{ fontSize: "28px", margin: "0 0 12px" }}>Technical specifications</h2>
            <div className="card" style={{ padding: 0 }}>
              <table className="specs-table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Detail</th>
                  </tr>
                </thead>
                <tbody>
                  {SPECS.map(([k, v]) => (
                    <tr key={k}>
                      <td style={{ fontWeight: 700 }}>{k}</td>
                      <td>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="testimonials" className="testimonials">
          <div className="container">
            <h2 style={{ fontSize: "28px", margin: "0 0 12px" }}>What customers say</h2>
            <div
              className="grid"
              style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}
            >
              {TESTIMONIALS.map((t) => (
                <blockquote className="card testimonial" key={t.name}>
                  <div className="avatar" aria-hidden="true" />
                  <div>
                    <div className="rating" aria-label={`${t.stars} out of 5 stars`}>
                      {"?????".slice(0, t.stars)}
                    </div>
                    <p style={{ margin: "6px 0 10px" }}>&ldquo;{t.quote}&rdquo;</p>
                    <footer className="subtle">
                      {t.name} &middot; {t.role}
                    </footer>
                  </div>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section id="cta" className="cta">
          <div className="container split">
            <div className="card">
              <h2 style={{ marginTop: 0 }}>Ready for steady flow?</h2>
              <p className="subtle" style={{ marginTop: 6 }}>
                Order today and get free shipping plus a 60?day money?back guarantee.
              </p>
              <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
                <a className="button" href="https://checkout.stripe.com/pay" target="_blank" rel="noreferrer">
                  Buy AquaFlow Pro
                </a>
                <a className="button secondary" href="mailto:sales@example.com">
                  Talk to sales
                </a>
              </div>
              <ul className="subtle" style={{ marginTop: 14, paddingLeft: 18 }}>
                <li>2?year warranty</li>
                <li>30?day free returns</li>
                <li>24/7 support</li>
              </ul>
            </div>
            <div className="card">
              <h3 style={{ marginTop: 0 }}>Request a quote</h3>
              <form
                action="https://formspree.io/f/xqkrwxyz"
                method="POST"
                className="grid"
                style={{ gridTemplateColumns: "1fr 1fr" }}
              >
                <label style={{ display: "grid", gap: 6 }}>
                  <span className="subtle">Name</span>
                  <input required name="name" type="text" placeholder="Jane Doe" style={inputStyle} />
                </label>
                <label style={{ display: "grid", gap: 6 }}>
                  <span className="subtle">Email</span>
                  <input required name="email" type="email" placeholder="you@company.com" style={inputStyle} />
                </label>
                <label style={{ gridColumn: "1 / -1", display: "grid", gap: 6 }}>
                  <span className="subtle">Use case</span>
                  <select name="use" style={inputStyle}>
                    <option>Home water system</option>
                    <option>Garden/irrigation</option>
                    <option>Aquarium/pond</option>
                    <option>Industrial</option>
                    <option>Other</option>
                  </select>
                </label>
                <label style={{ gridColumn: "1 / -1", display: "grid", gap: 6 }}>
                  <span className="subtle">Message</span>
                  <textarea name="message" placeholder="Tell us about your project..." rows={4} style={inputStyle} />
                </label>
                <div style={{ gridColumn: "1 / -1" }}>
                  <button className="button" type="submit">Get quote</button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="container footer">
        <div className="footer-links">
          <span>&copy; {new Date().getFullYear()} AquaFlow Pro</span>
          <a href="#features">Features</a>
          <a href="#specs">Specs</a>
          <a href="#testimonials">Reviews</a>
          <a href="#cta">Buy</a>
          <a href="mailto:support@example.com">Support</a>
        </div>
      </footer>
    </>
  );
}

const inputStyle: React.CSSProperties = {
  appearance: "none",
  padding: "12px 14px",
  borderRadius: 10,
  border: "1px solid #dbe7ff",
  outline: "none",
  background: "#fff",
  boxShadow: "inset 0 1px 0 rgba(11,114,255,0.04)",
};

const FEATURES = [
  {
    emoji: "??",
    title: "Whisper?quiet",
    desc: "Magnetic drive motor with vibration dampening feet keeps noise under 30dB.",
  },
  {
    emoji: "?",
    title: "Energy smart",
    desc: "Up to 45% less power usage vs. traditional pumps at the same flow rate.",
  },
  {
    emoji: "??",
    title: "IP68 waterproof",
    desc: "Fully sealed housing and resin?filled coils for continuous submersion.",
  },
  {
    emoji: "???",
    title: "Built to last",
    desc: "Ceramic shaft and wear?resistant impeller rated for 50,000+ hours.",
  },
  {
    emoji: "??",
    title: "Tool?less maintenance",
    desc: "Front cover twists off for quick cleaning in under 60 seconds.",
  },
  {
    emoji: "??",
    title: "Eco?friendly",
    desc: "Lead?free, RoHS compliant materials with recyclable packaging.",
  },
] as const;

const SPECS: ReadonlyArray<[string, string]> = [
  ["Model", "AFP?1200"],
  ["Max flow rate", "1200 L/h (317 GPH)"],
  ["Max head", "2.6 m (8.5 ft)"],
  ["Power", "24 W (45% efficient)"],
  ["Voltage", "AC 110?240V, 50/60Hz"],
  ["Noise level", "< 30 dB at 1m"],
  ["Ingress rating", "IP68 (submersible)"],
  ["Outlet size", "1/2\" and 3/4\" barbed"],
  ["Cord length", "1.8 m (6 ft)"],
  ["Dimensions", "145 ? 92 ? 95 mm"],
  ["Weight", "1.2 kg"],
] as const;

const TESTIMONIALS = [
  {
    name: "Sofia L.",
    role: "Home gardener",
    quote: "Quiet, powerful, and my water bill went down. Setup took 5 minutes.",
    stars: 5,
  },
  {
    name: "Marcus T.",
    role: "Aquarium hobbyist",
    quote: "Crystal clear flow with zero vibration. Fish are less stressed too.",
    stars: 5,
  },
  {
    name: "Hannah P.",
    role: "Property manager",
    quote: "We replaced 12 pumps with these?maintenance calls dropped to near zero.",
    stars: 5,
  },
] as const;

