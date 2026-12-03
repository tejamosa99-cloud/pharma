/** App name and logo in ONE place. */
export const BRAND = {
  name: "Aarogya",
  concept: "Concept for Tata 1mg",
};

export const LogoMark = ({ size = 42 }) => (
  <svg width={size} height={size} viewBox="0 0 42 42" aria-hidden="true">
    <rect width="42" height="42" rx="12" fill="var(--brand)" />
    <path d="M10 13a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4h-8l-6 5v-5a4 4 0 0 1-4-4z" fill="#fff" />
    <path d="M21 13.5v9M16.5 18h9" stroke="var(--brand)" strokeWidth="3" strokeLinecap="round" />
  </svg>
);
