/**
 * Ambient, continuously-animating background layer sitting behind all content.
 * Pure CSS animation (no per-frame JS) so it stays cheap even with particles.
 */
export default function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[var(--color-bg)]">
      {/* faint grid */}
      <div className="absolute inset-0 bg-grid opacity-60" />

      {/* glowing blobs */}
      <div className="absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-[var(--color-primary)]/20 blur-[120px] animate-[blob_var(--animate-blob,12s)_ease-in-out_infinite]" />
      <div className="absolute right-[-10rem] top-1/3 h-[24rem] w-[24rem] rounded-full bg-[var(--color-accent)]/20 blur-[120px] [animation:blob_14s_ease-in-out_infinite_2s]" />
      <div className="absolute bottom-[-8rem] left-1/3 h-[22rem] w-[22rem] rounded-full bg-[var(--color-primary)]/10 blur-[110px] [animation:blob_16s_ease-in-out_infinite_1s]" />

      {/* tiny particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-[var(--color-primary)]/40"
            style={{
              width: `${2 + (i % 3)}px`,
              height: `${2 + (i % 3)}px`,
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              animation: `float ${6 + (i % 5)}s ease-in-out infinite`,
              animationDelay: `${(i % 6) * 0.6}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
