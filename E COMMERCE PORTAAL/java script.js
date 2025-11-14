const products = [


// Utilities
const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));


// Storage keys
const KEY = {W:'sh_wishlist',O:'sh_orders',R:'sh_reviews',REP:'sh_reports'};


function load(key){try{return JSON.parse(localStorage.getItem(key))||[]}catch(e){return []}}
function save(key,val){localStorage.setItem(key,JSON.stringify(val))}


// Render products
function renderProducts(){
const grid = $('#product-grid');
grid.innerHTML = '';
products.forEach(p=>{
const div = document.createElement('div'); div.className='product card';
div.innerHTML = `
<img src="${p.img}" alt="${p.title}">
<strong>${p.title}</strong>
<div>₹ ${p.price}</div>
<div class="actions">
<button class="btn add-wishlist" data-id="${p.id}">♡ Wishlist</button>
<button class="btn btn-alt add-order" data-id="${p.id}">Buy</button>
</div>
`;
grid.appendChild(div);
});
}


// Update counts & lists
function refreshUI(){
const wishlist = load(KEY.W);
const orders = load(KEY.O);
$('#wishlist-count').textContent = wishlist.length;
$('#orders-count').textContent = orders.length;


const wl = $('#wishlist'); wl.innerHTML=''; wishlist.forEach(id=>{
const p = products.find(x=>x.id===id);
const li = document.createElement('li'); li.textContent = p? p.title : 'Unknown product';
wl.appendChild(li);
});


const ol = $('#orders-list'); ol.innerHTML=''; orders.forEach(o=>{
const p = products.find(x=>x.id===o.id);
const li = document.createElement('li'); li.textContent = `${p? p.title : 'Unknown'} — ₹${o.price} (${new Date(o.date).toLocaleString()})`;
ol.appendChild(li);
});


// reviews
const reviews = load(KEY.R);
const rev = $('#reviews'); rev.innerHTML=''; reviews.forEach(r=>{
const el = document.createElement('div'); el.className='review card';
el.innerHTML = `<strong>${r.name}</strong> — ${'★'.repeat(r.rating)}<p>${r.text}</p>`;
rev.appendChild(el);
});


// reports
const reports = load(KEY.REP);
$('#reports-list').innerHTML = reports.map(rep=>`<div class="card"><strong>${rep.subject}</strong><p>${rep.text}</p><small>${new Date(rep.date).toLocaleString()}</small></div>`).join('') || '<p>No reports yet.</p>';
}


// Attach handlers
function attachHandlers(){
// Nav ac