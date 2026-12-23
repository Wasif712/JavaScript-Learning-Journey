console.log("Inserting nd Removing Elements")
document.title
document.querySelector(".box")


// ""InnerHTML"" ko lagany sy andar jo bhi hota hai woh mil jat hai.
document.querySelector(".box").innerHTML;
document.querySelector(".container").innerHTML;


// ""Aisy hum Kisi bhi element ka text change kar sakty hai"".
document.querySelector(".box").innerHTML = "Text Is Changed"


// ""InnerText"" ko lagany sy andar jitna bhi elements m text ho woh Text mil jata hai.
document.querySelector(".container").innerText;
document.querySelector(".box").innerText;


// ""textcontent"" sy text mil jat hai.
document.querySelector(".container").textContent


// ""outerHYML"" ko lagany sy woh container khud bhi mil jata hai. or andar jitny bhi elements ho woh bhi mil jaty hai.
document.querySelector(".container").outerHTML

// """tagName / nodeName""" bata hai k iska tag kia hai (Example. Div, Span, h1.)
document.querySelector(".box").tagName
document.querySelector(".box").nodeName


// Kisi bhi element ko Hide karny k leyeh ""Hidden"" Ka use hota hi.
document.querySelector(".box").hidden = true


// kisi bhi element k bary m maloom kar k leyeh hum "".attributes"" ka istamaal karty hai.
// yeh hamy bata deta hai k is k andar kia kia hai class hai id hai style etc.
document.querySelector(".container").attributes


// kisi bhi eleent m kuch bhi maloom karny k leyeh um ""hasArreibute"" ka 
// istamaal karty hain jesy class hai is k pass ya style hai ya id hai x y z.
document.querySelector(".box").hasAttribute("class")


// ""getAttribute"" sy element k andar inline style m kuch bhi ho woh dekh sakty hai.
//  ya class kis name sy di hai ya id bhi dekh skty hi k lis nme sy di hai x y z,
document.querySelector(".box").getAttribute("style")


// inline Css m kuch bhi change karn hoto hum aisy kar skty hai jesy m n inline css m display flex dia 
// howa hai laikin agar yaha ""setAttribute"" ka istamaal kar k hum kuch is tahra sy change kar sakty hai.
document.querySelector(".box").setAttribute("style", "display:inline")

// kisi bhi Attribute ko Remove karny k leyeh REMOVE ""ATTRIBUTE"" ka istamal hota hai.
document.querySelector(".box").removeAttribute("style")

document.querySelectorAll(".box").forEach(e=>{
    e.style.backgroundColor = "brown"
})

