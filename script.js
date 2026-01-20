// Dados dos produtos (pode vir de uma API futuramente)
// 1. Dados dos produtos limpos e com 4 IDs únicos
const products = [
  { id: 1, name: "Camiseta DevØX", price: 79, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzYk_pk4gPSswOubwJkjqe9Gkbzhm9-ndohQ&s" },
  { id: 2, name: "Moletom DevØX", price: 159, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQChP9ta-bOHLKvkz9edL7N0Eq9BfMukkBs9A&s" },
  { id: 3, name: "Boné DevØX", price: 49, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLAc7bssqYT19kNq-iE0zlysplArTOR8HIjw&s" },
  { id: 4, name: "Shorts DevØX", price: 89, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThs3yzMi41g-m3zLWPf_vl0lZTvxR9pUs0sw&s" }
];

// 2. Garantir que temos apenas IDs únicos (Segurança caso a API mande lixo)
const productsUnique = (() => {
  const seen = new Set();
  return products.filter(p => {
    if (seen.has(p.id)) return false;
    seen.add(p.id);
    return true;
  });
})();

// 3. Estado do Carrinho
let cart = JSON.parse(localStorage.getItem('cart')) || [];
cart = cart.filter(item => productsUnique.some(p => p.id === item.id));

// 4. Seletores
const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const totalDisplay = document.getElementById("total");
const cartCount = document.getElementById("cart-count");

// --- FUNÇÕES ---

function renderProducts() {
  if (!productList) return;
  productList.innerHTML = ""; 

  productsUnique.forEach(p => {
    const div = document.createElement("div");
    div.className = "product-card"; // Usando a classe do nosso CSS novo
    div.innerHTML = `
      <div class="product-image">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <p class="price">R$ ${p.price.toFixed(2)}</p>
        <button class="btn-add" data-id="${p.id}">Adicionar ao Carrinho</button>
      </div>
    `;
    productList.appendChild(div);
  });

  // Event Listeners
  document.querySelectorAll('.btn-add').forEach(btn => {
    btn.addEventListener('click', (e) => {
      addToCart(parseInt(e.target.dataset.id));
    });
  });
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id, quantity: 1 });
  }
  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

function updateCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
  if (!cartItems) return;

  cartItems.innerHTML = "";
  let sum = 0;
  let totalItems = 0;

  cart.forEach(item => {
    const product = productsUnique.find(p => p.id === item.id);
    if (!product) return;

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${product.name} (x${item.quantity})</span>
      <span>R$ ${(product.price * item.quantity).toFixed(2)}</span>
      <button class="remove-btn" onclick="removeFromCart(${product.id})">❌</button>
    `;
    cartItems.appendChild(li);
    sum += product.price * item.quantity;
    totalItems += item.quantity;
  });

  totalDisplay.textContent = sum.toFixed(2).replace('.', ',');
  cartCount.textContent = totalItems;
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCart();
});