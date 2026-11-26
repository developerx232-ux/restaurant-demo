import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function OurStory() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.story-card', {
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
        '.story-photo-image',
        { scale: 1.12, clipPath: 'inset(5% 7% 5% 7%)' },
        {
          scale: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            end: 'center 30%',
            scrub: 0.8,
          },
        }
      );

      gsap.fromTo(
        '.story-rosemary-layer',
        { x: 44, y: 42, rotation: 9 },
        {
          x: -18,
          y: -48,
          rotation: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        }
      );

      gsap.to('.story-rosemary-float', {
        y: -6,
        duration: 5.2,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="story" ref={sectionRef} className="relative py-24 md:py-36 bg-[#141414]">
      <div className="max-w-[1140px] mx-auto px-6 md:px-12 relative">
        <div className="story-card bg-white text-[#141414] grid grid-cols-1 md:grid-cols-12 shadow-[0_30px_80px_rgba(0,0,0,0.65)] relative z-10">
          {/* Left Moody Photo */}
          <div className="story-photo-frame cinematic-photo md:col-span-5 relative min-h-[280px] md:min-h-[380px] overflow-hidden">
            <div className="cinematic-photo-hover absolute inset-0">
              <img
                src="/images/steak-fries-moody.jpg"
                alt="Charcoal grilled steak"
                className="story-photo-image w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Editorial Copy */}
          <div className="md:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <span className="font-script text-3xl text-[#8c7a62] mb-1">Discover</span>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#141414] mb-6">
              Our Story
            </h2>
            <p className="text-[#5a5650] text-sm sm:text-[15px] leading-[1.8] mb-8 max-w-md">
              Get the best steakhouse experience at our kitchen. Whether you’re joining us for a
              romantic dinner, a business meeting, a private party or just a drink at the bar, our
              team will deliver superior service and an unforgettable dining experience.
            </p>
            <a
              href="#menu"
              className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#141414] font-medium hover:text-[#8c7a62] transition-colors w-fit"
            >
              More About Us <span aria-hidden="true">⟶</span>
            </a>
          </div>
        </div>

        {/* Floating Rosemary Accent */}
        <div className="story-rosemary-layer hidden md:block absolute -bottom-12 -right-4 w-32 lg:w-40 z-20">
          <img
            src="/images/rosemary.png"
            alt="Fresh rosemary sprig"
            className="story-rosemary-float w-full rotate-12 pointer-events-none select-none drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
