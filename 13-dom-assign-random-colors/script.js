console.log("Dom can assign random color of an any Object")

let boxes = document.querySelector(".container").children

function getRandomColor() {
    let randomColor1 = Math.ceil(0 + Math.random() * 767);
    let randomColor2 = Math.ceil(0 + Math.random() * 255);
    let randomColor3 = Math.ceil(0 + Math.random() * 255);
    return `rgb(${randomColor1}, ${randomColor2}, ${randomColor3})`
};
// function getRandomTextColor() {
//     let textcolor1 = 103 ;
//     let textcolor2 = 414 ;
//     let textcolor3 = 666 ;
//     return`rgb(${textcolor1} , ${textcolor2} , ${textcolor3})`
// }
Array.from(boxes).forEach(e => {
    e.style.backgroundColor = getRandomColor()
    e.style.color = getRandomColor()
})


