import { howToOrder, links, shopOpen } from '@/content';
import { StitchDivider } from './StitchDivider';
import { useReveal } from '@/hooks/useReveal';

export function HowToOrder() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
      <div
        ref={ref}
        className={`transition-all duration-700 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
      >
        <h2 className="text-center font-serif text-3xl font-semibold text-cocoa-900 sm:text-4xl">Nasıl Sipariş Verilir?</h2>
        <p className="mx-auto mt-3 max-w-md text-center text-cocoa-500">
          Üç küçük adım; gerisini ben hallediyorum.
        </p>

        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {howToOrder.map((step, i) => (
            <li
              key={step.title}
              className={`relative rounded-xl border border-cocoa-900/10 bg-cream-50 p-6 shadow-warm ${
                i === 1 ? 'md:translate-y-4' : ''
              }`}
            >
              <span
                aria-hidden="true"
                className="absolute -top-4 left-5 flex h-9 w-9 -rotate-3 items-center justify-center rounded-lg bg-clay-500 font-serif text-lg font-bold text-cream-50 shadow-warm"
              >
                {i + 1}
              </span>
              <h3 className="mt-2 font-serif text-lg font-semibold text-cocoa-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cocoa-500">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {shopOpen && (
            <a href={links.shopier} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Shopier'de Alışveriş Yap
            </a>
          )}
          <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-secondary">
            WhatsApp'tan Yaz
          </a>
        </div>

        <StitchDivider className="mt-14" />
      </div>
    </section>
  );
}
