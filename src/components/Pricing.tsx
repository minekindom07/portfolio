import { ScrollReveal } from "@/components/ScrollReveal";
import Link from "next/link";

export function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Ambient glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />

        <ScrollReveal>
          <div className="relative z-10 text-center mb-16">
            <span className="text-accent font-mono text-sm mb-4 block">Pricing Plans</span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 px-4">
              Simple, transparent <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-foreground to-muted/50">pricing tiers.</span>
            </h2>
            <p className="text-muted text-lg max-w-xl mx-auto">
              Whether you need a quick landing page or a full-scale web application, I offer scalable solutions tailored to your project's needs.
            </p>
          </div>
        </ScrollReveal>

        <div className="relative z-10 w-full grid md:grid-cols-3 gap-8">
          {/* Tier 1 - Basic */}
          <ScrollReveal delay={0.2}>
            <div className="flex flex-col p-8 rounded-2xl border border-border bg-card/40 backdrop-blur-sm relative h-full">
              <h3 className="text-2xl font-bold mb-2 text-foreground">Basic</h3>
              <p className="text-muted mb-6 text-sm italic">“Simple but premium-looking scrolling website that converts visitors”</p>
              <div className="text-4xl font-extrabold mb-2 text-foreground">₹3,999</div>
              <p className="text-accent text-xs font-mono mb-8">Timeline: 2–4 days</p>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3 text-sm text-muted">
                  <span className="text-accent text-lg">✓</span> 1-page scrolling website (parallax)
                </li>
                <li className="flex items-center gap-3 text-sm text-muted">
                  <span className="text-accent text-lg">✓</span> Mobile responsive design
                </li>
                <li className="flex items-center gap-3 text-sm text-muted">
                  <span className="text-accent text-lg">✓</span> Basic UI/UX design
                </li>
                <li className="flex items-center gap-3 text-sm text-muted">
                  <span className="text-accent text-lg">✓</span> Contact form & WhatsApp
                </li>
                <li className="flex items-center gap-3 text-sm text-muted">
                  <span className="text-accent text-lg">✓</span> Fast loading & Basic SEO
                </li>
              </ul>
              <Link href="/pricing?plan=basic#registration" className="w-full py-3 rounded-xl border border-border text-center font-medium hover:border-accent/50 hover:bg-accent/5 transition-all mt-auto">Get Started</Link>
            </div>
          </ScrollReveal>

          {/* Tier 2 - Standard */}
          <ScrollReveal delay={0.4}>
            <div className="flex flex-col p-8 rounded-2xl border border-accent/30 bg-accent/5 backdrop-blur-sm relative shadow-xl shadow-accent/5 scale-100 md:scale-105 h-full z-10">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-accent text-background text-xs font-bold rounded-full">MOST POPULAR</div>
              <h3 className="text-2xl font-bold mb-2 text-foreground">Standard</h3>
              <p className="text-muted mb-6 text-sm italic">“Modern business website with smooth animations and professional branding”</p>
              <div className="text-4xl font-extrabold mb-2 text-foreground">₹9,999</div>
              <p className="text-accent text-xs font-mono mb-8">Timeline: 5–8 days</p>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3 text-sm text-foreground">
                  <span className="text-accent text-lg">✓</span> 4–6 Pages Multi-page site
                </li>
                <li className="flex items-center gap-3 text-sm text-foreground">
                  <span className="text-accent text-lg">✓</span> Advanced parallax sections
                </li>
                <li className="flex items-center gap-3 text-sm text-foreground">
                  <span className="text-accent text-lg">✓</span> Custom design & Animations
                </li>
                <li className="flex items-center gap-3 text-sm text-foreground">
                  <span className="text-accent text-lg">✓</span> Lead capture & Google Maps
                </li>
                <li className="flex items-center gap-3 text-sm text-foreground">
                  <span className="text-accent text-lg">✓</span> On-page SEO & Speed optimization
                </li>
                <li className="flex items-center gap-3 text-sm text-accent font-bold">
                  <span className="text-accent text-lg">★</span> Bonus: Free 1 revision round
                </li>
              </ul>
              <Link href="/pricing?plan=standard#registration" className="w-full py-3 rounded-xl bg-accent text-background text-center font-bold hover:bg-accent/90 transition-all hover:shadow-lg hover:shadow-accent/20 mt-auto">Get Started</Link>
            </div>
          </ScrollReveal>

          {/* Tier 3 - Premium */}
          <ScrollReveal delay={0.6}>
            <div className="flex flex-col p-8 rounded-2xl border border-border bg-card/40 backdrop-blur-sm relative h-full">
              <h3 className="text-2xl font-bold mb-2 text-foreground">Premium</h3>
              <p className="text-muted mb-6 text-sm italic">“Advanced and dynamic website with custom features and support”</p>
              <div className="text-4xl font-extrabold mb-2 text-foreground">₹19,999</div>
              <p className="text-accent text-xs font-mono mb-8">Timeline: 10–20 days</p>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3 text-sm text-muted">
                  <span className="text-accent text-lg">✓</span> Fully Dynamic Website (CMS)
                </li>
                <li className="flex items-center gap-3 text-sm text-muted">
                  <span className="text-accent text-lg">✓</span> User-friendly Admin Panel
                </li>
                <li className="flex items-center gap-3 text-sm text-muted">
                  <span className="text-accent text-lg">✓</span> Advanced interactive animations
                </li>
                <li className="flex items-center gap-3 text-sm text-muted">
                  <span className="text-accent text-lg">✓</span> API integrations & Security
                </li>
                <li className="flex items-center gap-3 text-sm text-muted">
                  <span className="text-accent text-lg">✓</span> Hosting & Deployment support
                </li>
                <li className="flex items-center gap-3 text-sm text-accent font-bold">
                  <span className="text-accent text-lg">★</span> Bonus: 1 month support & updates
                </li>
              </ul>
              <Link href="/pricing?plan=premium#registration" className="w-full py-3 rounded-xl border border-border text-center font-medium hover:border-accent/50 hover:bg-accent/5 transition-all mt-auto">Contact Me</Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
