console.log("Welcome in Faulty Calculator.")

let random = Math.random();
console.log(random)
let a = prompt("Enter Your First Number")
let c = prompt("Enter Your Operation")
let b = prompt("Enter Your Second Number")

let obj = {
    "+" : "-",
    "*" : "+",
    "-" : "/",
    "/" : "**",
}

if (random > 0.1) {
    //Perfact Right Clculations.
    console.log(`The Result is ${a} ${c} ${b}`)
    alert(`The Result is ${eval(`${a} ${c} ${b}`)}`)
}

else {
    //Perfact Wrong Clculations.
     c = obj[c];
     alert(`The Result is ${eval(`${a} ${c} ${b}`)}`)   
}