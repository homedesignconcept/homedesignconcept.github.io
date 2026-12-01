(function(){
  var top=document.querySelector('.top'), burger=document.querySelector('.burger');
  function onScroll(){ if(!document.body.classList.contains('legal-page')) top.classList.toggle('scrolled', window.scrollY>10); }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  if(burger){
    burger.addEventListener('click',function(){var o=top.classList.toggle('open');burger.setAttribute('aria-expanded',o);});
    document.querySelectorAll('.menu a').forEach(function(a){a.addEventListener('click',function(){top.classList.remove('open');burger.setAttribute('aria-expanded',false);});});
  }

  // apparition au défilement
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el,i){el.style.transitionDelay=(i%4)*80+'ms';io.observe(el);});
  } else { els.forEach(function(el){el.classList.add('in');}); }

  // filtres galerie
  var figs=[].slice.call(document.querySelectorAll('.gallery figure'));
  document.querySelectorAll('.filters button').forEach(function(b){
    b.addEventListener('click',function(){
      document.querySelectorAll('.filters button').forEach(function(x){x.classList.remove('on');});
      b.classList.add('on'); var f=b.dataset.f;
      figs.forEach(function(fg){fg.classList.toggle('hide', f!=='all' && fg.dataset.c!==f);});
    });
  });

  // visionneuse
  var lb=document.querySelector('.lightbox'); if(!lb) return;
  var img=lb.querySelector('img'), cap=lb.querySelector('.lb-c'), cur=0;
  function vis(){return figs.filter(function(f){return !f.classList.contains('hide');});}
  function show(i){var v=vis(); cur=(i+v.length)%v.length; var f=v[cur]; img.src=f.querySelector('img').src; img.alt=f.querySelector('img').alt; cap.textContent=f.querySelector('figcaption').textContent;}
  figs.forEach(function(f){f.addEventListener('click',function(){show(vis().indexOf(f)); lb.hidden=false; document.body.style.overflow='hidden';});});
  function close(){lb.hidden=true; document.body.style.overflow='';}
  lb.querySelector('.lb-x').onclick=close;
  lb.querySelector('.lb-p').onclick=function(e){e.stopPropagation();show(cur-1);};
  lb.querySelector('.lb-n').onclick=function(e){e.stopPropagation();show(cur+1);};
  lb.addEventListener('click',function(e){if(e.target===lb) close();});
  document.addEventListener('keydown',function(e){if(lb.hidden) return; if(e.key==='Escape') close(); if(e.key==='ArrowLeft') show(cur-1); if(e.key==='ArrowRight') show(cur+1);});
})();

// diaporama des photos de l'accueil
(function(){
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.slides').forEach(function(s,k){
    var imgs=s.querySelectorAll('img'); if(imgs.length<2) return; var i=0;
    setTimeout(function(){ setInterval(function(){ imgs[i].classList.remove('on'); i=(i+1)%imgs.length; imgs[i].classList.add('on'); },5000); }, k*2500);
  });
})();
