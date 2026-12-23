console.log("This is String Tutorial");

let a = "Wasif Qureshi";
console.log(a)
console.log(a.toUpperCase())
console.log(a.toLowerCase())
console.log(a.length)
console.log(a.trim())
console.log(typeof a)
console.log(a.slice(1))
console.log(a.slice(2, 4))
console.log(a.replace("W", "Dh"))
console.log(a[0])
console.log(a[1])
console.log(a[2])
console.log(a[3])
console.log(a[4])
console.log(`There are ${a.length} Total Chracters.`)


let real_name = "Wasif";
let friend = "Ali";
let Cast = "Qureshi";
console.log("Hey my name is " + real_name + ". and my friend name is " + friend + ". and our cast is  " + Cast + ".")
console.log(`Hey my name is ${real_name}. and my friend name is ${friend}. and our cast is ${Cast}.`)

let b = "Baqir";
console.log(real_name.concat(b, "Moiz", friend, "Haseeb", Cast))