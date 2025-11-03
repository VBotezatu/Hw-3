const result = 5 + 5 + "5";
console.log(result); 
console.log(typeof result);


const email = "botovladik@gmail.com"; 
const hasA = email.includes("@"); 
const length = email.length; 
console.log(hasA);
console.log(length);


const word1 = "My";
const word2 = "name";
const word3 = "is";
let fullName = word1 + " " + word2 + " " + word3; 
fullName = fullName + "Viktor";
console.log(fullName);


const userName = "Олександр";
const payment = 300;
alert(`Дякуємо, ${userName}! До сплати ${payment} гривень`);
