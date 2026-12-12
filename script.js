// Lightweight interactions — vanilla JavaScript, no heavy animation libraries.
const menuButton=document.querySelector('.menu-toggle');
const navLinks=document.querySelector('.nav-links');
if(menuButton&&navLinks){
 menuButton.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
 navLinks.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{navLinks.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));
 const current=document.body.dataset.current;
 navLinks.querySelectorAll('a[data-page]').forEach(link=>{if(link.dataset.page===current){link.classList.add('active');link.setAttribute('aria-current','page');}});
}
const revealTargets=document.querySelectorAll('.section-kicker,.section-title,.about-text,.skill-card,.project-card,.contact-overline,.contact-copy');
revealTargets.forEach(el=>el.classList.add('reveal'));
if('IntersectionObserver'in window){const observer=new IntersectionObserver((entries,obs)=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');obs.unobserve(entry.target);}});},{threshold:.12});revealTargets.forEach(el=>observer.observe(el));}else{revealTargets.forEach(el=>el.classList.add('visible'));}
const glow=document.querySelector('.cursor-glow');
if(glow&&window.matchMedia('(pointer:fine)').matches){window.addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';},{passive:true});}
const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
