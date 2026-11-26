import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MENU_ITEMS } from '../data/steakhouseData';

gsap.registerPlugin(ScrollTrigger);

export function OurMenu() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.menu-section-title', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });

      gsap.from('.menu-section-intro', {
        y: 18,
        opacity: 0,
        duration: 0.8,
        delay: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('.menu-row').forEach((row, index) => {
        const plateLayer = row.querySelector<HTMLElement>('.menu-plate-layer');
        const plate = row.querySelector<HTMLElement>('.menu-plate');
        const copy = row.querySelector('.menu-copy');
        const isLeft = row.dataset.align === 'left';

        if (plateLayer) {
          gsap.fromTo(
            plateLayer,
            {
              x: isLeft ? -110 : 110,
              rotation: isLeft ? -24 : 24,
              scale: 0.88,
              clipPath: 'inset(7% 7% 7% 7%)',
            },
            {
              x: isLeft ? 12 : -12,
              y: -12,
              rotation: isLeft ? 8 : -8,
              scale: 1.02,
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top 95%',
                end: 'bottom 12%',
                scrub: 1,
              },
            }
          );
        }

        if (plate) {
          gsap.to(plate, {
            y: index % 2 === 0 ? -6 : 6,
            duration: 4.2 + index * 0.35,
            delay: index * 0.16,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
        }

        if (copy) {
          gsap.fromTo(
            copy,
            { y: 45, opacity: 0.25 },
            {
              y: -25,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top 90%',
                end: 'center center',
                scrub: 1,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="menu" ref={sectionRef} className="relative py-24 md:py-36 bg-charcoal-texture">
      <div className="max-w-[1140px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end mb-20 md:mb-28">
          <div className="md:col-span-5">
            <span className="font-script text-3xl text-[#c8a97e] block mb-1">Discover</span>
            <h2 className="menu-section-title font-serif-display text-4xl sm:text-5xl font-medium text-[#f5f2eb]">
              Our Menu
            </h2>
          </div>
          <div className="md:col-span-7">
            <p className="menu-section-intro text-[#a09c94] text-sm sm:text-[15px] leading-[1.8] max-w-lg">
              Few things come close to the joy of steak and frites — cooked simply with tender,
              loving care. Rest assured that our chefs treat our Irish beef with the respect it
              deserves. The open kitchens in our steakhouse are testament to that.
            </p>
          </div>
        </div>

        {/* Staggered Asymmetrical Plates */}
        <div className="space-y-24 md:space-y-32">
          {MENU_ITEMS.map((item) => {
            const isLeft = item.align === 'left';
            return (
              <div
                key={item.id}
                data-align={item.align}
                className="menu-row grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center"
              >
                <div
                  className={`md:col-span-6 flex justify-center ${
                    isLeft ? 'md:order-1' : 'md:order-2'
                  }`}
                >
                  <div className="menu-plate-stage cinematic-photo relative">
                    <div className="salt-dust absolute -inset-6 rounded-full opacity-25 pointer-events-none" />
                    <div className="menu-plate-layer relative w-64 sm:w-80 lg:w-96">
                      <div className="cinematic-photo-hover">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="menu-plate block w-full object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.8)] select-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className={`menu-copy md:col-span-6 ${
                    isLeft ? 'md:order-2 md:pl-8' : 'md:order-1 md:pr-8 md:text-right'
                  }`}
                >
                  <span className="font-script text-3xl text-[#c8a97e] block mb-1">
                    {item.category}
                  </span>
                  <h3 className="font-serif-display text-2xl sm:text-3xl text-[#f5f2eb] mb-4">
                    {item.title}
                  </h3>
                  <p
                    className={`text-[#a09c94] text-sm sm:text-[15px] leading-[1.8] max-w-md ${
                      isLeft ? '' : 'md:ml-auto'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
