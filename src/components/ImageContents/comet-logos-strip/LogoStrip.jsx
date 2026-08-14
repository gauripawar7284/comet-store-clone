import React from "react";
import "./LogoStrip.css";

const PRESS_LOGOS = [
  { name: "VOGUE", style: "serif-tight" },
  { name: "GQ", style: "gq" },
  { name: "Cosmopolitan", style: "condensed" },
  { name: "ELLE", style: "spaced-serif" },
  { name: "Rolling Stone", style: "script" },
  { name: "GRAZIA", style: "spaced-thin" },
];

export default function LogoStrip() {
  return (
    <section className="appreciated-on">
      <div className="appreciated-on__header">
        <p className="appreciated-on__eyebrow">As appreciated on</p>
      </div>

      <div className="appreciated-on__press-strip">
        {PRESS_LOGOS.map((logo) => (
          <span
            key={logo.name}
            className={`press-logo press-logo--${logo.style}`}
          >
            {logo.name}
          </span>
        ))}
      </div>

      <div className="appreciated-on__banner">
        <div className="banner__icons" aria-hidden="true">
          <svg viewBox="0 0 40 40" className="banner__icon">
            <circle cx="20" cy="20" r="15" />
            <line x1="9" y1="31" x2="31" y2="9" />
          </svg>
          <svg viewBox="0 0 40 40" className="banner__icon">
            <path d="M20 4 L24 16 L36 20 L24 24 L20 36 L16 24 L4 20 L16 16 Z" />
          </svg>
          <svg viewBox="0 0 40 40" className="banner__icon">
            <ellipse cx="20" cy="20" rx="16" ry="11" />
          </svg>
        </div>

        <div className="banner__tagline">
          <span className="banner__highlight">Good shoes</span>
          <span className="banner__rest">will take you to good places</span>
        </div>
      </div>
    </section>
  );
}
