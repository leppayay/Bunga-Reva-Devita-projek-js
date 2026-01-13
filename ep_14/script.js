let data_bool = true;
console.log(data_bool);

console.log(!data_bool);
console.log(!!data_bool);
console.log(!5);
console.log(!0);

let is_keren = true;
let is_jelek = is_keren;

console.log(`true || true, Hasil = ${true || true}`);
console.log(`true || false, Hasil = ${true || false}`);
console.log(`false || true, Hasil = ${false || true}`);
console.log(`false || false, Hasil = ${false || false}`);

let makan = true;
let minum = true;

let sudah_menyantap = makan || minum;
console.log(`sudah menyantap = ${sudah_menyantap}`);

console.log(`true && true, Hasil = ${true && true}`);
console.log(`true && false, Hasil = ${true && false}`);
console.log(`false && true, Hasil = ${false && true}`);
console.log(`false && false, Hasil = ${false && false}`);

makan = true;
minum = true;

let sudah_makmin = makan && minum;
console.log(`sudah makan dan minum? = ${sudah_makmin}`);