const designs = [
  [6588, 'Bahçede Davet Oval Tepsi'],
  [6589, 'Klasik Salon Daveti Oval Tepsi'],
  [6590, 'Göl Kıyısında Figürler Oval Tepsi'],
  [6591, 'Kır Manzaralı Figürler Oval Tepsi'],
  [6592, 'Kalabalık Bahçe Daveti Oval Tepsi'],
  [6593, 'Kayık Gezisi Oval Tepsi'],
  [6594, 'Klasik Sohbet Sahneli Oval Tepsi'],
  [6595, 'Bordo Bordürlü Bahçe Sahneli Oval Tepsi'],
  [6596, 'Doğada Dinlenen Çift Oval Tepsi'],
  [6597, 'Ağaç Altında Sohbet Oval Tepsi'],
  [6598, 'Romantik Bahçe Buluşması Oval Tepsi'],
  [6600, 'Bahçede Davet Dikdörtgen Tepsi'],
  [6601, 'Göl Kıyısında Figürler Dikdörtgen Tepsi'],
  [6602, 'Klasik Sohbet Sahneli Dikdörtgen Tepsi'],
  [6603, 'Bordo Bordürlü Bahçe Sahneli Dikdörtgen Tepsi'],
  [6604, 'Kayık Gezisi Dikdörtgen Tepsi'],
  [6605, 'Kır Manzaralı Figürler Dikdörtgen Tepsi'],
  [6606, 'Klasik Salon Daveti Dikdörtgen Tepsi'],
  [6607, 'Kalabalık Bahçe Daveti Dikdörtgen Tepsi'],
  [6608, 'Doğada Dinlenen Çift Dikdörtgen Tepsi'],
];

export const classicSceneTrayProducts = designs.map(([photo, name]) => ({
  id: `klasik-sahne-${photo}-tepsi`, name, category: 'Tepsiler',
  subtitle: 'Klasik figürlü sahne ve altın tonlu kabartmalı kenarlar',
  image: `/images/tepsi-orijinal-${photo}.jpg`,
  imageCaptions: ['Gerçek ürün fotoğrafı'], imageFit: 'contain', demo: false,
  description: `${name}, klasik figürlü deseni ve altın tonlu süslü kenarlarıyla 4-6 Kişilik Tepsiler kategorisinde yer alır. Ürünün gerçek fotoğrafını inceleyebilir, ölçü ve malzeme bilgileri için bizimle iletişime geçebilirsiniz.`,
}));

export const classicSceneTrayInformation = Object.fromEntries(designs.map(([photo, name]) => [
  `klasik-sahne-${photo}-tepsi`, {
    demo: false, pattern: name, material: 'Bilgi için iletişime geçin', size: 'Bilgi için iletişime geçin',
    pieces: '1 tepsi', color: 'Altın tonları / çok renkli klasik desen', title: name,
    story: 'Klasik figürlü sahne, altın tonlu kabartmalı kenarlarla çerçevelenir.',
    detail: 'Bu model 4-6 kişilik tepsi olarak listelenir. Fotoğraf gerçek ürüne aittir. Kesin ölçü, malzeme ve güncel ürün bilgileri için Instagram üzerinden bilgi alabilirsiniz.',
    care: 'Ürüne uygun temizlik ve bakım bilgilerini Instagram üzerinden öğrenebilirsiniz.',
  },
]));
