import { useState, type FormEvent } from "react";
import Reveal from "../components/Reveal";
import { buildEnquiryWhatsAppUrl, type EnquiryFormData } from "../lib/whatsapp";

const initialState: EnquiryFormData = {
  fullName: "",
  phone: "",
  whatsapp: "",
  email: "",
  venue: "",
  eventType: "",
  eventDate: "",
  altDate: "",
  guestCount: "",
  budget: "",
  catering: "",
  requirements: "",
};

const inputClass =
  "w-full rounded-sm border border-charcoal/15 bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/35 outline-none transition-colors focus:border-gold";

const labelClass = "mb-2 block text-[11px] uppercase tracking-[0.18em] text-charcoal/55";

export default function EnquiryForm() {
  const [data, setData] = useState<EnquiryFormData>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryFormData, string>>>({});
  const [sent, setSent] = useState(false);

  const update = (field: keyof EnquiryFormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setData((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof EnquiryFormData, string>> = {};
    if (!data.fullName.trim()) next.fullName = "Please share your name";
    if (!data.phone.trim() || data.phone.trim().length < 8) next.phone = "Enter a valid phone number";
    if (!data.venue) next.venue = "Please select a venue";
    if (!data.eventType) next.eventType = "Please select an event type";
    if (!data.eventDate) next.eventDate = "Please select a preferred date";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const url = buildEnquiryWhatsAppUrl(data);
    window.open(url, "_blank");
    setSent(true);
  };

  return (
    <section id="enquiry" className="bg-ivory px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="kicker mb-4 text-xs text-gold-deep">Booking Enquiry</p>
          <h2 className="font-serif text-3xl leading-tight text-charcoal sm:text-5xl">Let's Plan Your Celebration</h2>
          <p className="mt-6 text-base leading-relaxed text-charcoal/60 sm:text-lg">
            Tell us a little about your celebration and our team will get back to you.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <form
            onSubmit={handleSubmit}
            className="mt-14 space-y-10 rounded-sm border border-charcoal/10 bg-ivory-dim p-6 shadow-[0_20px_60px_rgba(0,0,0,0.06)] sm:p-10"
          >
            <div>
              <h3 className="font-serif text-xl text-charcoal">Personal Details</h3>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Full Name</label>
                  <input className={inputClass} value={data.fullName} onChange={update("fullName")} placeholder="Your full name" />
                  {errors.fullName && <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>}
                </div>
                <div>
                  <label className={labelClass}>Phone Number</label>
                  <input className={inputClass} value={data.phone} onChange={update("phone")} placeholder="+91 XXXXX XXXXX" />
                  {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
                </div>
                <div>
                  <label className={labelClass}>WhatsApp Number</label>
                  <input className={inputClass} value={data.whatsapp} onChange={update("whatsapp")} placeholder="+91 XXXXX XXXXX" />
                </div>
                <div>
                  <label className={labelClass}>Email Address</label>
                  <input type="email" className={inputClass} value={data.email} onChange={update("email")} placeholder="you@email.com" />
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-xl text-charcoal">Event Details</h3>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Which Venue?</label>
                  <select className={inputClass} value={data.venue} onChange={update("venue")}>
                    <option value="">Select a venue</option>
                    <option>The Castle by Kapoor Palace</option>
                    <option>Golden Bliss by Kapoor Palace</option>
                    <option>Not Sure Yet</option>
                  </select>
                  {errors.venue && <p className="mt-1 text-xs text-red-700">{errors.venue}</p>}
                </div>
                <div>
                  <label className={labelClass}>Event Type</label>
                  <select className={inputClass} value={data.eventType} onChange={update("eventType")}>
                    <option value="">Select event type</option>
                    <option>Wedding</option>
                    <option>Reception</option>
                    <option>Engagement</option>
                    <option>Ring Ceremony</option>
                    <option>Anniversary</option>
                    <option>Other</option>
                  </select>
                  {errors.eventType && <p className="mt-1 text-xs text-red-700">{errors.eventType}</p>}
                </div>
                <div>
                  <label className={labelClass}>Preferred Event Date</label>
                  <input type="date" className={inputClass} value={data.eventDate} onChange={update("eventDate")} />
                  {errors.eventDate && <p className="mt-1 text-xs text-red-700">{errors.eventDate}</p>}
                </div>
                <div>
                  <label className={labelClass}>Alternative Date</label>
                  <input type="date" className={inputClass} value={data.altDate} onChange={update("altDate")} />
                </div>
                <div>
                  <label className={labelClass}>Expected Guest Count</label>
                  <input className={inputClass} value={data.guestCount} onChange={update("guestCount")} placeholder="e.g. 500" />
                </div>
                <div>
                  <label className={labelClass}>Budget</label>
                  <select className={inputClass} value={data.budget} onChange={update("budget")}>
                    <option value="">Select budget range</option>
                    <option>Under ₹2 Lakh</option>
                    <option>₹2–5 Lakh</option>
                    <option>₹5–10 Lakh</option>
                    <option>₹10–20 Lakh</option>
                    <option>₹20 Lakh+</option>
                    <option>Prefer to Discuss</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-xl text-charcoal">Catering</h3>
              <p className="mt-2 text-sm text-charcoal/55">What would you prefer for catering?</p>
              <select className={`${inputClass} mt-4`} value={data.catering} onChange={update("catering")}>
                <option value="">Select catering preference</option>
                <option>Kapoor Palace In-House Catering</option>
                <option>I Have My Own Catering</option>
                <option>Need Help Deciding</option>
                <option>Discuss With Team</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Tell us about your wedding / event requirements</label>
              <textarea
                className={`${inputClass} min-h-[120px] resize-y`}
                value={data.requirements}
                onChange={update("requirements")}
                placeholder="Share décor preferences, special requests or anything else we should know..."
              />
            </div>

            <button
              type="submit"
              className="btn-gold flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-light px-8 py-4 text-[13px] font-medium uppercase tracking-[0.2em] text-charcoal shadow-xl transition-transform hover:scale-[1.01]"
            >
              <svg viewBox="0 0 32 32" className="h-5 w-5 fill-charcoal">
                <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.386.671 4.61 1.834 6.501L4 29l7.699-1.789A11.94 11.94 0 0 0 16.001 27C22.629 27 28 21.627 28 15S22.629 3 16.001 3Z" />
              </svg>
              Send Enquiry on WhatsApp
            </button>

            {sent && (
              <p className="text-center text-sm text-gold-deep">
                Your enquiry has been prepared in WhatsApp. Please send the message to complete your request —
                our team will respond shortly.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
