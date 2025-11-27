// FloatingCardsSection.tsx
"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useFloatingCardsAnimation from "@/hooks/overlay/floating/useFloatingCardAnimation";
import FloatingCard from "./floatingCardProps";
import CardDetailModal from "./cardDetailModal";
import { useMintedNFTs } from "@/features/nft/hooks/read/useMintedNft";

interface FloatingCardsSectionProps {
  scrollProgress: number;
}

interface NFTAttribute {
  trait_type: string;
  value: string;
}

interface NFTMetadata {
  name?: string;
  image?: string;
  attributes?: NFTAttribute[];
}

interface NFT {
  tokenId: bigint | string | number;
  metadata?: NFTMetadata;
}

export default function FloatingCardsSection({
  scrollProgress,
}: FloatingCardsSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [selectedCard, setSelectedCard] = useState<number | null>(null);

  // Use real NFT data from your hook instead of dummy data
  // Adjust pagination params as needed - using page 0, 20 items for demonstration
  const { data: nftData, isLoading } = useMintedNFTs(0, 20);

  // Transform real API data to match the card interface
  // Add default values for fields not in the API response
  const cards = (nftData?.nfts || []).map((nft: NFT, index: number) => ({
    id: Number(nft.tokenId),
    title: nft.metadata?.name || `NFT #${nft.tokenId.toString()}`,
    code: `MOIST-${nft.tokenId.toString().padStart(3, '0')}`,
    image: nft.metadata?.image || "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=500&h=700&fit=crop",
    rarity: nft.metadata?.attributes?.find((attr: NFTAttribute) => attr.trait_type === "Rarity")?.value 
            || ["Legendary", "Epic", "Rare", "Uncommon", "Common"][index % 5],
    stake: nft.metadata?.attributes?.find((attr: NFTAttribute) => attr.trait_type === "Stake")?.value 
           || `${1000 - (index * 150)}`,
  }));

  const { cardPositions } = useFloatingCardsAnimation(cards);

  // Show empty state during loading or if no data
  if (isLoading || cards.length === 0) {
    return null; // Parent component should handle loading state for better UX
  }

  return (
    <motion.div
      ref={containerRef}
      className="fixed inset-0 pointer-events-auto bg-gradient-to-br from-white via-gray-50 to-white overflow-hidden z-[20]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, pointerEvents: 'none' }}
      transition={{
        duration: 0.5,
        ease: "easeInOut",
      }}
    >
      {/* Floating Cards */}
      <div className="absolute inset-0 z-40">
        {cards.map((card, index) => (
          <FloatingCard
            key={card.id}
            card={card}
            index={index}
            position={cardPositions[index]}
            onClick={() => setSelectedCard(card.id)}
          />
        ))}
      </div>

      {/* Card Detail Modal */}
      <AnimatePresence>
        {selectedCard !== null && (
          <CardDetailModal
            card={cards.find((c) => c.id === selectedCard)!}
            onClose={() => setSelectedCard(null)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}