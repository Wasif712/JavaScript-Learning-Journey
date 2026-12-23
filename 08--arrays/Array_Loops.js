let s = [1, 32, 99, 65, 78, 106];

console.log("--> This Is For Loop.")
for (let index = 0; index < s.length; index++) {
    const element = s[index];
    console.log(element)
}

console.log("--> This Is For Each Loop.")
s.forEach((valeu, index, arr) => {
    console.log(valeu, index, arr)
});

let obj = {
    a: 1,
    b: 2,
    c: 3,
}

console.log("--> This Is For In Loop.")
for (const key in obj) {
    if (Object.hasOwnProperty.call(obj, key)) {
        const element = obj[key];
        console.log(key, "=", element)
    }
}

console.log("--> This Is For Of Loop.")
for (const wasif of s) {
    console.log(wasif)
}

let x = [1, 3, 4, 6, 8];
console.log(`--> The Value Of x is : ${x}`)
console.log("This Is Most Important ''Map Double The Value Of Array(X) is (x2 Sqaure)''")
let y = x.map(e => {
    return e ** 2;
})
console.log("This is Squard Value of Array(x)",y)


// jo bhi Arry k ndr 7 sy bari value ho ge yeh wohe print kary ga
const GreaterThanSeven = (e)=>{
    if (e>7) {
        return true
    }
    return false
}
console.log(y.filter(GreaterThanSeven));



let arr2 = [1, 2 ,3 ,4, 5, 6]

const moiz = (a ,b)=>{
    return a*b;
}

console.log(arr2.reduce(moiz));







