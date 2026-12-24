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
export const categories = ['Tümü', 'Tepsiler', 'Sehpalar', 'Dekoratif Objeler'];
export const products = [
  ...additionalLargeTrayProducts,
  ...singleTrayCollectionProducts,
  ...classicSceneTrayProducts,
  ...decorCollectionProducts,
  ...largeTrayProducts,
  ...pairedTrayProducts,
  ...classicCoupleProducts,
  ...portraitTrayProducts,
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
  'botanik-vazo': 'Botanik Desenli',
};
export function filterProducts(category, query = '', subcategory = '') {
  const term = query.trim().toLocaleLowerCase('tr-TR');
  return products.filter(p => (category === 'Tümü' || p.category === category) && (!subcategory || productSubcategories[p.id] === subcategory) && `${p.name} ${p.category} ${p.subtitle} ${productSubcategories[p.id] || ''}`.toLocaleLowerCase('tr-TR').includes(term));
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


