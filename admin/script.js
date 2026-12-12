/* BRÉMOIRE luxury perfume shop — demo checkout; no real payments are processed. */
const SHIPPING=150,FREE_OVER=5000;
const PRODUCTS=[
{id:1,name:'Rose Velours',price:2450,stock:12,img:'rose-velours.png',notes:'Damask rose, soft musk, warm sandalwood',tag:'SIGNATURE'},
{id:2,name:'Jasmine Nuit',price:2800,stock:3,img:'jasmine-nuit.png',notes:'Night jasmine, tuberose, white amber',tag:'AFTER DARK'},
{id:3,name:'Pêche Blanc',price:2100,stock:20,img:'peche-blanc.png',notes:'White peach, pear blossom, cedar',tag:'FRESH'},
{id:4,name:'Lilas Soir',price:2650,stock:0,img:'lilas-soir.png',notes:'Lilac, violet leaf, creamy woods',tag:'FLORAL'},
{id:5,name:'Ambre Dorée',price:3200,stock:8,img:'ambre-doree.png',notes:'Golden amber, honey, vanilla bean',tag:'WARM'},
{id:6,name:'Iris Noir',price:3500,stock:2,img:'iris-noir.png',notes:'Iris root, black plum, patchouli',tag:'INTENSE'},
{id:7,name:'Fleur Océan',price:2300,stock:15,img:'fleur-ocean.png',notes:'Sea salt, freesia, water lily',tag:'AQUATIC'},
{id:8,name:'Vanille Rosée',price:2550,stock:0,img:'vanille-rosee.png',notes:'Vanilla, pink peony, praline',tag:'SOFT GOURMAND'}
];
const $=s=>document.querySelector(s),peso=n=>'₱'+n.toLocaleString('en-PH');
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let stock=store.get('bremoire_stock',Object.fromEntries(PRODUCTS.map(p=>[p.id,p.stock]))),cart=store.get('bremoire_cart',{});
PRODUCTS.forEach(p=>{if(typeof stock[p.id]!=='number')stock[p.id]=p.stock});
const save=()=>{store.set('bremoire_stock',stock);store.set('bremoire_cart',cart)};
function toast(message,error=false){const el=$('#toast');el.textContent=message;el.className='toast show'+(error?' err':'');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.className='toast',2600)}
function stockLabel(n){return n<=0?['no','Not available']:n<=3?['low',`Only ${n} left`]:['ok',`${n} in stock`]}
function renderProducts(){
 const query=($('#productSearch')?.value||'').trim().toLowerCase(),category=$('#categoryFilter')?.value||'all';
 const visible=PRODUCTS.filter(p=>(category==='all'||p.tag.toLowerCase()===category)&&(!query||`${p.name} ${p.notes} ${p.tag}`.toLowerCase().includes(query)));
 $('#grid').innerHTML=visible.map(p=>{const i=PRODUCTS.indexOf(p),left=stock[p.id],qty=cart[p.id]||0,[cls,label]=stockLabel(left),disabled=left<=0||qty>=left;return `<article class="card"><div class="card-image"><img src="${p.img}" alt="${p.name} perfume bottle" loading="lazy"><span class="card-tag">${left<=0?'SOLD OUT':p.tag}</span></div><div class="info"><span class="number">FRAGRANCE Nº 0${i+1}</span><h3>${p.name}</h3><p class="notes">${p.notes}</p><div class="card-bottom"><span class="price">${peso(p.price)}</span><span class="stock ${cls}">${label}</span></div><button class="add" data-id="${p.id}" ${disabled?'disabled':''}>${left<=0?'NOT AVAILABLE':qty>=left?'ALL STOCK IN BAG':'ADD TO BAG +'}</button></div></article>`}).join('')||'<div class="empty" style="grid-column:1/-1">No perfumes match your search. Try another name or category.</div>';
 const count=$('#resultCount');if(count)count.textContent=`Showing ${visible.length} of ${PRODUCTS.length} fragrances`;
}
$('#grid').addEventListener('click',e=>{const b=e.target.closest('.add');if(!b)return;const id=+b.dataset.id,p=PRODUCTS.find(x=>x.id===id);if(stock[id]<=0)return toast(p.name+' is not available.',true);if((cart[id]||0)>=stock[id])return toast('No more stock available.',true);cart[id]=(cart[id]||0)+1;save();renderAll();toast(p.name+' added to your bag.')});
const subtotal=()=>Object.entries(cart).reduce((s,[id,q])=>{const p=PRODUCTS.find(x=>x.id==id);return s+(p?p.price*q:0)},0),shipping=()=>subtotal()===0||subtotal()>=FREE_OVER?0:SHIPPING;
function renderCheckoutSummary(){
 const host=$('#checkoutItems');if(!host)return;
 const ids=Object.keys(cart).filter(id=>PRODUCTS.some(p=>p.id==id)&&Number(cart[id])>0);
 if(!ids.length){host.innerHTML='<p class="summary-empty">Your bag is empty. <a href="#shop">Choose a fragrance</a>.</p>'}
 else{host.innerHTML=ids.map(id=>{const p=PRODUCTS.find(x=>x.id==id);return `<div class="checkout-item"><span>${p.name} <small>× ${cart[id]}</small></span><b>${peso(p.price*cart[id])}</b></div>`}).join('')}
 $('#subT').textContent=peso(subtotal());$('#shipT').textContent=shipping()?peso(shipping()):'Free';$('#totT').textContent=peso(subtotal()+shipping());
 const count=ids.reduce((n,id)=>n+Number(cart[id]),0);$('#placeOrder').disabled=count===0;
}
function renderCart(){const ids=Object.keys(cart).filter(id=>PRODUCTS.some(p=>p.id==id)&&cart[id]>0);$('#cartCount').textContent=ids.reduce((s,id)=>s+cart[id],0);if(!ids.length)$('#cartBody').innerHTML='<div class="empty"><p>Your bag is waiting for a signature scent.</p><a href="#shop">Discover the collection ↗</a></div>';else $('#cartBody').innerHTML=ids.map(id=>{const p=PRODUCTS.find(x=>x.id==id),q=cart[id];return `<div class="cart-row"><img src="${p.img}" alt="${p.name}"><div><h4>${p.name}</h4><p>${peso(p.price)} each · ${stock[id]} available</p></div><div class="qty"><button data-a="dec" data-id="${id}" aria-label="Decrease">−</button><b>${q}</b><button data-a="inc" data-id="${id}" aria-label="Increase">+</button></div><div><strong>${peso(p.price*q)}</strong><br><button class="remove" data-a="rm" data-id="${id}">Remove</button></div></div>`}).join('')+`<div class="cart-total"><span>Subtotal <b>${peso(subtotal())}</b></span><a href="#checkout">PROCEED TO CHECKOUT ↗</a></div>`;$('#subT').textContent=peso(subtotal());$('#shipT').textContent=shipping()?peso(shipping()):'Free';$('#totT').textContent=peso(subtotal()+shipping());renderCheckoutSummary()}
$('#cartBody').addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(!b)return;const id=b.dataset.id;if(b.dataset.a==='inc'){if(cart[id]>=stock[id])return toast('No more stock available.',true);cart[id]++}if(b.dataset.a==='dec'){cart[id]--;if(cart[id]<=0)delete cart[id]}if(b.dataset.a==='rm')delete cart[id];save();renderAll()});
const EXTRA={
'Cash on delivery':()=>'<p class="payment-help">Pay in cash to the courier when your order arrives. Please prepare the exact amount.</p>',
'GCash':()=>'<div class="payment-help"><b>GCash selected</b><p>This is a demo checkout. Your order will be recorded as GCash, but no payment request or transfer will be made.</p></div>',
'PayMaya':()=>'<div class="payment-help"><b>Maya selected</b><p>This is a demo checkout. Your order will be recorded as Maya, but no payment request or transfer will be made.</p></div>',
'Credit card':()=>'<div class="payment-help"><b>Card payment selected</b><p>Demo mode: no card number, expiry date, or security code is collected. Real card payments require a secure payment gateway.</p></div>',
'Other online payment':()=>'<label>Choose a preferred service<select id="other"><option>Online banking</option><option>ShopeePay</option><option>GrabPay</option><option>PayPal</option></select></label><p class="payment-help">Demo only: this selection is saved in the order confirmation. No external payment is processed.</p>'};
function renderExtra(){const selected=$('input[name="pay"]:checked');if(!selected)return;$('#payExtra').innerHTML=EXTRA[selected.value]();renderCheckoutSummary()}
$('#methods').addEventListener('change',renderExtra);
// Demo-only sign-in: validates input locally; it is not real authentication.
let currentUser=sessionStorage.getItem('bremoire_demo_user')||'';
function updateAccountButton(){const b=$('#accountButton');if(!b)return;b.textContent=currentUser?`LOG OUT (${currentUser.split('@')[0].slice(0,12)})`:'LOG IN';b.setAttribute('aria-label',currentUser?'Log out of demo account':'Open demo login');}
$('#accountButton').addEventListener('click',()=>{if(currentUser){currentUser='';sessionStorage.removeItem('bremoire_demo_user');updateAccountButton();toast('You have logged out.');}else{$('#loginModal').hidden=false;$('#loginEmail').focus();}});
$('#loginClose').addEventListener('click',()=>{$('#loginModal').hidden=true;});
$('#loginForm').addEventListener('submit',e=>{e.preventDefault();const email=$('#loginEmail').value.trim(),password=$('#loginPassword').value,msg=$('#loginMessage');msg.textContent='';if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){msg.textContent='Please enter a valid email address.';return;}if(password.length<6){msg.textContent='Password must contain at least 6 characters.';return;}currentUser=email;sessionStorage.setItem('bremoire_demo_user',email);updateAccountButton();$('#loginModal').hidden=true;$('#loginForm').reset();toast('Demo sign-in successful.');});
$('#productSearch').addEventListener('input',renderProducts);
$('#categoryFilter').addEventListener('change',renderProducts);
$('#clearFilters').addEventListener('click',()=>{$('#productSearch').value='';$('#categoryFilter').value='all';renderProducts();});
updateAccountButton();

$('#payForm').addEventListener('submit',e=>{
 e.preventDefault();const msg=$('#formMsg'),fail=t=>{msg.textContent=t;msg.scrollIntoView({behavior:'smooth',block:'center'})};msg.textContent='';
 if(!Object.keys(cart).length)return fail('Your bag is empty. Please choose a perfume first.');
 if(!currentUser){$('#loginModal').hidden=false;$('#loginMessage').textContent='Please sign in with the demo account before placing your order.';return fail('Please sign in before placing your order.');}
 for(const id in cart){if(!Number.isInteger(Number(cart[id]))||cart[id]<=0||cart[id]>stock[id]){const p=PRODUCTS.find(x=>x.id==id);if(p){cart[id]=Math.max(0,Math.min(stock[id],Number(cart[id])||0));if(!cart[id])delete cart[id]}save();renderAll();return fail('The available stock changed. Please review your bag and try again.')}}
 const name=$('#name').value.trim(),phone=$('#phone').value.replace(/[\s-]/g,''),address=$('#address').value.trim();
 if(name.length<2)return fail('Please enter your full name.');
 if(!/^(\+?63|0)9\d{9}$/.test(phone))return fail('Please enter a valid Philippine mobile number, e.g. 09171234567.');
 if(address.length<8)return fail('Please enter your complete delivery address.');
 const method=$('input[name="pay"]:checked')?.value;if(!method)return fail('Please choose a payment method.');
 const subtotalAmount=subtotal(),shippingAmount=shipping(),total=subtotalAmount+shippingAmount,items=Object.keys(cart).map(id=>({name:PRODUCTS.find(p=>p.id==id).name,quantity:cart[id],lineTotal:PRODUCTS.find(p=>p.id==id).price*cart[id]}));
 const lines=items.map(item=>`<li>${item.quantity} × ${item.name} — ${peso(item.lineTotal)}</li>`).join('');
 for(const id in cart)stock[id]-=cart[id];
 const orderNo='BRM-'+Date.now().toString().slice(-7),via=method==='Other online payment'?$('#other').value:method;
 const orders=store.get('bremoire_demo_orders',[]);
 orders.unshift({id:orderNo,name,phone,address,items,subtotal:subtotalAmount,shipping:shippingAmount,total,payment:via,date:new Date().toLocaleString('en-PH'),status:'Pending'});
 store.set('bremoire_demo_orders',orders);
 cart={};save();renderAll();$('#payForm').reset();renderExtra();
 $('#mBody').innerHTML=`<p>Your demo order <b>${orderNo}</b> has been saved on this browser.</p><ul>${lines}</ul><p>Subtotal: <b>${peso(subtotalAmount)}</b><br>Shipping: <b>${shippingAmount===0?'Free':peso(shippingAmount)}</b><br>Total: <b>${peso(total)}</b><br>Payment method: <b>${via}</b></p><p><small>This is a website demonstration. No payment was charged and no delivery request was sent.</small></p>`;
 $('#modal').hidden=false;$('#mClose').focus();
});
// School-demo admin dashboard. Credentials are client-side and are not secure for real use.
const ADMIN_USER='admin',ADMIN_PASS='bremoire123';
const adminModal=$('#adminModal'),adminLoginForm=$('#adminLoginForm'),adminDashboard=$('#adminDashboard');
function esc(value){return String(value??'').replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[c]))}
function renderAdminOrders(){const orders=store.get('bremoire_demo_orders',[]);$('#adminTotal').textContent=orders.length;$('#adminPending').textContent=orders.filter(o=>o.status==='Pending').length;const host=$('#adminOrders');if(!orders.length){host.innerHTML='<p class="admin-empty">No demo orders yet. Place a test order from the customer website first.</p>';return;}host.innerHTML=orders.map(o=>`<article class="admin-order"><div class="admin-order-top"><b>${esc(o.id)}</b><span>${esc(o.date)}</span></div><h5>${esc(o.name)}</h5><p>${esc(o.phone)} · ${esc(o.address)}</p><ul>${(o.items||[]).map(i=>`<li>${esc(i.quantity)} × ${esc(i.name)} — ${peso(Number(i.lineTotal)||0)}</li>`).join('')}</ul><div class="admin-order-meta"><span>${esc(o.payment)}</span><b>${peso(Number(o.total)||0)}</b></div><label class="admin-status">Order status <select data-order-status="${esc(o.id)}"><option ${o.status==='Pending'?'selected':''}>Pending</option><option ${o.status==='Confirmed'?'selected':''}>Confirmed</option><option ${o.status==='Completed'?'selected':''}>Completed</option><option ${o.status==='Cancelled'?'selected':''}>Cancelled</option></select></label><button type="button" class="admin-delete" data-delete-order="${esc(o.id)}">DELETE DEMO ORDER</button></article>`).join('');}
$('#adminAccess').addEventListener('click',()=>{adminModal.hidden=false;adminLoginForm.hidden=false;adminDashboard.hidden=true;$('#adminCancel').hidden=false;$('#adminUsername').focus()});
$('#adminCancel').addEventListener('click',()=>{adminModal.hidden=true});
adminLoginForm.addEventListener('submit',e=>{e.preventDefault();const u=$('#adminUsername').value.trim(),pw=$('#adminPassword').value;if(u!==ADMIN_USER||pw!==ADMIN_PASS){$('#adminLoginMessage').textContent='Incorrect admin username or password.';return;}$('#adminLoginMessage').textContent='';adminLoginForm.hidden=true;$('#adminCancel').hidden=true;adminDashboard.hidden=false;renderAdminOrders();});
$('#adminLogout').addEventListener('click',()=>{adminDashboard.hidden=true;adminLoginForm.hidden=false;$('#adminPassword').value='';$('#adminCancel').hidden=false;});
$('#adminClose').addEventListener('click',()=>{adminModal.hidden=true;adminDashboard.hidden=true;adminLoginForm.hidden=false;$('#adminPassword').value='';$('#adminCancel').hidden=false;});
$('#adminOrders').addEventListener('change',e=>{const id=e.target.dataset.orderStatus;if(!id)return;const orders=store.get('bremoire_demo_orders',[]),order=orders.find(o=>o.id===id);if(order){order.status=e.target.value;store.set('bremoire_demo_orders',orders);renderAdminOrders();toast('Order status updated.');}});
$('#adminOrders').addEventListener('click',e=>{const b=e.target.closest('[data-delete-order]');if(!b)return;const id=b.dataset.deleteOrder;if(!confirm('Delete this demonstration order?'))return;store.set('bremoire_demo_orders',store.get('bremoire_demo_orders',[]).filter(o=>o.id!==id));renderAdminOrders();toast('Demo order deleted.');});
$('#payForm').addEventListener('input',()=>{$('#formMsg').textContent=''});
$('#mClose').addEventListener('click',()=>{$('#modal').hidden=true;location.hash='#shop'});
$('#menuToggle').addEventListener('click',()=>{const nav=$('#mainNav'),open=nav.classList.toggle('open');$('#menuToggle').setAttribute('aria-expanded',String(open));$('#menuToggle').textContent=open?'×':'☰'});
$('#mainNav').addEventListener('click',e=>{if(e.target.closest('a')){$('#mainNav').classList.remove('open');$('#menuToggle').setAttribute('aria-expanded','false');$('#menuToggle').textContent='☰'}});
$('#scrollLeft').addEventListener('click',()=>$('#grid').scrollBy({left:-320,behavior:'smooth'}));$('#scrollRight').addEventListener('click',()=>$('#grid').scrollBy({left:320,behavior:'smooth'}));
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))}else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));
function renderAll(){renderProducts();renderCart()}renderAll();renderExtra();
