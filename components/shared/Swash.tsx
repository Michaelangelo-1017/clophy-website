/** Italic headline word with a curved line drawn underneath. */
export function Swash({ children }: { children: string }) {
  return (
    <span className="swash">
      {children}
      <svg viewBox="0 0 320 24" preserveAspectRatio="none" aria-hidden="true">
        <path d="M2 15C48 3 98 1 152 9S262 21 318 4C268 25 206 22 150 14S50 8 2 15Z" />
      </svg>
    </span>
  );
}
