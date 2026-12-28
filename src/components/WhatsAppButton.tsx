import { buildGeneralChatMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl(buildGeneralChatMessage())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-primary text-on-primary border border-accent-gold shadow-lg hover:bg-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold whitespace-nowrap"
    >
      <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12.03 2a9.96 9.96 0 0 0-8.49 15.17L2 22l4.97-1.5A9.96 9.96 0 1 0 12.03 2Zm5.8 14.12c-.24.68-1.42 1.3-1.96 1.38-.5.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.16 1.36 2.46 1.51.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.07.12.07.7-.17 1.38Z" />
      </svg>
      <span className="font-label text-sm font-semibold hidden sm:inline">
        Chat on WhatsApp
      </span>
    </a>
  );
}
