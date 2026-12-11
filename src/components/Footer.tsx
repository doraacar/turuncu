import { brand, footer, links, shopOpen } from '@/content';
import { StitchDivider } from './StitchDivider';
import { WhatsAppIcon } from './Header';

export function Footer() {
  return (
    <footer id="iletisim" className="scroll-mt-24 bg-cocoa-900 text-cream-200">
      <StitchDivider className="pt-8 text-clay-400" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-10 pt-8 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl font-semibold text-cream-100">
            Turuncu <span className="text-clay-400">Patikler</span>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream-200/70">
            {brand.tagline} Her parça tek tek, özenle paketlenir.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-clay-400">İletişim</h2>
          <ul className="mt-4 space-y-3 text-sm font-semibold">
            <li>
              <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-clay-400">
                Instagram · @zeliha.durdu
              </a>
            </li>
            {shopOpen && (
              <li>
                <a href={links.shopier} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-clay-400">
                  Shopier · TuruncuPatikler
                </a>
              </li>
            )}
            <li>
              <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-clay-400">
                <WhatsAppIcon />
                WhatsApp'tan Yaz
              </a>
            </li>
          </ul>
          <p className="mt-5 max-w-xs text-xs leading-relaxed text-cream-200/60">{footer.contactNote}</p>
        </div>

        <div className="md:text-right">
          <p className="inline-block -rotate-2 rounded-lg border-2 border-clay-400/50 px-4 py-2 font-serif text-lg italic text-cream-100">
            {brand.tagline}
          </p>
        </div>
      </div>

      <div className="border-t border-cream-200/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-center text-xs text-cream-200/50 sm:px-6">{footer.copyright}</p>
      </div>
    </footer>
  );
}
