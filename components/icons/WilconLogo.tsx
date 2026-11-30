export default function WilconLogo({ size = 18 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size }}
      className="inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[4px] bg-[#006B3F] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)]"
    >
      <svg
        width={Math.round(size * 0.78)}
        height={Math.round(size * 0.78)}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Architectural roof chevron (Wilcon Depot gold accent) */}
        <path
          d="M3 10.5L12 3.5L21 10.5"
          stroke="#F5B82E"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Crisp geometric W monogram */}
        <path
          d="M5.5 12.2L8.1 19.5L12 13.8L15.9 19.5L18.5 12.2"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
