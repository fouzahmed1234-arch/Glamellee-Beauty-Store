
const products = [
 {name:"Velvet Matte Lipstick",category:"Makeup",price:18,desc:"A soft, rich color with a comfortable matte finish."},
 {name:"Rose Glow Blush",category:"Makeup",price:22,desc:"A fresh rosy flush that blends beautifully."},
 {name:"Dew Drop Serum",category:"Skincare",price:29,desc:"A lightweight daily serum for a dewy look."},
 {name:"Cloud Nine Moisturizer",category:"Skincare",price:26,desc:"A comforting moisturizer for everyday hydration."},
 {name:"Lash Love Mascara",category:"Makeup",price:19,desc:"Buildable volume and definition for every day."},
 {name:"Silk Touch Brush Set",category:"Tools",price:32,desc:"A soft-bristle set for effortless blending."},
 {name:"Peachy Clean Cleanser",category:"Skincare",price:21,desc:"A gentle cleanser to refresh your routine."},
 {name:"Everyday Beauty Kit",category:"Tools",price:39,desc:"Your simple essentials in one lovely kit."}
];
const getCart=()=>JSON.parse(localStorage.getItem("glamelleeCart")||"[]");
const saveCart=c=>{localStorage.setItem("glamelleeCart",JSON.stringify(c));updateCount();};
function updateCount(){const el=document.getElementById("cart-count");if(el)el.textContent=getCart().reduce((s,x)=>s+x.qty,0);}
function addToCart(id){const cart=getCart();const found=cart.find(x=>x.id===id);if(found)found.qty++;else cart.push({id,qty:1});saveCart(cart);alert(products[id].name+" added to your bag!");}
document.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>addToCart(Number(b.dataset.add))));
const featured=document.getElementById("featured-products");
if(featured){[0,2,1,5].forEach(i=>{const p=products[i];const card=document.createElement("article");card.className="product-card";card.innerHTML=`<a class="product-photo photo-${["lipstick","blush","serum","cream","mascara","brush","cleanser","kit"][i]}" href="products.html"><span class="product-tag">GLAM PICK</span><span class="photo-label">${p.name}</span></a><div class="product-info"><div><h3>${p.name}</h3><p>${p.category}</p></div><strong>$${p.price.toFixed(2)}</strong></div><p class="product-desc">${p.desc}</p><button class="add-btn" data-add="${i}">Add to bag <span>+</span></button>`;featured.appendChild(card);});featured.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>addToCart(Number(b.dataset.add))));}
document.querySelectorAll(".filter-btn").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter-btn").forEach(x=>x.classList.remove("active"));b.classList.add("active");document.querySelectorAll(".shop-grid .product-card").forEach(c=>c.hidden=b.dataset.filter!=="all"&&c.dataset.category!==b.dataset.filter);}));
const cartContainer=document.getElementById("cart-items");
if(cartContainer){function renderCart(){const cart=getCart();cartContainer.innerHTML="";let total=0;if(!cart.length){cartContainer.innerHTML='<p class="muted">Your bag is waiting for something lovely. <a class="text-link" href="products.html">Shop now</a></p>';}cart.forEach(item=>{const p=products[item.id];if(!p)return;total+=p.price*item.qty;const row=document.createElement("div");row.className="cart-row";row.innerHTML=`<span><b>${p.name}</b><br><small>${item.qty} × $${p.price.toFixed(2)}</small></span><span>$${(p.price*item.qty).toFixed(2)} <button data-remove="${item.id}">Remove</button></span>`;cartContainer.appendChild(row);});document.getElementById("cart-total").textContent="$"+total.toFixed(2);cartContainer.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{saveCart(getCart().filter(x=>x.id!==Number(b.dataset.remove)));renderCart();}));}renderCart();document.getElementById("checkout-btn")?.addEventListener("click",()=>alert("Thank you! This is a demo store, so checkout is not connected."));}
document.querySelector(".menu-toggle")?.addEventListener("click",()=>{const nav=document.querySelector(".nav-links");nav.classList.toggle("open");});
document.getElementById("newsletter-form")?.addEventListener("submit",e=>{e.preventDefault();document.getElementById("newsletter-message").textContent="Thank you for joining the Glamellee letter!";e.target.reset();});
document.getElementById("contact-form")?.addEventListener("submit",e=>{e.preventDefault();document.getElementById("contact-message").textContent="Thanks for your message! This demo form does not send emails.";e.target.reset();});
document.getElementById("login-form")?.addEventListener("submit",e=>{e.preventDefault();document.getElementById("login-message").textContent="Demo only: sign-in is not connected to an account system.";});
updateCount();
