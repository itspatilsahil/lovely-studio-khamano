"use client";

import { useState } from "react";
import { Calendar, ExternalLink, PlayCircle, Sparkles } from "lucide-react";

export type StudioVideo = {
  key: string;
  eventType: string;
  title: string;
  videoId: string;
  description: string;
};

export const studioVideos: StudioVideo[] = [
  {
    key: "birthday",
    eventType: "Birthday",
    title: "Birthday Celebration",
    videoId: "JAV6I7sWjeY",
    description: "Beautifully captured moments full of joy, family, and celebration.",
  },
  {
    key: "wedding",
    eventType: "Wedding",
    title: "Wedding Highlights",
    videoId: "vpTgRIu9e1E",
    description:
      "A cinematic wedding story crafted with emotions, rituals, and timeless memories.",
  },
  {
    key: "pre-wedding",
    eventType: "Pre-Wedding",
    title: "Pre-Wedding Film",
    videoId: "B4oKI2TJAvI",
    description: "Romantic pre-wedding visuals designed like a personal love story.",
  },
  {
    key: "reception",
    eventType: "Reception",
    title: "Reception Highlights",
    videoId: "DrC1mh7ahAw",
    description: "Elegant reception memories captured with premium cinematic coverage.",
  },
  {
    key: "ring-ceremony",
    eventType: "Ring Ceremony",
    title: "Ring Ceremony",
    videoId: "QokOTLOOMtI",
    description: "A graceful celebration of commitment captured beautifully.",
  },
  {
    key: "wedding-film",
    eventType: "Wedding Film",
    title: "Wedding Film",
    videoId: "5Po91WChHsE",
    description:
      "Complete cinematic wedding film experience with emotions and storytelling.",
  },
];

const youtubeUrl = (videoId: string) => `https://www.youtube.com/watch?v=${videoId}`;
const thumbnailUrl = (videoId: string) => `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

export default function EventVideoSelector() {
  const [selectedKey, setSelectedKey] = useState(studioVideos[1].key);
  const selectedVideo =
    studioVideos.find((video) => video.key === selectedKey) ?? studioVideos[0];

  return (
    <>
      <section id="events" className="cinema-section bg-[#f3f1ec] px-4 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="reveal max-w-4xl">
            <p className="text-[10px] font-black uppercase tracking-[0.32em] text-[#8c7a61] sm:text-[11px] sm:tracking-[0.42em]">
              Event Selector
            </p>
            <h2 className="mt-4 text-[2rem] font-black uppercase leading-[0.96] sm:mt-5 sm:text-6xl">
              Tell us your occasion, we&apos;ll show you the right story.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-[#191714]/62 sm:mt-5 sm:text-base sm:leading-7">
              Choose your event type and instantly preview our related cinematic work.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:mt-10 lg:grid-cols-[0.78fr_1.22fr]">
            <div className="reveal grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-1">
              {studioVideos.map((video) => (
                <button
                  key={video.key}
                  type="button"
                  onClick={() => setSelectedKey(video.key)}
                  className={`motion-card group flex min-h-24 items-center justify-between rounded-2xl border p-3 text-left shadow-sm transition duration-500 sm:rounded-3xl sm:p-5 ${
                    selectedKey === video.key
                      ? "border-[#191714] bg-[#191714] text-[#f3f1ec] shadow-photo"
                      : "premium-panel text-[#191714] hover:border-[#191714]/30"
                  }`}
                >
                  <span>
                    <span className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.18em] opacity-65 sm:gap-2 sm:text-[10px] sm:tracking-[0.28em]">
                      <Sparkles size={12} />
                      Occasion
                    </span>
                    <span className="mt-2 block text-sm font-black uppercase leading-tight sm:text-lg">
                      {video.eventType}
                    </span>
                  </span>
                  <PlayCircle
                    className="opacity-70 transition group-hover:scale-110"
                    size={22}
                  />
                </button>
              ))}
            </div>

            <div className="reveal overflow-hidden rounded-[1.5rem] bg-[#191714] p-2.5 text-[#f3f1ec] shadow-photo sm:rounded-[2rem] sm:p-3">
              <a
                key={selectedVideo.videoId}
                href={youtubeUrl(selectedVideo.videoId)}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-video overflow-hidden rounded-[1.1rem] bg-black animate-[fadeIn_420ms_ease-out] sm:rounded-[1.45rem]"
                aria-label={`Open ${selectedVideo.title} on YouTube`}
              >
                <img
                  src={thumbnailUrl(selectedVideo.videoId)}
                  alt={selectedVideo.title}
                  className="h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f3f1ec] text-[#191714] shadow-photo transition group-hover:scale-110 sm:h-20 sm:w-20">
                    <PlayCircle size={30} />
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5">
                  <p className="text-[8px] font-black uppercase tracking-[0.22em] text-[#c5ad82] sm:text-[10px] sm:tracking-[0.3em]">
                    YouTube Preview
                  </p>
                  <p className="mt-2 max-w-xl text-xs leading-5 text-white/78 sm:text-sm sm:leading-6">
                    These videos are opening through YouTube because the channel is blocking inline embeds.
                  </p>
                </div>
              </a>
              <div className="grid gap-5 p-4 sm:grid-cols-[1fr_auto] sm:items-end sm:p-7">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.28em] text-[#c5ad82] sm:text-[10px] sm:tracking-[0.35em]">
                    {selectedVideo.eventType}
                  </p>
                  <h3 className="mt-3 text-2xl font-black uppercase sm:text-5xl">
                    {selectedVideo.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-white/68 sm:mt-4 sm:leading-7">
                    {selectedVideo.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="#book"
                    className="inline-flex items-center gap-2 rounded-full bg-[#f3f1ec] px-4 py-3 text-[9px] font-black uppercase tracking-[0.18em] text-[#191714] transition hover:bg-[#c5ad82] sm:px-5 sm:text-[10px] sm:tracking-[0.22em]"
                  >
                    <Calendar size={16} />
                    Plan Similar Event
                  </a>
                  <a
                    href={youtubeUrl(selectedVideo.videoId)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-3 text-[9px] font-black uppercase tracking-[0.18em] text-white transition hover:bg-white/10 sm:px-5 sm:text-[10px] sm:tracking-[0.22em]"
                  >
                    <ExternalLink size={16} />
                    Open on YouTube
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="cinema-section bg-[#ebe7df] px-4 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.32em] text-[#8c7a61] sm:text-[11px] sm:tracking-[0.42em]">
                Featured Stories
              </p>
              <h2 className="mt-4 text-[2rem] font-black uppercase leading-[0.96] sm:mt-5 sm:text-6xl">
                Featured Stories by Lovely Studio
              </h2>
            </div>
            <a
              href="https://www.youtube.com/@lovelystudiokhamanon8817"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#191714]/15 px-4 py-3 text-[9px] font-black uppercase tracking-[0.2em] transition hover:border-[#191714] hover:bg-[#191714] hover:text-[#f3f1ec] sm:px-5 sm:text-[10px] sm:tracking-[0.24em]"
            >
              Main Channel
              <ExternalLink size={15} />
            </a>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-2 xl:grid-cols-3">
            {studioVideos.map((video) => (
              <article
                key={`grid-${video.key}`}
                className="motion-card group overflow-hidden rounded-[1.5rem] bg-[#f3f1ec] p-2.5 shadow-photo transition duration-500 hover:-translate-y-1 sm:rounded-3xl sm:p-3"
              >
                <div className="relative overflow-hidden rounded-[1.35rem] bg-[#191714]">
                  <img
                    src={thumbnailUrl(video.videoId)}
                    alt={video.title}
                    className="aspect-video w-full object-cover opacity-90 transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-[#f3f1ec] px-3 py-1 text-[9px] font-black uppercase tracking-[0.2em] text-[#191714]">
                    {video.eventType}
                  </span>
                </div>
                <div className="p-3 sm:p-4">
                  <h3 className="text-xl font-black uppercase sm:text-2xl">{video.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#191714]/62 sm:min-h-14">
                    {video.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href="#events"
                      onClick={() => setSelectedKey(video.key)}
                      className="rounded-full bg-[#191714] px-4 py-3 text-[9px] font-black uppercase tracking-[0.18em] text-[#f3f1ec] transition hover:bg-[#8c7a61] sm:text-[10px] sm:tracking-[0.2em]"
                    >
                      Watch Here
                    </a>
                    <a
                      href={youtubeUrl(video.videoId)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-[#191714]/15 px-4 py-3 text-[9px] font-black uppercase tracking-[0.18em] transition hover:border-[#191714] sm:text-[10px] sm:tracking-[0.2em]"
                    >
                      Open YouTube
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
