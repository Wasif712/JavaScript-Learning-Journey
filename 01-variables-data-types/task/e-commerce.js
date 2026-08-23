// Role: Tum e-commerce JavaScript developer ho. Customer checkout par hai. Product, quantity, tax aur
// shipping se final invoice generate karni hai.

let name = "Wasif";
let email = "wasifqureshi369@gmail.com";
let product = "Machenical Keybord";
let price = 8500;
let quantity = 2;
let tax = 18 ;
let shipping = 230;

let subtotal = quantity * price;
tax = subtotal * 0.18;
let finalTotal = subtotal + tax + shipping; 


console.log("================================");
console.log("Wasif Store Invoice");
console.log("================================");
console.log("Customer Name: " + name);
console.log("Customer Email: " + email);
console.log("Product: " + product);
console.log("Price per item: " + price +"PKR");
console.log("Quantity: " + quantity);
console.log("Subtotal: " + subtotal);
console.log("Tax (18%): " + tax);
console.log("Shipping: " + shipping);
console.log("--------------------------------");
console.log("Final Total: " + finalTotal + "PKR");
console.log("================================");