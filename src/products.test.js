import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { categories, products, filterProducts, getSubcategories } from './products.js';
import { additionalLargeTrayInformation } from './additionalLargeTrayProducts.js';
test('Her ürün benzersiz kimlik, geçerli kategori ve yerel görsel içerir', () => {
  assert.equal(new Set(products.map(p => p.id)).size, products.length);
  for (const product of products) {
    assert.ok(categories.includes(product.category));
    for (const image of [product.image, ...(product.images || [])]) assert.ok(existsSync(`public${image}`));
  }
});
test('Alt kategoriler yalnızca ana kategorideki ürünleri sayar ve aramayla birleşir', () => {
  const groups = getSubcategories('Tepsiler');
  assert.deepEqual(groups.map(group => group.name).sort(), ['4-6 Kişilik Tepsiler', 'Tek Kişilik Tepsiler']);
  assert.equal(groups.reduce((sum, group) => sum + group.count, 0), 82);
  assert.equal(filterProducts('Tepsiler', '', 'Tek Kişilik Tepsiler').length, 37);
  assert.equal(filterProducts('Tepsiler', '', '4-6 Kişilik Tepsiler').length, 45);
});
test('Kategori ve arama birlikte uygulanır; Türkçe harfler desteklenir', () => {
  assert.equal(filterProducts('Tepsiler').length, 82);
  assert.equal(filterProducts('Tümü', '  RENKLİ HİBİSKUS ').length, 1);
  assert.equal(filterProducts('Sehpalar', 'Zeytin').length, 0);
  assert.equal(filterProducts('Tümü', 'bulunmayan').length, 0);
});

test('Kaldırılan yedi ürün katalogda ve kategorilerde görünmez', () => {
  const removedIds = ['barok-cicekli-4-6-kisilik-tepsi', 'zeytin-tepsi', 'bahar-sehpa', 'limon-sunumluk', 'mavi-caydanlik', 'kir-cicegi-tepsi', 'botanik-vazo'];
  assert.equal(products.length, 93);
  assert.ok(removedIds.every(id => !products.some(product => product.id === id)));
  assert.ok(categories.every(category => filterProducts(category).length > 0));
});

test('Altı özgün tepsi fotoğrafı ayrı ürünlerdir ve ortak koleksiyon fotoğrafı içerir', () => {
  const trays = filterProducts('Tepsiler', '', 'Tek Kişilik Tepsiler').filter(p => p.id.startsWith('portre-'));
  assert.deepEqual(trays.map(p => p.image).sort(), [9066, 9067, 9068, 9069, 9070, 9071].map(id => '/images/tek-kisilik-orijinal-' + id + '.jpg'));
  for (const tray of trays) assert.deepEqual(tray.images, ['/images/tek-kisilik-orijinal-9064.jpg']);
});

test('Altı renkli tepsi özgün fotoğrafları ve ortak 9053 fotoğrafıyla listelenir', () => {
 const trays = filterProducts('Tepsiler', '', 'Tek Kişilik Tepsiler').filter(p => p.id.startsWith('klasik-cift-'));
 assert.deepEqual(trays.map(p => p.image).sort(), [9056,9057,9058,9059,9060,9061].map(id => '/images/tek-kisilik-orijinal-' + id + '.jpg'));
 for (const tray of trays) assert.deepEqual(tray.images, ['/images/tek-kisilik-orijinal-9053.jpg']);
});

test('Dört yeni üründe fotoğraf çiftleri birlikte ve doğru sırada listelenir', () => {
 const expected = [[9021,9034],[8905,8907],[8859,8862],[8832,8833]];
 for (const [main, gallery] of expected) {
  const matches = filterProducts('Tepsiler', '', 'Tek Kişilik Tepsiler').filter(p => p.image === '/images/tek-kisilik-orijinal-' + main + '.jpg');
  assert.equal(matches.length, 1);
  assert.deepEqual(matches[0].images, ['/images/tek-kisilik-orijinal-' + gallery + '.jpg']);
 }
});

test('İki büyük tepsi fotoğraf çiftleriyle yalnızca 4-6 kişilik kategorisindedir', () => {
 for (const [main, gallery] of [[8680,8681],[8707,8708]]) {
  const image = '/images/tepsi-orijinal-' + main + '.jpg';
  const matches = filterProducts('Tepsiler', '', '4-6 Kişilik Tepsiler').filter(p => p.image === image);
  assert.equal(matches.length, 1);
  assert.deepEqual(matches[0].images, ['/images/tepsi-orijinal-' + gallery + '.jpg']);
  assert.ok(!filterProducts('Tepsiler', '', 'Tek Kişilik Tepsiler').some(p => p.image === image));
 }
});

test('Üç büyük tepsinin üçer fotoğrafı istenen sıra ve kategoride listelenir', () => {
 const groups = [[3543,3545,3549],[3541,3542,3539],[3587,3589,3590]];
 for (const [main, ...gallery] of groups) {
  const image = '/images/tepsi-orijinal-' + main + '.jpg';
  const matches = filterProducts('Tepsiler', '', '4-6 Kişilik Tepsiler').filter(p => p.image === image);
  assert.equal(matches.length, 1);
  assert.deepEqual(matches[0].images, gallery.map(id => '/images/tepsi-orijinal-' + id + '.jpg'));
 }
 assert.equal(filterProducts('Tepsiler', '', '4-6 Kişilik Tepsiler').length, 45);
});

test('Sehpa ve dekoratif objelerin fotoğrafları istenen ürün gruplarında listelenir', () => {
 const expected = [
 ['Sehpalar', [6827,6828,6831]],
 ['Dekoratif Objeler', [6823,6824,6825]],
 ['Dekoratif Objeler', [6817]],
 ['Dekoratif Objeler', [6822]],
 ['Dekoratif Objeler', [6820,6821]],
 ];
 for (const [category, [main, ...gallery]] of expected) {
  const matches = products.filter(p => p.image === '/images/urun-orijinal-' + main + '.jpg');
  assert.equal(matches.length, 1);
  assert.equal(matches[0].category, category);
  assert.deepEqual(matches[0].images, gallery.map(id => '/images/urun-orijinal-' + id + '.jpg'));
 }
});

test('Beş yeni dekoratif obje istenen fotoğraf gruplarıyla listelenir', () => {
 for (const [main, ...gallery] of [[8740],[6317,6320],[6130],[6117,6118,6120],[4167,4170,4171,4172]]) {
  const matches = products.filter(p => p.image === '/images/urun-orijinal-' + main + '.jpg');
  assert.equal(matches.length, 1);
  assert.equal(matches[0].category, 'Dekoratif Objeler');
  assert.deepEqual(matches[0].images, gallery.map(id => '/images/urun-orijinal-' + id + '.jpg'));
 }
});

test('Yirmi yeni fotoğraf ayrı büyük tepsiler olarak listelenir', () => {
 const expected = [6588,6589,6590,6591,6592,6593,6594,6595,6596,6597,6598,6600,6601,6602,6603,6604,6605,6606,6607,6608];
 const trays = filterProducts('Tepsiler', '', '4-6 Kişilik Tepsiler').filter(p => p.id.startsWith('klasik-sahne-'));
 assert.equal(trays.length, 20);
 assert.deepEqual(trays.map(p => p.image), expected.map(id => '/images/tepsi-orijinal-' + id + '.jpg'));
 for (const tray of trays) assert.equal((tray.images || []).length, 0);
});

test('Dokuz yeni tek kişilik ürün istenen fotoğraf gruplarıyla listelenir', () => {
 const groups = [[4264,4265,4266],[4528,4529,4530],[8556,8773],[8592,8596],[8581],[7958],[7949],[7808],[5451]];
 for (const [main, ...gallery] of groups) {
  const matches = filterProducts('Tepsiler', '', 'Tek Kişilik Tepsiler').filter(p => p.image === '/images/tek-kisilik-orijinal-' + main + '.jpg');
  assert.equal(matches.length, 1);
  assert.deepEqual(matches[0].images, gallery.map(id => '/images/tek-kisilik-orijinal-' + id + '.jpg'));
 }
});

test('Yedi yeni tek kişilik ürünün fotoğraf grupları ve sıraları korunur', () => {
 const groups = [['0977','0978','0979','0980'],['1153','1155','1156'],['0142'],['0243','0244'],['0293','0294'],['0804','0805','0806','0807','0808'],['4261','4262']];
 for (const [main, ...gallery] of groups) {
  const matches = filterProducts('Tepsiler', '', 'Tek Kişilik Tepsiler').filter(p => p.image === '/images/tek-kisilik-orijinal-' + main + '.jpg');
  assert.equal(matches.length, 1);
  assert.deepEqual(matches[0].images, gallery.map(id => '/images/tek-kisilik-orijinal-' + id + '.jpg'));
 }
});

test('İkinci yirmi fotoğraf da ayrı büyük tepsiler olarak listelenir', () => {
 const expected=[4263,5155,5736,5737,6337,6437,6638,6639,7014,7017,7667,7881,7882,7883,7884,8067,8068,8069,8070,8771];
 const trays=filterProducts('Tepsiler','','4-6 Kişilik Tepsiler').filter(p=>p.id.startsWith('buyuk-tepsi-'));
 assert.equal(trays.length,20);
 assert.deepEqual(trays.map(p=>p.image),expected.map(id=>'/images/tepsi-orijinal-'+id+'.jpg'));
 for(const tray of trays) assert.equal((tray.images||[]).length,0);
});

test('Üç seçili büyük tepsinin kişi sayısı 2-4-6 olarak gösterilir', () => {
  const selectedIds = [6437, 6638, 6639].map(photo => `buyuk-tepsi-${photo}`);
  for (const id of selectedIds) {
    const product = products.find(item => item.id === id);
    assert.ok(product);
    assert.equal(additionalLargeTrayInformation[id].personCount, '2-4-6 kişilik');
    assert.match(product.description, /2, 4 ve 6 kişilik/);
    assert.match(additionalLargeTrayInformation[id].detail, /2, 4 ve 6 kişilik/);
  }
  assert.equal(additionalLargeTrayInformation['buyuk-tepsi-7014'].personCount, undefined);
});

test('Beş tepsi ve dekoratif kâse doğru fotoğraf gruplarıyla listelenir', () => {
 const groups=[['Tepsiler',[2255,2256,2257]],['Tepsiler',[5461]],['Tepsiler',[6426]],['Tepsiler',[6611]],['Tepsiler',[6613]],['Dekoratif Objeler',[3583,3584,3586]]];
 for(const [category,[main,...gallery]] of groups) {
  const matches=products.filter(p=>p.image==='/images/urun-orijinal-'+main+'.jpg');
  assert.equal(matches.length,1);
  assert.equal(matches[0].category,category);
  assert.deepEqual(matches[0].images,gallery.map(id=>'/images/urun-orijinal-'+id+'.jpg'));
  if(category==='Tepsiler') assert.ok(filterProducts('Tepsiler','','Tek Kişilik Tepsiler').includes(matches[0]));
 }
});
