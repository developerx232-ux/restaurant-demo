import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ReservationBannerProps {
  onOpenReservation: () => void;
}

export function ReservationBanner({ onOpenReservation }: ReservationBannerProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.reservation-bg',
        { yPercent: -10, scale: 1.12 },
        {
          yPercent: 10,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );

      const reveal = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
      reveal
        .from('.reservation-kicker', { y: 18, opacity: 0, duration: 0.55, ease: 'power3.out' })
        .from(
          '.reservation-heading',
          {
            yPercent: 70,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
          },
          '-=0.2'
        )
        .from('.reservation-action', { y: 16, opacity: 0, duration: 0.65, ease: 'power3.out' }, '-=0.25');
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="reservation"
      ref={sectionRef}
      className="relative py-28 md:py-40 flex items-center justify-center overflow-hidden"
    >
      <img
        src="/images/steak-fries-moody.jpg"
        alt="Steakhouse dining atmosphere"
        className="reservation-bg absolute inset-0 w-full h-full object-cover object-center scale-105 brightness-[0.32]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#141414]/60 via-black/45 to-[#141414]/80" />

      <div className="reservation-content relative z-10 text-center px-6">
        <span className="reservation-kicker font-script text-3xl sm:text-4xl text-[#c8a97e] block mb-2">
          Reservation
        </span>
        <div className="overflow-hidden mb-10">
          <h2 className="reservation-heading font-serif-display text-4xl sm:text-5xl md:text-6xl font-medium text-[#f5f2eb]">
            Book Your Table
          </h2>
        </div>
        <div className="reservation-action">
          <button
            type="button"
            onClick={onOpenReservation}
            className="cinematic-button px-8 py-3.5 border border-white/55 text-xs uppercase tracking-[0.2em] text-[#f5f2eb] hover:bg-white hover:text-[#141414] transition-colors duration-300 cursor-pointer"
          >
            <span className="cinematic-button-label">Online Booking</span>
          </button>
        </div>
      </div>
    </section>
  );
}
