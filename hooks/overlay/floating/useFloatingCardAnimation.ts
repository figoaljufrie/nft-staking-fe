import { useEffect, useRef, useState, useMemo } from "react";

interface CardPosition {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  vr: number;
}

function randomCard(): CardPosition {
  return {
    x: Math.random() * (window.innerWidth - 350),
    y: Math.random() * (window.innerHeight - 490),
    vx: (Math.random() - 0.5) * 2,
    vy: (Math.random() - 0.5) * 2,
    rotation: Math.random() * 360,
    vr: (Math.random() - 0.5) * 0.5,
  };
}

export default function useFloatingCardsAnimation(cards: unknown[]) {
  const animationFrameRef = useRef<number | null>(null);

  // Memoized initial positions recalculated only when cards.length changes
  const initialPositions = useMemo(
    () => cards.map(() => randomCard()),
    [cards.length]
  );

  // State starts from memoized initial positions
  const [cardPositions, setCardPositions] = useState<CardPosition[]>(initialPositions);

  // Reset state when initialPositions changes
  useEffect(() => {
    setCardPositions(initialPositions);
  }, [initialPositions]);

  // Animation loop (unchanged)
  useEffect(() => {
    if (cardPositions.length === 0) return;

    let isActive = true;

    const animate = () => {
      if (!isActive) return;

      setCardPositions((prev) =>
        prev.map((pos) => {
          const cardWidth = 350;
          const cardHeight = 490;

          let newX = pos.x + pos.vx;
          let newY = pos.y + pos.vy;
          let newVx = pos.vx;
          let newVy = pos.vy;
          const newRotation = (pos.rotation + pos.vr) % 360;

          if (newX <= 0 || newX >= window.innerWidth - cardWidth) {
            newVx = -newVx;
            newX = Math.max(0, Math.min(window.innerWidth - cardWidth, newX));
          }

          if (newY <= 0 || newY >= window.innerHeight - cardHeight) {
            newVy = -newVy;
            newY = Math.max(0, Math.min(window.innerHeight - cardHeight, newY));
          }

          return {
            x: newX,
            y: newY,
            vx: newVx,
            vy: newVy,
            rotation: newRotation,
            vr: pos.vr,
          };
        })
      );

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      isActive = false;
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [cardPositions.length]);

  return { cardPositions };
}