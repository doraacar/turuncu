import { brand, links, shopOpen } from '@/content';

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24s-3.7 8.24-8.24 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-cocoa-900/10 bg-cream-100/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#top" className="font-serif text-xl font-semibold tracking-tight text-cocoa-900 sm:text-2xl">
          Turuncu <span className="text-clay-500">Patikler</span>
        </a>

        <nav aria-label="Ana menü" className="hidden items-center gap-6 text-sm font-semibold text-cocoa-700 md:flex">
          <a href="#urunler" className="transition-colors hover:text-clay-500">Ürünler</a>
          <a href="#hikayem" className="transition-colors hover:text-clay-500">Hikâyem</a>
          <a href="#iletisim" className="transition-colors hover:text-clay-500">İletişim</a>
        </nav>

        <a href={links.shopier} target="_blank" rel="noopener noreferrer" className="btn-primary hidden sm:inline-flex">
          {shopOpen ? "Shopier'de Alışveriş" : "Instagram'dan Sipariş Ver"}
        </a>

        <a
          href={shopOpen ? links.shopier : links.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary inline-flex !px-4 !py-2 text-xs sm:hidden"
        >
          {shopOpen ? "Shopier" : "Instagram"}
        </a>
      </div>

      <nav aria-label="Mobil menü" className="flex items-center justify-center gap-6 border-t border-cocoa-900/10 py-2 text-sm font-semibold text-cocoa-700 md:hidden">
        <a href="#urunler" className="transition-colors hover:text-clay-500">Ürünler</a>
        <a href="#hikayem" className="transition-colors hover:text-clay-500">Hikâyem</a>
        <a href="#iletisim" className="transition-colors hover:text-clay-500">İletişim</a>
      </nav>
    </header>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-mustard-400/15 blur-3xl" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-14 pt-10 sm:px-6 md:grid-cols-12 md:gap-8 md:pb-20 md:pt-16">
        <div className="md:col-span-7">
          <p className="mb-4 inline-block -rotate-2 rounded bg-sage-300/60 px-3 py-1 text-xs font-bold uppercase tracking-widest text-cocoa-700">
            El yapımı · Örgü ve tığ işi
          </p>
          <h1 className="font-serif text-4xl font-semibold leading-[1.15] text-cocoa-900 sm:text-5xl md:text-6xl">
            {brand.heroHeadline}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-cocoa-500 sm:text-lg">{brand.heroSub}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={shopOpen ? links.shopier : links.instagram} target="_blank" rel="noopener noreferrer" className="btn-primary">
              {shopOpen ? "Shopier'de Göz At" : "Instagram'dan Yaz"}
            </a>
            <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Instagram'da Takip Et
            </a>
          </div>
        </div>

        <div className="relative md:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-64 sm:w-72 md:w-full md:max-w-sm">
            <img
              src="https://cdn.shopier.app/pictures_mid/TuruncuPatikler_c92030b06d6673015ea6a79a0dfdb1c0.png"
              alt="Kağıt ipten örülmüş, astarlı el yapımı çanta"
              loading="eager"
              className="absolute left-0 top-0 w-2/3 rotate-[-4deg] rounded-xl object-cover shadow-warm-lg"
            />
            <img
              src="https://cdn.shopier.app/pictures_mid/TuruncuPatikler_1a28de9314ae450bc6e34438a4dd2674.png"
              alt="Keçe tabanlı, püskül detaylı el yapımı patikler"
              loading="eager"
              className="absolute right-0 top-8 w-1/2 rotate-2 rounded-xl object-cover shadow-warm-lg"
            />
            <img
              src="https://cdn.shopier.app/pictures_mid/TuruncuPatikler_96fa97179b287f77d5f5fcdb614c327b.png"
              alt="Bebek puseti ve battaniyeden oluşan örgü set"
              loading="eager"
              className="absolute bottom-0 left-6 w-1/2 rotate-[3deg] rounded-xl object-cover shadow-warm-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export { WhatsAppIcon };
