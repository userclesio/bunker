export default function HeroHeader() {
  return (
    <header className="relative py-16 px-4 text-center overflow-hidden">
      {/* background glow blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-neon-purple/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[200px] bg-neon-cyan/8 rounded-full blur-[80px]" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-900/20 text-purple-300 text-xs font-medium mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-neon-purple animate-pulse" />
          Premium Service Marketplace
        </div>

        <h1 className="font-orbitron text-5xl md:text-7xl font-black tracking-wider mb-4">
          <span className="gradient-text glow-purple">BUNKER</span>
        </h1>

        <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
          Discover top-tier services. Browse samples, compare prices,
          and connect directly with experts.
        </p>

        {/* decorative line */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <div className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-neon-purple/60" />
          <div className="w-2 h-2 rounded-full bg-neon-purple" />
          <div className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-neon-cyan/60" />
        </div>
      </div>
    </header>
  );
}
