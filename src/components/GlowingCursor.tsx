import { useEffect, useState } from 'react';

const GlowingCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const move = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };
    window.addEventListener('mousemove', move);
    const enter = () => setHover(true);
    const leave = () => setHover(false);
    document.querySelectorAll('button, a, input, textarea').forEach((el) => {
      el.addEventListener('mouseenter', enter);
      el.addEventListener('mouseleave', leave);
    });
    return () => {
      window.removeEventListener('mousemove', move);
      document.querySelectorAll('button, a, input, textarea').forEach((el) => {
        el.removeEventListener('mouseenter', enter);
        el.removeEventListener('mouseleave', leave);
      });
    };
  }, []);

  return (
    <>
      <div
        className={`pointer-events-none fixed left-0 top-0 z-50 hidden h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent transition-transform duration-150 ease-out md:block ${
          hover ? 'scale-125 bg-accent/90 shadow-[0_0_30px_rgba(0,245,255,0.65)]' : 'bg-accent/70'
        }`}
        style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}
      />
      <div
        className="pointer-events-none fixed left-0 top-0 z-40 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-2xl"
        style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}
      />
    </>
  );
};

export default GlowingCursor;
