console.log("Jack Ma ning maslahatlari");
const list = [
    "Yaxshi talaba böling", // 0-20
    "Töğri boshliq tanlang va köproq tajriba qiling", // 20-30
    "Özingizga ishlashni boshlang", // 30-40
    "Siz kuchli bölgan narsalarni qiling", // 40-50
    "Yoshlarga investitsiya qiling", // 50-60
    "Endi dam oling, foydasi yöq endi", // 60+
];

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

async function giveAdvice(age){
    if (typeof age !== "number") throw new Error("Insert a number");
    else if (age <= 20) return list[0];
    else if (age > 20 && age <= 30) return list[1];
    else if (age > 30 && age <= 40) return list[2];
    else if (age > 40 && age <= 50) return list[3];
    else if (age > 50 && age <= 60) return list[4];
    else {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                resolve(list[5]);
            }, 5000);
        });
    }
}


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

console.log("Passed here: 0");
async function run(){
    let javob = await giveAdvice(65);
    console.log("JAVOB:", javob);
    javob = await giveAdvice(25);
    console.log("JAVOB:", javob);
    javob = await giveAdvice(41);
    console.log("JAVOB:", javob);
    javob = await giveAdvice(31);
    console.log("JAVOB:", javob);
}
run();
console.log("Passed here: 1");