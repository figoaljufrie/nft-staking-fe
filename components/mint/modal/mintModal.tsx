"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { formatEther } from "viem";

interface NFTMetadata {
  tokenId: bigint;
  name: string;
  image: string;
  description: string;
}

interface MintModalProps {
  nft: NFTMetadata;
  mintPrice?: bigint;
  collectionSymbol?: string;
  isMinting: boolean;
  txHash: string | null;
  onClose: () => void;
  onMint: () => void;
}

export default function MintModal({
  nft,
  mintPrice,
  collectionSymbol,
  isMinting,
  txHash,
  onClose,
  onMint,
}: MintModalProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-black border-2 border-green-600 rounded-lg shadow-[0_0_50px_rgba(0,255,65,0.3)] max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-green-600/30 bg-gray-950">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
              </div>
              <h2 className="text-xl font-bold text-green-600 font-mono">
                MINT_SEQUENCE.exe
              </h2>
            </div>
            {!isMinting && (
              <button
                onClick={onClose}
                className="text-green-600 hover:text-green-400 transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
          </div>

          {/* Content */}
          <div className="p-6">
            {txHash ? (
              <SuccessState txHash={txHash} onClose={onClose} />
            ) : (
              <MintForm
                nft={nft}
                mintPrice={mintPrice}
                collectionSymbol={collectionSymbol}
                isMinting={isMinting}
                onClose={onClose}
                onMint={onMint}
              />
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function SuccessState({
  txHash,
  onClose,
}: {
  txHash: string;
  onClose: () => void;
}) {
  return (
    <div className="text-center py-8">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="w-20 h-20 bg-green-600/20 border-2 border-green-600 rounded-full flex items-center justify-center mx-auto mb-6"
      >
        <svg
          className="w-10 h-10 text-green-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
      </motion.div>
      <h3 className="text-2xl font-bold text-green-600 mb-3 font-mono">
        MINT_SUCCESSFUL
      </h3>
      <p className="text-gray-400 mb-6 font-mono text-sm">
        &gt; Asset successfully created and transferred to wallet
      </p>
      <div className="bg-gray-950 border border-green-600/30 rounded-lg p-4 mb-6">
        <p className="text-xs text-green-600 mb-2 font-mono font-bold">
          TRANSACTION_HASH:
        </p>
        <p className="text-xs font-mono text-white break-all">{txHash}</p>
      </div>
      <button
        onClick={onClose}
        className="bg-green-600 text-black font-bold py-3 px-8 rounded font-mono hover:bg-green-500 transition-colors"
      >
        &gt; CLOSE_SESSION
      </button>
    </div>
  );
}

function MintForm({
  nft,
  mintPrice,
  collectionSymbol,
  isMinting,
  onClose,
  onMint,
}: {
  nft: NFTMetadata;
  mintPrice?: bigint;
  collectionSymbol?: string;
  isMinting: boolean;
  onClose: () => void;
  onMint: () => void;
}) {
  return (
    <>
      {/* NFT Image */}
      <div className="relative aspect-square rounded-lg overflow-hidden bg-gray-900 mb-6 border-2 border-green-600/30">
        <Image src={nft.image} alt={nft.name} fill className="object-cover" />

        {/* Corner accents */}
        <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-green-600" />
        <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-green-600" />
        <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-green-600" />
        <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-green-600" />
      </div>

      {/* NFT Details */}
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-white mb-2 font-mono">
          {nft.name}
        </h3>
        <p className="text-gray-400 font-mono text-sm">{nft.description}</p>
      </div>

      {/* Info Grid */}
      <div className="bg-gray-950 border border-green-600/30 rounded-lg p-6 space-y-4 mb-6 font-mono">
        <InfoRow label="TOKEN_ID" value={`#${nft.tokenId.toString()}`} />
        <InfoRow label="COLLECTION" value={collectionSymbol || "NFT"} />
        <div className="flex justify-between items-center pt-4 border-t border-green-600/30">
          <span className="text-green-600 font-bold text-sm">MINT_PRICE</span>
          <span className="text-2xl font-bold text-green-600">
            {mintPrice ? formatEther(mintPrice) : "0"} ETH
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <button
          onClick={onClose}
          disabled={isMinting}
          className="flex-1 bg-gray-800 text-white font-bold py-3 px-6 rounded font-mono hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed border border-gray-600"
        >
          &gt; CANCEL
        </button>
        <button
          onClick={onMint}
          disabled={isMinting}
          className="flex-1 bg-green-600 text-black font-bold py-3 px-6 rounded font-mono hover:bg-green-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isMinting ? (
            <>
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              PROCESSING...
            </>
          ) : (
            "&gt; CONFIRM_MINT"
          )}
        </button>
      </div>

      <p className="text-xs text-gray-500 text-center mt-4 font-mono">
        &gt; Wallet signature required to proceed
      </p>
    </>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-green-600 font-bold text-sm">{label}</span>
      <span className="text-white font-bold">{value}</span>
    </div>
  );
}
