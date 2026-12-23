console.log("--> This Is Array Ttutorial By WASIF.")

let arr = [1, 2, 3, 5, 7];
// index = 0, 1 ,2 ,3 ,4


// Arry ki value ko hum change bhi kar sakty hain. String m aisa nahi hota hai
arr[1] = 100;
console.log("1.) Arayy-->", arr);
console.log("Type of This Arayy is -->", typeof arr);
console.log(`--> The Lenght of This Arry Is ${arr.length}.`)
console.log("--> Yaha Arry Change Ho Jai Ga.")
console.log(`0 = ${arr[0]}`)
console.log(`Arry Is Changed = 1 = ${arr[1]}`)
console.log(`2 = ${arr[2]}`)
console.log(`3 = ${arr[3]}`)
console.log(`4 = ${arr[4]}`, typeof arr)



// Yaha splice ka matlab hai k 2 sy lykar 4 tak print kar do numbers ya hum apni marzi sy bhi likh sakty hain.
console.log(a.splice(2 , 4));



// Aryy ko hum string bhi ban skty hain 
console.log("--> Hum Array ko Strings Bhi Bana sakty hain.")
console.log(`Called string --> ${arr.toString()}`)


// Pop() ka Matlab akhri waly number ya velue ko nikal lo or baqi sb ko print kar do. or yeh hamesha k leyeh nikal deta hai last number ko.
console.log("--> Is sy Last Number Delete Ho jai ga.")
console.log(`${arr.pop()}. is Deleted`)
console.log(`There is No 7 Because Pop Delete the last number ${arr}`)


// hum inky beech m kuch bhi lag skty hin even spce bhi or yeh sb sy ziyad use hota hai.
console.log(arr.join(" And "))


// hum Yaha End m Kuch bhi Number Ya String laga sakty hain Yani End m Push Kar sakty hain kuch bhi.
arr.push(99, "Wasif Qureshi", 55)
console.log("--> ab Hum yaha End main Likhy Gy Kuch Bhi.")
console.log(arr)


// agar hany pehly number ko nikalna ho to hum shift() ka istamal karty hain. yeh pehly waly number ko delete kar det hin Hamesha k leyeh.
arr.shift();
console.log("--> Is sy First Number Delete Ho jai ga.")
console.log(arr)


// agar start m kuch bhi likhna ho to hum unshift ka istamal karty hai is sy hum shoro m kuch bhi likh sakty hai.
arr.unshift("Moiz", 88)
console.log("--> ab Hum Start main Likhy Gy.")
console.log(arr);


// kisi bhi value ko delete karny k leyeh hum "delete" ka istamal kartyh hain.
delete arr[2];
console.log("--> Yaha '100' Delete Ho Gaya Hai. Delete Option Sy.")
console.log(arr)
console.log("--> Ab arr Ki Lenght Yeh Hai : " + arr.length + ".");


// Hum Aik Sy Ziada Arrays Ko Add Bhi Kar Sakty Hai Is Tahra.
let a1 = [1, 2, 3];
let a2 = ["a,b,c"];
let a3 = [4, "x,y"];
console.log("--> Add 3 Arrays.")
console.log(a1.concat(a2, a3));

console.log(a1.sort())