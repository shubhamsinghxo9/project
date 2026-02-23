// Data arrays for gadgets and trends
const gadgets = [
  {name:'True Wireless Earbuds', price:'₹1,999', image:'https://images.unsplash.com/photo-1585386959984-a415522c1f19?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=1f3b6f2a9b0d8f2b6b7b3f4a5a6c7e8d', discount:'Min. 50% Off'},
  {name:'Smartwatch Pro', price:'₹3,499', image:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=2a6c6b1b2acb3b1312b3c4d5e6f7a8b9', discount:'Min. 50% Off'},
  {name:'Portable Speaker', price:'₹1,299', image:'https://images.unsplash.com/photo-1585386950586-4b2d8b7b6c5e?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=3b7c7d8e9f0a1b2c3d4e5f6a7b8c9d0e', discount:'Min. 50% Off'},
  {name:'Robot Vacuum', price:'₹9,999', image:'https://images.unsplash.com/photo-1582719478250-1f3e8d7f2a5b?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e', discount:'Min. 50% Off'},
  {name:'Smartphone X', price:'₹14,999', image:'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80', discount:'Min. 50% Off'},
  {name:'Laptop Ultrabook', price:'₹49,999', image:'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80', discount:'Min. 50% Off'}
];

const trends = [
  {name:'MegaLashes', image:'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=aa1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d'},
  {name:'FusionLehenga', image:'https://images.unsplash.com/photo-1520975903474-2d3a2d1b4c5f?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6'},
  {name:'EcoSneakers', image:'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6'},
  {name:'SmartSunglasses', image:'https://images.unsplash.com/photo-1516387938699-a93567ec168e?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6'}
];

// Helpers to create elements
function el(tag, attrs={}, children=[]) {
  const e = document.createElement(tag);
  Object.entries(attrs).forEach(([k,v])=>{
    if(k==='class') e.className = v;
    else if(k==='html') e.innerHTML = v;
    else e.setAttribute(k,v);
  });
  children.forEach(c=> e.appendChild(typeof c === 'string' ? document.createTextNode(c): c));
  return e;
}

function renderGadgets(){
  const container = document.getElementById('gadgets-row');
  container.innerHTML = '';
  gadgets.forEach(g=>{
    const card = el('div',{class:'gadget-card'});
    const img = el('img',{src:g.image,alt:g.name});
    const title = el('p',{class:'title'},[g.name]);
    const price = el('p',{class:'price'},[g.price]);
    const discount = el('div',{class:'discount'},[g.discount]);
    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(price);
    card.appendChild(discount);
    container.appendChild(card);
  });
}

function renderTrends(){
  const container = document.getElementById('trends-row');
  container.innerHTML = '';
  trends.forEach(t=>{
    const card = el('div',{class:'trend-card'});
    const wrap = el('div',{class:'img-wrap'});
    const img = el('img',{src:t.image,alt:t.name});
    wrap.appendChild(img);
    const label = el('div',{class:'category'},[t.name]);
    card.appendChild(wrap);
    card.appendChild(label);
    container.appendChild(card);
  });
}

function wireNextButtons(){
  document.querySelectorAll('.next-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const id = btn.dataset.target;
      const row = document.getElementById(id);
      if(!row) return;
      // calculate scroll amount: two card widths
      const card = row.querySelector('.gadget-card, .trend-card');
      const amount = card ? (card.getBoundingClientRect().width + 16) * 2 : 300;
      row.scrollBy({left: amount, behavior:'smooth'});
    });
  });
}

// initialize
window.addEventListener('DOMContentLoaded', ()=>{
  renderGadgets();
  renderTrends();
  wireNextButtons();
});
