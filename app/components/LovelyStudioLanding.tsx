"use client";

import Image from "next/image";
import type { PointerEvent } from "react";
import { useRef, useState } from "react";
import { Calendar, ChevronUp, Home, MapPin, Menu, Moon, PlayCircle, Sun, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import BookingInquiryForm from "./BookingInquiryForm";
import EventVideoSelector from "./EventVideoSelector";
import SocialContactSection from "./SocialContactSection";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const portfolioImages = [
  {
    src: "/portfolio/wedding-1.png",
    label: "Wedding",
    alt: "Wedding photography by Lovely Studio Khamano",
    className:
      "left-[5%] top-[27%] h-24 w-20 rotate-[-8deg] sm:h-40 sm:w-32 lg:left-[9%] lg:top-[27%] lg:h-52 lg:w-40",
    from: { x: -120, y: -40, rotate: -16 },
  },
  {
    src: "/portfolio/prewedding-1.png",
    label: "Pre-Wedding",
    alt: "Pre-wedding shoot by Lovely Studio Khamano",
    className:
      "right-[5%] top-[27%] h-24 w-20 rotate-[7deg] sm:h-40 sm:w-32 lg:right-[10%] lg:top-[27%] lg:h-52 lg:w-40",
    from: { x: 130, y: -30, rotate: 15 },
  },
  {
    src: "/portfolio/baby-1.png",
    label: "Birthday",
    alt: "Baby and birthday portrait by Lovely Studio Khamano",
    className:
      "left-[6%] bottom-[20%] h-24 w-20 rotate-[8deg] sm:h-40 sm:w-32 lg:left-[15%] lg:bottom-[13%] lg:h-48 lg:w-40",
    from: { x: -110, y: 90, rotate: 18 },
  },
  {
    src: "/portfolio/event-1.png",
    label: "Reception",
    alt: "Event photography by Lovely Studio Khamano",
    className:
      "right-[6%] bottom-[20%] h-24 w-20 rotate-[-7deg] sm:h-40 sm:w-32 lg:right-[15%] lg:bottom-[12%] lg:h-52 lg:w-40",
    from: { x: 120, y: 100, rotate: -18 },
  },
  {
    src: "/portfolio/couple-1.png",
    label: "Ring Ceremony",
    alt: "Couple portrait by Lovely Studio Khamano",
    className:
      "left-[27%] top-[68%] hidden h-32 w-28 rotate-[-3deg] sm:block lg:left-[32%] lg:top-[70%] lg:h-40 lg:w-36",
    from: { x: -70, y: 130, rotate: -10 },
  },
  {
    src: "/portfolio/party-1.png",
    label: "Party",
    alt: "Party coverage by Lovely Studio Khamano",
    className:
      "right-[27%] top-[68%] hidden h-32 w-28 rotate-[4deg] sm:block lg:right-[32%] lg:top-[70%] lg:h-40 lg:w-36",
    from: { x: 70, y: 130, rotate: 12 },
  },
] as const;

const highlights = [
  ["Wedding Films", "Cinematic coverage with rituals, emotions, teaser edits, and full story delivery."],
  ["Event Coverage", "Birthdays, receptions, ring ceremonies, parties, and family celebrations."],
  ["Premium Delivery", "Edited photos, highlight films, album design, reels, and online previews."],
] as const;

const quickLinks = [
  { href: "#top", label: "Intro", icon: Home },
  { href: "#cinematic-hero", label: "Hero", icon: ChevronUp },
  { href: "#work", label: "Work", icon: PlayCircle },
  { href: "#events", label: "Events", icon: Calendar },
  { href: "#book", label: "Book", icon: Calendar },
  { href: "#location", label: "Location", icon: MapPin },
] as const;

type HeroMotionConfig = {
  cameraStartScale: number;
  cameraLoadScale: number;
  cameraFeatureScale: number;
  cameraFeatureLeft: string;
  cameraFeatureTop: string;
  cameraFinalScale: number;
  cameraFinalTop: string;
  heroExitY: number;
};

const desktopHeroMotion: HeroMotionConfig = {
  cameraStartScale: 0.64,
  cameraLoadScale: 0.8,
  cameraFeatureScale: 0.88,
  cameraFeatureLeft: "64%",
  cameraFeatureTop: "55%",
  cameraFinalScale: 0.62,
  cameraFinalTop: "56%",
  heroExitY: -42,
};

const mobileHeroMotion: HeroMotionConfig = {
  cameraStartScale: 0.7,
  cameraLoadScale: 0.9,
  cameraFeatureScale: 0.86,
  cameraFeatureLeft: "50%",
  cameraFeatureTop: "61%",
  cameraFinalScale: 0.5,
  cameraFinalTop: "54%",
  heroExitY: -28,
};

function Camera3D() {
  return (
    <div className="camera-3d-scene h-full w-full">
      <div className="camera-3d">
        <div className="camera-top camera-top-left" />
        <div className="camera-top camera-top-right" />
        <div className="camera-prism" />
        <div className="camera-body">
          <div className="camera-brand">SONY</div>
          <div className="camera-alpha">α7</div>
          <div className="camera-grip" />
          <div className="camera-leather camera-leather-left" />
          <div className="camera-leather camera-leather-right" />
          <div className="camera-metal-strip" />
          <div className="camera-screw camera-screw-left" />
          <div className="camera-screw camera-screw-right" />
          <div className="camera-lens">
            <div className="camera-lens-ring" />
            <div className="camera-glass" />
          </div>
        </div>
      </div>
    </div>
  );
}

function QuickSectionDock({
  isNight,
  onToggleTheme,
}: {
  isNight: boolean;
  onToggleTheme: () => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-24 right-4 z-[70] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {isOpen ? (
        <div className="quick-dock-panel rounded-[1.35rem] border border-[#191714]/10 bg-[#f3f1ec]/92 p-2 shadow-photo backdrop-blur-xl">
          <div className="grid gap-1.5">
            {quickLinks.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 rounded-2xl px-3 py-3 text-[10px] font-black uppercase tracking-[0.18em] text-[#191714] transition hover:bg-[#191714] hover:text-[#f3f1ec]"
                >
                  <Icon size={15} />
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex items-center gap-3 rounded-2xl border border-[#191714]/10 px-3 py-3 text-left text-[10px] font-black uppercase tracking-[0.18em] text-[#191714] transition hover:bg-[#191714] hover:text-[#f3f1ec]"
            >
              {isNight ? <Sun size={15} /> : <Moon size={15} />}
              {isNight ? "Day View" : "Night View"}
            </button>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setIsOpen((value) => !value)}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[#191714] text-[#f3f1ec] shadow-photo transition hover:scale-105 sm:h-14 sm:w-14"
        aria-label={isOpen ? "Close quick navigation" : "Open quick navigation"}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
    </div>
  );
}

export default function LovelyStudioLanding() {
  const [isNight, setIsNight] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLElement>(null);
  const teamPortraitRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLHeadingElement>(null);
  const ultraHdRef = useRef<HTMLDivElement>(null);
  const collageTitleRef = useRef<HTMLDivElement>(null);
  const heroCtasRef = useRef<HTMLDivElement>(null);
  const portfolioRefs = useRef<Array<HTMLDivElement | null>>([]);

  useGSAP(
    () => {
      const camera = cameraRef.current;
      const heroText = heroTextRef.current;
      const ultraHd = ultraHdRef.current;
      const collageTitle = collageTitleRef.current;
      const heroCtas = heroCtasRef.current;
      const portfolioCards = portfolioRefs.current.filter(Boolean);

      if (!camera || !heroText || !ultraHd || !collageTitle || !heroCtas) {
        return;
      }

      const buildHeroTimeline = (config: HeroMotionConfig) => {
        gsap.set(camera, {
          xPercent: -50,
          yPercent: -50,
          scale: config.cameraStartScale,
          opacity: 0,
          y: 36,
          transformOrigin: "50% 50%",
        });
        gsap.set(ultraHd, { autoAlpha: 0, y: 44 });
        gsap.set(collageTitle, { autoAlpha: 0, y: -18 });
        gsap.set([heroText, ultraHd, collageTitle], { xPercent: -50 });
        gsap.set(heroText, { yPercent: -50, autoAlpha: 1, scale: 1, y: 0 });

        portfolioCards.forEach((card, index) => {
          const image = portfolioImages[index];
          gsap.set(card, {
            autoAlpha: 0,
            x: image.from.x * (config === mobileHeroMotion ? 0.5 : 1),
            y: image.from.y * (config === mobileHeroMotion ? 0.55 : 1),
            rotate: image.from.rotate,
            scale: 0.9,
          });
        });

        gsap.to(camera, {
          scale: config.cameraLoadScale,
          opacity: 1,
          y: 0,
          duration: 1.25,
          ease: "expo.out",
        });

        gsap
          .timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "+=300%",
              scrub: 1,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          })
          .to(heroCtas, { autoAlpha: 0, y: 20, duration: 0.35 }, 0.05)
          .to(heroText, { autoAlpha: 0, scale: 0.9, y: config.heroExitY, duration: 0.85 }, 0.12)
          .to(
            camera,
            {
              scale: config.cameraFeatureScale,
              left: config.cameraFeatureLeft,
              top: config.cameraFeatureTop,
              duration: 1,
            },
            0.18,
          )
          .to(ultraHd, { autoAlpha: 1, y: 0, duration: 0.85 }, 0.42)
          .to(ultraHd, { autoAlpha: 0, y: -34, scale: 0.94, duration: 0.7 }, 1.45)
          .to(
            camera,
            {
              scale: config.cameraFinalScale,
              left: "50%",
              top: config.cameraFinalTop,
              y: 8,
              duration: 1.05,
            },
            1.56,
          )
          .to(collageTitle, { autoAlpha: 1, y: 0, duration: 0.8 }, 1.7)
          .to(
            portfolioCards,
            {
              autoAlpha: 1,
              x: 0,
              y: 0,
              rotate: (index) => {
                const match = portfolioCards[index]?.className.match(/rotate-\[?(-?\d+)deg\]?/);
                return match ? Number(match[1]) : 0;
              },
              scale: 1,
              stagger: 0.1,
              duration: 0.9,
            },
            1.86,
          );
      };

      const media = gsap.matchMedia();
      media.add("(max-width: 639px)", () => buildHeroTimeline(mobileHeroMotion));
      media.add("(min-width: 640px)", () => buildHeroTimeline(desktopHeroMotion));

      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 42, filter: "blur(8px)" },
          {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1,
            ease: "expo.out",
            scrollTrigger: {
              trigger: element,
              start: "top 86%",
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".motion-card").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 38, scale: 0.975 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".soft-graphic").forEach((element) => {
        gsap.to(element, {
          y: -26,
          rotate: 5,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });

      gsap.fromTo(
        ".intro-team-portrait",
        { autoAlpha: 0, y: 26, scale: 0.94, rotateX: 6 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          duration: 1.15,
          delay: 0.45,
          ease: "expo.out",
        },
      );

      gsap.fromTo(
        ".contact-tile",
        { autoAlpha: 0, x: 58, scale: 0.96 },
        {
          autoAlpha: 1,
          x: 0,
          scale: 1,
          duration: 0.75,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: ".contact-tile",
            start: "top 82%",
          },
        },
      );

      return () => media.revert();
    },
    { scope: rootRef, dependencies: [] },
  );

  const moveTeamPortrait = (event: PointerEvent<HTMLDivElement>) => {
    const element = teamPortraitRef.current;

    if (!element || event.pointerType === "touch") {
      return;
    }

    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    gsap.to(element, {
      rotateX: -y * 7,
      rotateY: x * 9,
      x: x * 10,
      y: y * 8,
      duration: 0.55,
      ease: "power3.out",
      transformPerspective: 900,
      transformOrigin: "50% 50%",
    });
  };

  const resetTeamPortrait = () => {
    const element = teamPortraitRef.current;

    if (!element) {
      return;
    }

    gsap.to(element, {
      rotateX: 0,
      rotateY: 0,
      x: 0,
      y: 0,
      duration: 0.7,
      ease: "expo.out",
    });
  };

  return (
    <main
      ref={rootRef}
      className={`min-h-screen overflow-x-hidden bg-[#f3f1ec] text-[#191714] transition-colors duration-500 ${
        isNight ? "night-mode" : ""
      }`}
    >
      <nav className="fixed left-0 top-0 z-50 flex w-full items-center justify-between border-b border-white/10 bg-[#191714]/45 px-4 py-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#f3f1ec]/86 backdrop-blur-xl sm:px-8 sm:py-4 sm:text-[11px] sm:tracking-[0.22em] lg:px-12">
        <a href="#top" className="whitespace-nowrap transition hover:text-white">
          Lovely Studio
        </a>
        <div className="flex items-center gap-3 sm:gap-7">
          <a href="#work" className="transition hover:text-white">
            Work
          </a>
          <a href="#events" className="transition hover:text-white">
            Events
          </a>
          <a href="#book" className="hidden transition hover:text-white sm:inline">
            Book Now
          </a>
          <a href="#location" className="hidden transition hover:text-white md:inline">
            Location
          </a>
        </div>
      </nav>

      <section id="top" className="relative min-h-[100svh] overflow-hidden bg-[#0f0e0c] text-[#f3f1ec] sm:min-h-screen">
        <video
          src="/videos/intro-website.mp4"
          className="absolute inset-x-0 top-11 h-[42svh] w-full bg-[#0f0e0c] object-contain object-center opacity-100 sm:inset-0 sm:h-full sm:object-cover sm:opacity-78"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,14,12,0.02),rgba(15,14,12,0.04)_40%,rgba(15,14,12,0.58)_62%,rgba(15,14,12,0.96)_100%)] sm:bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.02),rgba(15,14,12,0.1)_42%,rgba(15,14,12,0.62)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[44svh] bg-gradient-to-t from-[#0f0e0c] via-[#0f0e0c]/92 to-transparent sm:h-44 sm:via-transparent" />
        <div
          ref={teamPortraitRef}
          onPointerMove={moveTeamPortrait}
          onPointerLeave={resetTeamPortrait}
          className="intro-team-portrait pointer-events-auto absolute left-1/2 top-[42.5svh] z-[8] h-[27svh] max-h-64 w-[min(92vw,30rem)] -translate-x-1/2 overflow-hidden rounded-[1.35rem] border border-white/10 bg-[#050505] opacity-0 shadow-[0_30px_90px_rgba(0,0,0,0.42)] [transform-style:preserve-3d] sm:left-auto sm:right-8 sm:top-auto sm:bottom-[6rem] sm:h-[34vh] sm:w-[min(42vw,42rem)] sm:max-h-none sm:translate-x-0 sm:rounded-[1.75rem]"
        >
          <Image
            src="/studio-team-original.png"
            alt="Lovely Studio Khamano photography and videography team"
            fill
            priority
            sizes="(max-width: 640px) 92vw, 42vw"
            className="object-contain object-bottom opacity-95"
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(197,173,130,0.12),transparent_32%),linear-gradient(180deg,transparent_55%,rgba(15,14,12,0.54))]" />
          <div className="pointer-events-none absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-[#c5ad82]/55 to-transparent" />
        </div>
        <div className="relative z-10 flex min-h-[100svh] flex-col justify-between px-4 pb-4 pt-20 sm:min-h-screen sm:px-8 sm:pb-5 sm:pt-24 lg:px-12">
          <div className="mx-auto flex w-full max-w-7xl items-start justify-between gap-4">
            <p className="rounded-full border border-white/10 bg-black/20 px-3 py-2 text-[9px] font-black uppercase tracking-[0.26em] text-[#c5ad82] backdrop-blur sm:px-4 sm:text-[10px] sm:tracking-[0.38em]">
              Lovely Studio Khamano
            </p>
            <a
              href="#cinematic-hero"
              className="hidden rounded-full border border-white/12 bg-black/20 px-4 py-2 text-[10px] font-black uppercase tracking-[0.28em] text-white/72 backdrop-blur transition hover:text-white sm:inline-flex"
            >
              Enter
            </a>
          </div>

          <div className="mx-auto mb-3 grid w-full max-w-7xl gap-3 rounded-[1.15rem] border border-white/10 bg-[#0f0e0c]/70 p-3 backdrop-blur-xl sm:mb-0 sm:rounded-[1.5rem] sm:bg-[#0f0e0c]/58 sm:p-4 md:grid-cols-[1fr_auto] md:items-center lg:p-5">
            <div className="grid grid-cols-2 gap-2 text-[8px] font-black uppercase tracking-[0.14em] text-white/72 sm:flex sm:flex-wrap sm:items-center sm:text-[10px] sm:tracking-[0.2em]">
              <span className="rounded-full border border-white/12 px-3 py-2">Wedding Films</span>
              <span className="rounded-full border border-white/12 px-3 py-2">Event Coverage</span>
              <span className="rounded-full border border-white/12 px-3 py-2">Pre-Wedding Shoots</span>
              <span className="rounded-full border border-white/12 px-3 py-2">Khamano, Punjab</span>
            </div>

            <div className="flex items-center justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex w-fit items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-[10px] font-black text-white/80 sm:gap-3 sm:px-4 sm:text-sm">
                <span className="uppercase text-[#c5ad82]">Hours</span>
                <span className="text-white/84">09:00 - 19:00</span>
              </div>
              <div className="flex gap-2">
                <a
                  href="#cinematic-hero"
                  className="rounded-full bg-[#f3f1ec] px-4 py-3 text-[9px] font-black uppercase tracking-[0.2em] text-[#191714] transition hover:bg-[#c5ad82] sm:text-[10px] sm:tracking-[0.24em]"
                >
                  Enter
                </a>
                <a
                  href="#book"
                  className="rounded-full border border-white/18 px-4 py-3 text-[9px] font-black uppercase tracking-[0.2em] text-white transition hover:bg-white/10 sm:text-[10px] sm:tracking-[0.24em]"
                >
                  Book
                </a>
              </div>
            </div>
          </div>
        </div>
        <a
          href="#cinematic-hero"
          className="absolute bottom-[6.75rem] left-1/2 z-20 hidden -translate-x-1/2 text-[10px] font-black uppercase tracking-[0.34em] text-white/32 transition hover:text-white xl:block"
        >
          Scroll
        </a>
      </section>

      <section
        id="cinematic-hero"
        ref={containerRef}
        className="relative h-[100svh] min-h-[620px] overflow-hidden bg-[#f3f1ec] px-4 sm:h-screen sm:min-h-[760px] sm:px-5"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(255,255,255,0.96),rgba(243,241,236,0)_48%)]" />
        <div className="soft-graphic pointer-events-none absolute left-[-90px] top-[18%] h-56 w-56 rounded-full border border-[#191714]/10" />
        <div className="soft-graphic pointer-events-none absolute bottom-[12%] right-[-80px] h-48 w-48 rounded-full border border-[#9d7b4f]/20" />

        <div
          ref={collageTitleRef}
          className="absolute left-1/2 top-[7%] z-30 w-[min(92vw,980px)] text-center opacity-0 sm:top-[8%]"
        >
          <p className="mb-3 text-[9px] font-black uppercase tracking-[0.42em] text-[#8c7a61] sm:mb-4 sm:text-[10px]">
            Lovely Studio Khamano
          </p>
          <h2 className="mx-auto max-w-5xl text-balance text-[1.65rem] font-black uppercase leading-[0.95] tracking-normal sm:text-5xl lg:text-7xl">
            Where Every Click Becomes a Memory
          </h2>
        </div>

        <h1
          ref={heroTextRef}
          className="absolute left-1/2 top-[39%] z-10 w-[min(94vw,1380px)] select-none text-center text-[clamp(3.15rem,16vw,5.1rem)] font-black uppercase leading-[0.82] tracking-normal text-[#191714] sm:top-[42%] sm:text-[clamp(5.4rem,10.5vw,13rem)] sm:leading-[0.78] lg:text-[clamp(6rem,8vw,11rem)]"
        >
          <span className="block">Define</span>
          <span className="block">Moments</span>
        </h1>

        <div ref={ultraHdRef} className="absolute left-1/2 top-[13%] z-30 text-center opacity-0 sm:left-[35%] sm:top-[17%] sm:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#191714]/15 bg-white/70 px-4 py-2.5 text-[9px] font-black uppercase tracking-[0.22em] text-[#191714]/75 shadow-soft backdrop-blur-md sm:gap-3 sm:px-5 sm:py-3 sm:text-[11px] sm:tracking-[0.3em]">
            <span className="h-2 w-2 rounded-full bg-[#9d7b4f]" />
            Cinematic Quality
          </div>
          <h2 className="mt-4 text-[clamp(4rem,21vw,5.8rem)] font-black uppercase leading-[0.82] tracking-normal text-[#191714] sm:mt-5 sm:text-[clamp(7rem,13vw,15rem)] lg:text-[clamp(7rem,8.2vw,11rem)]">
            Ultra
            <br />
            HD
          </h2>
        </div>

        <div className="absolute inset-0 z-20" aria-hidden="true">
          {portfolioImages.map((image, index) => (
            <div
              key={image.src}
              ref={(node) => {
                portfolioRefs.current[index] = node;
              }}
              className={`absolute overflow-hidden rounded-[1.2rem] bg-white p-2 opacity-0 shadow-photo ${image.className}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 86px, (max-width: 1024px) 22vw, 180px"
                className="rounded-[0.85rem] object-cover"
              />
              <span className="absolute bottom-2 left-2 rounded-full bg-[#191714]/75 px-2.5 py-1 text-[7px] font-black uppercase tracking-[0.16em] text-white backdrop-blur sm:bottom-3 sm:left-3 sm:px-3 sm:text-[9px] sm:tracking-[0.2em]">
                {image.label}
              </span>
            </div>
          ))}
        </div>

        <div ref={cameraRef} className="absolute left-1/2 top-[58%] z-40 h-[190px] w-[310px] sm:h-[310px] sm:w-[480px] lg:h-[360px] lg:w-[580px] xl:h-[395px] xl:w-[660px]">
          <div className="absolute inset-x-[10%] bottom-[3%] h-[18%] rounded-full bg-[#191714]/20 blur-2xl" />
          <Image
            src="/sony-alpha-camera.png"
            alt="Premium Sony Alpha style camera for Lovely Studio Khamano"
            fill
            priority
            sizes="(max-width: 640px) 320px, (max-width: 1024px) 520px, 680px"
            className="object-contain drop-shadow-[0_34px_48px_rgba(25,23,20,0.28)]"
          />
        </div>

        <div ref={heroCtasRef} className="absolute bottom-16 left-1/2 z-50 flex w-[calc(100%-2rem)] -translate-x-1/2 flex-wrap justify-center gap-2 sm:bottom-20 sm:w-auto sm:gap-3">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full bg-[#191714] px-4 py-3 text-[9px] font-black uppercase tracking-[0.18em] text-[#f3f1ec] transition hover:bg-[#8c7a61] sm:px-5 sm:text-[10px] sm:tracking-[0.22em]"
          >
            <PlayCircle size={16} />
            View Our Work
          </a>
          <a
            href="#book"
            className="inline-flex items-center gap-2 rounded-full border border-[#191714]/20 bg-[#f3f1ec]/75 px-4 py-3 text-[9px] font-black uppercase tracking-[0.18em] transition hover:border-[#191714] sm:px-5 sm:text-[10px] sm:tracking-[0.22em]"
          >
            <Calendar size={16} />
            Book Your Event
          </a>
        </div>

        <a
          href="https://maps.app.goo.gl/LNVVrZkZNTRuB2js9"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#191714]/45 transition hover:text-[#191714] sm:bottom-7 sm:text-[10px] sm:tracking-[0.28em]"
        >
          <MapPin size={14} />
          Khamano, Punjab
        </a>
      </section>

      <section className="cinema-section bg-[#191714] px-4 py-16 text-[#f3f1ec] sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div className="reveal">
            <p className="text-[11px] font-black uppercase tracking-[0.42em] text-[#c5ad82]">
              Photography and Videography
            </p>
            <h2 className="mt-5 text-[2rem] font-black uppercase leading-[0.96] sm:text-6xl">
              Premium stories for weddings, birthdays, receptions, and every family milestone.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {highlights.map(([title, copy]) => (
              <article key={title} className="motion-card rounded-3xl border border-white/10 bg-white/[0.04] p-5 transition duration-500 hover:border-[#c5ad82]/35 hover:bg-white/[0.07]">
                <h3 className="text-lg font-black uppercase">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/62">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <EventVideoSelector />
      <BookingInquiryForm />
      <SocialContactSection />
      <QuickSectionDock isNight={isNight} onToggleTheme={() => setIsNight((value) => !value)} />
    </main>
  );
}
