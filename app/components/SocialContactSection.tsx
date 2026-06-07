import { Camera, ExternalLink, MapPin, MessageCircle, Phone, PlayCircle, Share2 } from "lucide-react";

const primaryWhatsapp = "https://wa.me/919872433363";
const secondaryWhatsapp = "https://wa.me/919872397703";
const googleMaps = "https://maps.app.goo.gl/LNVVrZkZNTRuB2js9";

const links = [
  {
    label: "YouTube Channel",
    href: "https://www.youtube.com/@lovelystudiokhamanon8817",
    icon: PlayCircle,
    description: "Wedding films, teasers, highlights, and full cinematic stories.",
    accent: "from-red-500/18",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/lovelystudiokhamanon/",
    icon: Share2,
    description: "Latest reels, shoot previews, behind-the-scenes, and fresh work.",
    accent: "from-pink-500/18",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/lovelystudio.khamanon/",
    icon: Share2,
    description: "Event updates, albums, client stories, and studio announcements.",
    accent: "from-blue-500/18",
  },
  {
    label: "Google Maps",
    href: googleMaps,
    icon: MapPin,
    description: "Open directions to Lovely Studio Khamano on Google Maps.",
    accent: "from-emerald-500/18",
  },
  {
    label: "+91 98724 33363",
    href: primaryWhatsapp,
    icon: MessageCircle,
    description: "Primary WhatsApp number for bookings and quick inquiries.",
    accent: "from-[#c5ead2]/70",
    highlight: true,
  },
  {
    label: "+91 98723 97703",
    href: secondaryWhatsapp,
    icon: MessageCircle,
    description: "Alternate WhatsApp number for event details and follow-ups.",
    accent: "from-[#d8efdf]/70",
    highlight: true,
  },
];

const studioServices = [
  "Wedding photography & cinematography",
  "Pre & Post Wedding shoots",
  "Studio and modeling portfolio",
  "School & business photo and videography",
  "Baby photo shoot",
];

export default function SocialContactSection() {
  return (
    <>
      <section id="location" className="cinema-section bg-[#ebe7df] px-4 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="reveal premium-panel grid gap-8 rounded-[1.5rem] p-5 sm:gap-10 sm:rounded-[2rem] sm:p-10 lg:grid-cols-[0.78fr_1.22fr] lg:p-14">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.32em] text-[#8c7a61] sm:text-[11px] sm:tracking-[0.42em]">
                Contact
              </p>
              <h2 className="mt-4 text-[2rem] font-black uppercase leading-[0.96] sm:mt-5 sm:text-6xl">
                Visit Lovely Studio Khamano
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-[#191714]/62 sm:mt-5 sm:text-base sm:leading-7">
                Follow us for latest shoots, reels, wedding films, and event updates.
              </p>
              <div className="mt-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#191714]/65 sm:mt-8 sm:text-sm sm:tracking-[0.18em]">
                <Phone size={18} />
                Khamano, Punjab
              </div>
              <div className="cinema-dark-panel mt-7 rounded-[1.35rem] p-4 text-[#f3f1ec] sm:mt-8 sm:rounded-3xl sm:p-5">
                <p className="text-base font-black uppercase sm:text-lg">&quot;The Zone of Quality&quot;</p>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-white/72">
                  {studioServices.map((service) => (
                    <li key={service}>- {service}</li>
                  ))}
                </ul>
                <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <span className="font-black text-[#56f27d]">Open now</span>
                  <span className="text-base font-black sm:text-lg">09:00 - 19:00</span>
                </div>
                <div className="mt-4 grid gap-2 text-sm text-white/48">
                  {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map((day) => (
                    <div key={day} className="flex justify-between">
                      <span>{day}</span>
                      <span>09:00 - 19:00</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-3">
              {links.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`contact-tile group relative grid min-h-28 overflow-hidden rounded-[1.35rem] border p-4 transition duration-500 hover:-translate-y-1 hover:shadow-photo sm:min-h-32 sm:rounded-3xl sm:grid-cols-[6.5rem_1fr_auto] sm:items-center sm:gap-5 ${
                      item.highlight
                        ? "border-[#86b995]/45 bg-[#f4fbf6] text-[#191714]"
                        : "border-[#191714]/10 bg-[#fbfaf7]/82 text-[#191714] hover:border-[#191714]/30"
                    }`}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${item.accent} to-transparent opacity-90`} />
                    <Icon
                      className={`absolute -right-5 top-1/2 -translate-y-1/2 opacity-[0.055] transition group-hover:scale-110 ${
                        item.highlight ? "text-[#0b7f35]" : "text-[#191714]"
                      }`}
                      size={120}
                    />
                    <div className="relative z-10 flex items-center justify-between sm:justify-center">
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl transition group-hover:scale-105 sm:h-16 sm:w-16 ${
                          item.highlight ? "bg-[#1f9d55] text-white" : "bg-[#191714] text-[#f3f1ec]"
                        }`}
                      >
                        <Icon size={24} />
                      </span>
                    </div>
                    <div className="relative z-10 mt-4 sm:mt-0">
                      <p className="text-[9px] font-black uppercase tracking-[0.22em] text-[#8c7a61] sm:text-[10px] sm:tracking-[0.28em]">
                        Connect
                      </p>
                      <p className="mt-2 text-lg font-black uppercase leading-tight sm:text-2xl sm:leading-none">{item.label}</p>
                      <p className="mt-2 max-w-lg text-xs leading-5 text-[#191714]/58 sm:mt-3 sm:text-sm sm:leading-6">
                        {item.description}
                      </p>
                    </div>
                    <div className="relative z-10 mt-5 flex items-center justify-between gap-3 sm:mt-0 sm:flex-col sm:justify-center">
                      <ExternalLink className="opacity-45 transition group-hover:opacity-100" size={18} />
                      <span className="h-px w-16 bg-[#191714]/12 transition group-hover:w-20" />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#191714] px-4 py-10 text-[#f3f1ec] sm:px-8 sm:py-12 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <Camera size={24} />
              <h2 className="text-xl font-black uppercase sm:text-2xl">Lovely Studio Khamano</h2>
            </div>
            <p className="mt-3 text-xs uppercase leading-5 tracking-[0.16em] text-white/52 sm:text-sm sm:tracking-[0.2em]">
              Photography | Videography | Wedding Films | Event Coverage
            </p>
            <p className="mt-4 text-sm text-white/62">
              Crafting memories with cinematic precision.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-[9px] font-black uppercase tracking-[0.18em] sm:gap-3 sm:text-[10px] sm:tracking-[0.24em]">
            {links.map((item) => (
              <a
                key={`footer-${item.label}`}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 px-3 py-2.5 transition hover:bg-white/10 sm:px-4 sm:py-3"
              >
                {item.label.replace(" Channel", "")}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
