function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;');}
document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.getElementById('menu'),btn=document.getElementById('indice');
 if(btn&&menu){btn.onclick=()=>{menu.classList.add('open');btn.setAttribute('aria-expanded','true');};menu.querySelector('.fechar').onclick=()=>{menu.classList.remove('open');btn.setAttribute('aria-expanded','false');};menu.querySelectorAll('a').forEach(a=>a.onclick=()=>menu.classList.remove('open'));document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.classList.remove('open');btn.setAttribute('aria-expanded','false');}});}
 const login=document.getElementById('loginBtn');if(login&&window.logado&&logado())login.textContent='A minha conta';
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
});
function cardHTML(n){return `<article class="card reveal in" onclick="location.href='noticia.html?id=${n.id}'"><div class="ph"><img src="${IMG[n.img]}" alt="${esc(n.titulo)}"></div><div class="meta" style="color:#d92323">${esc(n.cat)} · ${esc(n.prov)}</div><h3>${esc(n.titulo)}</h3><p>${esc(n.resumo)}</p><div class="meta">${esc(n.autor)} · ${esc(n.tempo)} de leitura</div></article>`;}
