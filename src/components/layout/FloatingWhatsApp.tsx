import { links } from "@/data/site";

/** Desktop-only floating WhatsApp button; the label slides out on hover. Phones use the bottom bar. */
export function FloatingWhatsApp() {
  return (
    <a
      href={links.whatsapp()}
      target="_blank"
      rel="noopener noreferrer"
      data-track="whatsapp"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-24 right-8 z-30 hidden h-14 items-center overflow-hidden rounded-full bg-[#1f7a4d] pl-[17px] pr-[17px] text-ivory shadow-[0_12px_30px_-10px_rgb(11_27_51/0.6)] transition-[padding,background-color] duration-500 ease-luxe hover:bg-[#186a42] hover:pr-6 lg:flex"
    >
      <span className="ping-soft pointer-events-none absolute left-[9px] top-[9px] size-9 rounded-full bg-ivory/25" aria-hidden="true" />
      <svg viewBox="0 0 24 24" aria-hidden="true" className="relative size-[22px] shrink-0 fill-current">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.06c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2.01.89 2.16.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.12.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.92-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z" />
      </svg>
      <span className="relative max-w-0 whitespace-nowrap text-[0.72rem] font-caps uppercase tracking-[0.18em] opacity-0 transition-all duration-500 ease-luxe group-hover:ml-3 group-hover:max-w-40 group-hover:opacity-100 group-focus-visible:ml-3 group-focus-visible:max-w-40 group-focus-visible:opacity-100">
        Chat with us
      </span>
    </a>
  );
}
