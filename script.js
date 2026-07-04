document.getElementById('yr').textContent=new Date().getFullYear();
  var hd=document.getElementById('top');
  window.addEventListener('scroll',function(){hd.classList.toggle('scrolled',window.scrollY>30)});
  document.getElementById('burger').addEventListener('click',function(){
    var open=document.querySelector('.nav-links.open');
    var nl=document.querySelector('.nav-links');
    if(!nl)return;
    if(nl.style.display==='flex'){nl.style.display='';}
    else{nl.style.display='flex';nl.style.position='absolute';nl.style.top='66px';nl.style.right='4%';nl.style.flexDirection='column';nl.style.background='#131316';nl.style.padding='18px 22px';nl.style.borderRadius='14px';nl.style.border='1px solid rgba(255,255,255,.08)';nl.style.gap='16px';}
  });
  document.querySelectorAll('.nav-links a').forEach(function(a){a.addEventListener('click',function(){var nl=document.querySelector('.nav-links');if(window.innerWidth<=860){nl.style.display='';}})});

/* ---- Gallery lightbox ---- */
(function(){
  var items = Array.prototype.slice.call(document.querySelectorAll('.gitem'));
  if(!items.length) return;
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbCap = document.getElementById('lbCap');
  var lbCount = document.getElementById('lbCount');
  var idx = 0;
  var lastFocus = null;

  function show(i){
    idx = (i + items.length) % items.length;
    var el = items[idx];
    var img = el.querySelector('img');
    lbImg.src = el.getAttribute('data-full') || img.src;
    lbImg.alt = img ? img.alt : '';
    lbCap.innerHTML = el.getAttribute('data-cap') || '';
    lbCount.textContent = (idx+1) + ' / ' + items.length;
  }
  function open(i){
    lastFocus = document.activeElement;
    show(i);
    lb.classList.add('open');
    lb.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    document.getElementById('lbClose').focus();
  }
  function close(){
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    if(lastFocus) lastFocus.focus();
  }
  function next(){ show(idx+1); }
  function prev(){ show(idx-1); }

  items.forEach(function(el,i){ el.addEventListener('click', function(){ open(i); }); });
  document.getElementById('lbClose').addEventListener('click', close);
  document.getElementById('lbNext').addEventListener('click', next);
  document.getElementById('lbPrev').addEventListener('click', prev);
  lb.addEventListener('click', function(e){ if(e.target === lb) close(); });

  document.addEventListener('keydown', function(e){
    if(!lb.classList.contains('open')) return;
    if(e.key === 'Escape') close();
    else if(e.key === 'ArrowRight') next();
    else if(e.key === 'ArrowLeft') prev();
  });

  // Swipe support (mobile)
  var sx = 0, sy = 0;
  lb.addEventListener('touchstart', function(e){ var t=e.changedTouches[0]; sx=t.clientX; sy=t.clientY; }, {passive:true});
  lb.addEventListener('touchend', function(e){
    var t=e.changedTouches[0];
    var dx=t.clientX - sx, dy=t.clientY - sy;
    if(Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)){ if(dx < 0) next(); else prev(); }
    else if(dy > 70 && Math.abs(dy) > Math.abs(dx)){ close(); }
  }, {passive:true});
})();
