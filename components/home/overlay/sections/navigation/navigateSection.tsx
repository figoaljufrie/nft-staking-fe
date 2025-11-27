// components/home/overlay/sections/navigation/navigateSection.tsx
"use client";

import { WalletConnectButton } from "@/features/wallet/components/WalletConnectButton";
import { useNetworkStatus } from "@/features/wallet/hooks/useNetwork";
import { useWallet } from "@/features/wallet/hooks/useWallet";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

interface NavigationSectionProps {
  scrollProgress: number;
}

export default function NavigationSection({
  scrollProgress,
}: NavigationSectionProps) {
  const router = useRouter();
  const { isConnected, address, walletType, disconnect } = useWallet();
  const { networkName, isSupported } = useNetworkStatus();

  const navigationItems = [
    { id: 1, label: "MINT_NFT", path: "/mint" },
    { id: 2, label: "DASHBOARD", path: "/dashboard" },
    { id: 3, label: "STAKING", path: "/staking" },
    { id: 4, label: "MY_ASSETS", path: "/assets" },
    { id: 5, label: "COLLECTION", path: "/collection" },
    { id: 6, label: "TOKENS", path: "/tokens" },
  ];

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  const handleDisconnect = () => {
    disconnect();
  };

  return (
    <motion.div
      className="fixed inset-0 pointer-events-auto bg-white overflow-hidden z-[20]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, pointerEvents: 'none' }}
      transition={{
        duration: 0.5,
        ease: "easeInOut",
      }}
    >
      {/* Background Effects */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(34, 211, 238, 0.1) 1px, transparent 1px), 
                           linear-gradient(90deg, rgba(236, 72, 153, 0.1) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
          animation: "matrixScroll 20s linear infinite",
        }}
      />

      <div
        className="absolute top-0 left-0 w-full h-full opacity-[0.05]"
        style={{
          background: `radial-gradient(circle at 20% 30%, rgba(34, 211, 238, 0.2) 0%, transparent 40%),
                       radial-gradient(circle at 80% 70%, rgba(236, 72, 153, 0.2) 0%, transparent 40%)`,
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-8">
        {/* Terminal Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.4 }}
          className="mb-16 text-center"
        >
          <h1 className="text-6xl md:text-7xl font-black text-gray-900 mb-4 font-mono">
            NAVIGATION_HUB
          </h1>
          <div className="flex items-center justify-center gap-4 text-sm font-mono text-gray-600">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_15px_rgba(16,185,129,0.8)]" />
              <span>SYSTEM_ONLINE</span>
            </div>
            <div className="w-px h-4 bg-gray-300" />
            <span>PROTOCOL: ACTIVE</span>
          </div>
        </motion.div>

        {/* Wallet Status Panel */}
        <AnimatePresence>
          {isConnected && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-2xl mb-12 bg-black border-2 border-green-600 rounded-lg overflow-hidden shadow-[0_0_40px_rgba(0,255,65,0.3)]"
            >
              <div className="bg-gray-950 p-4 border-b border-green-600/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  </div>
                  <span className="font-mono text-green-600 font-bold text-sm">
                    wallet_status.dat
                  </span>
                </div>
                <button
                  onClick={handleDisconnect}
                  className="text-xs font-mono text-red-500 hover:text-red-400 transition-colors"
                >
                  &gt; DISCONNECT
                </button>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-950 border border-green-600/30 rounded p-3">
                  <div className="text-xs text-green-600 font-mono font-bold mb-1">
                    WALLET_TYPE
                  </div>
                  <div className="text-sm text-white font-mono">
                    {walletType}
                  </div>
                </div>
                <div className="bg-gray-950 border border-green-600/30 rounded p-3">
                  <div className="text-xs text-green-600 font-mono font-bold mb-1">
                    ADDRESS
                  </div>
                  <div className="text-xs text-white font-mono truncate">
                    {address}
                  </div>
                </div>
                <div className="bg-gray-950 border border-green-600/30 rounded p-3">
                  <div className="text-xs text-green-600 font-mono font-bold mb-1">
                    NETWORK
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-white font-mono">
                      {networkName}
                    </span>
                    <span
                      className={`text-xs font-mono font-bold ${
                        isSupported ? "text-emerald-400" : "text-red-500"
                      }`}
                    >
                      {isSupported ? "✓" : "✗"}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Connect Wallet (if not connected) */}
        <AnimatePresence>
          {!isConnected && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="mb-12"
            >
              <WalletConnectButton />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {navigationItems.map((item, index) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: 0.15 + index * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleNavigation(item.path)}
              className="relative group"
            >
              <div className="bg-black border-2 border-[#003B00]/50 rounded-lg p-8 overflow-hidden hover:border-green-600 transition-all hover:shadow-[0_0_40px_rgba(0,255,65,0.5)]">
                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#00FF41] to-[#008F11] opacity-0 group-hover:opacity-10 transition-opacity" />

                {/* Animated pulse border */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#00FF41] via-[#008F11] to-[#00FF41] opacity-15 group-hover:opacity-100 transition-opacity blur-sm animate-pulse" />

                {/* Corner accents */}
                <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-green-600 opacity-60" />
                <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-green-600 opacity-60" />
                <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-green-600 opacity-60" />
                <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-green-600 opacity-60" />

                <div className="relative z-10 flex flex-col items-center gap-4">
                  <div className="text-xl font-bold text-white font-mono group-hover:text-green-400 transition-colors">
                    {item.label}
                  </div>
                  <div className="text-xs text-green-600 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                    &gt; NAVIGATE
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Footer Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-gray-500 font-mono">
            &gt; Select destination to proceed
          </p>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes matrixScroll {
          0% {
            background-position: 0 0;
          }
          100% {
            background-position: 50px 50px;
          }
        }
      `}</style>
    </motion.div>
  );
}
