let dataString = "abcde";
let dataChar = dataString.charAt(0);
console.log(`character pada index 0 = ${dataChar}`);
dataChar = dataString.charAt(1);
console.log(`character pada index 1 = ${dataChar}`);
dataChar = dataString.charAt(2);
console.log(`character pada index 2 = ${dataChar}`);
dataChar = dataString.charAt(3);
console.log(`character pada index 3 = ${dataChar}`);
dataChar = dataString.charAt(4);
console.log(`character pada index 4 = ${dataChar}`);
dataChar = dataString.charAt(5);
console.log(`character pada index 5 = ${dataChar}`);

let namaDepan = "Leppa";
let namaBelakang = "imut";

let namaLengkap = namaDepan.concat('', namaBelakang, ' banget');
console.log(namaLengkap);

console.log(namaLengkap.indexOf('b'));
console.log(namaLengkap.indexOf('t'));
console.log(namaLengkap.indexOf('m'));
console.log(namaLengkap.indexOf('i'));

let namaLengkap_10_16 = namaLengkap.substring(10,16);
console.log(namaLengkap_10_16);
console.log(namaLengkap.substring(16,10));

console.log(namaLengkap.slice(10,16));
console.log(namaLengkap.slice(16,10));

namaLengkap.replace('Leppa imut','Pawpaw gemas');
console.log(namaLengkap);

console.log(namaLengkap.toLowerCase());

console.log(namaLengkap.toUpperCase());

let dataString2 = '10';
console.log(typeof dataString2);
let dataInteger = parseInt(dataString2);
console.log(dataInteger);
console.log(typeof dataInteger);

let dataString3 = '10.125'
console.log(typeof dataString3);
let dataFloat = parseFloat(dataString3);
console.log(dataFloat);
console.log(typeof dataFloat);