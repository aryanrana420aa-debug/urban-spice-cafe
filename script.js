const header=document.getElementById("header");
window.addEventListener("scroll",()=>header.classList.toggle("scrolled",window.scrollY>60));

const toggle=document.querySelector(".nav-toggle"),nav=document.querySelector(".nav-menu");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",open)});
document.querySelectorAll(".nav-menu a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

document.querySelectorAll(".tab").forEach(tab=>tab.addEventListener("click",()=>{
  document.querySelectorAll(".tab").forEach(t=>t.classList.remove("active"));tab.classList.add("active");
  const filter=tab.dataset.filter;
  document.querySelectorAll(".food-card").forEach(card=>card.classList.toggle("hide",filter!=="all"&&card.dataset.cat!==filter));
}));

const dateInput=document.getElementById("date");
const today=new Date(); dateInput.min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().split("T")[0];

document.getElementById("enquiryForm").addEventListener("submit",e=>{
  e.preventDefault();
  const name=document.getElementById("name").value.trim(),phone=document.getElementById("phone").value.trim();
  const date=document.getElementById("date").value,time=document.getElementById("time").value;
  const guests=document.getElementById("guests").value,message=document.getElementById("message").value.trim();
  const text=`Hi Urban Spice Café!%0A%0AI'd like to make an enquiry.%0A%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0ADate: ${encodeURIComponent(date)}%0ATime: ${encodeURIComponent(time)}%0AGuests: ${encodeURIComponent(guests)}%0AMessage: ${encodeURIComponent(message||"No special request")}`;
  window.open(`https://wa.me/919876543210?text=${text}`,"_blank");
});

const lightbox=document.getElementById("lightbox"),lightboxImg=document.getElementById("lightboxImg");
document.querySelectorAll(".gallery-item").forEach(item=>item.addEventListener("click",()=>{
  lightboxImg.src=item.dataset.full;lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false");
}));
function closeLightbox(){lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");lightboxImg.src=""}
document.querySelector(".lightbox-close").addEventListener("click",closeLightbox);
lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLightbox()});
document.getElementById("year").textContent=new Date().getFullYear();
