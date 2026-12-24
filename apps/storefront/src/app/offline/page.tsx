import Link from 'next/link';

export default function OfflinePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#041812] px-6 text-[#FDFBF7]">
      <section className="w-full max-w-md rounded-3xl border border-[#C5A059]/40 bg-black/30 p-8 text-center shadow-2xl">
        <div className="mb-4 text-4xl">👑</div>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">Crown Perfume &amp; Attar</p>
        <h1 className="mt-3 font-serif text-3xl font-bold">You’re offline</h1>
        <p className="mt-3 text-sm leading-relaxed text-white/70">
          Your connection is unavailable. Reopen the Crown app when you’re online to refresh products and send WhatsApp enquiries.
        </p>
        <Link href="/" className="mt-6 inline-flex rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C5A059] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#041812]">
          Try again
        </Link>
      </section>
    </main>
  );
}
