console.log("This is Javascript Selectsd by Id's.");

let container = document.getElementsByClassName("container")
console.log(container);

document.querySelectorAll(".box").forEach(e =>{
    e.style.backgroundColor = "yellow"
})
let box = document.getElementsByClassName("box")
box[2].style.backgroundColor  = "red"

let box5 = document.getElementById("box5")
box5.style.backgroundColor = "blue"

document.querySelectorAll(".div").forEach(e=>{
    console.log(e)
    e.style.backgroundColor = "brown"
})

document.querySelector(".div").style.backgroundColor = "purple"
let div4 = document.getElementById("div4")
div4.style.backgroundColor = "green"