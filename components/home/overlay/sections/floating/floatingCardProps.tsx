// FloatingCard.tsx
"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface FloatingCardProps {
  card: {
    id: number;
    title: string;
    code: string;
    image: string;
    rarity: string;
    stake: string;
  };
  index: number;
  position: {
    x: number;
    y: number;
    rotation: number;
  } | null;
  onClick: () => void;
}

export default function FloatingCard({
  card,
  index,
  position,
  onClick,
}: FloatingCardProps) {
  if (!position) return null;

  // Extract just the number from "1000 MOIST" -> "1000"
  const stakeAmount = card.stake.replace(" MOIST", "");

  return (
    <motion.div
      className="absolute cursor-pointer group"
      style={{
        width: "350px",
        height: "490px",
        left: 0,
        top: 0,
        x: position.x,
        y: position.y,
        rotate: position.rotation,
        willChange: "transform",
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0 }}
      transition={{
        duration: 1,
        delay: index * 0.15,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      onClick={onClick}
    >
      <div className="relative w-full h-full rounded-xl overflow-hidden bg-black backdrop-blur-sm border border-[#003B00]/50 shadow-[0_0_30px_rgba(0,143,17,0.2)] hover:shadow-[0_0_40px_rgba(0,255,65,0.5)] transition-all duration-300">
        {/* Hover gradient overlay */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#00FF41] to-[#008F11] opacity-0 group-hover:opacity-10 transition-opacity duration-300" />

        {/* Corner accents */}
        <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#003B00] opacity-60" />
        <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#008F11] opacity-60" />
        <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#008F11] opacity-60" />
        <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#003B00] opacity-60" />

        {/* Image Container */}
        <div className="relative w-full h-72 overflow-hidden bg-gradient-to-br from-gray-900 to-black">
          <Image
            src={card.image}
            alt={card.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="350px"
            priority={index === 0}
          />
          {/* Card Code Badge */}
          <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm border border-green-600/50 text-green-600 text-xs font-bold px-3 py-1 font-mono tracking-wide">
            {card.code}
          </div>
        </div>

        {/* Content */}
        <div className="p-5 bg-gradient-to-b from-black to-gray-950">
          {/* Stake Info - BIGGER BOX, MOIST removed */}
          <div className="group relative overflow-hidden p-5 bg-gray-900/50 rounded-lg transition-all duration-300 hover:bg-gray-900 hover:translate-x-2 hover:shadow-[0_0_20px_rgba(0,255,65,0.3)]">
            {/* Hover gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#00FF41] to-[#008F11] opacity-0 group-hover:opacity-10 transition-opacity" />
            {/* Animated pulse border */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#00FF41] via-[#008F11] to-[#00FF41] opacity-0 group-hover:opacity-100 transition-opacity blur-sm animate-pulse" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="text-sm text-green-600 uppercase tracking-wide font-mono font-bold">
                {card.rarity} • {card.title}
              </span>
              <span className="text-base font-mono text-green-400 font-bold">
                {stakeAmount}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
