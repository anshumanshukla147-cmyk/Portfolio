const AIDivider = ({ label }: { label: string }) => {
  return (
    <section className="relative overflow-hidden py-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,245,255,0.08),transparent_30%),radial-gradient(circle_at_bottom,rgba(124,58,237,0.08),transparent_30%)]" />
      <div className="relative mx-auto flex max-w-7xl items-center justify-center gap-4 rounded-[3rem] border border-white/10 bg-white/5 px-6 py-12 text-center shadow-glass backdrop-blur-xl">
        <div className="h-16 w-16 rounded-full border border-accent/20 bg-accent/10 shadow-[0_0_60px_rgba(0,245,255,0.15)]" />
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-accent">AI Experience</p>
          <h2 className="text-2xl font-semibold text-white">{label}</h2>
        </div>
      </div>
    </section>
  );
};

export default AIDivider;
