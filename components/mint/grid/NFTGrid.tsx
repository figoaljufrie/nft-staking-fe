"use client";

import NFTCard from "./NFTCard";

interface NFTMetadata {
  tokenId: bigint;
  name: string;
  image: string;
  description: string;
}

interface NFTGridProps {
  availableNFTs: NFTMetadata[];
  onSelectNFT: (nft: NFTMetadata) => void;
}

export default function NFTGrid({ availableNFTs, onSelectNFT }: NFTGridProps) {
  return (
    <>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2 font-mono">
          AVAILABLE_ASSETS ({availableNFTs.length})
        </h2>
        <p className="text-gray-600 font-mono text-sm">
          &gt; Select asset to initialize minting sequence
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {availableNFTs.map((nft) => (
          <NFTCard
            key={nft.tokenId.toString()}
            nft={nft}
            onClick={() => onSelectNFT(nft)}
          />
        ))}
      </div>
    </>
  );
}
