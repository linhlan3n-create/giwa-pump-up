export default function Home() {
  const tokens = [
    { name: "PUMP", symbol: "$PUMP", status: "Coming soon" },
    { name: "GIWA", symbol: "$GIWA", status: "Coming soon" },
    { name: "UP", symbol: "$UP", status: "Coming soon" },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-950 to-zinc-900 text-zinc-100">
      {/* Header */}
      <header className="border-b border-zinc-800/50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-emerald-400 rounded-lg" />
              <h1 className="text-xl font-bold tracking-tight">GIWA PUMP UP</h1>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm text-zinc-400">
              <a href="#" className="text-white">Home</a>
              <a href="#" className="hover:text-white">Create Token</a>
              <a href="#" className="hover:text-white">Trade · Graduate</a>
              <a href="#" className="hover:text-white">My Page</a>
            </nav>
          </div>
          <button className="bg-emerald-500 hover:bg-emerald-600 text-black font-medium px-5 py-2 rounded-full text-sm">
            Connect Wallet
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-12 pb-8">
        <div className="flex flex-col lg:flex-row items-center gap-10">
          <div className="flex-1">
            <p className="text-emerald-400 text-sm font-medium mb-3">
              GIWA Sepolia · Chain ID 91342 · Ammora SDK 0.4.4
            </p>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-4">
              GIWA PUMP UP
            </h2>
            <p className="text-xl text-zinc-300 mb-2">
              Building a memecoin launchpad on GIWA.
            </p>
            <p className="text-zinc-400">
              Create, trade, and graduate your tokens.
            </p>
          </div>

          {/* Logo */}
          <div className="w-full lg:w-80 h-80 bg-gradient-to-br from-violet-600/20 to-emerald-500/20 border border-zinc-700 rounded-3xl flex items-center justify-center">
            <div className="text-center">
              <div className="w-24 h-24 mx-auto bg-gradient-to-br from-violet-500 to-emerald-400 rounded-2xl mb-4" />
              <p className="text-zinc-400 text-sm">GIWA PUMP UP</p>
            </div>
          </div>
        </div>
      </section>

      {/* Top Tokens */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
          <h3 className="text-lg font-semibold mb-4">Top 3 by market cap</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {tokens.map((token, i) => (
              <div key={i} className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-emerald-400 rounded-full" />
                  <div>
                    <p className="font-medium">{token.symbol}</p>
                    <p className="text-xs text-zinc-500">{token.name}</p>
                  </div>
                </div>
                <p className="text-sm text-zinc-400">Market cap</p>
                <p className="font-semibold">—</p>
                <p className="text-xs text-emerald-400 mt-2">{token.status}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-800 py-6 text-center text-sm text-zinc-500">
        Powered by Ammora
      </footer>
    </main>
  );
}
