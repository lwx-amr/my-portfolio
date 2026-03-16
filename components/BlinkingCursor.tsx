export function BlinkingCursor({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`cursor inline-block ${className}`}>
      █
    </span>
  );
}
