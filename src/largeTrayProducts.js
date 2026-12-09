const designs = [
  ['mavi-beyaz-bahce-desenli', 'Mavi Beyaz Bahçe Desenli Büyük Tepsi', 3543, [3545, 3549], 'Mavi bahçe deseni, krem zemin ve dalgalı dikdörtgen form', 'Mavi / krem / beyaz'],
  ['yesil-bordurlu-limon-desenli', 'Yeşil Bordürlü Limon Desenli Büyük Tepsi', 3541, [3542, 3539], 'Yeşil bordür, sarı limonlar ve altın tonlu kenar süslemeleri', 'Yeşil / sarı / krem / altın'],
  ['yesil-bordurlu-dama-cicekli', 'Yeşil Bordürlü Dama ve Çiçek Desenli Büyük Tepsi', 3587, [3589, 3590], 'Dama desenli merkez, renkli çiçekler ve yeşil bordür', 'Siyah / krem / yeşil / sarı / mor / altın'],
  ['altin-kivrimli-cicek-buketli', 'Altın Kıvrımlı Çiçek Buketli Büyük Tepsi', 8680, 8681, 'Krem zemin, renkli çiçek buketi ve altın tonlu kıvrımlı kenarlar', 'Krem / altın / pembe / mavi / yeşil'],
  ['klasik-bahce-sahneli', 'Klasik Bahçe Sahneli Büyük Tepsi', 8707, 8708, 'Klasik figürlü bahçe sahnesi ve altın tonlu süslü çerçeve', 'Altın / krem / yeşil / sarı / pembe tonları'],
];

export const largeTrayProducts = designs.map(([key, name, main, gallery, subtitle]) => ({
  id: `${key}-4-6-kisilik-tepsi`, name, category: 'Tepsiler', subtitle,
  image: `/images/tepsi-orijinal-${main}.jpg`, images: [].concat(gallery).map(id => `/images/tepsi-orijinal-${id}.jpg`),
  imageCaptions: ['Gerçek ürün fotoğrafı', ...[].concat(gallery).map(() => 'Ürünün diğer görünümü ve sunum örneği')],
  imageFit: 'contain', demo: false,
  description: `${subtitle}. 4-6 Kişilik Tepsiler kategorisindeki bu modelin farklı görünümlerini ve sunum örneklerini galeride inceleyebilirsiniz. Ölçü ve takım içeriği için bizimle iletişime geçebilirsiniz.`,
}));

export const largeTrayInformation = Object.fromEntries(designs.map(([key, name, , , subtitle, color]) => [
  `${key}-4-6-kisilik-tepsi`, {
    demo: false, pattern: name, material: 'Bilgi için iletişime geçin', size: 'Bilgi için iletişime geçin',
    pieces: 'Takım içeriği için iletişime geçin', color, title: name, story: subtitle,
    detail: 'Bu model 4-6 kişilik tepsi olarak listelenir. Galeride ürünün farklı görünümleri ve sunum örnekleri yer alır. Güncel takım içeriği, ölçü ve malzeme hakkında Instagram üzerinden bilgi alabilirsiniz.',
    care: 'Ürüne uygun temizlik ve bakım bilgilerini Instagram üzerinden öğrenebilirsiniz.',
  },
]));
