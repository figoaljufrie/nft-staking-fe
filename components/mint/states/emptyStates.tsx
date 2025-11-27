"use client";

import GlassCard from "@/components/ui/glassCard";
import { motion } from "framer-motion";
import Link from "next/link";

export default function EmptyState() {
  return (
    <GlassCard className="p-0 overflow-hidden" delay={0.2}>
      {/* Header */}
      <div className="bg-white p-4 flex items-center gap-3 border-b border-yellow-400/30">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
          <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.8)]" />
          <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
        </div>
        <span className="font-mono text-yellow-600 text-sm font-bold">
          warning.sys
        </span>
      </div>

      <div className="p-12 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="mb-6"
        >
          <svg
            className="w-24 h-24 mx-auto text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
            />
          </svg>
        </motion.div>

        <h3 className="text-3xl font-bold text-white mb-3 font-mono">
          ALL_ASSETS_MINTED
        </h3>
        <p className="text-gray-400 mb-8 font-mono text-sm max-w-md mx-auto">
          &gt; Collection fully deployed. Navigate to marketplace or view your
          existing assets.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/assets">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-green-600 text-black font-bold rounded font-mono hover:bg-green-500 transition-colors"
            >
              &gt; VIEW_ASSETS
            </motion.button>
          </Link>
          <Link href="/collection">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-gray-800 text-white font-bold rounded font-mono hover:bg-gray-700 transition-colors border border-gray-600"
            >
              &gt; EXPLORE_COLLECTION
            </motion.button>
          </Link>
        </div>
      </div>
    </GlassCard>
  );
}
