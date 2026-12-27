document.addEventListener('DOMContentLoaded',()=>{
  const links = Array.from(document.querySelectorAll('a[href^="http"]'));
  for (const link of links) {
    if (link.target === '_blank') {
      link.rel = 'noopener';
    }
  }
});
