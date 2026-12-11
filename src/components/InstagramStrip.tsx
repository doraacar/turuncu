import { instagramStripImages, links } from '@/content';
import { ProductImage } from './ProductImage';
import { useReveal } from '@/hooks/useReveal';

export function InstagramStrip() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section className="bg-cream-200/70 py-14 md:py-16">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-4 sm:px-6 transition-all duration-700 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sage-600">Instagram'da</p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-cocoa-900 sm:text-3xl">
              Tezgâhtan güncel halleri
            </h2>
          </div>
          <a
            href={links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold text-clay-600 underline decoration-clay-400 decoration-2 underline-offset-4 transition-colors hover:text-clay-700"
          >
            @zeliha.durdu
          </a>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-3">
          {instagramStripImages.map((item, i) => (
            <a
              key={i}
              href={links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram profilimizde ${item.alt} gönderisini görün`}
              className={`block overflow-hidden rounded-lg shadow-warm transition-transform duration-300 hover:-translate-y-1 hover:shadow-warm-lg ${
                i % 2 === 0 ? 'rotate-[-1deg]' : 'rotate-[1deg]'
              }`}
            >
              <ProductImage src={item.image} alt={item.alt} className="aspect-square w-full object-cover" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
