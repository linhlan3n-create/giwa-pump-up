export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">GIWA PUMP UP</h1>
        <button className="bg-violet-600 hover:bg-violet-700 px-4 py-2 rounded-lg text-sm">
          Connect Wallet
        </button>
      </header>

      <section className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Launch your memecoin on GIWA
        </h2>
        <p className="text-zinc-400 text-lg mb-8">
          Create, trade, and graduate tokens with bonding curves.
        </p>
        <div className="flex gap-4 justify-center">
          <button className="bg-violet-600 hover:bg-violet-700 px-6 py-3 rounded-xl font-medium">
            Create Token
          </button>
          <button className="border border-zinc-700 hover:bg-zinc-900 px-6 py-3 rounded-xl font-medium">
            Explore
          </button>
        </div>
      </section>

      <footer className="border-t border-zinc-800 py-6 text-center text-sm text-zinc-500">
        Powered by Ammora
      </footer>
    </main>
  );
}
