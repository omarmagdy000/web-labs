let cart = 2;

let display = document.getElementById("h3");
let b1 = document.getElementById("btn1");
let b2 = document.getElementById("btn2");
let b3 = document.getElementById("btn3");
let b4 = document.getElementById("btn4");
let b5 = document.getElementById("btn5");

function updateCart() {
    display.textContent = "Total Items: " + cart;
}

b1.onclick = () => {
    updateCart();
}

b2.onclick = () => {
    cart++
    updateCart()
}

b3.onclick = () => {
    cart += 2;
    updateCart();
}

b4.onclick = () => {
    cart += 3;
    updateCart();
}

b5.onclick = () => {
    cart = 0;
    updateCart();
}





