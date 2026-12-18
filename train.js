// TASK K: 

/**
 * Shunday function yozing, u string qabul qilsin va string ichidagi unli harflar sonini qaytarsin.
    MASALAN: countVowels("string") return 1;
 * 
 */

function countVowels(text){
    let count = 0;

    text = text.split("").sort().join("");

    for(let i = 0; i < text.length; i++) {
        if(text[i] === 'a' || text[i] === 'o' || text[i] === 'u' || text[i] === 'i' || text[i] === 'y' ||
            text[i] === 'A' || text[i] === 'O' || text[i] === 'U' || text[i] === 'I' || text[i] === 'Y'
        ) 
            count++;
    }

    return count;
}

console.log(countVowels("string"));
console.log(countVowels("MIT"));
console.log(countVowels("MARCUS"));
console.log(countVowels("UZBEKISTAN"));


// TASK F:

/**
 * Yagona string argumentga ega findDoublers(string text) nomli function tuzing
    Agar stringda bittadan ortiq bir xil harflar ishtirok etgan bo'lsa
    true yokida false natija qaytarsin.

    MASALAN:
        findDoublers("hello"); natija true qaytadi. 
        Sababi ikki marotaba takrorlangan 'll' harfi mavjud!
 * 
 */

// function findDoublers(text){
//     if(text.length <= 1)
//         return false;

    // text = text.split("").sort().join("");

    // for(let i = 0; i < text.length; i++) {
    //     if(text[i] === text[i+1])
    //         return true;
    // }

//     return false;
// }

// findDoublers("hello");
// findDoublers("a");

// console.log(findDoublers("hello"));
// console.log(findDoublers("maktab"));
// console.log(findDoublers("a"));
// console.log(findDoublers("devex"));
// console.log(findDoublers("MIT"));
// console.log(findDoublers("UZBEKISTAN"));


// D Task

/**
TASK D : 

Shunday function tuzing, u 
    2ta string parametr ega bolsin, 
    hamda agar har ikkala string bir hil harflardan iborat bolsa 
        true aks holda false qaytarsin

MASALAN checkContent("mitgroup", "gmtiprou") return qiladi true;
*/

// function checkContent (text1, text2){
//     if (text1.length !== text2.length) {
//         return false;
//     }

//   const sorted1 = text1.split("").sort().join("");
//   const sorted2 = text2.split("").sort().join("");

//   return sorted1 === sorted2;
// }

// console.log(checkContent("mitgroup", "gmtiprou"));
// console.log(checkContent("Akrom", "Marcus"));
// console.log(checkContent("Maktab","Kitob"));



// C TASK

/** 
TASK C

Shunday class tuzing tuzing nomi Shop, va 
    uni constructoriga 3 hil mahsulot pass bolsin, 
    hamda classning 3ta methodi bolsin, 
        biri qoldiq, 
        biri sotish va 
        biri qabul. 
    
    Har bir method ishga tushgan vaqt ham log qilinsin.

    MASALAN: 
    const shop = new Shop(4, 5, 2); 
        shop.qoldiq() return hozir 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud! 
        shop.sotish('non', 3) & 
        shop.qabul('cola', 4) & 
        
        shop.qoldiq() return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!

*/

// class Shop {
//     constructor(non, lagmon, cola) {
//         this.non = non;
//         this.lagmon = lagmon;
//         this.cola = cola;
//     }

//     qoldiq() {
//         const now = new Date();
//         const time = now.toLocaleTimeString();
//         console.log(`Hozir ${time}da ${this.non}ta non, ${this.lagmon}ta lagmon va ${this.cola}ta cola mavjud!`);
//     }
    
//     sotish(mahsulot, miqdor) {      
//         if (mahsulot === 'non') {
//             this.non -= miqdor;
//         } else if (mahsulot === 'lagmon') {
//             this.lagmon -= miqdor;
//         } else if (mahsulot === 'cola') {
//             this.cola -= miqdor;
//         }
//         console.log(`Sotildi: ${miqdor}ta ${mahsulot}`);
//     }

//     qabul(mahsulot, miqdor) {
//         if (mahsulot === 'non') {
//             this.non += miqdor;
//         } else if (mahsulot === 'lagmon') {
//             this.lagmon += miqdor;
//         } else if (mahsulot === 'cola') {
//             this.cola += miqdor;
//         }
//         console.log(`Qabul qilindi: ${miqdor}ta ${mahsulot}`);
//     }
// }

// const shop = new Shop(7, 8, 3);
// shop.qoldiq(); // Hozir 21:50da 7ta non, 8ta lagmon va 3ta cola mavjud!
// shop.sotish('non', 3);
// shop.qabul('cola', 4);
// shop.qoldiq(); // Hozir 21:50da 4ta non, 8ta lagmon va 7ta cola mavjud!

// B TASK

/** 
TASK B

Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.

MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.
*/

// function countDigits(str) {
//     let count = 0;
//     for (let i = 0; i < str.length; i++) {
//         if (!isNaN(str[i]) && str[i] !== " ") {
//             count++;
//         }
//     }
//     return count;
// }

// console.log(countDigits("ad2a54y79wet0sfgb9")); // 7
// console.log(countDigits("hello123world")); // 3
// console.log(countDigits("no digits here")); // 0
// console.log(countDigits("1a2b3c4d5e6f7g8h9i0")); // 10
// console.log(countDigits("")); // 0

// A TASK

/** 
TASK A

Harf sifatida kiritilgan birinchi parametr, kiritilgan ikkinchi parametr tarkibida nechta ekanligini qaytaruvchi
Funktsiya tuzing

Masalan: countLetter("e", "engineer")
'engineer' so'zi tarkibida 'e' harfi 3 marotaba takrorlanganligi uchun
3 sonini qaytaradi
*/

// function countLetter(letter, word) {
//     let count = 0;
//     for (let i = 0; i < word.length; i++) {
//         if (word[i] === letter) {
//             count++;
//         }
//     }
//     return count;
// }

// console.log(countLetter("e", "engineer")); // 3
// console.log(countLetter("a", "banana")); // 3
// console.log(countLetter("z", "pizza")); // 1
// console.log(countLetter("x", "example")); // 1
// console.log(countLetter("o", "hello")); // 1

// console.log("Jack Ma ning maslahatlari");
// const list = [
//     "Yaxshi talaba böling", // 0-20
//     "Töğri boshliq tanlang va köproq tajriba qiling", // 20-30
//     "Özingizga ishlashni boshlang", // 30-40
//     "Siz kuchli bölgan narsalarni qiling", // 40-50
//     "Yoshlarga investitsiya qiling", // 50-60
//     "Endi dam oling, foydasi yöq endi", // 60+
// ];

// Callback function
// function giveAdvice(age, callback){
//     if(typeof age !== "number") callback("Insert a number", null);
//     else if(age <= 20) callback(null, list[0]);
//     else if(age >20 && age <= 30) callback(null, list[1]);
//     else if(age > 30 && age <= 40) callback(null, list[2]);
//     else if(age > 40 && age <= 50) callback(null, list[3]);
//     else if(age > 50 && age <= 60) callback(null, list[4]);
//     else {
//         setTimeout(() => {
//             callback(null, list[5]);
//         }, 5000);
//     }
// }   

// console.log("Passed here: 0");
// giveAdvice(65, (err, data) => {
//     if(err) console.log("ERROR:", err);
//     else console.log("JAVOB:", data);
// });

// console.log("Passed here: 1");

// async function giveAdvice(age){
//     if (typeof age !== "number") throw new Error("Insert a number");
//     else if (age <= 20) return list[0];
//     else if (age > 20 && age <= 30) return list[1];
//     else if (age > 30 && age <= 40) return list[2];
//     else if (age > 40 && age <= 50) return list[3];
//     else if (age > 50 && age <= 60) return list[4];
//     else {
//         return new Promise((resolve, reject) => {
//             setTimeout(() => {
//                 resolve(list[5]);
//             }, 5000);
//         });
//     }
// }


// then/catch

// console.log("Passed here: 0");
// giveAdvice(65)
//     .then((data) => {
//         console.log("JAVOB:", data);
//     })
//     .catch((err) => {
//         console.log("ERROR:", err);
//     });
    
// console.log("Passed here: 1");  

// async/await

// console.log("Passed here: 0");
// async function run(){
//     let javob = await giveAdvice(65);
//     console.log("JAVOB:", javob);
//     javob = await giveAdvice(25);
//     console.log("JAVOB:", javob);
//     javob = await giveAdvice(41);
//     console.log("JAVOB:", javob);
//     javob = await giveAdvice(31);
//     console.log("JAVOB:", javob);
// }
// run();
// console.log("Passed here: 1");