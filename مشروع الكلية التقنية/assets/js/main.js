document.addEventListener('DOMContentLoaded',function(){
  const toggle=document.getElementById('menu-toggle');
  const nav=document.getElementById('nav-list');
  if(toggle){toggle.addEventListener('click',()=>nav.classList.toggle('show'));}
});
