import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { INGREDIENTS } from '../data/steakhouseData';

gsap.registerPlugin(ScrollTrigger);

export function BestIngredients() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    if (prefersReduced || !section) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const centerSteak = section.querySelector<HTMLElement>('.ingredient-center-steak');
      const supportingItems = gsap.utils.toArray<HTMLElement>(
        '.ingredient-item:not(.ingredient-center-steak)',
        section
      );
      const images = gsap.utils.toArray<HTMLImageElement>('.ingredient-item img', section);

      if (!centerSteak) {
        throw new Error('Best ingredients composition is missing its center image.');
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=820',
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(section, { backgroundColor: '#191714', duration: 0.3 }, 0.15)
        .fromTo(
          centerSteak,
          { y: 20, scale: 0.95, rotation: -2 },
          { y: 0, scale: 1, rotation: 0, duration: 0.7, ease: 'power2.out' },
          0
        );

      INGREDIENTS.filter((item) => item.id !== 'center-steak').forEach((item, idx) => {
        tl.fromTo(
          supportingItems[idx],
          {
            x: item.initial.x,
            y: item.initial.y,
            rotation: item.initial.rotation,
            scale: item.initial.scale,
            opacity: 0.28,
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
          },
          0.12 + idx * 0.1
        );
      });

      tl.addLabel('settled', 1.05)
        .to(
          centerSteak,
          { scale: 1.035, rotation: 0.6, duration: 0.4, ease: 'power1.inOut' },
          'settled'
        )
        .to(
          supportingItems,
          {
            y: (index) => (index % 2 === 0 ? -8 : 8),
            rotation: (index) => (index % 2 === 0 ? -2 : 2),
            duration: 0.4,
            ease: 'power1.inOut',
          },
          'settled'
        );

      gsap.to(images, {
        y: -5,
        duration: 5.2,
        stagger: 0.2,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
    });

    mm.add('(max-width: 1023px)', () => {
      const items = gsap.utils.toArray<HTMLElement>('.ingredient-item', section);
      const images = gsap.utils.toArray<HTMLImageElement>('.ingredient-item img', section);

      gsap.fromTo(
        items,
        { y: 18, opacity: 0.7 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 88%',
            once: true,
          },
        }
      );

      gsap.to(images, {
        y: -3,
        duration: 5.6,
        stagger: 0.22,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="ingredients"
      ref={sectionRef}
      className="relative min-h-[100svh] overflow-hidden bg-charcoal-texture"
    >
      <div className="mx-auto grid min-h-[100svh] w-full max-w-[1360px] grid-cols-1 items-center gap-6 px-6 pb-12 pt-24 sm:px-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-10 lg:px-14 lg:py-16">
        <div className="relative z-10 mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
          <div className="mb-5 flex items-center justify-center gap-3 lg:justify-start">
            <span aria-hidden="true" className="h-px w-8 bg-[#c8a97e]" />
            <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#c8a97e] sm:text-xs">
              The Art of Excellence
            </span>
          </div>
          <h2 className="font-serif-editorial text-[clamp(3rem,5.2vw,5.2rem)] font-medium leading-[0.98] tracking-[-0.035em] text-[#f5f2eb]">
            Only the Finest.
            <br />
            <span className="text-[#d8c6ad]">Nothing Less.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[34rem] text-sm leading-[1.9] text-[#b3ada3] sm:text-base lg:mx-0">
            Every exceptional dish begins long before it reaches your table. From carefully selected
            cuts to the finest seasonal ingredients, we believe quality is never compromised.
          </p>
        </div>

        <div className="ingredient-stage relative mx-auto h-[360px] w-full max-w-[720px] sm:h-[430px] lg:h-[560px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[12%] rounded-full border border-[#c8a97e]/10 sm:inset-[10%]"
          />
          {INGREDIENTS.map((item) => (
            <div
              key={item.id}
              className={`ingredient-anchor absolute ${item.anchorClassName}`}
            >
              <div className={`ingredient-item ingredient-${item.id} relative flex flex-col items-center`}>
                <img
                  src={item.image}
                  alt={item.alt}
                  className={`${item.imageClassName} w-auto max-w-none select-none object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.4)]`}
                />
                <span className="mt-[-1rem] whitespace-nowrap text-[8px] uppercase tracking-[0.18em] text-[#d3b88f]/80 sm:text-[9px]">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
