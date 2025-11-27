"use client";

import { useState } from "react";
import { useAccount } from "wagmi";

// Hooks
import {
  useMaxSupply,
  useNFTName,
  useNFTSymbol,
  useTotalSupply,
} from "@/features/nft/hooks/read/useNftInfo";
import {
  useAvailableNFTs,
  useMintPrice,
} from "@/features/nft/hooks/read/useNftPrice";
import { useMintPublic } from "@/features/nft/hooks/write/useNftMint";

// Components
import CollectionBanner from "@/components/mint/banner/collectionBanner";
import NFTGrid from "@/components/mint/grid/NFTGrid";
import MintHeader from "@/components/mint/header/mintHeader";
import MintLayout from "@/components/mint/layout/mintLayout";
import MintModal from "@/components/mint/modal/mintModal";
import EmptyState from "@/components/mint/states/emptyStates";
import LoadingState from "@/components/mint/states/loadingState";

interface NFTMetadata {
  tokenId: bigint;
  name: string;
  image: string;
  description: string;
}

export default function MintContainer() {
  const { address, isConnected } = useAccount();

  // Read hooks
  const { data: availableNFTs, isLoading: nftsLoading } = useAvailableNFTs();
  const { data: mintPrice } = useMintPrice();
  const { data: nftName } = useNFTName();
  const { data: nftSymbol } = useNFTSymbol();
  const { data: totalSupply } = useTotalSupply();
  const { data: maxSupply } = useMaxSupply();

  // Write hook
  const mintPublic = useMintPublic();

  // State
  const [selectedNFT, setSelectedNFT] = useState<NFTMetadata | null>(null);
  const [isMinting, setIsMinting] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);

  const handleMint = async () => {
    if (!selectedNFT || !mintPrice) return;

    setIsMinting(true);
    setTxHash(null);

    try {
      const tokenURI = `ipfs://QmExample/${selectedNFT.tokenId}`;

      const tx = await mintPublic.mutateAsync({
        tokenURI,
        value: mintPrice,
      });

      setTxHash(tx);

      setTimeout(() => {
        setSelectedNFT(null);
        setTxHash(null);
      }, 3000);
    } catch (error: unknown) {
      console.error("Mint failed:", error);

      const message =
        error instanceof Error
          ? error.message
          : "Minting failed. Please try again.";

      alert(message);
    } finally {
      setIsMinting(false);
    }
  };

  if (nftsLoading) {
    return (
      <MintLayout>
        <LoadingState />
      </MintLayout>
    );
  }

  return (
    <MintLayout>
      <MintHeader />

      <CollectionBanner
        nftName={nftName}
        nftSymbol={nftSymbol}
        totalSupply={totalSupply}
        maxSupply={maxSupply}
        mintPrice={mintPrice}
      />

      {availableNFTs && availableNFTs.length > 0 ? (
        <NFTGrid availableNFTs={availableNFTs} onSelectNFT={setSelectedNFT} />
      ) : (
        <EmptyState />
      )}

      {selectedNFT && (
        <MintModal
          nft={selectedNFT}
          mintPrice={mintPrice}
          collectionSymbol={nftSymbol}
          isMinting={isMinting}
          txHash={txHash}
          onClose={() => !isMinting && setSelectedNFT(null)}
          onMint={handleMint}
        />
      )}
    </MintLayout>
  );
}
