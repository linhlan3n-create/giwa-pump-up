"use client";

import { useAccount, useConnect, useDisconnect } from "wagmi";
import { injected } from "wagmi/connectors";

export function ConnectButton() {
  const { address, isConnected } = useAccount();
  const { connect } = useConnect();
  const { disconnect } = useDisconnect();

  if (isConnected) {
    return (
      <button
        onClick={() => disconnect()}
        className="bg-emerald-500 hover:bg-emerald-600 text-black font-medium px-5 py-2 rounded-full text-sm"
      >
        {address?.slice(0, 6)}...{address?.slice(-4)}
      </button>
    );
  }

  return (
    <button
      onClick={() => connect({ connector: injected() })}
      className="bg-emerald-500 hover:bg-emerald-600 text-black font-medium px-5 py-2 rounded-full text-sm"
    >
      Connect Wallet
    </button>
  );
}
