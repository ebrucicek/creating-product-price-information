let productName = `Beyaz Bisiklet Yaka Tişört`;
let unitPrice = 1000;
let number = 1;
let discountRate = 0.2;

let totalPrice = unitPrice * number;
console.log(`Ürün Toplam Fiyatı: ${totalPrice}₺`);

let discountPrice = totalPrice * discountRate;
console.log(`İndirim Tutarı: ${discountPrice}₺`);

let discountedTotalPrice = totalPrice - discountPrice;
console.log(`İndirimli Toplam Fiyat: ${discountedTotalPrice}₺`);
