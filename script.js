document.addEventListener("DOMContentLoaded",function(){
 const toggle=document.getElementById("menu-toggle"),nav=document.querySelector(".nav-links");
 if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("active");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰";});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("active");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰";}));}
 const top=document.getElementById("back-to-top");if(top){const update=()=>top.style.display=window.scrollY>300?"block":"none";window.addEventListener("scroll",update,{passive:true});update();top.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));}
 const sections=document.querySelectorAll("main section[id]"),items=document.querySelectorAll(".nav-links a");
 if("IntersectionObserver"in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)items.forEach(a=>{const active=a.getAttribute("href")==="#"+entry.target.id;a.classList.toggle("active",active);if(active)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});}),{rootMargin:"-28% 0px -62% 0px"});sections.forEach(s=>observer.observe(s));}
 if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&window.matchMedia("(hover: hover) and (pointer: fine)").matches){document.querySelectorAll(".project-card,.skill-card,.highlight-card,.certificate-card").forEach(card=>{card.addEventListener("pointermove",e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.setProperty("--pointer-x",((x+.5)*100)+"%");card.style.setProperty("--pointer-y",((y+.5)*100)+"%");card.style.transform="perspective(1000px) rotateX("+(-y*4)+"deg) rotateY("+(x*4)+"deg) translateY(-3px)";});card.addEventListener("pointerleave",()=>{card.style.transform="";card.style.removeProperty("--pointer-x");card.style.removeProperty("--pointer-y");});});}
 const revealTargets=document.querySelectorAll(".section-heading,.about-text,.about-highlights,.skill-card,.project-card,.timeline-content,.certificate-card,.contact-content,.feedback-form");
 if("IntersectionObserver"in window&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");revealObserver.unobserve(entry.target);}}),{threshold:.12});revealTargets.forEach(el=>{el.classList.add("scroll-reveal");revealObserver.observe(el);});}
 const form=document.getElementById("feedback-form");
 if(form)form.addEventListener("submit",async e=>{
  e.preventDefault();
  const note=document.getElementById("feedback-note");
  const button=form.querySelector('button[type="submit"]');
  if(!form.reportValidity())return;
  button.disabled=true;
  button.textContent="Sending...";
  note.textContent="Sending your feedback...";
  try{
   const response=await fetch(form.action,{method:"POST",body:new FormData(form),headers:{Accept:"application/json"}});
   if(response.ok){
    note.textContent="Thank you! Your feedback was sent successfully.";
    form.reset();
   }else{
    let data={};try{data=await response.json();}catch(_){}
    note.textContent=(data.errors&&data.errors.length)?data.errors.map(error=>error.message).join(" "):"Sorry, your feedback could not be sent. Please try again.";
   }
  }catch(error){
   note.textContent="A connection error occurred. Please check your internet connection and try again.";
  }finally{
   button.disabled=false;
   button.textContent="Send Feedback ↗";
  }
 });
});