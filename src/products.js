import { additionalLargeTrayProducts } from './additionalLargeTrayProducts.js';
import { singleTrayCollectionProducts } from './singleTrayCollectionProducts.js';
import { classicSceneTrayProducts } from './classicSceneTrayProducts.js';
import { decorCollectionProducts, decorCollectionSubcategories } from './decorCollectionProducts.js';
import { largeTrayProducts } from './largeTrayProducts.js';
import { pairedTrayProducts } from './pairedTrayProducts.js';
import { classicCoupleProducts } from './classicCoupleProducts.js';
import { portraitTrayProducts } from './portraitTrayProducts.js';
// Tasarım örnekleri: gerçek ürünler ve fotoğraflar işletme onayıyla değiştirilmeli.
// Fotoğrafları public/images/ klasörüne ekleyip image alanını güncelleyin.
export const instagramUrl = 'https://www.instagram.com/badelidesign/';
export const categories = ['Tümü', 'Çok Satanlar', 'Tepsiler', 'Sehpalar', 'Sunumluklar', 'Çaydanlıklar', 'Dekoratif Objeler'];
// Şimdilik temsili seçki. İşletmenin onayladığı çok satan ürün kimlikleriyle güncelleyin.
export const bestSellerIds = ['zeytin-tepsi', 'bahar-sehpa', 'limon-sunumluk', 'mavi-caydanlik'];
export const products = [
  ...additionalLargeTrayProducts,
  ...singleTrayCollectionProducts,
  ...classicSceneTrayProducts,
  ...decorCollectionProducts,
  ...largeTrayProducts,
  ...pairedTrayProducts,
  ...classicCoupleProducts,
  ...portraitTrayProducts,
  { id: 'barok-cicekli-4-6-kisilik-tepsi', name: 'Altın Çerçeveli Barok Çiçekli Tepsi', category: 'Tepsiler', subtitle: '4-6 kişilik sunumlar için krem zemin ve altın süslemeler', image: '/images/barok-cicekli-4-6-kisilik-tepsi.png', images: ['/images/barok-cicekli-tepsi-4262.jpg', '/images/barok-cicekli-tepsi-4263.jpg'], imageCaptions: ['Ürün görseli', 'Çiçek deseni ve kabartmalı kenar detayları', 'Aynı modelin gerçek ürün fotoğrafı — koleksiyon görünümü'], imageFit: 'contain', description: 'Krem zemin üzerindeki sarı ve beyaz çiçek buketi, koyu yeşil tonlu merkez ve altın görünümlü barok çerçeveyle tamamlanır. Kabartmalı kenarları ve iki yandaki tutma boşluklarıyla öne çıkan bu model, 4-6 Kişilik Tepsiler koleksiyonunda yer alır.', demo: false },
  { id: 'zeytin-tepsi', name: 'Zeytin Dalı', category: 'Tepsiler', subtitle: 'Doğadan ilham alan bir dokunuş', image: '/images/tray.svg', description: 'Zeytin dallarıyla yorumlanan tepsi tasarımı. Desen ve renk fikrini konuşmak için Instagram üzerinden bize ulaşabilirsiniz.', demo: true },
  { id: 'bahar-sehpa', name: 'Bahar Bahçesi', category: 'Sehpalar', subtitle: 'Yaşam alanlarına çiçekli bir yorum', image: '/images/table.svg', description: 'Çiçek motifleriyle tasarlanmış dekoratif sehpa örneği. Kendi alanınıza uygun renk ve desenleri birlikte değerlendirebiliriz.', demo: true },
  { id: 'limon-sunumluk', name: 'Limon Çiçeği', category: 'Sunumluklar', subtitle: 'Sofralara küçük bir Akdeniz esintisi', image: '/images/platter.svg', description: 'Limon ve yaprak desenlerinin buluştuğu sunumluk tasarımı. Kullanım ve bakım bilgileri için işletmeyle iletişime geçin.', demo: true },
  { id: 'mavi-caydanlik', name: 'Mavi Düş', category: 'Çaydanlıklar', subtitle: 'Çay sohbetlerine zarif bir eşlikçi', image: '/images/teapot.svg', description: 'Mavi botanik çizgilerle yorumlanmış çaydanlık tasarımı. Malzeme, kullanım ve mevcut çalışmalar hakkında Instagram üzerinden bilgi alabilirsiniz.', demo: true },
  { id: 'kir-cicegi-tepsi', name: 'Kır Çiçeği', category: 'Tepsiler', subtitle: 'Yumuşak renkler, ince detaylar', image: '/images/flower-tray.svg', description: 'Kır çiçeklerinden ilham alan dekoratif tepsi örneği. Renk ve motif seçeneklerini konuşmak için bize yazın.', demo: true },
  { id: 'botanik-vazo', name: 'Botanik', category: 'Dekoratif Objeler', subtitle: 'Evinizin bir köşesinde doğanın izi', image: '/images/vase.svg', description: 'Bitkisel motiflerle yorumlanan dekoratif obje tasarımı. Güncel çalışmalarımızı Instagram hesabımızda keşfedebilirsiniz.', demo: true },
];
// Tepsiler kişi sayısına göre ayrılır; diğer kategoriler desenlere göre gruplanır.
export const productSubcategories = {
  ...Object.fromEntries(additionalLargeTrayProducts.map(product => [product.id, '4-6 Kişilik Tepsiler'])),
  ...Object.fromEntries(singleTrayCollectionProducts.map(product => [product.id, 'Tek Kişilik Tepsiler'])),
  ...Object.fromEntries(classicSceneTrayProducts.map(product => [product.id, '4-6 Kişilik Tepsiler'])),
  ...decorCollectionSubcategories,
  ...Object.fromEntries(largeTrayProducts.map(product => [product.id, '4-6 Kişilik Tepsiler'])),
  ...Object.fromEntries(pairedTrayProducts.map(product => [product.id, 'Tek Kişilik Tepsiler'])),
  ...Object.fromEntries(classicCoupleProducts.map(product => [product.id, 'Tek Kişilik Tepsiler'])),
  ...Object.fromEntries(portraitTrayProducts.map(product => [product.id, 'Tek Kişilik Tepsiler'])),
  'barok-cicekli-4-6-kisilik-tepsi': '4-6 Kişilik Tepsiler',
  'zeytin-tepsi': '4-6 Kişilik Tepsiler',
  'bahar-sehpa': 'Çiçek Desenli',
  'limon-sunumluk': 'Limon Desenli',
  'mavi-caydanlik': 'Mavi Botanik',
  'kir-cicegi-tepsi': '4-6 Kişilik Tepsiler',
  'botanik-vazo': 'Botanik Desenli',
};
export function filterProducts(category, query = '', subcategory = '') {
  const term = query.trim().toLocaleLowerCase('tr-TR');
  return products.filter(p => (category === 'Tümü' || (category === 'Çok Satanlar' ? bestSellerIds.includes(p.id) : p.category === category)) && (!subcategory || productSubcategories[p.id] === subcategory) && `${p.name} ${p.category} ${p.subtitle} ${productSubcategories[p.id] || ''}`.toLocaleLowerCase('tr-TR').includes(term));
}

export function getSubcategories(category) {
  const groups = new Map(category === 'Tepsiler' ? [['Tek Kişilik Tepsiler', { name: 'Tek Kişilik Tepsiler', count: 0 }]] : []);
  for (const product of filterProducts(category)) {
    const name = productSubcategories[product.id];
    if (!name) continue;
    const group = groups.get(name) || { name, count: 0, image: product.image };
    group.image ||= product.image;
    group.count += 1;
    groups.set(name, group);
  }
  return [...groups.values()];
}


