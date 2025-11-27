"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface NFTMetadata {
  tokenId: bigint;
  name: string;
  image: string;
  description: string;
}

interface NFTCardProps {
  nft: NFTMetadata;
  onClick: () => void;
}

export default function NFTCard({ nft, onClick }: NFTCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300 }}
      onClick={onClick}
      className="bg-black border border-[#003B00]/50 rounded-lg overflow-hidden cursor-pointer group hover:shadow-[0_0_40px_rgba(0,255,65,0.5)] transition-all"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-900">
        <Image
          src={nft.image}
          alt={nft.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="absolute bottom-4 left-4 right-4">
            <button className="w-full bg-green-600 text-black font-bold py-2 px-4 rounded font-mono text-sm hover:bg-green-500 transition-colors">
              &gt; VIEW_DETAILS
            </button>
          </div>
        </div>

        {/* Corner accents */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-green-600 opacity-60" />
        <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-green-600 opacity-60" />
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-green-600 opacity-60" />
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-green-600 opacity-60" />
      </div>

      {/* Info */}
      <div className="p-4 bg-black">
        <h3 className="text-lg font-bold text-white mb-2 font-mono">
          {nft.name}
        </h3>
        <p className="text-sm text-gray-400 line-clamp-2 mb-3 font-mono">
          {nft.description}
        </p>
        <div className="flex items-center justify-between pt-3 border-t border-[#003B00]/50">
          <span className="text-xs text-green-600 font-mono font-bold">
            TOKEN_ID: #{nft.tokenId.toString()}
          </span>
          <span className="bg-green-600/20 text-green-600 text-xs font-semibold px-3 py-1 rounded font-mono border border-green-600/30">
            AVAILABLE
          </span>
        </div>
      </div>
    </motion.div>
  );
}
