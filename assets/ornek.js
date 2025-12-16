let name = prompt(`Adınız Nedir?`);

let age = prompt(`Yaşınız Nedir?`);

const lagelAge = 18;
let student = lagelAge > age;

console.log(
  `İsim: ${name} Yaş: ${Number(age)} Öğrenci mi: ${student}`);

let nextAge = Number(age) + 5;

console.log(`5 yıl sonraki yaş: ${nextAge}`);