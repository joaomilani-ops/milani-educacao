'use strict';
const catalog = [
  {id:'tecnico-administrativo', code:'S', title:'Técnico Administrativo', short:'Técnico Administrativo', nivel:'Nível médio', pages:103, topic:'Rotinas administrativas, gestão de estoques e organização do trabalho.'},
  {id:'tecnico-eletronica', code:'T', title:'Técnico Ambiental — Eletrônica', short:'Eletrônica', nivel:'Nível técnico', pages:103, topic:'Circuitos, eletrônica digital, instrumentação e automação.'},
  {id:'tecnico-quimica', code:'U', title:'Técnico Ambiental — Química', short:'Química', nivel:'Nível técnico', pages:103, topic:'Fundamentos de química, soluções, cálculos e análise quantitativa.'},
  {id:'tecnico-meio-ambiente', code:'V', title:'Técnico Ambiental — Meio Ambiente', short:'Meio Ambiente', nivel:'Nível técnico', pages:104, topic:'Licenciamento, ecossistemas, resíduos e hidrologia.'}
].map(p => ({...p, concurso:'CETESB 2026', edital:'02/2026', price:39.90}));
const price = p => new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(p.price);
const book = p => `<div class="book" aria-hidden="true"><img src="milani.png" alt=""><strong>CETESB</strong><p>${p.short}</p><small>Edital 02/2026 · Perfil ${p.code}</small></div>`;
const main = document.querySelector('#main');
const cfg = window.LOJA || {};
const esc = t => String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const phone = String(cfg.whatsapp || '').replace(/\D/g, '');
const whats = msg => phone.length >= 12 ? `https://wa.me/${phone}?text=${encodeURIComponent(msg)}` : '';
const outside = 'target="_blank" rel="noopener"';
function showContact(){
  const v = cfg.vendedor || {};
  document.querySelector('#seller').textContent = [v.nome, v.documento].filter(Boolean).join(' · ');
  const items = [];
  const w = whats('Olá! Tenho uma dúvida sobre as apostilas.');
  if (w) items.push(`<a class="whats" href="${w}" ${outside}>Falar no WhatsApp</a>`);
  if (v.email) items.push(`<p><a href="mailto:${esc(v.email)}">${esc(v.email)}</a></p>`);
  document.querySelector('#contact').innerHTML = items.join('') || '<p>Canal de atendimento em breve.</p>';
}
function showHome(){
  main.append(document.querySelector('#home').content.cloneNode(true));
  document.querySelector('#showcase').innerHTML=catalog.slice(1).map(book).join('');
  const form=document.querySelector('#filters');
  for(const p of catalog) document.querySelector('#jobs').add(new Option(p.title,p.id));
  for(const key of ['concurso','edital']){
    const values=[...new Set(catalog.map(p=>p[key]))];
    const select=form.elements[key];
    for(const v of values) select.add(new Option(v,v));
    select.parentElement.hidden=values.length<2;
  }
  const draw=()=>{
    const f=new FormData(form);
    const rows=catalog.filter(p=>(!f.get('concurso')||p.concurso===f.get('concurso'))&&(!f.get('edital')||p.edital===f.get('edital'))&&(!f.get('nivel')||p.nivel===f.get('nivel'))&&(!f.get('cargo')||p.id===f.get('cargo')));
    document.querySelector('#count').textContent=rows.length===1?'1 apostila':rows.length+' apostilas';
    document.querySelector('#cards').innerHTML=rows.length?rows.map(p=>`<article class="card"><div class="art">${book(p)}</div><div class="card-body"><p class="meta">${p.nivel} · Perfil ${p.code}</p><h3>${p.title}</h3><p class="price">${price(p)}</p><a class="secondary" href="?produto=${p.id}" aria-label="Ver detalhes de ${p.title}">Ver apostila</a></div></article>`).join(''):'<p class="empty">Nenhuma apostila corresponde aos filtros selecionados.</p>';
  };
  form.addEventListener('change',draw);
  form.addEventListener('reset',()=>queueMicrotask(draw));
  form.addEventListener('submit',e=>e.preventDefault());
  draw();
}
function showProduct(p){
  document.title=p.title+' | Milani Educação';
  const order=whats(`Olá! Quero pedir a apostila ${p.title} (${p.concurso}, perfil ${p.code}), de ${price(p)}.`);
  const buttons=[
    order?`<a class="primary buy" href="${order}" ${outside}>Pedir pelo WhatsApp</a>`:'<span class="primary buy soon">Pedidos disponíveis em breve</span>',
    `<a class="secondary" href="previas/${p.id}.pdf" ${outside}>Ver prévia (PDF)</a>`
  ].join('');
  main.innerHTML=`<section class="wrap product"><a class="back" href="./#catalogo">Voltar ao catálogo</a><div class="product-grid"><div class="art">${book(p)}</div><div><p class="eyebrow">${p.concurso} · EDITAL Nº ${p.edital}</p><h1>${p.title}</h1><p class="meta">${p.nivel} · Perfil ${p.code} · PDF com ${p.pages} páginas</p><p>${p.topic}</p><ul><li>Teoria com exemplos resolvidos</li><li>38 questões com gabarito comentado</li><li>Estudo de caso do perfil e recortes do edital</li></ul><p class="price">${price(p)}</p><div class="actions">${buttons}</div><p class="note">Produto digital em PDF, enviado após a confirmação do pagamento. <a href="informacoes.html">Compra, reembolso e privacidade</a></p></div></div></section>`;
}
showContact();
const id=new URLSearchParams(location.search).get('produto');
const product=catalog.find(p=>p.id===id);
if(product) showProduct(product); else showHome();
