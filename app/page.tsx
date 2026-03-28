"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");

  return (
    <main suppressHydrationWarning>

      {/* ── NAV ── */}
      <nav className="nav">
        <div className="nav-brand">
          <div className="nav-brand-dot" />
          VIBECONTROL
        </div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#methods">Methods</a>
          <a href="#modules">Modules</a>
          <a href="#reviews">Reviews</a>
        </div>
        <button className="nav-cta" onClick={() => window.location.href="/payment"}>Buy Now</button>
      </nav>

      {/* ── HERO ── */}
      <div className="hero">
        <div className="hero-left">
          <div className="hero-tag">
            <div className="hero-tag-dot" />
            <span>3,000+ Men Transformed</span>
          </div>
          <h1 className="hero-h1">
            Last More<br />Than <span className="yellow">10 Min</span><br />Guaranteed
          </h1>
          <p className="hero-p">
            From understanding pure body mechanics to executing total physical control — we give you the exact framework to satisfy your partner and reclaim your confidence.
          </p>
          <div className="hero-btns">
            <button className="btn-main" onClick={() => window.location.href="/payment"}>Start The Course</button>
            <button className="btn-outline" onClick={() => window.location.href="#about"}>Read Below</button>
          </div>
        </div>
        <div className="hero-right">
          <Image
            src="/trust_lifestyle.jpg"
            alt="VIBEcontrol"
            fill
            style={{ objectFit: "cover", opacity: 0.55 }}
            priority
          />
          <div className="hero-badge-float">
            <span className="big">10+</span>
            <span className="small">Methods</span>
          </div>
        </div>
      </div>

      {/* ── STATS ── */}
      <div className="stats">
        {[
          { num: "3,000+", label: "Men Transformed" },
          { num: "30", label: "Days Program" },
          { num: "15 Min", label: "Average Results" },
          { num: "100%", label: "Natural Control" },
        ].map(s => (
          <div className="stat" key={s.label}>
            <div className="stat-num">{s.num}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── ABOUT ── */}
      <section className="section" id="about">
        <div className="sec-tag">The Method</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", alignItems: "center", marginBottom: "0" }}>
          <h2 className="sec-h2">Cure Premature Ejaculation In <span className="yellow">30 Days</span></h2>
          <p className="sec-p">We know the anxiety and pressure you face. Our protocol is scientifically backed to reset your nervous system — no pills, no creams. Just results that last.</p>
        </div>
        <div className="about-grid">
          <div className="about-img-box">
            <Image src="/trust_lifestyle2.jpg" alt="Premium Lifestyle" fill style={{ objectFit: "cover", opacity: 0.65 }} />
          </div>
          <div className="about-quote-box">
            <div className="about-quote-text">
              &ldquo;Control completely changed my relationship. Best decision of my life.&rdquo;
            </div>
            <div className="about-quote-author">— Verified User, 2026</div>
          </div>
          <div className="about-dark-box">
            <p>No Pills. No Creams. Just Physical Control Training.</p>
            <button onClick={() => window.location.href="/payment"}>Start Today</button>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="marquee-wrap">
        <div className="marquee-track">
          {Array(8).fill(null).map((_, i) => (
            <span key={i}><b>+</b> CONTROL &nbsp;<b>+</b> ENDURANCE &nbsp;<b>+</b> CONFIDENCE &nbsp;<b>+</b> MASTERY &nbsp;</span>
          ))}
        </div>
      </div>

      {/* ── METHODS ── */}
      <section className="section" id="methods">
        <div className="sec-tag">Our Approach</div>
        <h2 className="sec-h2">It <span className="yellow">Helps:</span></h2>
        <div className="methods-grid">
          <div className="method-list">
            {["Physical Conditioning", "Nervous System Reset", "Performance Psychology", "Relationship Dynamics"].map((name, i) => (
              <div className="method-row" key={name}>
                <div className="method-left">
                  <span className="method-num">0{i + 1}</span>
                  <span className="method-name">{name}</span>
                </div>
                <span className="method-arrow">→</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MODULES ── */}
      <section className="section" id="modules" style={{ paddingTop: 0 }}>
        <div className="modules-header">
          <div>
            <div className="sec-tag">The Curriculum</div>
            <h2 className="sec-h2" style={{ marginBottom: 0 }}>What <span className="yellow">You&apos;ll Get:</span></h2>
          </div>
        </div>
        <div className="modules-grid">
          {[
            { phase: "Main Thing", title: "Full Training Course", sub: "For 30 days", desc: "This is the complete training system that has helped thousands of men overcome PE and last longer than ever before." },
            { phase: "24/7 Live Support", title: "Live Calls", sub: "For Helps", desc: "Get live help from our team of experts to overcome any challenges you face during the training." },
            { phase: "Tracker", title: "Mobile App", sub: "For track progress", desc: "Track your progress and stay motivated with our mobile app." },
            { phase: "Peoples", title: "Community", sub: "People Like You", desc: "Connect with thousands of men on the same journey. Share experiences, get support, and stay motivated together." },
          ].map(m => (
            <div className="mod-card" key={m.phase}>
              <div className="mod-phase">{m.phase}</div>
              <div className="mod-title">{m.title}</div>
              <div className="mod-sub">{m.sub}</div>
              <p className="mod-desc">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section className="section" id="reviews" style={{ paddingTop: 0 }}>
        <div className="sec-tag">Testimonials</div>
        <h2 className="sec-h2">Real <span className="yellow">Results</span></h2>
        <div className="reviews-grid">
          {[
            { name: "*****", initials: "*", text: "Working with VIBEcontrol has been an incredible experience. They truly listened to my issues and delivered a stunning framework that exceeded my expectations. I couldn't be happier with the results." },
            { name: "*****", initials: "*", text: "My relationship was on the rocks because of my stamina issues. After just 3 weeks in the protocol, I am a completely different man in the bedroom. Thank you." },
          ].map((r, idx) => (
            <div className="rev-card" key={idx}>
              <div className="rev-stars">★★★★★</div>
              <p className="rev-text">&ldquo;{r.text}&rdquo;</p>
              <div className="rev-author">
                <div className="rev-avatar">{r.initials}</div>
                <div>
                  <div className="rev-name">{r.name}</div>
                  <div className="rev-tag">Verified User</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <div className="cta-block">
        <div>
          <div className="sec-tag">Special</div>
          <h2 className="cta-title">7 Days<br />Money Back Challenge</h2>
          <p className="cta-sub">
            If you don’t see results in 7 days, we’ll refund your money. If you want the money back, Give your email below.
          </p>
          <div className="email-row">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <button onClick={() => window.location.reload()}>CLICK TO MONEY BACK</button>
          </div>
        </div>
        <div className="cta-logo">
          <Image src="/banana_logo.png" alt="" fill style={{ objectFit: "contain" }} />
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer>
        <div className="footer-grid">
          <div>
            <div className="footer-brand-name">VIBECONTROL.</div>
            <p className="footer-brand-desc">The #1 Protocol for Men wanting absolute physical mastery and relationship confidence.</p>
          </div>

        </div>
        <div className="footer-bottom">
          <p>© 2026 VIBEcontrol. All Rights Reserved.</p>
          <div className="social-row">
            {["F", "T", "I", "L"].map(s => <div className="soc" key={s}>{s}</div>)}
          </div>
        </div>
      </footer>
    </main>
  );
}