// created by Vlad Belikov
(function(){
  const links=document.querySelectorAll('.nav-link');
  // Highlight active link if navigating via different filenames
  const current=location.pathname.split('/').pop();
  links.forEach(a=>{
    const href=a.getAttribute('href');
    if(href===current){a.classList.add('active');}
  });
})();


