const YouTubeIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const TikTokIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.3 0 .59.05.86.12V9.01a6.27 6.27 0 0 0-.86-.06 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.55a8.19 8.19 0 0 0 4.77 1.52V6.69h-1.01z" />
  </svg>
);

export default function SocialIcons({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-6 ${className}`}>
      <a
        href="https://youtube.com/@yessi-dt1rb?si=wy0S5Mk8HHL9kgjk"
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-600 hover:text-brand-red transition-colors"
        aria-label="YouTube"
      >
        <YouTubeIcon />
      </a>
      <a
        href="https://vm.tiktok.com/ZS98Td5pFVYWN-FIi3T/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-600 hover:text-brand-red transition-colors"
        aria-label="TikTok"
      >
        <TikTokIcon />
      </a>
    </div>
  );
}
