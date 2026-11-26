import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function UpcomingEvents() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.events-card', {
        y: 50,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.fromTo(
        '.events-photo',
        { scale: 1.12, clipPath: 'inset(8% 8% 8% 8%)' },
        {
          scale: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            end: 'center 35%',
            scrub: 0.9,
          },
        }
      );

      gsap.fromTo(
        '.events-utensil-layer',
        { x: 46, y: 42, rotation: 12 },
        {
          x: -18,
          y: -52,
          rotation: -7,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        }
      );

      gsap.to('.events-utensil', {
        y: -6,
        duration: 4.8,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="events" ref={sectionRef} className="relative py-24 md:py-36 bg-[#141414]">
      <div className="max-w-[1140px] mx-auto px-6 md:px-12 relative">
        <div className="events-card bg-white text-[#141414] grid grid-cols-1 md:grid-cols-12 shadow-[0_30px_80px_rgba(0,0,0,0.65)] relative z-10">
          {/* Left Dish Image */}
          <div className="events-photo-frame cinematic-photo md:col-span-5 relative min-h-[280px] md:min-h-[380px] bg-[#1a1a1a] flex items-center justify-center p-6 overflow-hidden">
            <div className="cinematic-photo-hover">
              <img
                src="/images/steak-egg-plate.png"
                alt="Barbecue Party Feast"
                className="events-photo w-64 sm:w-72 object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.85)]"
              />
            </div>
          </div>

          {/* Right Event Details */}
          <div className="md:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <span className="font-script text-3xl text-[#8c7a62] mb-1">Discover</span>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#141414] mb-5">
              Upcoming Events
            </h2>
            <p className="text-[#5a5650] text-sm sm:text-[15px] leading-[1.8] mb-8 max-w-md">
              Not only can you get the best steak in town, you can gather up with your old
              friends while enjoying the food we provide.
            </p>

            <div className="mb-8 border-l-2 border-[#c8a97e] pl-4">
              <h3 className="font-serif-display text-lg font-semibold text-[#141414]">
                Barbecue Party
              </h3>
              <p className="text-xs text-[#7a756d] mt-1 tracking-wide">
                December 24 &nbsp;|&nbsp; Lunch Time &nbsp;|&nbsp; Casual
              </p>
            </div>

            <a
              href="#reservation"
              className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#141414] font-medium hover:text-[#8c7a62] transition-colors w-fit"
            >
              More Events <span aria-hidden="true">⟶</span>
            </a>
          </div>
        </div>

        {/* Floating Fork & Knife Accent */}
        <div className="events-utensil-layer hidden md:block absolute -bottom-14 -right-4 w-28 lg:w-36 z-20">
          <img
            src="/images/fork-and-knife.png"
            alt="Cutlery"
            className="events-utensil w-full rotate-12 pointer-events-none select-none drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
