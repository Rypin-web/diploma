export function BgPattern() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10"
      style={{
        background: `
          repeating-linear-gradient(
            45deg,
            hsl(var(--foreground)) 0px,
            hsl(var(--muted)) 2px,
            hsl(var(--foreground)) 4px,
            hsl(var(--border)) 6px
          )
        `,
      }}
    />
  );
}