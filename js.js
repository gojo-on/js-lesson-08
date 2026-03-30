// function qoshish(a, b) {
//     return a + b;
// }

// function kvadrat(son) {
//     return son * son;
// }

// function salomBer(ism) {
//     return "Salom, " + ism + "!";
// }

// function ildiz(son) {
//     return Math.sqrt(son);
// }

// function ruxsatTekshir(yosh) {
//     if (yosh >= 18) {
//         return "Kirish mumkin";
//     } else {
//         return "Kirish mumkin emas";
//     }
// }

// function yigindiHisobla(n) {
//     let sum = 0;
//     for (let i = 1; i <= n; i++) {
//         sum += i;
//     }
//     return sum;
// }

// function ikkitaKatta(a, b, c) {
//     let massiv = [a, b, c].sort((x, y) => y - x);
//     return massiv[0] + " va " + massiv[1];
// }

// function faktorial(n) {
//     let natija = 1;
//     for (let i = 1; i <= n; i++) {
//         natija *= i;
//     }
//     return natija;
// }

// function juftYokiToq(son) {
//     return son % 2 === 0 ? "Juft" : "Toq";
// }

// function teskari(soz) {
//     return soz.split("").reverse().join("");
// }

// function fibonacci(n) {
//     let f = [0, 1];
//     for (let i = 2; i < n; i++) {
//         f[i] = f[i - 1] + f[i - 2];
//     }
//     return f;
// }

// function anagramma(s1, s2) {
//     return s1.split("").sort().join("") === s2.split("").sort().join("");
// }

// function isPalindrom(soz) {
//     let teskariSoz = soz.split("").reverse().join("");
//     return soz === teskariSoz;
// }

// function sanoq(soz) {
//     return soz.length;
// }

// function yoshGuruhi(yosh) {
//     if (yosh <= 12) return "Bola";
//     if (yosh <= 19) return "O'smir";
//     if (yosh <= 64) return "Katta";
//     return "Keksalar";
// }

// function konverter(usd) {
//     return usd * 10500;
// }

// function farq(a, b) {
//     if (a === b) return "Farq yo'q";
//     return Math.abs(a - b);
// }

// function birinchiJuft(massiv) {
//     for (let son of massiv) {
//         if (son % 2 === 0) return son;
//     }
// }




// data types: string, number, boolean, array, object, null, undefined
// primitives: string, number, boolean, null, undefined
// non-primitives: array, object

// string metotlari 
// 1. legth => uzunligini hrfdan iborat ekanligini  
// let res = "yomg'ir kunlar" ;
//  for (let i = 0; i < res.length; i++) {
//     console.log(res[i]);
 
// }


// 2. toUpperCase() => stringdagi katta harfga o'tkazadi 
// console.log(res.tolpowerCase())

// 3 tolowerCase () => 

// let fristname = prompt ("ismingizni kiriting");


// let str = 'hello world'


// console.log(str.lastIndexOf('h'))

// console.log(str.lastIndexOf('l'))
// console.log(str.indexOf('l')) 

// 8 includes => true qaytaradi 
// console.log(str.startswith('hello'));

// 9 . startwith =>  
// console.log(str.endwith('hello'))

// 10 endwith('ld')

// trim => 


//   let str2 = '                        googbye world ' 
// console.log(str2.trim())

// console.log(str2.trim())