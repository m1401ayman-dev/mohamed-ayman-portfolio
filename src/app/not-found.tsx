import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="technical-grid relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black px-6 text-center">
      <div className="pointer-events-none absolute inset-0 soft-vignette" />
      <div className="relative z-10 premium-surface max-w-xl px-7 py-12 sm:px-12 sm:py-14">
        <div className="mb-5 font-syne text-[8rem] font-extrabold leading-none tracking-[-0.08em] text-gold-gradient opacity-[0.30] sm:text-[10rem]">
          404
        </div>
        <h1 className="mb-4 font-syne text-3xl font-bold tracking-[-0.04em] text-white">Page not found</h1>
        <p className="mx-auto mb-10 max-w-sm text-sm leading-relaxed text-white/[0.46]">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="group relative inline-flex min-h-[3.25rem] items-center justify-center overflow-hidden border border-gold/[0.72] bg-gradient-to-r from-gold via-gold2 to-gold px-9 py-3.5 font-syne text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-black transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_26px_90px_rgba(200,168,75,0.28)]"
        >
          Return Home
        </Link>
      </div>
    </div>
  )
}
