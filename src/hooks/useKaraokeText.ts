import { useEffect, useRef } from "react";

export function useKaraokeText() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const scrollStart = viewportHeight * 0.8;
      const scrollEnd = -rect.height * 0.2;
      const totalRange = scrollStart - scrollEnd;
      const progress = Math.max(0, Math.min(1, (scrollStart - rect.top) / totalRange));

      const words = container.querySelectorAll(".k-word");
      const total = words.length;
      const activeCount = Math.floor(progress * total);

      words.forEach((word, i) => {
        if (i < activeCount) {
          word.classList.add("active");
        } else {
          word.classList.remove("active");
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return containerRef;
}
