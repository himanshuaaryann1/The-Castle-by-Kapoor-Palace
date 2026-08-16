import { buildGenericWhatsAppUrl } from "../lib/whatsapp";

export default function WhatsAppFloat() {
  return (
    <a
      href={buildGenericWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Kapoor Palace on WhatsApp"
      className="group fixed bottom-6 right-5 z-50 flex items-center gap-3 rounded-full bg-[#25D366] py-3 pl-3 pr-3 shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-all duration-300 hover:pr-5 sm:bottom-8 sm:right-8"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7 fill-white">
        <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.386.671 4.61 1.834 6.501L4 29l7.699-1.789A11.94 11.94 0 0 0 16.001 27C22.629 27 28 21.627 28 15S22.629 3 16.001 3Zm0 21.75c-1.99 0-3.86-.556-5.457-1.522l-.39-.232-4.578 1.063 1.093-4.463-.254-.406A9.708 9.708 0 0 1 5.25 15c0-5.928 4.823-10.75 10.751-10.75S26.75 9.072 26.75 15 21.929 24.75 16.001 24.75Zm5.723-8.11c-.313-.157-1.85-.913-2.137-1.017-.287-.104-.496-.157-.705.157-.209.313-.809 1.017-.992 1.226-.183.209-.365.235-.678.078-.313-.157-1.322-.487-2.518-1.554-.931-.83-1.56-1.856-1.744-2.169-.183-.313-.02-.482.138-.638.141-.14.313-.365.47-.548.157-.183.209-.313.313-.522.104-.209.052-.391-.026-.548-.078-.157-.705-1.7-.966-2.328-.254-.61-.512-.527-.705-.537l-.6-.01c-.209 0-.548.078-.835.391-.287.313-1.095 1.07-1.095 2.61s1.122 3.028 1.278 3.237c.157.209 2.208 3.372 5.35 4.728.747.323 1.33.516 1.784.66.75.239 1.432.205 1.972.124.601-.09 1.85-.756 2.111-1.487.261-.73.261-1.356.183-1.487-.078-.13-.287-.209-.6-.365Z" />
      </svg>
      <span className="max-w-0 overflow-hidden whitespace-nowrap font-sans text-sm font-medium text-white transition-all duration-300 group-hover:max-w-[140px]">
        WhatsApp Us
      </span>
    </a>
  );
}
