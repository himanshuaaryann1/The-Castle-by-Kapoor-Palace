import { BRAND } from "./content";

export interface EnquiryFormData {
  fullName: string;
  phone: string;
  whatsapp: string;
  email: string;
  venue: string;
  eventType: string;
  eventDate: string;
  altDate: string;
  guestCount: string;
  budget: string;
  catering: string;
  requirements: string;
}

export function buildEnquiryWhatsAppUrl(data: EnquiryFormData): string {
  const lines = [
    "Hello Kapoor Palace, I would like to enquire about booking.",
    "",
    `Name: ${data.fullName || "-"}`,
    `Phone: ${data.phone || "-"}`,
    `WhatsApp: ${data.whatsapp || "-"}`,
    `Email: ${data.email || "-"}`,
    `Preferred Venue: ${data.venue || "-"}`,
    `Event Type: ${data.eventType || "-"}`,
    `Event Date: ${data.eventDate || "-"}`,
    `Alternative Date: ${data.altDate || "-"}`,
    `Expected Guests: ${data.guestCount || "-"}`,
    `Budget: ${data.budget || "-"}`,
    `Catering Preference: ${data.catering || "-"}`,
    `Additional Requirements: ${data.requirements || "-"}`,
    "",
    "Please share availability and further details.",
  ];
  const message = lines.join("\n");
  return `https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export function buildGenericWhatsAppUrl(intro?: string): string {
  const message =
    intro ||
    "Hello Kapoor Palace, I would like to know more about The Castle and Golden Bliss for my upcoming celebration.";
  return `https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(message)}`;
}
