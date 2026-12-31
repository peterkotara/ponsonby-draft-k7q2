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

// ---- click-to-open for every info card and photo (timber cards have their own richer panel) ----
(function(){
  const gm=document.createElement('div');gm.id='gm';gm.setAttribute('aria-hidden','true');
  gm.innerHTML='<div class="gm-bg"></div><div class="gm-shade"></div><button class="gm-x" aria-label="Close">&times;</button><div class="gm-card"><p class="kicker" id="gm-k"></p><h2 id="gm-h"></h2><div id="gm-b"></div></div><figure class="gm-ph"><img alt=""><figcaption></figcaption></figure>';
  document.body.appendChild(gm);
  const q=s=>gm.querySelector(s);
  function close(){gm.classList.remove('open','photo');gm.setAttribute('aria-hidden','true');document.body.style.overflow='';}
  function open(mode){const t=document.getElementById('tip');if(t)t.classList.remove('on');gm.classList.add('open');if(mode==='photo')gm.classList.add('photo');gm.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
  q('.gm-x').onclick=close;q('.gm-shade').onclick=close;gm.addEventListener('click',e=>{if(e.target===gm||e.target.classList.contains('gm-ph'))close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  const banner=document.querySelector('.banner');
  const bgimg=banner?banner.style.backgroundImage:'';
  document.querySelectorAll('.fact').forEach(f=>{
    f.style.cursor='pointer';f.setAttribute('tabindex','0');f.setAttribute('role','button');
    const go=()=>{const h=f.querySelector('h3');q('#gm-k').textContent=document.title.split(' — ')[0];q('#gm-h').textContent=h?h.textContent:'';
      const clone=f.cloneNode(true);const hh=clone.querySelector('h3');if(hh)hh.remove();clone.querySelectorAll('.yes,.no').forEach(x=>x.style.marginBottom='8px');
      q('#gm-b').innerHTML=clone.innerHTML;q('.gm-bg').style.backgroundImage=bgimg;open('card');};
    f.addEventListener('click',go);f.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}});
  });
  document.querySelectorAll('.zoom').forEach(z=>{
    const img=z.querySelector('img');if(!img)return;
    z.addEventListener('click',()=>{q('.gm-ph img').src=img.src;q('.gm-ph figcaption').textContent=z.dataset.tip||'';q('.gm-bg').style.backgroundImage='';open('photo');});
  });
})();
