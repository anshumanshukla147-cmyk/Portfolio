import { MessageSquare } from 'lucide-react';

const WhatsAppFloat = () => {
  return (
    <a
      href="https://wa.me/91894682689"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-3 rounded-full border border-accent/20 bg-slate-950/95 px-4 py-3 text-sm font-semibold text-white shadow-[0_0_40px_rgba(0,245,255,0.28)] transition duration-300 hover:-translate-y-1 hover:bg-accent/20 hover:text-accent"
    >
      <MessageSquare className="h-5 w-5 text-accent" />
      WhatsApp
    </a>
  );
};

export default WhatsAppFloat;
