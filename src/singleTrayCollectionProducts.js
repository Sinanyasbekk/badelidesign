const designs = [
  ['romantik-cift-lokumluklu-koleksiyon', 'Romantik Çift Desenli Tepsi ve Lokumluk', ['0977','0978','0979','0980'], 'Romantik bahçe sahnesi, krem zemin ve altın tonlu barok kenarlar'],
  ['nakis-isleyen-kadinlar-koleksiyon', 'Nakış İşleyen Kadınlar Desenli Tepsi ve Lokumluk', ['1153','1155','1156'], 'Klasik kadın figürleri, süslü çerçeve ve uyumlu lokumluk'],
  ['cicek-buketli-ayakli-lokumluk-koleksiyon', 'Çiçek Buketli Oval Tepsi ve Ayaklı Lokumluk', ['0142'], 'Krem zemin, renkli çiçek buketi ve altın tonlu ayaklı lokumluk'],
  ['koyu-zemin-sari-cicekli-barok', 'Koyu Zeminli Sarı Çiçekli Barok Tepsi', ['0243','0244'], 'Koyu renkli merkezde sarı çiçekler ve altın tonlu kıvrımlı kenarlar'],
  ['renkli-bordurlu-gul-lokumluk-koleksiyon', 'Renkli Bordürlü Gül Buketli Tepsi ve Lokumluk', ['0293','0294'], 'Gül buketi, renkli bordür seçenekleri ve uyumlu lokumluk'],
  ['renkli-hibiskus-lokumluk-koleksiyon', 'Renkli Hibiskus Desenli Tepsi ve Lokumluk', ['0804','0805','0806','0807','0808'], 'Hibiskus çiçekleri, renkli bordürler ve altın tonlu detaylar'],
  ['sari-cicekli-altin-cerceveli-barok', 'Altın Çerçeveli Sarı Çiçekli Tepsi', ['4261','4262'], 'Sarı çiçek buketi, krem zemin ve altın tonlu barok çerçeve'],
  ['altin-yuvarlak-cicekli-takim', 'Altın Yuvarlak Çiçekli Tepsi ve Lokumluk', [4264,4265,4266], 'Altın tonlu yuvarlak tepsi, çiçekli merkez ve uyumlu lokumluk'],
  ['renkli-bordurlu-altin-gul-takim', 'Renkli Bordürlü Altın Güllü Tepsi Takımı', [4528,4529,4530], 'Altın tonlu zemin, gül buketi ve renkli bordür seçenekleri'],
  ['barok-cicekli-kalp-lokumluklu', 'Barok Çiçekli Tepsi ve Kalp Lokumluk', [8556,8773], 'Krem zemin, renkli çiçekler ve altın tonlu barok kenarlar'],
  ['krem-cicekli-altin-cerceveli-takim', 'Krem Çiçekli Altın Çerçeveli Tepsi Takımı', [8592,8596], 'Çiçek buketli krem zemin ve altın tonlu çerçeve'],
  ['renkli-bordurlu-cicekli-koleksiyon', 'Renkli Bordürlü Çiçekli Oval Tepsi Takımı', [8581], 'Çiçek buketleri, renkli bordürler ve uyumlu küçük tabaklar'],
  ['altin-zemin-gul-buketli-koleksiyon', 'Altın Zeminli Gül Buketli Oval Tepsi', [7958], 'Altın tonlu zemin, renkli bordürler ve merkezde gül buketi'],
  ['eskitme-altin-motifli-oval', 'Eskitme Altın Motifli Oval Tepsi', [7949], 'Eskitme altın tonları ve merkezde zarif dekoratif motifler'],
  ['romantik-cift-barok-kulplu', 'Romantik Çift Figürlü Barok Kulplu Tepsi', [7808], 'Romantik çift figürü ve altın tonlu kıvrımlı kulplar'],
  ['renkli-bordurlu-kucuk-cicek-buketli', 'Renkli Bordürlü Küçük Çiçek Buketli Oval Tepsi', [5451], 'Krem zemin üzerinde küçük çiçek buketi ve renkli bordürler'],
];

export const singleTrayCollectionProducts = designs.map(([key, name, photos, subtitle]) => ({
  id: `${key}-tek-kisilik`, name, category: 'Tepsiler', subtitle,
  image: `/images/tek-kisilik-orijinal-${photos[0]}.jpg`,
  images: photos.slice(1).map(photo => `/images/tek-kisilik-orijinal-${photo}.jpg`),
  imageCaptions: photos.map((_, index) => index === 0 ? 'Gerçek ürün fotoğrafı' : 'Ürünün diğer görünümü ve sunum örneği'),
  imageFit: 'contain', demo: false,
  description: `${subtitle}. Tek Kişilik Tepsiler kategorisindeki bu modelin gerçek fotoğraflarını inceleyebilirsiniz. Renk seçenekleri, ölçü ve takım içeriği için bizimle iletişime geçebilirsiniz.`,
}));

export const singleTrayCollectionInformation = Object.fromEntries(designs.map(([key, name, , subtitle]) => [
  `${key}-tek-kisilik`, {
    demo: false, pattern: name, material: 'Bilgi için iletişime geçin', size: 'Bilgi için iletişime geçin',
    pieces: 'Takım içeriği için iletişime geçin', color: 'Fotoğraftaki renk seçenekleri için iletişime geçin',
    title: name, story: subtitle,
    detail: 'Bu model tek kişilik tepsi olarak listelenir. Fotoğraflar ürünün gerçek görünümünü ve sunum örneklerini gösterir. Güncel renk seçenekleri, ölçü ve takım içeriği hakkında Instagram üzerinden bilgi alabilirsiniz.',
    care: 'Ürüne uygun temizlik ve bakım bilgilerini Instagram üzerinden öğrenebilirsiniz.',
  },
]));
