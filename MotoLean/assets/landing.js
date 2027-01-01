"use strict";
const tablist=document.querySelector(".tablist");
if(tablist){
 const buttons=Array.from(tablist.querySelectorAll("button"));
 const panels=buttons.map(b=>document.getElementById("panel-"+b.dataset.panel));
 tablist.setAttribute("role","tablist");
 function open(index,focus=false){
  buttons.forEach((b,i)=>{const active=i===index;b.classList.toggle("selected",active);b.setAttribute("aria-selected",String(active));b.tabIndex=active?0:-1;panels[i].hidden=!active;});
  if(focus)buttons[index].focus();
 }
 buttons.forEach((b,i)=>{b.id="tab-"+b.dataset.panel;b.setAttribute("role","tab");b.setAttribute("aria-controls",panels[i].id);panels[i].setAttribute("role","tabpanel");panels[i].setAttribute("aria-labelledby",b.id);b.addEventListener("click",()=>open(i));b.addEventListener("keydown",event=>{let next=i;if(event.key==="ArrowRight")next=(i+1)%buttons.length;else if(event.key==="ArrowLeft")next=(i+buttons.length-1)%buttons.length;else if(event.key==="Home")next=0;else if(event.key==="End")next=buttons.length-1;else return;event.preventDefault();open(next,true);});});open(0);
}
const menu=document.querySelector(".mobile-menu");
if(menu){menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>menu.open=false));}
if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&"IntersectionObserver" in window){
 document.body.classList.add("js-ready");const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("in-view");observer.unobserve(entry.target);}}),{threshold:.035});document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
}
const progress=document.querySelector(".reading-bar");let ticking=false;
function drawProgress(){const height=document.documentElement.scrollHeight-innerHeight;progress.style.width=(height>0?Math.max(0,Math.min(100,scrollY/height*100)):0)+"%";ticking=false;}
if(progress){addEventListener("scroll",()=>{if(!ticking){ticking=true;requestAnimationFrame(drawProgress);}},{passive:true});addEventListener("resize",drawProgress);drawProgress();}
