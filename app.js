let cart = JSON.parse(localStorage.getItem("cart")) || [];

// update cart count on every page
function updateCartCount(){
  const el = document.getElementById("cart-count");
  if(el){
    el.innerText = cart.length;
  }
}

function addToCart(name, price){

  cart.push({ name, price });

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();

  alert(name + " added to cart!");
}

// CART PAGE RENDER
function renderCart(){

  let container = document.getElementById("cart-items");
  let totalEl = document.getElementById("total");

  if(!container) return;

  container.innerHTML = "";

  let total = 0;

  cart.forEach((item, index)=>{

    total += item.price;

    container.innerHTML += `
      <div class="cart-item">
        <h3>${item.name}</h3>
        <p>Rs. ${item.price}</p>
        <button onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });

  totalEl.innerText = "Total: Rs. " + total;
}

function removeItem(index){

  cart.splice(index,1);

  localStorage.setItem("cart", JSON.stringify(cart));

  renderCart();
  updateCartCount();
}

function clearCart(){
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

updateCartCount();
function addToCartDetail(name, price){

  let qty = document.getElementById("qty").value;

  for(let i=0; i<qty; i++){
    cart.push({ name, price });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();

  alert(qty + " item(s) added to cart!");
}
function showTotal(){
  let total = cart.reduce((sum, item) => sum + item.price, 0);

  let el = document.getElementById("order-total");
  if(el){
    el.innerText = "Total Payable: Rs. " + total;
  }
}

function placeOrder(){

  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let address = document.getElementById("address").value;

  if(!name || !phone || !address){
    alert("Please fill all details!");
    return;
  }

  alert("Order placed successfully! 🎉");

  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();

  window.location.href = "index.html";
}
function trackOrder(){

  let id = document.getElementById("orderId").value;
  let box = document.getElementById("status-box");

  if(!id){
    alert("Enter Order ID");
    return;
  }

  // Fake tracking system
  let statuses = [
    "Processing Order ⏳",
    "Packed 📦",
    "Shipped 🚚",
    "Out for Delivery 🛵",
    "Delivered ✅"
  ];

  let random = Math.floor(Math.random() * statuses.length);

  box.innerHTML = `
    <h3>Order ID: ${id}</h3>
    <p>Status: ${statuses[random]}</p>
  `;
}
function goCart(){
  window.location.href = "cart.html";
}