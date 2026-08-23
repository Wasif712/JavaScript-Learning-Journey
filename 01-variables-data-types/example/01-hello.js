console.log("Hello JavaScript");

//var: legacy JavaScript mein common; existing code samajhne ke liye seekho, modern code mein normally let/const prefer karo.

const shopName = "Wasif Store";

const username = "Wasif";  //String
const age = 20;  // Number
const premiumUser = true;  // Boolean
let coupon; // Undefined      //let: value change ho sakti hai.
let selectProduct = null;  // Null
//Basic types: String text, Number numeric data, Boolean true/false, undefined unassigned value, null intentionally empty.
console.log(typeof username);  // typeof hamy variable ka type batata hai.
console.log(typeof age);
console.log(typeof premiumUser);
console.log(typeof coupon);
console.log(typeof selectProduct);

const name = "Wasif";
const price = 2500;
//Backticks ` ` use karke dynamic strings readable banti hain.
console.log(`Customer : ${name}`);
console.log(`Price : PKR ${price}`);


