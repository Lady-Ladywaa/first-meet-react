export default function HeroSection() {
  return (
    <section className="text-center py-8 bg-slate-50">
      <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight mb-2">Pokémon</h1>
      <p className="text-lg font-medium text-slate-600 mb-6">Random your Pokémon</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto px-4"></div>
    </section>
  );
}