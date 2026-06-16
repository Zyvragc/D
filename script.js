
const products = [
  {id:1, name:"Blazer droit oversize", cat:"women", price:799, color:"Noir", img:"p1.jpg"},
  {id:2, name:"Chemise popeline regular", cat:"men", price:299, color:"Blanc", img:"p2.jpg"},
  {id:3, name:"Trench long ceinturé", cat:"women", price:999, color:"Beige clair", img:"p3.jpg"},
  {id:4, name:"Pantalon large taille haute", cat:"women", price:399, color:"Noir", img:"p4.jpg"},
  {id:5, name:"Veste city légère", cat:"men", price:699, color:"Gris", img:"p5.jpg"},
  {id:6, name:"Sac structuré porté main", cat:"accessories", price:449, color:"Noir", img:"p6.jpg"},
  {id:7, name:"Pull maille col rond", cat:"women", price:349, color:"Gris clair", img:"p7.jpg"},
  {id:8, name:"Chemise premium slim", cat:"men", price:329, color:"Blanc", img:"p8.jpg"},
  {id:9, name:"Jean straight fit", cat:"men", price:379, color:"Bleu denim", img:"p9.jpg"},
  {id:10, name:"Robe midi satinée", cat:"women", price:549, color:"Champagne", img:"p10.jpg"},
  {id:11, name:"T-shirt coton premium", cat:"men", price:179, color:"Noir", img:"p11.jpg"},
  {id:12, name:"Pantalon cargo droit", cat:"men", price:459, color:"Kaki", img:"p12.jpg"},
  {id:13, name:"Top côtelé manches longues", cat:"women", price:199, color:"Écru", img:"p13.jpg"},
  {id:14, name:"Jupe longue fluide", cat:"women", price:329, color:"Noir", img:"p14.jpg"},
  {id:15, name:"Lunettes de soleil carrées", cat:"accessories", price:199, color:"Noir", img:"p15.jpg"},
  {id:16, name:"Ceinture boucle métal", cat:"accessories", price:159, color:"Noir", img:"p16.jpg"},
  {id:17, name:"Sac bandoulière minimal", cat:"accessories", price:329, color:"Gris", img:"p17.jpg"},
  {id:18, name:"Casquette coton logo ton sur ton", cat:"accessories", price:149, color:"Noir", img:"p18.jpg"},
  {id:19, name:"Sneakers minimal cuir", cat:"accessories", price:599, color:"Blanc", img:"p19.jpg"},
  {id:20, name:"Pantalon tailleur slim", cat:"men", price:429, color:"Noir", img:"p20.jpg"},
  {id:21, name:"Veste courte tweed", cat:"women", price:649, color:"Gris clair", img:"p21.jpg"},
  {id:22, name:"T-shirt boxy logo", cat:"men", price:199, color:"Blanc cassé", img:"p22.jpg"},
  {id:23, name:"Robe noire droite", cat:"women", price:499, color:"Noir", img:"p23.jpg"},
  {id:24, name:"Portefeuille compact", cat:"accessories", price:179, color:"Noir", img:"p24.jpg"}
];

let cart = JSON.parse(localStorage.getItem("ligneCart") || "[]");

const money = n => n + " MAD";

function productCard(p, i=0){
  return `
  <article class="product reveal d${i%4}" data-cat="${p.cat}">
    <span class="badge">${p.cat === "women" ? "Femme" : p.cat === "men" ? "Homme" : "Accessoire"}</span>
    <div class="product-media">
      <img src="${p.img}" alt="${p.name}" onerror="this.src='fallback.jpg'">
      <button class="quick add-cart" data-id="${p.id}">Ajouter au panier</button>
    </div>
    <div class="product-info">
      <h3>${p.name}</h3>
      <p>${p.color}</p>
      <strong>${money(p.price)}</strong>
    </div>
  </article>`;
}

function renderProducts(target="productGrid", list=products){
  const grid = document.getElementById(target);
  if(!grid) return;
  grid.innerHTML = list.map(productCard).join("");
}

function updateCart(){
  localStorage.setItem("ligneCart", JSON.stringify(cart));
  document.querySelectorAll(".cart-count").forEach(e => e.textContent = cart.length);
  const box = document.querySelector(".cart-items");
  const total = document.querySelector(".cart-total");
  if(!box || !total) return;
  if(cart.length === 0){
    box.innerHTML = `<p style="color:#666">Votre panier est vide.</p>`;
    total.textContent = money(0);
    return;
  }
  box.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}" onerror="this.src='fallback.jpg'">
      <div>
        <h4>${item.name}</h4>
        <p>${item.color} · ${money(item.price)}</p>
      </div>
      <button class="close-cart remove-item" data-index="${index}">×</button>
    </div>
  `).join("");
  total.textContent = money(cart.reduce((s,p)=>s+p.price,0));
}

function showToast(item){
  const toast = document.querySelector(".cart-toast");
  if(!toast || !item) return;
  toast.innerHTML = `
    <div class="toast-item">
      <img src="${item.img}" alt="${item.name}" onerror="this.src='fallback.jpg'">
      <div>
        <b>Ajouté au panier</b>
        <span>${item.name} · ${money(item.price)}</span>
      </div>
    </div>`;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts("productGrid", products.slice(0,8));
  renderProducts("shopGrid", products);

  const burger = document.querySelector(".burger");
  const mobile = document.querySelector(".mobile-panel");
  const menuOverlay = document.querySelector(".mobile-overlay");
  const closeMenu = document.querySelector(".close-menu");
  const openMobile = () => {
    mobile?.classList.add("open");
    menuOverlay?.classList.add("show");
    burger?.classList.add("open");
  };
  const closeMobile = () => {
    mobile?.classList.remove("open");
    menuOverlay?.classList.remove("show");
    burger?.classList.remove("open");
  };
  if(burger) burger.addEventListener("click", openMobile);
  if(closeMenu) closeMenu.addEventListener("click", closeMobile);
  if(menuOverlay) menuOverlay.addEventListener("click", closeMobile);

  const drawer = document.querySelector(".cart-drawer");
  const overlay = document.querySelector(".overlay");
  const openCart = () => { drawer?.classList.add("open"); overlay?.classList.add("show"); };
  const closeCart = () => { drawer?.classList.remove("open"); overlay?.classList.remove("show"); };

  document.querySelectorAll(".cart-trigger").forEach(btn => btn.addEventListener("click", openCart));
  document.querySelectorAll(".close-cart, .overlay").forEach(btn => btn.addEventListener("click", closeCart));

  document.body.addEventListener("click", e => {
    const add = e.target.closest(".add-cart");
    if(add){
      const item = products.find(p => p.id === Number(add.dataset.id));
      if(item){
        cart.push(item);
        updateCart();
        showToast(item);
      }
    }
    const rem = e.target.closest(".remove-item");
    if(rem){
      cart.splice(Number(rem.dataset.index),1);
      updateCart();
    }
    const filter = e.target.closest("[data-filter]");
    if(filter){
      document.querySelectorAll("[data-filter]").forEach(b => b.classList.remove("active"));
      filter.classList.add("active");
      const f = filter.dataset.filter;
      renderProducts("shopGrid", f === "all" ? products : products.filter(p => p.cat === f));
    }
  });

  updateCart();
});
