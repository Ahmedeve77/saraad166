// Reveal animation: stagger elements
document.addEventListener('DOMContentLoaded', ()=>{
  const appearEls = Array.from(document.querySelectorAll('.appear'));
  appearEls.forEach((el,i)=>{ setTimeout(()=> el.classList.add('show'), 120 + i*120) });

  // small interactive pulse on focus for accessibility
  document.querySelectorAll('.card').forEach(card=>{
    card.addEventListener('mouseenter', ()=> card.classList.add('hover'))
    card.addEventListener('mouseleave', ()=> card.classList.remove('hover'))
  })

  // primary button action placeholder
  document.querySelectorAll('.primary').forEach(b=> b.addEventListener('click', ()=>{
    window.alert('شكراً! راح نتواصل وياك قريباً.');
  }))

  // secondary opens a small modal (simple)
  document.querySelectorAll('.secondary').forEach(b=> b.addEventListener('click', ()=>{
    const q = prompt('أكتب سؤالك، ونرد عليك بأقرب وقت:');
    if(q) window.alert('تم استلام سؤالك: ' + q);
  }))

})
