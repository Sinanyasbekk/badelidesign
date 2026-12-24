const designs = [
  [4263, 'Sarı Çiçekli Altın Barok Tepsi', 'Koyu merkezde sarı çiçek buketi ve altın tonlu kıvrımlı kenarlar'],
  [5155, 'Altın Botanik Desenli Dikdörtgen Tepsi', 'Krem zemin, altın tonlu botanik motifler ve süslü çerçeve'],
  [5736, 'Kafes Desenli Klasik Figürlü Oval Tepsi', 'Kafes desenli krem zemin, klasik figürlü merkez ve altın tonları'],
  [5737, 'Yeşil Bordürlü Dama ve Çiçek Desenli Tepsi', 'Dama desenli merkez, renkli çiçekler ve yeşil bordür'],
  [6337, 'Klasik Salon Sahneli Altın Oval Tepsi', 'Kalabalık klasik salon sahnesi ve altın tonlu oval çerçeve'],
  [6437, 'Mavi ve Kırmızı Bahçe Desenli Tepsiler', 'Krem zemin üzerinde mavi ve kırmızı bahçe motifleri'],
  [6638, 'Çiçek Çerçeveli Klasik Çift Oval Tepsi', 'Çiçekli çerçeve içinde klasik çift figürü ve fiyonk detaylı kenarlar'],
  [6639, 'Bahçede Oturan Çift Oval Tepsi', 'Bahçede oturan çift figürü ve altın tonlu fiyonk detayları'],
  [7014, 'Klasik Figürlü Fiyonk Detaylı Tepsi', 'Klasik figürlü merkez ve altın tonlu fiyonk süslemeleri'],
  [7017, 'Çay Sohbeti Desenli Oval Tepsi', 'Masada sohbet eden kadın figürleri ve altın tonlu kenarlar'],
  [7667, 'Altın Motifli Büyük Oval Tepsi', 'Altın tonlu zemin, merkezde dekoratif çerçeve ve süslü kenarlar'],
  [7881, 'Leopar Desenli Altın Çerçeveli Tepsi', 'Leopar deseni, siyah bordür ve altın tonlu çerçeve'],
  [7882, 'Çiçek Buketli Krem Oval Tepsi', 'Renkli çiçek buketi, desenli merkez çerçevesi ve krem zemin'],
  [7883, 'Klasik Sahne ve Altın Kıvrım Desenli Tepsi', 'Klasik figürlü merkez ve çevresinde altın tonlu kıvrımlı motifler'],
  [7884, 'Kırmızı Kır Manzaralı Tepsi', 'Krem zemin üzerinde kırmızı kır manzarası ve dalgalı bordür'],
  [8067, 'Klasik Figürlü Altın Çerçeveli Dikdörtgen Tepsi', 'Krem zemin, klasik figürlü merkez ve altın tonlu dekoratif motifler'],
  [8068, 'Altın Zeminli Gül Buketli Dikdörtgen Tepsi', 'Altın tonlu zemin ve desenli çerçeve içinde renkli gül buketi'],
  [8069, 'Mavi Bahçe Desenli Dikdörtgen Tepsi', 'Krem zemin üzerinde mavi bahçe deseni ve dalgalı çerçeve'],
  [8070, 'Kırmızı Bahçe Desenli Dikdörtgen Tepsi', 'Krem zemin üzerinde kırmızı bahçe manzarası ve dalgalı çerçeve'],
  [8771, 'Çiçek Buketli Barok Tepsi Koleksiyonu', 'Krem zemin, renkli çiçek buketleri ve altın tonlu barok kenarlar'],
];

const multiSizePhotos = new Set([6437, 6638, 6639]);

export const additionalLargeTrayProducts = designs.map(([photo, name, subtitle]) => ({
  id: `buyuk-tepsi-${photo}`, name, category: 'Tepsiler', subtitle,
  image: `/images/tepsi-orijinal-${photo}.jpg`, imageCaptions: ['Gerçek ürün fotoğrafı'],
  imageFit: 'contain', demo: false,
  description: `${subtitle}. ${multiSizePhotos.has(photo) ? 'Bu modelin 2, 4 ve 6 kişilik seçenekleri bulunur.' : 'Bu model 4-6 Kişilik Tepsiler kategorisinde yer alır.'} Gerçek ürün fotoğrafını inceleyebilir, ölçü ve ürün içeriği hakkında bizimle iletişime geçebilirsiniz.`,
}));

export const additionalLargeTrayInformation = Object.fromEntries(designs.map(([photo, name, subtitle]) => [
  `buyuk-tepsi-${photo}`, {
    demo: false, pattern: name, material: 'Bilgi için iletişime geçin', size: 'Bilgi için iletişime geçin',
    ...(multiSizePhotos.has(photo) ? { personCount: '2-4-6 kişilik' } : {}),
    pieces: 'Ürün içeriği için iletişime geçin', color: 'Fotoğraftaki renk seçenekleri için iletişime geçin',
    title: name, story: subtitle,
    detail: `${multiSizePhotos.has(photo) ? 'Bu modelin 2, 4 ve 6 kişilik seçenekleri bulunur.' : 'Bu model 4-6 kişilik tepsi olarak listelenir.'} Fotoğraf ürünün gerçek görünümünü ve sunum örneğini gösterir. Kesin ölçü, malzeme ve ürün içeriği için Instagram üzerinden bilgi alabilirsiniz.`,
    care: 'Ürüne uygun temizlik ve bakım bilgilerini Instagram üzerinden öğrenebilirsiniz.',
  },
]));
