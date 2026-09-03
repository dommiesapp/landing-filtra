/** Glifos de marca para redes sociales (usan currentColor). */

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M14 8.5V6.75c0-.75.5-.92.85-.92H16.9V3.02L14.02 3C10.9 3 10.2 5.28 10.2 6.75V8.5H8.4v3h1.8V21h3.8v-9.5h2.55l.35-3H14Z" />
    </svg>
  );
}
