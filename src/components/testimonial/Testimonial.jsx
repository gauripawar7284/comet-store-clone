import { useEffect, useRef, useState } from "react";
import "./Testimonial.css";

const testimonials = [
  {
    rating: 5,
    title: "Built for the long haul!",
    quote:
      "Took these on a two-week trip and didn't pack any other pair. That's the kind of trust I have in them now. Held up through rain, uneven streets, and rushed airport sprints. Looked just as fresh on day fourteen as day one.",
    author: "Ajax",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1541849546-216549ae216d?q=80&w=1200&auto=format&fit=crop",
    alt: "Man leaning on stone balustrade in front of a historic castle",
  },
  {
    rating: 5,
    title: "Comfortable from day one",
    quote:
      "No break-in period needed. Wore them straight out of the box for a full day of walking and didn't get a single blister. Genuinely impressed.",
    author: "Priya",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1520975954732-35dd22299614?q=80&w=1200&auto=format&fit=crop",
    alt: "Person walking down a stone stairway with potted plants",
  },
  {
    rating: 5,
    title: "Worth every penny",
    quote:
      "I was skeptical about the price at first, but after six months of daily wear they still look brand new. This is the last pair I'll ever need to think twice about.",
    author: "Marcus",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1200&auto=format&fit=crop",
    alt: "Close up of shoes on cobblestone street",
  },
];

/* Inline SVG icons — no external icon package required */
function StarIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="black" {...props}>
      <path d="M12 2l2.9 6.26L21.5 9.27l-4.75 4.63L17.8 21 12 17.77 6.2 21l1.05-7.1L2.5 9.27l6.6-1.01L12 2z" />
    </svg>
  );
}

function ChevronLeftIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function ChevronRightIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

function BadgeCheckIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2l2.4 1.4 2.77-.3 1.4 2.4 2.4 1.4-.3 2.77 1.03 2.63-1.03 2.63.3 2.77-2.4 1.4-1.4 2.4-2.77-.3L12 22l-2.4-1.4-2.77.3-1.4-2.4-2.4-1.4.3-2.77L2.3 12l1.03-2.63-.3-2.77 2.4-1.4 1.4-2.4 2.77.3L12 2z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export default function Testimonial() {
  const viewportRef = useRef(null);
  const slideRefs = useRef([]);
  const [index, setIndex] = useState(0);
  const count = testimonials.length;

  const scrollToIndex = (i) => {
    const viewport = viewportRef.current;
    const slide = slideRefs.current[i];
    if (!viewport || !slide) return;
    viewport.scrollTo({ left: slide.offsetLeft, behavior: "smooth" });
  };

  const goPrev = () => {
    const next = index === 0 ? count - 1 : index - 1;
    setIndex(next);
    scrollToIndex(next);
  };

  const goNext = () => {
    const next = index === count - 1 ? 0 : index + 1;
    setIndex(next);
    scrollToIndex(next);
  };

  const goTo = (i) => {
    setIndex(i);
    scrollToIndex(i);
  };

  // Keep the active dot in sync if the user swipes/scrolls manually
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    let raf = null;
    const handleScroll = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        let closest = 0;
        let closestDist = Infinity;
        slideRefs.current.forEach((slide, i) => {
          if (!slide) return;
          const dist = Math.abs(slide.offsetLeft - viewport.scrollLeft);
          if (dist < closestDist) {
            closestDist = dist;
            closest = i;
          }
        });
        setIndex(closest);
      });
    };

    viewport.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      viewport.removeEventListener("scroll", handleScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="tc-wrapper">
      <div className="tc-outer">
        <div className="tc-viewport" ref={viewportRef}>
          {testimonials.map((t, i) => (
            <div
              className="tc-slide"
              key={i}
              ref={(el) => (slideRefs.current[i] = el)}
            >
              <div className="tc-image">
                <img src={t.image} alt={t.alt} />
              </div>

              <div className="tc-content">
                <div className="tc-stars">
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <StarIcon key={s} />
                  ))}
                </div>

                <h2 className="tc-title">&ldquo;{t.title}&rdquo;</h2>

                <p className="tc-quote">{t.quote}</p>

                <div className="tc-author">
                  {t.author}
                  {t.verified && <BadgeCheckIcon />}
                </div>

                <div className="tc-controls">
                  <button
                    onClick={goPrev}
                    aria-label="Previous testimonial"
                    className="tc-btn"
                  >
                    <ChevronLeftIcon />
                  </button>
                  <button
                    onClick={goNext}
                    aria-label="Next testimonial"
                    className="tc-btn"
                  >
                    <ChevronRightIcon />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="tc-dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`tc-dot${i === index ? " is-active" : ""}`}
              onClick={() => goTo(i)}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
