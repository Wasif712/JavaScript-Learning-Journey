console.log('Javascript is Initializing............');

let button = document.getElementById("btn")
button.addEventListener("click" , ()=>{
    document.querySelector(".box").innerHTML = "Please Wait For Few Minuts......"
});
button.addEventListener("dblclick" , ()=>{
    document.querySelector(".box").innerHTML = "Loadind............"
});

button.addEventListener("contextmenu" , ()=>{
    alert("Don't Right Clicked Plz")
})
document.addEventListener("keydown" , (e)=>{
    console.log(e.key , e.keyCode);
    
})