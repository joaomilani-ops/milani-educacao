'use strict';
const cfg = window.LOJA || {};
const v = cfg.vendedor || {};
const who = [v.nome, v.documento, v.cidade, v.email].filter(Boolean).join(' · ');
if (who) document.querySelector('#info-seller').textContent = who;
document.querySelector('#seller').textContent = [v.nome, v.documento].filter(Boolean).join(' · ');
const phone = String(cfg.whatsapp || '').replace(/\D/g, '');
const box = document.querySelector('#contact');
if (phone.length >= 12) {
  const a = Object.assign(document.createElement('a'), {className:'whats', href:'https://wa.me/'+phone, target:'_blank', rel:'noopener', textContent:'Falar no WhatsApp'});
  box.append(a);
}
if (v.email) {
  const p = document.createElement('p');
  p.append(Object.assign(document.createElement('a'), {href:'mailto:'+v.email, textContent:v.email}));
  box.append(p);
}
if (!box.children.length) box.textContent = 'Canal de atendimento em breve.';
