import type { Product } from '@/content';
import { links, shopOpen } from '@/content';
import { ProductImage } from './ProductImage';
import { useReveal } from '@/hooks/useReveal';

function formatPrice(price: number) {
  return price.toLocaleString('tr-TR') + ' TL';
}

export function ProductCard({ product, tilted }: { product: Product; tilted: boolean }) {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <article
      ref={ref}
      className={`group relative flex flex-col overflow-hidden rounded-xl border border-cocoa-900/10 bg-cream-50 shadow-warm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-warm-lg ${
        tilted ? 'md:rotate-[0.8deg]' : 'md:rotate-[-0.8deg]'
      } ${visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'} transition-all duration-700`}
    >
      <div className="relative aspect-square overflow-hidden bg-clay-50">
        <ProductImage
          src={product.image}
          alt={product.alt}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        {product.lastItem && (
          <span className="absolute left-3 top-3 rounded bg-cocoa-900 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-cream-100 shadow-warm">
            Son ürün
          </span>
        )}
        {product.discountPercent && (
          <span className="absolute right-3 top-3 rotate-3 rounded bg-mustard-500 px-2.5 py-1 text-[11px] font-bold text-cream-50 shadow-warm">
            %{product.discountPercent} İndirim
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <h3 className="font-serif text-lg font-semibold leading-snug text-cocoa-900">{product.name}</h3>

        <div className="mt-auto flex flex-wrap items-baseline gap-2">
          {product.oldPrice && (
            <span className="text-sm font-semibold text-cocoa-400/70 line-through">{formatPrice(product.oldPrice)}</span>
          )}
          <span className="font-serif text-xl font-bold text-clay-500">{formatPrice(product.price)}</span>
        </div>

        {shopOpen ? (
          <a
            href={links.shopier}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg border-2 border-clay-500 px-4 py-2.5 text-sm font-bold text-clay-600 transition-colors hover:bg-clay-500 hover:text-cream-50"
          >
            Shopier'de İncele
          </a>
        ) : (
          <div className="flex flex-col gap-2">
            <a
              href={links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg border-2 border-clay-500 px-4 py-2.5 text-sm font-bold text-clay-600 transition-colors hover:bg-clay-500 hover:text-cream-50"
            >
              Sipariş için Instagram'dan yazın
            </a>
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-xs font-semibold text-cocoa-700 underline decoration-sage-500 decoration-2 underline-offset-4 transition-colors hover:text-clay-600"
            >
              veya WhatsApp'tan yazın
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
