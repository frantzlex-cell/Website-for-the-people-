let count = 0;
let total = 0;
let buttons = document.querySelectorAll(".add");
buttons.forEach(function(button) {
button.addEventListener("click", function() { 
let name = button.getAttribute("data-name");
let price = Number(button.getAttribute("data-price"));
count = count + 1;
total = total + price;
document.getElementById("cart").textContent = "Cart: " + count + " items - $" + total;
let item = document.createElement("li");
item.textContent = name + " - $" + price;
document.getElementById("cartlist").appendChild(item);
document.getElementById("total").textContent = "Total: $" + total;
});
});
document.getElementById("checkout").addEventListener("submit", function(event) {
event.preventDefault();
document.getElementById("thanks").textContent = "Thanks! Your pickup order is in. We will call you when it is ready.";
});
