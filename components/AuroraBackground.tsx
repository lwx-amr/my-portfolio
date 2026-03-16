export function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Primary aurora layer */}
      <div
        className="absolute inset-[-20%] opacity-90"
        style={{
          background: `
            radial-gradient(circle at 20% 20%, var(--aurora-a), transparent 28%),
            radial-gradient(circle at 80% 15%, var(--aurora-b), transparent 24%),
            radial-gradient(circle at 60% 80%, var(--aurora-c), transparent 28%),
            radial-gradient(circle at 35% 55%, var(--aurora-b), transparent 22%),
            radial-gradient(circle at 75% 60%, var(--aurora-a), transparent 20%)
          `,
          animation: "auroraShift 45s ease-in-out infinite",
        }}
      />
      {/* Secondary aurora layer — reverse for parallax depth */}
      <div
        className="absolute inset-[-20%] opacity-60"
        style={{
          background: `
            radial-gradient(circle at 70% 30%, var(--aurora-c), transparent 26%),
            radial-gradient(circle at 25% 70%, var(--aurora-a), transparent 22%),
            radial-gradient(circle at 50% 40%, var(--aurora-b), transparent 20%)
          `,
          animation: "auroraShiftReverse 60s ease-in-out infinite",
        }}
      />
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:72px_72px] opacity-35" />
      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 60%, var(--background) 100%)",
        }}
      />
    </div>
  );
}
