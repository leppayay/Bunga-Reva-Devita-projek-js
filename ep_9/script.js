// numbers - 64-bit
let nilai_int = 10; // integer
let nilai_float = 10.123; // float
let nilai_big_int = 1234509817692786389175623123n; // BigInt

console.log(nilai_int);
console.log(nilai_float);
console.log(nilai_big_int);

// menggunakan data ini gimana?
let angka = 5.678;

let angka_int = parseInt(angka);
console.log(angka_int); // 5

let angka_2 = 10;
let angka_2_float = parseFloat(angka_2);
console.log(angka_2_float); // 10

// merubah string
let data = "10.98";
console.log(data);
console.log(parseInt(data));   // 10
console.log(parseFloat(data)); // 10.98

// contoh kasus
let pembelian = "10000";
let pajak = 1200;
let bayar = parseInt(pembelian) + pajak;
console.log(bayar); // 11200