let newBtn = document.createElement("button");
newBtn.innerText = "Click Me";
console.log(newBtn);

let div = document.querySelector("div");
div.after(newBtn)
div.style.background = "red";
 
let para = document.querySelector("p");
para.remove();
