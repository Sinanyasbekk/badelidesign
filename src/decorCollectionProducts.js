const designs = [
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
