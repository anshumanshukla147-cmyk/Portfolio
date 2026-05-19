const ParticlesBackground = () => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-[-12%] top-10 h-72 w-72 rounded-full bg-red-700/15 blur-2xl" />
      <div className="absolute right-[-10%] top-24 h-80 w-80 rounded-full bg-red-950/12 blur-2xl" />
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-2xl" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,245,255,0.08),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(124,58,237,0.08),transparent_26%)]" />
    </div>
  );
};

export default ParticlesBackground;
