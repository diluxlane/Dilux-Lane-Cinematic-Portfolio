const popup=document.getElementById('portfolioInfo');
document.getElementById('infoOpen').addEventListener('click',()=>popup.showModal());
popup.addEventListener('click',e=>{if(e.target===popup){const r=popup.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)popup.close();}});
const menu=document.getElementById('menu');
menu.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const links=[...menu.querySelectorAll('a')];if(e.shiftKey&&document.activeElement===links[0]){e.preventDefault();links.at(-1).focus();}else if(!e.shiftKey&&document.activeElement===links.at(-1)){e.preventDefault();links[0].focus();}});

import { CARDS, PORTRAIT, fitCover } from './scene4/layout4.js';
import { YEARS, fitScene } from './scene3/layout3.js';
import { Furniture } from './scene/furniture.js';
import { computeLayout } from './scene/layout.js';
function installFallback(){
 if(!document.documentElement.classList.contains('is-fallback')||document.body.classList.contains('still-ready'))return;
 document.body.classList.add('still-ready');
 const furniture=new Furniture(document);
 const hero=document.querySelector('.fallback');
 hero.innerHTML='<p class="still-word">DILUX</p><img class="still-person" src="public/owner/figure.png" alt="AI-assisted portrait of Dilux Lane"><span class="still-role">AI-Native Builder &amp; Explorer</span>';
 const uni=document.getElementById('universe');uni.classList.add('is-on');
 const film=document.getElementById('uniFilm');film.poster='public/media/universe.jpg';film.style.opacity='1';document.getElementById('uniVeil').style.display='none';
 const chrono=document.getElementById('chrono');chrono.classList.add('is-on','is-live','is-fallback');
 const deck=document.getElementById('chronoDeck');
 const pictures=[9,4,3,5,10,1];
 deck.innerHTML=YEARS.map((y,i)=>`<button class="still-chapter" data-chapter="${i}" aria-pressed="${i===0}"><img src="${CARDS[pictures[i]].image}" alt=""><span><small>CREATIVE CHAPTER ${y.year}</small><b>${y.key}</b><em>${y.lines.join(' · ')}</em></span></button>`).join('');
 deck.insertAdjacentHTML('afterend','<img class="still-journey-person" src="public/owner/figure.png" alt="">');
 const gallery=document.getElementById('gallery');gallery.classList.add('is-on','is-live','is-fallback');
 const gd=document.getElementById('galleryDeck');gd.innerHTML=CARDS.map(c=>`<a class="g-card" href="${c.url}" target="_blank" rel="noopener noreferrer"><span class="g-card__in"><img src="${c.image}" alt="${c.title}"><span class="g-card__caption">${c.title}<small>${c.kind}</small></span></span></a>`).join('');
 const fin=document.getElementById('fin');fin.classList.add('is-set','is-fallback');
 document.getElementById('finStage1').insertAdjacentHTML('afterbegin','<img class="still-fin-person" src="public/owner/figure.png" alt="">');
 const frame=document.getElementById('finFrame2');frame.hidden=false;document.getElementById('finFrame2Img').src='public/owner/closing.png';
 let selected=0;
 deck.addEventListener('click',e=>{const b=e.target.closest('[data-chapter]');if(!b)return;selected=Number(b.dataset.chapter);deck.querySelectorAll('button').forEach((x,i)=>x.setAttribute('aria-pressed',String(i===selected)));});
 function place(){
 const w=innerWidth,h=innerHeight,L=computeLayout(w,h),F=fitCover(w,h),portrait=w/h<.75;
 furniture.apply(L);
 const word=hero.querySelector('.still-word');Object.assign(word.style,{left:L.word.x+'px',top:L.word.y+'px',width:L.word.w+'px',height:L.word.h+'px',fontSize:L.word.h*1.35+'px'});
 const figure=hero.querySelector('.still-person');Object.assign(figure.style,{height:L.hero.h+'px',left:'50%',top:L.hero.feet-L.hero.h+'px'});
 const C=fitScene(w,h);deck.querySelectorAll('.still-chapter').forEach((el,i)=>{const c=C.cards[i];Object.assign(el.style,{left:C.portrait?'12%':c.x-c.w*.73+'px',top:C.portrait?22+i*10+'%':c.y-c.w*.45+'px',width:C.portrait?'76%':c.w*1.46+'px'});});
 gd.querySelectorAll('.g-card').forEach((el,i)=>{const c=CARDS[i],q=PORTRAIT.get(i);el.style.display=portrait&&!q?'none':'';const cw=portrait?q?.w*w:c.box[2]*F.s,ch=cw*c.box[3]/c.box[2];Object.assign(el.style,{left:(portrait?q?.cx*w-cw/2:F.ox+c.box[0]*F.s)+'px',top:(portrait?q?.cy*h-ch/2:F.oy+c.box[1]*F.s)+'px',width:cw+'px',height:ch+'px',zIndex:String(10+Math.round((1-c.depth)*20))});});
 const gp=document.getElementById('galleryPerson');Object.assign(gp.style,{height:portrait?'29%':'42%',width:'auto',left:'50%',top:'auto',bottom:'6%',transform:'translateX(-50%)',opacity:'1'});
 }
 place();addEventListener('resize',place);
 function closeFrame(){const r=fin.getBoundingClientRect();const t=Math.max(0,Math.min(1,(-r.top/hypotHeight()-.55)/.8));frame.style.transform=`translateX(${(1-t)*-105}%)`;frame.style.opacity=t>0?'1':'0';}
 function hypotHeight(){return innerHeight;}
 addEventListener('scroll',closeFrame,{passive:true});closeFrame();
}
new MutationObserver(installFallback).observe(document.documentElement,{attributes:true,attributeFilter:['class']});installFallback();
