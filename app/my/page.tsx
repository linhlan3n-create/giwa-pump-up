"use client";

import { ConnectButton } from "../components/ConnectButton";
import { useAccount } from "wagmi";

export default function MyPage() {
  const { address, isConnected } = useAccount();

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <a href="/" className="text-xl font-bold">GIWA PUMP UP</a>
          <ConnectButton />
        </div>
      </header>

      <section className="max-w-xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-8">My Page</h1>

        {isConnected ? (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <p className="text-zinc-400 text-sm mb-1">Connected Wallet</p>
            <p className="font-mono text-lg break-all">{address}</p>
            <p className="text-emerald-400 text-sm mt-4">Wallet connected successfully</p>
          </div>
        ) : (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-center">
            <p className="text-zinc-400 mb-4">Connect your wallet to view this page.</p>
            <ConnectButton />
          </div>
        )}
      </section>

      <footer className="border-t border-zinc-800 py-6 text-center text-sm text-zinc-500">
        Powered by Ammora
      </footer>
    </main>
  );
}
