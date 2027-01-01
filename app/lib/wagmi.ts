import { http, createConfig } from "wagmi";
import { defineChain } from "viem";

export const giwaSepolia = defineChain({
  id: 91342,
  name: "GIWA Sepolia",
  nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: {
    default: { http: ["https://sepolia-rpc.giwa.io"] },
  },
  blockExplorers: {
    default: { name: "Explorer", url: "https://sepolia-explorer.giwa.io" },
  },
});

export const config = createConfig({
  chains: [giwaSepolia],
  transports: {
    [giwaSepolia.id]: http(),
  },
});
