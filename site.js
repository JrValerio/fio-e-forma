'use strict';
const overlay=document.querySelector('#modalOverlay'), closeX=document.querySelector('#modalX'),closeBtn=document.querySelector('#modalClose'),cta=document.querySelector('#mobileCta'),footer=document.querySelector('.footer');
let trigger;
function hideModal(){overlay.classList.remove('open');overlay.hidden=true;trigger?.focus();}
overlay.hidden=true;
document.querySelectorAll('[data-open-modal]').forEach(b=>b.addEventListener('click',()=>{trigger=b;overlay.hidden=false;overlay.classList.add('open');closeX.focus();}));
[closeX,closeBtn].forEach(b=>b.addEventListener('click',hideModal));
overlay.addEventListener('click',e=>{if(e.target===overlay)hideModal();});
document.addEventListener('keydown',e=>{if(overlay.hidden)return;if(e.key==='Escape'){e.preventDefault();hideModal();}else if(e.key==='Tab'&&((e.shiftKey&&document.activeElement===closeX)||(!e.shiftKey&&document.activeElement===closeBtn))){e.preventDefault();(e.shiftKey?closeBtn:closeX).focus();}});
const filters=[...document.querySelectorAll('[data-filter]')],items=[...document.querySelectorAll('[data-cat]')];
filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));let count=0;items.forEach(card=>{card.hidden=b.dataset.filter!=='all'&&!card.dataset.cat.split(/\s+/).includes(b.dataset.filter);if(!card.hidden)count++;});document.querySelector('#gallery-status').textContent=count+' referências exibidas.';}));
function syncFooter(){let hide=footer.getBoundingClientRect().top<window.innerHeight;cta.classList.toggle('hidden',hide);cta.inert=hide;}
syncFooter();
window.addEventListener('scroll',syncFooter,{passive:true});
window.addEventListener('resize',syncFooter);
