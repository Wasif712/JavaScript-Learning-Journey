let a = [2, 4, 6, 8, 10]

console.log("1.) Arayy-->", a);
console.log("Type of This Arayy is -->", typeof a);
console.log("Lenght Of Array is", a.length);
console.log(a[0]);
console.log(a[1]);
console.log(a[2]);
console.log(a[3]);
console.log(a[4]);

// Total Aryy can change = Yaha Pora array chnge ho jata hi lekin string change nahi hota hai
console.log('Full Array is Changed');
a = [1, 3, 5, 7, 9]
console.log(a);
console.log(a[0]);
console.log(a[1]);
console.log(a[2]);
// aik array ko cahnge kuch is tahra sy kia jata hai.
console.log('Single Array is Changed 5 to 100');
a[2] = 100;
console.log(a[2]);
console.log(a[3]);
console.log(a[4]);

console.log(a.splice(2 , 4));



let s = [32 ,43 , 100 , 0 ,939];
for (let index = 0; index < s.length; index++) {
    const element = s[index];
    console.log(element);
}

let obj = {
    a : [1 , 3 , 5 , 7,  9],
    b : [0 , 2 , 4 , 6,  8]
}
for (const key in obj) {
        const element = obj[key];
        console.log(key , element);
}
console.log(a.concat(obj));

for (const wasif of "Wasif Qureshi") {
    console.log(wasif);
}
for (const wasif of s) {
    console.log(wasif);
}
s.forEach((e)=>{
    console.log(e);
})

let m = s.map(e=>{
    return e ** 2;
})
console.log(m);


let w = [1 , 3 , 5  , 7 , 9 , 11 , 13 , 15]
const GreaterThanSeven = (e)=>{
    if (e > 7) {
        return true
    }
    return false
}
console.log(w.filter(GreaterThanSeven));

let y = [ 1 , 53 , 32 , 0.2 ,43]
const func1 = ( (a , b)=>{
        return a + b
})
console.log(y.reduce(func1));
