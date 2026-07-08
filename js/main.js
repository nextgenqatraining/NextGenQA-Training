// NextGen QA - main.js

document.addEventListener("DOMContentLoaded",()=>{

  // Navbar scroll effect
  const navbar=document.querySelector(".navbar-custom");
  const onScroll=()=>{
    if(!navbar) return;
    navbar.classList.toggle("scrolled",window.scrollY>20);
  };
  onScroll();
  window.addEventListener("scroll",onScroll);

  // Reveal animations
  const observer=new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },{threshold:0.15});

  document.querySelectorAll(".fade-up,.fade-left,.fade-right,.zoom-in")
    .forEach(el=>observer.observe(el));

  // Smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach(link=>{
    link.addEventListener("click",e=>{
      const id=link.getAttribute("href");
      if(id==="#"||!id) return;
      const target=document.querySelector(id);
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:"smooth",block:"start"});
      }
    });
  });

});
