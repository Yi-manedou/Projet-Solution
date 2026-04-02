function HeroSection({ title, description }) {
  return (
    <section className="text-center py-24 px-6">
      <h1 className="text-5xl font-bold mb-6 text-slate-800">{title}</h1>
      <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-8">
        {description}
      </p>
    </section>
  );
}

export default HeroSection;