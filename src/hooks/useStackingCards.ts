import { useEffect, useRef } from "react";

export function useStackingCards() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const cards = container.querySelectorAll<HTMLElement>(".stack-card");
      const viewportHeight = window.innerHeight;

      cards.forEach((card, index) => {
        const stickyTopValue = parseFloat(card.style.top) || 112;
        const cardRect = card.getBoundingClientRect();
        const isStuck = cardRect.top <= stickyTopValue + 2;

        if (!isStuck) {
          card.style.transform = "scale(1.02)";
          card.style.opacity = "1";
          card.style.filter = "brightness(100%)";
          return;
        }

        const nextCard = cards[index + 1];
        if (!nextCard) {
          card.style.transform = "scale(1.02)";
          card.style.opacity = "1";
          card.style.filter = "brightness(100%)";
          return;
        }

        const nextRect = nextCard.getBoundingClientRect();
        const gap = nextRect.top - stickyTopValue;
        const ratio = Math.max(0, Math.min(1, gap / (viewportHeight * 0.5)));

        const scale = 0.92 + 0.1 * ratio;
        const opacity = 0.5 + 0.5 * ratio;
        const brightness = 50 + 50 * ratio;

        card.style.transform = `scale(${scale})`;
        card.style.opacity = String(opacity);
        card.style.filter = `brightness(${brightness}%)`;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return containerRef;
}
