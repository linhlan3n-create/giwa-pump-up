export default function CreateToken() {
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

      <section className="max-w-xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-8">Create Token</h1>

        <div className="space-y-5">
          <div>
            <label className="block text-sm text-zinc-400 mb-1">Token Name</label>
            <input className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 outline-none focus:border-emerald-500" placeholder="e.g. Pump Token" />
          </div>

          <div>
            <label className="block text-sm text-zinc-400 mb-1">Symbol</label>
            <input className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 outline-none focus:border-emerald-500" placeholder="e.g. PUMP" />
          </div>

          <div>
            <label className="block text-sm text-zinc-400 mb-1">Description</label>
            <textarea className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 outline-none focus:border-emerald-500 h-24" placeholder="Short description" />
          </div>

          <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-black font-medium py-3 rounded-xl mt-4">
            Create Token
          </button>
        </div>
      </section>

      <footer className="border-t border-zinc-800 py-6 text-center text-sm text-zinc-500">
        Powered by Ammora
      </footer>
    </main>
  );
}
