// cursor tooltip: anything with data-tip explains itself as the cursor passes
const tip = document.getElementById('tip');
document.addEventListener('mousemove', e => {
  const t = e.target.closest('[data-tip]');
  if (t) { tip.textContent = t.dataset.tip; tip.classList.add('on'); tip.style.left = e.clientX + 'px'; tip.style.top = e.clientY + 'px'; }
  else tip.classList.remove('on');
});
// photos lean slightly toward the cursor
document.querySelectorAll('.zoom').forEach(z => {
  z.addEventListener('mousemove', e => {
    const r = z.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    z.firstElementChild.style.transform = `scale(1.14) rotate(${x * 2}deg) translate(${x * 10}px,${y * 8}px)`;
  });
  z.addEventListener('mouseleave', () => { z.firstElementChild.style.transform = ''; });
});
// reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));
