type SocialName = "Instagram" | "TikTok" | "WhatsApp" | "Facebook" | "Snapchat" | "YouTube" | "X";
const socialLinks: { name: SocialName; url: string }[] = [
  { name: "Instagram", url: "https://www.instagram.com/meersonsgroup/" },
  { name: "TikTok", url: "https://www.tiktok.com/@meersonsgroupofcompanies" },
  { name: "WhatsApp", url: "https://wa.me/923452519696" },
  { name: "Facebook", url: "https://www.facebook.com/share/1Cjfun3MUQ/" },
  { name: "Snapchat", url: "https://www.snapchat.com/add/meersonsgroup25?share_id=t22fB89KtLg&locale=en-US" },
  { name: "YouTube", url: "https://youtube.com/@meersonsgroupofcompaniesmsg?si=eBi_-dyqf8UDegyJ" },
  { name: "X", url: "https://x.com/CompaniesMeer" },
];
function SocialIcon({ name }: { name: SocialName }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name==="Instagram" && <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></>}
    {name==="TikTok" && <path d="M14 3v12a4.5 4.5 0 1 1-4.5-4.5M14 3c0 4 3 6 7 6" strokeWidth="2.5"/>}
    {name==="WhatsApp" && <><path d="M20.5 17.5A9.5 9.5 0 1 0 4 17l-1.5 4.5L7 20a9.5 9.5 0 0 0 13.5-2.5Z"/><path d="M8 7c-3 4 5 12 9 9l-1-3-3 1-3-3 1-3Z"/></>}
    {name==="Facebook" && <path d="M14 22V13h3l.6-4H14V6.5c0-1.2.4-2.1 2.4-2.1H18V1.2C17 1 15.7 1 14.5 1 11.5 1 10 2.9 10 6v3H7v4h3v9" fill="currentColor" stroke="none"/>}
    {name==="Snapchat" && <path d="M12 3c-4 0-5 3-5 6l-.5 2c-.4.8-1.6.2-2.1.6-.8.7 1.1 1.5 2 2s-1 2.6-3.4 3.5c.4 1.1 2 .9 3 1.1l.8 1.4c1-.1 2-.3 3 .5 1.7 1.3 2.7 1.3 4.4 0 1-.8 2-.6 3-.5l.8-1.4c1-.2 2.6 0 3-1.1-2.4-.9-4.3-3-3.4-3.5s2.8-1.3 2-2c-.5-.4-1.7.2-2.1-.6L17 9c0-3-1-6-5-6Z"/>}
    {name==="YouTube" && <><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3Z" fill="currentColor" stroke="none"/></>}
    {name==="X" && <><path d="M4 3h4l12 18h-4L4 3Z"/><path d="m20 3-7 8M4 21l7-8"/></>}
  </svg>;
}
export function SocialLinks({ compact = false }: { compact?: boolean }) {
  return <div className="meer-social-links">{socialLinks.map(item=><a key={item.name} href={item.url} target="_blank" rel="noopener noreferrer" aria-label={item.name==="X" ? "X (Twitter)" : item.name} title={item.name==="X" ? "X (Twitter)" : item.name}><SocialIcon name={item.name}/>{!compact && <span>{item.name==="X" ? "X / Twitter" : item.name}</span>}</a>)}</div>;
}
export function ContactButtons() {
  return <div className="meer-contact-buttons"><a href="tel:+92515426606" className="meer-button meer-button-gold"><span aria-hidden="true">☎</span> Call</a><a href="https://wa.me/923452519696" target="_blank" rel="noopener noreferrer" className="meer-button meer-button-green"><SocialIcon name="WhatsApp"/> WhatsApp</a></div>;
}
export function FloatingWhatsApp() {
  return <><a href="https://wa.me/923452519696" target="_blank" rel="noopener noreferrer" aria-label="Chat with Meer Sons on WhatsApp" title="WhatsApp" className="meer-float-wa"><SocialIcon name="WhatsApp"/></a><div className="meer-mobile-contact-bar"><ContactButtons/></div></>;
}
