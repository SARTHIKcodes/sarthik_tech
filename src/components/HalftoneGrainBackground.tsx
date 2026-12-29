export function HalftoneGrainBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[var(--bg)] transition-colors duration-500"
    >
      {/* Soft, restrained tonal luminance (minimal gradient) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 60% at 62% 38%, var(--lum-1) 0%, var(--lum-2) 42%, transparent 74%)',
        }}
      />

      {/* Subtle halftone dot matrix */}
      <div
        className="halftone-dots absolute inset-0 opacity-45"
        style={{
          maskImage:
            'radial-gradient(ellipse 78% 68% at 58% 42%, black 10%, rgba(0,0,0,0.35) 55%, transparent 90%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 78% 68% at 58% 42%, black 10%, rgba(0,0,0,0.35) 55%, transparent 90%)',
        }}
      />

      {/* Tactile film grain overlay */}
      <div className="grain-overlay absolute inset-0 opacity-[0.22] mix-blend-overlay" />

      {/* Soft edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, transparent 50%, var(--vignette) 100%)',
        }}
      />
    </div>
  );
}
