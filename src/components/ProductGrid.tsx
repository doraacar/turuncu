import { products } from '@/content';
import { ProductCard } from './ProductCard';
import { StitchDivider } from './StitchDivider';
import { useReveal } from '@/hooks/useReveal';

export function ProductGrid() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="urunler" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 md:py-20">
      <div ref={ref} className={`mb-10 transition-all duration-700 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-sage-600">Vitrinden</p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-cocoa-900 sm:text-4xl">Şu an elinizde tutabileceğiniz parçalar</h2>
        <p className="mt-3 max-w-xl text-cocoa-500">
          Her ürün tek nüsha örüldü; bitenler yeniden yapılır ama aynı iki parça asla birbirinin kopyası olmaz.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
        {products.map((product, i) => (
          <ProductCard key={product.name} product={product} tilted={i % 2 === 0} />
        ))}
      </div>

      <StitchDivider className="mt-14" />
    </section>
  );
}
