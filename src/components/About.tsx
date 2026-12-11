import { about, links, brand } from '@/content';
import { useReveal } from '@/hooks/useReveal';

export function About() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="hikayem" className="scroll-mt-24 bg-cream-200/70 py-14 md:py-20">
      <div
        ref={ref}
        className={`mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-12 transition-all duration-700 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <div className="relative md:col-span-5">
          <img
            src="https://cdn.shopier.app/pictures_mid/TuruncuPatikler_b6b1d68aa590704061ceefc2a83d9a2a.jpeg"
            alt="El yapımı kanvas çanta, Zeliha'nın ördüğü ürünlerden biri"
            loading="lazy"
            className="aspect-[4/5] w-full max-w-sm rotate-[-2deg] rounded-xl object-cover shadow-warm-lg"
          />
          <img
            src="https://cdn.shopier.app/pictures_mid/TuruncuPatikler_f92cf10995bfff5786c4a1c8b85c64d7.jpeg"
            alt="El örmesi, askılı telefon çantası"
            loading="lazy"
            className="absolute -bottom-8 -right-2 hidden w-40 rotate-3 rounded-xl object-cover shadow-warm-lg sm:block md:w-44"
          />
        </div>

        <div className="md:col-span-7">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sage-600">Hikâyem</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-cocoa-900 sm:text-4xl">
            Bir şiş örgüyle başlayan yolculuk
          </h2>
          <div className="mt-5 max-w-xl space-y-4 leading-relaxed text-cocoa-500">
            {about.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          <a
            href={links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 font-bold text-clay-600 underline decoration-clay-400 decoration-2 underline-offset-4 transition-colors hover:text-clay-700"
          >
            Instagram'da @zeliha.durdu hesabından güncel işlerimi görebilirsiniz
          </a>
        </div>
      </div>
    </section>
  );
}
