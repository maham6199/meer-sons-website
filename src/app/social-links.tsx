type SocialName = "Instagram" | "TikTok" | "WhatsApp";

const socialLinks: { name: SocialName; url: string }[] = [
  { name: "Instagram", url: "https://www.instagram.com/meersonsgroup/" },
  { name: "TikTok", url: "https://www.tiktok.com/@meersonsgroupofcompanies" },
  { name: "WhatsApp", url: "https://wa.me/923452519696" },
];

function SocialIcon({ name }: { name: SocialName }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true">
      {name === "Instagram" ? (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </>
      ) : name === "TikTok" ? (
        <path d="M14 3v12a4.5 4.5 0 1 1-4.5-4.5M14 3c0 4 3 6 7 6" strokeWidth="2.5" />
      ) : (
        <>
          <path d="M20.5 17.5A9.5 9.5 0 1 0 4 17l-1.5 4.5L7 20a9.5 9.5 0 0 0 13.5-2.5Z" />
          <path d="M8 7c-3 4 5 12 9 9l-1-3-3 1-3-3 1-3Z" />
        </>
      )}
    </svg>
  );
}

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {socialLinks.map(item => (
        <a key={item.name} href={item.url} target="_blank"
          rel="noopener noreferrer" aria-label={item.name} title={item.name}
          className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/50 bg-[#121110] px-3 py-2 text-[#eac568] transition hover:bg-[#d4af37] hover:text-black">
          <SocialIcon name={item.name} />
          {!compact && <span className="text-xs font-semibold">{item.name}</span>}
        </a>
      ))}
    </div>
  );
}

export function FloatingWhatsApp() {
  return (
    <a href="https://wa.me/923452519696"
      target="_blank" rel="noopener noreferrer"
      aria-label="Chat with Meer Sons on WhatsApp"
      className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-full bg-[#128c46] px-4 py-4 font-bold text-white shadow-xl hover:bg-[#0f723a]">
      <SocialIcon name="WhatsApp" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
