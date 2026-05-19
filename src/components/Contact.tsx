import { useRef, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { sendForm } from '@emailjs/browser';
import { Mail, Send, MessageSquare } from 'lucide-react';

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formRef.current) return;

    setStatus('sending');

    try {
      await sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
      formRef.current.reset();
      window.setTimeout(() => setStatus('idle'), 4200);
    } catch (error) {
      console.error(error);
      setStatus('error');
      window.setTimeout(() => setStatus('idle'), 4200);
    }
  };

  return (
    <section id="contact" className="space-y-8 rounded-[3rem] border border-white/10 bg-white/5 p-8 shadow-glass backdrop-blur-xl md:p-12">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <p className="text-sm uppercase tracking-[0.4em] text-accent">Contact</p>
        <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Let’s build something exceptional together.</h2>
        <p className="max-w-3xl text-lg leading-8 text-slate-300">
          Tell me about your project, idea, or opportunity. I’m always eager to collaborate, learn, and create high-quality digital experiences.
        </p>
      </motion.div>
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="glass-card rounded-[2rem] border-white/10 p-8"
        >
          <div className="flex flex-col gap-4 text-white">
            <div className="flex items-center gap-4">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-accent/10 text-accent shadow-glow">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Reach out</p>
                <p className="mt-2 text-xl font-semibold">anshumanshukla147@gmail.com</p>
              </div>
            </div>
            <div className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-5 text-white shadow-glow">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-400">WhatsApp</p>
                  <p className="mt-2 text-xl font-semibold">+91 89468 2689</p>
                </div>
                <a
                  href="https://wa.me/91894682689"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 rounded-full border border-accent/20 bg-accent/10 px-4 py-3 text-sm font-semibold text-accent transition hover:-translate-y-1 hover:bg-accent/20 hover:text-white"
                >
                  <MessageSquare className="h-5 w-5" /> Chat
                </a>
              </div>
              <p className="text-sm text-slate-300">Click to open a professional WhatsApp chat for fast follow-up and scheduling.</p>
            </div>
          </div>
          <p className="mt-2 text-slate-300">I respond quickly to meaningful opportunities and enjoy working across AI, web, and product systems.</p>
        </motion.div>
        <motion.form
          ref={formRef}
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="space-y-5 rounded-[2rem] border border-white/10 bg-slate-950/60 p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-200">
              <span>Name</span>
              <input
                name="from_name"
                type="text"
                required
                placeholder="Anshuman Shukla"
                className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </label>
            <label className="space-y-2 text-sm text-slate-200">
              <span>Email</span>
              <input
                name="reply_to"
                type="email"
                required
                placeholder="hello@example.com"
                className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </label>
          </div>
          <label className="space-y-2 text-sm text-slate-200">
            <span>Message</span>
            <textarea
              name="message"
              rows={5}
              required
              placeholder="Tell me about your next project..."
              className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </label>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-4 text-sm font-semibold text-slate-950 transition hover:-translate-y-1 hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'}
              <Send className="ml-3 h-4 w-4" />
            </button>
            <p className="text-sm text-slate-400">
              {status === 'success' && 'Message sent successfully! I will reply soon.'}
              {status === 'error' && 'Something went wrong. Please try again or email directly.'}
            </p>
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
