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
