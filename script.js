
const products = [
  { name: "Tomatoes (basket)", price: 8500, quantity: 4 },
  { name: "Rice (50kg bag)", price: 78000, quantity: 6 },
  { name: "Garri (paint bucket)", price: 3500, quantity: 12 },
];
const listEl = document.querySelector("#product-list");
const totalEl = document.querySelector("#total");
const form = document.querySelector("#add-form");
const messageEl = document.querySelector("#message");



function render() {

  listEl.textContent = "";                         
  let total = 0;
  for (const product of products) {
    const li = document.createElement("li");      
    li.className = "card";
    li.textContent = `${product.name} — ₦${product.price} × ${product.quantity}`;
    listEl.append(li);                             
    total = total + product.price * product.quantity;
  }
  totalEl.textContent = `₦${total.toLocaleString()}`; 
}


function handleSubmit(e) {
  e.preventDefault();                          
  const name = document.querySelector("#name").value.trim();
  const price = Number(document.querySelector("#price").value);       
  const quantity = Number(document.querySelector("#quantity").value); 

  console.log("price + quantity =", price + quantity);  

  
  if (name === "" || price <= 0 || quantity < 0) {
    messageEl.textContent = "Enter a name, and a price and quantity above zero.";
    return;
  }

  messageEl.textContent = "";
  products.push({ name: name, price: price, quantity: quantity });
  form.reset();
  render();
}

form.addEventListener("submit", handleSubmit);

render(); 
