const designs = [
  ['altin-kivrimli-cicek-buketli', 'Altın Kıvrımlı Çiçek Buketli Büyük Tepsi', 8680, 8681, 'Krem zemin, renkli çiçek buketi ve altın tonlu kıvrımlı kenarlar', 'Krem / altın / pembe / mavi / yeşil'],
  ['klasik-bahce-sahneli', 'Klasik Bahçe Sahneli Büyük Tepsi', 8707, 8708, 'Klasik figürlü bahçe sahnesi ve altın tonlu süslü çerçeve', 'Altın / krem / yeşil / sarı / pembe tonları'],
];

export const largeTrayProducts = designs.map(([key, name, main, gallery, subtitle]) => ({
  id: `${key}-4-6-kisilik-tepsi`, name, category: 'Tepsiler', subtitle,
  image: `/images/tepsi-orijinal-${main}.jpg`, images: [`/images/tepsi-orijinal-${gallery}.jpg`],
  imageCaptions: ['Gerçek ürün fotoğrafı', 'Tepsinin uyumlu tabaklarla sunumu'],
  imageFit: 'contain', demo: false,
  description: `${subtitle}. 4-6 Kişilik Tepsiler kategorisindeki bu modelin tepsi görünümünü ve uyumlu tabaklarla sunumunu galeride inceleyebilirsiniz. Ölçü ve takım içeriği için bizimle iletişime geçebilirsiniz.`,
}));

export const largeTrayInformation = Object.fromEntries(designs.map(([key, name, , , subtitle, color]) => [
  `${key}-4-6-kisilik-tepsi`, {
    demo: false, pattern: name, material: 'Bilgi için iletişime geçin', size: 'Bilgi için iletişime geçin',
    pieces: 'Takım içeriği için iletişime geçin', color, title: name, story: subtitle,
    detail: 'Bu model 4-6 kişilik tepsi olarak listelenir. İkinci fotoğrafta uyumlu tabaklarla sunumu yer alır. Güncel takım içeriği, ölçü ve malzeme hakkında Instagram üzerinden bilgi alabilirsiniz.',
    care: 'Ürüne uygun temizlik ve bakım bilgilerini Instagram üzerinden öğrenebilirsiniz.',
  },
]));
