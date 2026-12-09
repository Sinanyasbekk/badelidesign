const designs = [
  ['vintage-altin-cicek-buketli-oval-tepsi', 'Vintage Altın Çiçek Buketli Oval Tepsi', 'Tepsiler', 'Tek Kişilik Tepsiler', [2255,2256,2257], 'Altın tonlu zemin, çiçek buketi ve krem eskitme bordür', 'Altın / krem / pembe / bordo / yeşil'],
  ['pastel-bordurlu-gul-buketli-kulplu-tepsi', 'Pastel Bordürlü Gül Buketli Kulplu Tepsi', 'Tepsiler', 'Tek Kişilik Tepsiler', [5461], 'Pastel renkli çerçeve, gül buketi ve süslü kulplar', 'Pastel mavi / pembe / krem / yeşil'],
  ['renkli-bordurlu-klasik-figurlu-dikdortgen', 'Renkli Bordürlü Klasik Figürlü Dikdörtgen Tepsi', 'Tepsiler', 'Tek Kişilik Tepsiler', [6426], 'Renkli bordür seçenekleri, klasik figürlü merkez ve altın tonlu detaylar', 'Altın / krem / kırmızı / mavi / yeşil / mor'],
  ['leopar-desenli-dikdortgen-tepsi-takimi', 'Leopar Desenli Dikdörtgen Tepsi ve Lokumluk', 'Tepsiler', 'Tek Kişilik Tepsiler', [6611], 'Leopar desenli yüzey, altın tonlu kenarlar ve uyumlu lokumluk', 'Siyah / kahverengi / altın'],
  ['leopar-desenli-oval-tepsi-takimi', 'Leopar Desenli Oval Tepsi ve Lokumluk', 'Tepsiler', 'Tek Kişilik Tepsiler', [6613], 'Oval form, leopar deseni ve altın tonlu çerçeve', 'Siyah / kahverengi / altın'],
  ['gul-suslemeli-altin-ayakli-kase', 'Gül Süslemeli Altın Ayaklı Dekoratif Kâse', 'Dekoratif Objeler', 'Çiçek Süslemeli', [3583,3584,3586], 'Altın tonlu ayaklı form ve pembe-mor kabartmalı gül süslemeleri', 'Altın / pembe / mor / yeşil'],
  ['dama-desenli-dekoratif-objeler', 'Dama Desenli Dekoratif Objeler', 'Dekoratif Objeler', 'Dama Desenli', [8740], 'Siyah-krem dama deseni, bordo vurgular ve altın tonlu detaylar', 'Siyah / krem / bordo / altın'],
  ['klasik-bust-figurleri', 'Klasik Büst Figürleri', 'Dekoratif Objeler', 'Klasik Figürlü', [6317, 6320], 'Klasik erkek ve kadın büstleriyle dekoratif figürler', 'Gri / taş tonları'],
  ['at-ve-tay-figurlu-heykel', 'At ve Tay Figürlü Dekoratif Heykel', 'Dekoratif Objeler', 'At Figürlü', [6130], 'At ve tay figürleriyle koyu kaideli dekoratif heykel', 'Kahverengi / siyah / bronz tonları'],
  ['at-basi-dekoratif-figurler', 'At Başı Figürlü Dekoratif Objeler', 'Dekoratif Objeler', 'At Figürlü', [6117, 6118, 6120], 'Kahverengi tonlarında at başı figürleri ve kıvrımlı kaide', 'Kahverengi / siyah'],
  ['siyah-altin-cizgili-ayakli-vazo', 'Siyah Altın Çizgili Ayaklı Vazo', 'Dekoratif Objeler', 'Çizgi ve Dama Desenli', [4167, 4170, 4171, 4172], 'Siyah-altın çizgili gövde ve dama desenli dekoratif ayak', 'Siyah / krem / altın'],
  ['dama-desenli-kitap-formlu-sehpa', 'Dama Desenli Kitap Formlu Sehpa', 'Sehpalar', 'Dama Desenli', [6827, 6828, 6831], 'Siyah-krem dama yüzey, kitap formunda gövde ve koyu renk ayaklar', 'Siyah / krem / altın / kahverengi'],
  ['bella-sicilia-dekoratif-kutu', 'Bella Sicilia Dekoratif Dolap Tipi Kutu', 'Dekoratif Objeler', 'Narenciye Desenli', [6823, 6824, 6825], 'Narenciye desenli üst yüzey, yeşil-krem çizgiler ve iç bölmeler', 'Yeşil / krem / sarı / turuncu / mavi'],
  ['renkli-motifli-dekoratif-kutu', 'Renkli Motifli Dekoratif Kutu', 'Dekoratif Objeler', 'Renkli Motifler', [6817], 'Kırmızı kenarlar ve çok renkli dekoratif motifler', 'Kırmızı / sarı / mavi / yeşil / krem'],
  ['dama-cicekli-kirmizi-kutu', 'Dama ve Çiçek Desenli Kırmızı Kutu', 'Dekoratif Objeler', 'Dama ve Çiçek Desenli', [6822], 'Dama deseniyle birleşen renkli çiçekler ve kırmızı gövde', 'Kırmızı / siyah / krem / sarı / mavi / yeşil'],
  ['klasik-figurlu-kitap-formlu-kutu', 'Klasik Figürlü Kitap Formlu Dekoratif Kutu', 'Dekoratif Objeler', 'Klasik Figürlü', [6820, 6821], 'Klasik figürlü kapak ve altın tonlu kabartmalı kitap formu', 'Altın / siyah / yeşil / sarı / kırmızı'],
];

export const decorCollectionProducts = designs.map(([id, name, category, , photos, subtitle]) => ({
  id, name, category, subtitle,
  image: `/images/urun-orijinal-${photos[0]}.jpg`,
  images: photos.slice(1).map(photo => `/images/urun-orijinal-${photo}.jpg`),
  imageCaptions: photos.map((_, index) => index === 0 ? 'Gerçek ürün fotoğrafı' : 'Ürünün diğer görünümü ve sunum örneği'),
  imageFit: 'contain', demo: false,
  description: `${subtitle}. Ürünün gerçek fotoğraflarını galeride inceleyebilirsiniz. Ölçü, malzeme ve güncel ürün bilgileri için bizimle iletişime geçebilirsiniz.`,
}));

export const decorCollectionSubcategories = Object.fromEntries(designs.map(([id, , , pattern]) => [id, pattern]));

export const decorCollectionInformation = Object.fromEntries(designs.map(([id, name, , pattern, , subtitle, color]) => [id, {
  demo: false, pattern, material: 'Bilgi için iletişime geçin', size: 'Bilgi için iletişime geçin',
  pieces: 'Ürün içeriği için iletişime geçin', color, title: name, story: subtitle,
  detail: 'Fotoğraflar ürünün gerçek görünümünü ve sunum örneklerini gösterir. Ölçü, malzeme ve ürün içeriği hakkında Instagram üzerinden bilgi alabilirsiniz.',
  care: 'Ürüne uygun temizlik ve bakım bilgilerini Instagram üzerinden öğrenebilirsiniz.',
}]));
