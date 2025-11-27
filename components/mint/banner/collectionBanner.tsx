"use client";

import GlassCard from "@/components/ui/glassCard";
import { motion } from "framer-motion";
import { formatEther } from "viem";

interface CollectionBannerProps {
  nftName?: string;
  nftSymbol?: string;
  totalSupply?: bigint;
  maxSupply?: bigint;
  mintPrice?: bigint;
}

export default function CollectionBanner({
  nftName,
  nftSymbol,
  totalSupply,
  maxSupply,
  mintPrice,
}: CollectionBannerProps) {
  const minted = totalSupply?.toString() || "0";
  const max = maxSupply?.toString() || "0";
  const progress =
    max !== "0" ? ((Number(minted) / Number(max)) * 100).toFixed(1) : "0";

  return (
    <GlassCard className="p-0 overflow-hidden mb-8" delay={0.1}>
      {/* Header with terminal bar */}
      <div className="bg-white p-4 flex items-center gap-3 border-b border-green-400/30">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
          <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.8)]" />
          <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
        </div>
        <span className="font-mono text-green-600 text-sm font-bold">
          collection_info.dat
        </span>
        <div className="ml-auto flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-400 animate-pulse" />
          <span className="text-xs text-gray-500 font-mono">LIVE</span>
        </div>
      </div>

      <div className="p-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Collection Info */}
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-green-600 font-mono mb-2">
              {nftName || "NFT_COLLECTION"}
            </h2>
            <div className="flex flex-wrap items-center gap-6 text-white font-mono">
              <div className="flex items-center gap-2">
                <span className="text-xs text-green-600 font-bold">
                  SYMBOL:
                </span>
                <span className="text-sm font-bold">{nftSymbol || "..."}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-green-600 font-bold">
                  MINTED:
                </span>
                <span className="text-sm font-bold">
                  {minted}/{max}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-green-600 font-bold">
                  PROGRESS:
                </span>
                <span className="text-sm font-bold">{progress}%</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4 h-2 bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-green-600 to-emerald-400"
              />
            </div>
          </div>

          {/* Mint Price Display */}
          <div className="bg-gray-950 border-2 border-green-600 rounded-lg p-6 text-center min-w-[180px]">
            <div className="text-xs text-green-600 font-mono font-bold mb-2">
              MINT_PRICE
            </div>
            <div className="text-4xl font-bold text-green-600 font-mono">
              {mintPrice ? formatEther(mintPrice) : "0"}
            </div>
            <div className="text-sm text-green-600 font-mono font-bold mt-1">
              ETH
            </div>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
