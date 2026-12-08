const designs = [
  ['renkli-bordurlu-cicek-buketli', 'Renkli Bordürlü Çiçek Buketli Oval Tepsi', 9021, 9034, 'Çiçek buketi ve renkli bordür seçenekleri', 'Krem / altın / mavi / bordo / yeşil / pembe / mor / sarı'],
  ['altin-kivrimli-gullu', 'Altın Kıvrımlı Gül Desenli Tepsi', 8905, 8907, 'Krem zemin, pembe güller ve altın tonlu kıvrımlı kenarlar', 'Krem / altın / pembe / yeşil'],
  ['siyah-bordurlu-klasik-figurlu', 'Siyah Bordürlü Klasik Figürlü Tepsi', 8859, 8862, 'Klasik figürlü merkez, siyah bordür ve altın tonlu süslemeler', 'Krem / siyah / altın / kahverengi tonları'],
  ['pembe-gul-suslemeli', 'Pembe Gül Süslemeli Oval Tepsi', 8832, 8833, 'Krem zemin, pembe gül süslemeleri ve altın tonlu detaylar', 'Krem / pembe / yeşil / altın'],
];

export const pairedTrayProducts = designs.map(([key, name, main, gallery, subtitle]) => ({
  id: `${key}-tek-kisilik-tepsi`, name, category: 'Tepsiler', subtitle,
  image: `/images/tek-kisilik-orijinal-${main}.jpg`,
  images: [`/images/tek-kisilik-orijinal-${gallery}.jpg`],
  imageCaptions: ['Gerçek ürün fotoğrafı', 'Aynı ürün modelinin diğer fotoğrafı'],
  imageFit: 'contain', demo: false,
  description: `${subtitle}. Tek Kişilik Tepsiler kategorisindeki bu modelin iki gerçek fotoğrafını galeride inceleyebilirsiniz. Renk, ölçü ve takım içeriği hakkında bilgi almak için bizimle iletişime geçebilirsiniz.`,
}));

export const pairedTrayInformation = Object.fromEntries(designs.map(([key, name, , , subtitle, color]) => [
  `${key}-tek-kisilik-tepsi`, {
    demo: false, pattern: name, material: 'Bilgi için iletişime geçin', size: 'Bilgi için iletişime geçin',
    pieces: 'Takım içeriği için iletişime geçin', color, title: name,
    story: subtitle,
    detail: 'Bu model tek kişilik tepsi olarak listelenir. Fotoğraflardaki toplu sunumlar ve fincanlar kullanım örneğidir. Güncel renk seçenekleri, ölçüler ve takım içeriği için Instagram üzerinden bilgi alabilirsiniz.',
    care: 'Ürüne uygun temizlik ve bakım bilgilerini Instagram üzerinden öğrenebilirsiniz.',
  },
]));
