console.log("This is Loop code.")

let a = 1;
console.log("This is For Loop")
for (let i = 0; i < 10; i++) {
    console.log(a + i)
}

let obj = {
    Keys: ": Elements",
    Name: ": Wasif",
    Caste: ": Qureshi",
    Skill: ": Designer",
    "Fav No": ": 7"
}
console.log("This is For In Loop")
for (const key in obj) {
    const element = obj[key];
    console.log(key, element)
}

// let p = "WASIF"
console.log("This is For Of Loop")
for (const Wasif of "Wasif Qureshi") {
    console.log(Wasif)
}

let p = 1 ;
while (p < 10) {
    console.log(p);
    p++;
}