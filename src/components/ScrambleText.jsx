import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#%&*+<>/";

// Decodes `text` left to right once, when it first appears on screen.
// The real text always stays in the page (invisible layer) for search engines, link previews and screen readers.
export default function ScrambleText({ text, as: Tag = "span", duration = 1100, className = "" }) {
  const [shown, setShown] = useState(text);
  const ref = useRef(null);

  useEffect(() => {
    const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = ref.current;
    if (still || !el || !("IntersectionObserver" in window)) return;
    let raf = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const keep = Math.floor(p * text.length);
        setShown(
          text.split("").map((c, i) => (c === " " || i < keep ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join("")
        );
        if (p < 1) raf = requestAnimationFrame(tick);
        else setShown(text);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((es) => {
      if (es[0].isIntersecting) { io.disconnect(); run(); }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); setShown(text); };
  }, [text, duration]);

  return (
    <Tag ref={ref} className={className} style={{ display: "inline-grid" }}>
      <span style={{ gridArea: "1 / 1", opacity: shown === text ? 1 : 0 }}>{text}</span>
      <span aria-hidden="true" style={{ gridArea: "1 / 1", opacity: shown === text ? 0 : 1, pointerEvents: "none" }}>{shown}</span>
    </Tag>
  );
}
