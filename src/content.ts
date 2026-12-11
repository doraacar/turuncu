export const brand = {
  name: 'Turuncu Patikler',
  owner: 'Zeliha',
  tagline: 'El emeği, göz nuru.',
  heroHeadline: 'Sabırla, tek tek, elde örüldü.',
  heroSub: 'Merhaba, ben Zeliha. Örgü ve tığ işi her parçayı kendi ellerimle, sizin için örüyor ve paketliyorum. Bir rengi seçerken bile düşünüyorum; çünkü bunlar birer hediyelik, sevilerek yapılıyor.',
};

export const shopOpen = true;

export const links = {
  shopier: 'https://www.shopier.com/TuruncuPatikler',
  instagram: 'https://www.instagram.com/zeliha.durdu',
  whatsapp: 'https://wa.me/905000000000?text=' + encodeURIComponent('Merhaba, Turuncu Patikler ürünleriniz hakkında bilgi almak istiyorum.'),
};

export type Product = {
  name: string;
  price: number;
  oldPrice?: number;
  discountPercent?: number;
  image: string;
  alt: string;
  lastItem?: boolean;
};

const cdn = 'https://cdn.shopier.app/pictures_mid/';

export const products: Product[] = [
  {
    name: 'Kağıt İp Astarlı Çanta',
    price: 1000,
    image: cdn + 'TuruncuPatikler_c92030b06d6673015ea6a79a0dfdb1c0.png',
    alt: 'Kağıt ipten örülmüş, astarlı el yapımı çanta',
  },
  {
    name: 'Püsküllü El Yapımı Keçe Tabanlı Patikler',
    price: 700,
    image: cdn + 'TuruncuPatikler_1a28de9314ae450bc6e34438a4dd2674.png',
    alt: 'Keçe tabanlı, püskül detaylı el yapımı patikler',
  },
  {
    name: 'Ayıcıklı Çocuk Patik - Mavi',
    price: 400,
    image: cdn + 'TuruncuPatikler_0ee2351b0d0032ab40601e374847d23f.png',
    alt: 'Ayıcık süslemeli, mavi renk çocuk patik',
  },
  {
    name: 'El Yapımı Kanvas Çanta',
    price: 1800,
    image: cdn + 'TuruncuPatikler_b6b1d68aa590704061ceefc2a83d9a2a.jpeg',
    alt: 'El yapımı kanvas çanta',
    lastItem: true,
  },
  {
    name: 'El Yapımı Kağıt İp Kiremit Rengi Sırt Çantası',
    price: 2300,
    image: cdn + 'TuruncuPatikler_6f6bcb5c33cece084a0a70e73b5e9b54.png',
    alt: 'Kiremit rengi kağıt ipten örülmüş sırt çantası',
    lastItem: true,
  },
  {
    name: 'Kağıt İp Astarlı Sırt Çantası',
    price: 2300,
    image: cdn + 'TuruncuPatikler_f8729ca3db46f3bd13d7b5fe595373e3.png',
    alt: 'Astarlı, kağıt ipten el yapımı sırt çantası',
    lastItem: true,
  },
  {
    name: 'El Örmesi Telefon Çantası',
    price: 650,
    image: cdn + 'TuruncuPatikler_f92cf10995bfff5786c4a1c8b85c64d7.jpeg',
    alt: 'El örmesi, askılı telefon çantası',
    lastItem: true,
  },
  {
    name: 'Bebek Puseti ve Battaniye Seti',
    price: 2500,
    image: cdn + 'TuruncuPatikler_96fa97179b287f77d5f5fcdb614c327b.png',
    alt: 'Bebek puseti ve battaniyeden oluşan örgü set',
    lastItem: true,
  },
  {
    name: 'El Yapımı Clutch Çanta',
    price: 800,
    image: cdn + 'TuruncuPatikler_861029109ae7c3a54bb1532816292959.jpeg',
    alt: 'El yapımı clutch (gece çantası)',
  },
  {
    name: 'Askılı Abiye Çanta',
    price: 400,
    oldPrice: 1000,
    discountPercent: 60,
    image: cdn + 'TuruncuPatikler_0ac762a1e280205a74efd6bc4615c28c.png',
    alt: 'Askılı, abiye kombinlerinde kullanılabilecek el yapımı çanta',
    lastItem: true,
  },
];

export const instagramStripImages = [
  { image: cdn + 'TuruncuPatikler_1a28de9314ae450bc6e34438a4dd2674.png', alt: 'Püsküllü el yapımı patikler' },
  { image: cdn + 'TuruncuPatikler_c92030b06d6673015ea6a79a0dfdb1c0.png', alt: 'Kağıt ip astarlı çanta' },
  { image: cdn + 'TuruncuPatikler_6f6bcb5c33cece084a0a70e73b5e9b54.png', alt: 'Kiremit rengi kağıt ip sırt çantası' },
  { image: cdn + 'TuruncuPatikler_0ee2351b0d0032ab40601e374847d23f.png', alt: 'Ayıcıklı mavi çocuk patik' },
  { image: cdn + 'TuruncuPatikler_96fa97179b287f77d5f5fcdb614c327b.png', alt: 'Bebek puseti ve battaniye seti' },
  { image: cdn + 'TuruncuPatikler_b6b1d68aa590704061ceefc2a83d9a2a.jpeg', alt: 'El yapımı kanvas çanta' },
];

export const about = {
  title: 'Hikâyem',
  body: [
    ' Merhaba, ben Zeliha. Yıllar önce bir örgü şişisiyle başlayan uğraşım, bugün sevgiyle ördüğüm bir dükkâna dönüştü. İp seçiminden son düğüm atılana kadar her aşamayı kendim yürütüyorum.',
    'İplerimi tek tek seçiyor, her rengi ışıkta inceliyorum. Bir çantayı örmek günlerim alıyor; ama aceleye getirmiyorum. Çünkü biliyorum ki özenle yapılan bir şey, alan kişinin elinde yıllarca güzel kalıyor.',
    'Bebek setleri, patikler, çantalar… Bunlar benim için birer hediye adayı. Sevdiklerinize alırken, siz de el emeğinin sıcaklığını hissedersiniz diye eminim.',
  ],
};

export const howToOrder = [
  {
    title: 'Beğendiğinizi seçin',
    text: 'Ürünler arasında gezinin; renkler, bedenler ve modeller hepsi el yapımı.',
  },
  {
    title: 'Siparişinizi verin',
    text: 'Shopier üzerinden güvenle satın alın ya da Instagram veya WhatsApp\'tan bana yazın.',
  },
  {
    title: 'Kapınıza gelsin',
    text: 'Her parçayı özenle, hediye gibi paketleyip kargoya teslim ediyorum.',
  },
];

export const footer = {
  contactNote: 'Sorularınız için bana her zaman yazabilirsiniz; en kısa sürede dönerim.',
  copyright: `© ${new Date().getFullYear()} Turuncu Patikler · Tüm hakları saklıdır.`,
};
