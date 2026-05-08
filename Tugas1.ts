const nim: string = "053251492";

// SOAL 1: Pola Segitiga Angka

const tinggi: number = parseInt(nim[nim.length - 1]);

console.log("\nSoal 1 : Pola Segitiga");
for (let i = 1; i <= tinggi; i++){
  let baris = "";
  for (let j = 1; j <= i; j++){
    baris += j + " ";
  }
  console.log(baris.trim());
}

// SOAL 2: Deret Aritmatika

const duaDigitTerakhir: number = parseInt(nim.slice(-2));
const digitKe3DariBelakang: number = parseInt(nim[nim.length - 3]);
const beda: number = digitKe3DariBelakang + 1;

console.log("\nSoal 2 : Deret Aritmatika");
let deret: number[] = [];

for (let i = 0; i < 10; i++){
   deret.push(duaDigitTerakhir + i * beda);
}

console.log(deret.join(", "));


// SOAL 3: Bilangan Prima

const batas: number = duaDigitTerakhir + 10;

console.log("\nSoal 3 : Bilangan Prima");

function isPrima(n: number): boolean {
if (n < 2) return false;

for (let i = 2; i <= Math.sqrt(n); i++) {
  if (n % i === 0) return false;
}
return true;
}

let hasilPrima: number[] = [];

for (let i = 1; i <= batas; i++) {
  if (isPrima(i)) {
    hasilPrima.push(i);
  }
}

console.log(hasilPrima.join(", "));