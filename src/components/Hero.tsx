import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onOpenReservation: () => void;
}

export function Hero({ onOpenReservation }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const artRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const pointerCleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .from('.hero-title-line', {
          yPercent: 112,
          opacity: 0,
          duration: 1.05,
          stagger: 0.12,
        })
        .from(
          '.hero-main-intro',
          { x: 34, y: 34, rotation: -9, scale: 0.84, opacity: 0, duration: 1.3 },
          0.08
        )
        .from(
          '.hero-accent-tl-intro',
          { x: -58, y: -46, rotation: -18, scale: 0.82, opacity: 0, duration: 1.12 },
          0.18
        )
        .from(
          '.hero-accent-tr-intro',
          { x: 64, y: -34, rotation: 14, scale: 0.88, opacity: 0, duration: 1.08 },
          0.28
        )
        .from(
          '.hero-accent-br-intro',
          { x: 48, y: 58, rotation: -16, scale: 0.8, opacity: 0, duration: 1.12 },
          0.35
        )
        .from('.hero-cta', { y: 22, opacity: 0, duration: 0.8 }, 0.48);

      gsap.to('.hero-float-main', {
        y: -8,
        duration: 4.4,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
      gsap.to('.hero-float-rosemary', {
        y: -7,
        rotation: '+=2',
        duration: 5.2,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
      gsap.to('.hero-float-fork', {
        y: 6,
        duration: 4.8,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
      gsap.to('.hero-float-pepper', {
        y: -6,
        rotation: '+=1.5',
        duration: 5.6,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      gsap.to('.hero-layer-main', {
        y: -54,
        rotation: 7,
        scale: 1.035,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.1,
        },
      });
      gsap.to('.hero-layer-rosemary', {
        y: -88,
        x: -24,
        rotation: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.1,
        },
      });
      gsap.to('.hero-layer-fork', {
        y: 58,
        x: 20,
        rotation: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.1,
        },
      });
      gsap.to('.hero-layer-pepper', {
        y: -68,
        x: 30,
        rotation: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.1,
        },
      });

      const art = artRef.current;
      const hasFinePointer = window.matchMedia(
        '(min-width: 1024px) and (hover: hover) and (pointer: fine)'
      ).matches;
      if (art && hasFinePointer) {
        const xTo = gsap.quickTo(art, 'x', { duration: 0.85, ease: 'power3.out' });
        const yTo = gsap.quickTo(art, 'y', { duration: 0.85, ease: 'power3.out' });
        const onPointerMove = (event: PointerEvent) => {
          const bounds = art.getBoundingClientRect();
          xTo(((event.clientX - bounds.left) / bounds.width - 0.5) * 12);
          yTo(((event.clientY - bounds.top) / bounds.height - 0.5) * 8);
        };
        const onPointerLeave = () => {
          xTo(0);
          yTo(0);
        };

        art.addEventListener('pointermove', onPointerMove);
        art.addEventListener('pointerleave', onPointerLeave);
        pointerCleanups.push(() => {
          art.removeEventListener('pointermove', onPointerMove);
          art.removeEventListener('pointerleave', onPointerLeave);
        });
      }

      const bookingButton = sectionRef.current?.querySelector<HTMLButtonElement>('.hero-cta button');
      if (bookingButton && hasFinePointer) {
        const xTo = gsap.quickTo(bookingButton, 'x', { duration: 0.45, ease: 'power3.out' });
        const yTo = gsap.quickTo(bookingButton, 'y', { duration: 0.45, ease: 'power3.out' });
        const onPointerMove = (event: PointerEvent) => {
          const bounds = bookingButton.getBoundingClientRect();
          xTo(((event.clientX - bounds.left) / bounds.width - 0.5) * 5);
          yTo(((event.clientY - bounds.top) / bounds.height - 0.5) * 4);
        };
        const onPointerLeave = () => {
          xTo(0);
          yTo(0);
        };

        bookingButton.addEventListener('pointermove', onPointerMove);
        bookingButton.addEventListener('pointerleave', onPointerLeave);
        pointerCleanups.push(() => {
          bookingButton.removeEventListener('pointermove', onPointerMove);
          bookingButton.removeEventListener('pointerleave', onPointerLeave);
        });
      }
    }, sectionRef);

    return () => {
      pointerCleanups.forEach((cleanup) => cleanup());
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen pt-28 pb-20 md:pt-32 md:pb-28 flex items-center overflow-hidden bg-charcoal-texture"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Editorial Typography */}
        <div className="lg:col-span-5 z-10">
          <h1 className="hero-text-reveal font-serif-display text-4xl sm:text-5xl lg:text-[56px] leading-[1.12] font-medium text-[#f5f2eb] tracking-[-0.01em]">
            <span className="block overflow-hidden pb-1">
              <span className="hero-title-line inline-block">A Premium</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-title-line inline-block">And Authentic</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-title-line inline-block">Steakhouse</span>
            </span>
          </h1>
          <div className="hero-cta mt-10">
            <button
              type="button"
              onClick={onOpenReservation}
              className="cinematic-button px-7 py-3.5 border border-white/45 text-xs uppercase tracking-[0.2em] text-[#f5f2eb] hover:bg-white hover:text-[#141414] transition-colors duration-300 cursor-pointer"
            >
              <span className="cinematic-button-label">Book A Table</span>
            </button>
          </div>
        </div>

        {/* Right Cinematic Food Composition */}
        <div
          ref={artRef}
          className="hero-art lg:col-span-7 relative flex items-center justify-center min-h-[380px] sm:min-h-[480px] lg:min-h-[560px]"
        >
          <div className="salt-dust absolute inset-8 rounded-full opacity-30 pointer-events-none" />

          <div className="hero-layer-rosemary absolute top-4 left-2 sm:left-8 w-24 sm:w-32 z-20">
            <div className="hero-accent-tl-intro">
              <img
                src="/images/rosemary.png"
                alt="Fresh rosemary"
                className="hero-float-rosemary w-full -rotate-45 pointer-events-none select-none drop-shadow-2xl"
              />
            </div>
          </div>

          <div className="hero-layer-main relative w-[300px] sm:w-[420px] lg:w-[490px] z-10">
            <div className="hero-main-intro">
              <img
                src="/images/steak-plate-black.png"
                alt="Signature grilled steak"
                className="hero-main-plate hero-float-main block w-full object-contain drop-shadow-[0_35px_55px_rgba(0,0,0,0.85)] select-none"
              />
            </div>
          </div>

          <div className="hero-layer-fork hidden sm:block absolute top-6 right-0 lg:-right-4 w-16 lg:w-20 z-20">
            <div className="hero-accent-tr-intro">
              <img
                src="/images/carving-fork.png"
                alt="Artisan carving fork"
                className="hero-float-fork w-full rotate-12 pointer-events-none select-none drop-shadow-2xl"
              />
            </div>
          </div>

          <div className="hero-layer-pepper absolute -bottom-4 right-2 sm:right-10 w-28 sm:w-36 z-20">
            <div className="hero-accent-br-intro">
              <img
                src="/images/peppercorns-bowl.png"
                alt="Tellicherry peppercorns"
                className="hero-float-pepper w-full pointer-events-none select-none drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
