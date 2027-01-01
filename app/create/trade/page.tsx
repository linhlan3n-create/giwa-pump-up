export default function Trade() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <a href="/" className="text-xl font-bold">GIWA PUMP UP</a>
          <button className="bg-emerald-500 hover:bg-emerald-600 text-black font-medium px-5 py-2 rounded-full text-sm">
            Connect Wallet
          </button>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold mb-6">Trade · Graduate</h1>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <p className="text-zinc-400 mb-4">Select a token to trade or view graduation status.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {["$PUMP", "$GIWA", "$UP"].map((token) => (
              <div key={token} className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 hover:border-emerald-500 cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-emerald-400 rounded-full" />
                  <div>
                    <p className="font-medium">{token}</p>
                    <p className="text-xs text-zinc-500">Coming soon</p>
                  </div>
                </div>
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
