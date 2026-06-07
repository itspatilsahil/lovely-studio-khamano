"use client";

import { FormEvent, useRef, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";

const primaryWhatsappNumber = "919872433363";
const secondaryWhatsappNumber = "919872397703";

const eventTypes = [
  "Birthday",
  "Wedding",
  "Pre-Wedding",
  "Reception",
  "Ring Ceremony",
  "Baby Shower",
  "Party",
  "Other",
];

const budgetRanges = [
  "Below Rs.25,000",
  "Rs.25,000 - Rs.50,000",
  "Rs.50,000 - Rs.1,00,000",
  "Above Rs.1,00,000",
];

const services = [
  "Photography",
  "Cinematic Videography",
  "Drone Coverage",
  "Traditional Video",
  "Album Design",
  "Live Streaming",
];

export default function BookingInquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  function createWhatsAppUrl(form: HTMLFormElement, number: string) {
    const formData = new FormData(form);
    const selectedServices = formData.getAll("services").join(", ") || "Not selected";
    const message = [
      "Lovely Studio Khamano Inquiry",
      "",
      `Full Name: ${formData.get("fullName") || ""}`,
      `Phone: ${formData.get("phone") || ""}`,
      `Email: ${formData.get("email") || ""}`,
      `Event Type: ${formData.get("eventType") || ""}`,
      `Event Date: ${formData.get("eventDate") || ""}`,
      `Event Location: ${formData.get("eventLocation") || ""}`,
      `Budget Range: ${formData.get("budgetRange") || ""}`,
      `Services Required: ${selectedServices}`,
      `Message: ${formData.get("message") || ""}`,
    ].join("\n");

    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  }

  function openWhatsApp(number: string) {
    if (!formRef.current) {
      return;
    }

    window.open(createWhatsAppUrl(formRef.current, number), "_blank", "noopener,noreferrer");
    setSubmitted(true);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: Add Supabase insert logic here when backend integration is ready.
    // Example future flow: collect FormData, validate fields, insert into inquiries table.
    openWhatsApp(primaryWhatsappNumber);
  }

  return (
    <section id="book" className="cinema-section bg-[#f3f1ec] px-4 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
      <div className="cinema-dark-panel mx-auto grid max-w-7xl overflow-hidden rounded-[1.5rem] text-[#f3f1ec] sm:rounded-[2rem] lg:grid-cols-[0.82fr_1.18fr]">
        <div className="reveal p-5 sm:p-10 lg:p-14">
          <p className="text-[10px] font-black uppercase tracking-[0.32em] text-[#c5ad82] sm:text-[11px] sm:tracking-[0.42em]">
            Booking Inquiry
          </p>
          <h2 className="mt-4 text-[2rem] font-black uppercase leading-[0.96] sm:mt-5 sm:text-6xl">
            Let&apos;s Capture Your Special Day
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-6 text-white/66 sm:mt-6 sm:text-base sm:leading-7">
            Send your event details and the Lovely Studio team will help you plan
            photography, films, albums, reels, and complete coverage.
          </p>
          <a
            href={`https://wa.me/${primaryWhatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#25d366] px-5 py-3.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#07180d] shadow-[0_16px_42px_rgba(37,211,102,0.25)] transition hover:bg-[#f3f1ec] sm:mt-8 sm:gap-3 sm:px-6 sm:py-4 sm:text-[11px] sm:tracking-[0.24em]"
          >
            <MessageCircle size={18} />
            WhatsApp +91 98724 33363
          </a>
          <div className="mt-5 grid gap-3 text-sm font-bold text-white/72">
            <p className="flex items-center gap-3">
              <Phone className="text-[#25d366]" size={18} />
              +91 98724 33363
            </p>
            <p className="flex items-center gap-3">
              <Phone className="text-[#25d366]" size={18} />
              +91 98723 97703
            </p>
          </div>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} className="reveal grid gap-3 bg-white/[0.045] p-5 sm:gap-4 sm:p-10 lg:p-14">
          <div className="grid gap-4 md:grid-cols-2">
            <input className="field" name="fullName" placeholder="Full Name" required />
            <input className="field" name="phone" placeholder="Phone Number" type="tel" required />
            <input className="field" name="email" placeholder="Email" type="email" />
            <input className="field" name="eventDate" type="date" />
            <select className="field select-field bg-[#24211d]" name="eventType" defaultValue="Wedding">
              {eventTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <select className="field select-field bg-[#24211d]" name="budgetRange" defaultValue={budgetRanges[1]}>
              {budgetRanges.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
          </div>

          <input className="field" name="eventLocation" placeholder="Event Location" />

          <div>
            <p className="mb-3 text-[10px] font-black uppercase tracking-[0.28em] text-white/45">
              Services Required
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
              {services.map((service) => (
                <label
                  key={service}
                  className="motion-card flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/72 transition hover:border-[#25d366]/35 hover:bg-white/[0.07]"
                >
                  <input
                    type="checkbox"
                    name="services"
                    value={service}
                    className="h-4 w-4 accent-[#c5ad82]"
                  />
                  {service}
                </label>
              ))}
            </div>
          </div>

          <textarea
            className="field min-h-32"
            name="message"
            placeholder="Message"
          />

          {submitted ? (
            <div className="rounded-2xl border border-[#c5ad82]/35 bg-[#c5ad82]/10 px-5 py-4 text-sm font-bold text-[#f3f1ec]">
              Thank you! Your inquiry details are ready in WhatsApp.
            </div>
          ) : null}

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25d366] px-5 py-3.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#07180d] shadow-[0_18px_48px_rgba(37,211,102,0.25)] transition hover:bg-[#f3f1ec] sm:w-auto sm:gap-3 sm:px-6 sm:py-4 sm:text-[11px] sm:tracking-[0.24em]"
            >
              <MessageCircle size={18} />
              Send Inquiry on WhatsApp
            </button>
            <button
              type="button"
              onClick={() => openWhatsApp(secondaryWhatsappNumber)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3.5 text-[10px] font-black uppercase tracking-[0.18em] text-white transition hover:bg-white/10 sm:w-auto sm:gap-3 sm:px-6 sm:py-4 sm:text-[11px] sm:tracking-[0.24em]"
            >
              <MessageCircle size={17} />
              Send to +91 98723 97703
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
