(function(){
  var WA_NUM='905513560242';
  var CATS=[['urun','Ürünler'],['montaj','Montajlar'],['ic','İç Yapı ve Servis'],['tesis','Tesis']];
  var WA_SVG='<svg viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-1 1.2-.4.2-.7.1a8.2 8.2 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.6l.5-.6.3-.5a.6.6 0 0 0 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.5 13.5 0 0 0 5.2 4.6c.7.3 1.3.5 1.7.6a4.2 4.2 0 0 0 1.9.1 3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.3zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.7 17.8L0 24l6.4-1.7a11.8 11.8 0 0 0 5.6 1.4A11.8 11.8 0 0 0 20.4 3.6z"/></svg>';
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function $$(q,r){return [].slice.call((r||document).querySelectorAll(q));}
  var telHref='tel:+905513560242';

  // ---------- Mobil menü ----------
  var burger=document.querySelector('.burger'),nav=document.querySelector('nav.main'),header=document.querySelector('header.site');
  function placeNav(){if(nav&&header){var b=header.getBoundingClientRect().bottom;nav.style.top=b+'px';if(nav.classList.contains('open'))nav.style.maxHeight=(window.innerHeight-b)+'px';}}
  function closeNav(){nav.classList.remove('open');burger.classList.remove('open');burger.setAttribute('aria-expanded','false');nav.style.maxHeight='';}
  if(burger&&nav){
    burger.addEventListener('click',function(){
      var o=nav.classList.toggle('open');burger.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);
      if(o)placeNav();else nav.style.maxHeight='';
    });
    $$('a',nav).forEach(function(a){a.addEventListener('click',closeNav);});
    window.addEventListener('scroll',function(){if(nav.classList.contains('open'))placeNav();},{passive:true});
    window.addEventListener('resize',function(){if(window.innerWidth>900){closeNav();nav.style.top='';}});
  }

  // ---------- Aktif menü ----------
  var path=location.pathname.split('/').pop()||'index.html';
  if(path.indexOf('.')===-1)path+='.html';
  $$('nav.main a[data-page]').forEach(function(a){if(a.getAttribute('data-page')===path)a.classList.add('active');});

  // ---------- Kayarak görünme ----------
  var io='IntersectionObserver' in window?new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target);}});},{threshold:.1}):null;
  function initReveal(root){$$('.reveal:not(.show)',root).forEach(function(e){if(io)io.observe(e);else e.classList.add('show');});}
  initReveal(document);

  // ---------- Ürün galerisi ----------
  function initGalleries(root){
    $$('.p-gallery',root).forEach(function(g){
      var main=g.querySelector('.main img');
      $$('.thumbs button',g).forEach(function(b){
        b.addEventListener('click',function(){
          $$('.thumbs button',g).forEach(function(x){x.classList.remove('on');});
          b.classList.add('on');main.src=b.getAttribute('data-src');
        });
      });
      var m=g.querySelector('.main');
      m.addEventListener('click',function(){openLb([m],0,main.src);});
    });
  }

  // ---------- Lightbox ----------
  var lb=document.querySelector('.lb'),lbImg=lb&&lb.querySelector('img'),list=[],idx=0;
  function show(i){if(!list.length)return;idx=(i+list.length)%list.length;var el=list[idx];lbImg.src=el.getAttribute('href')||el.querySelector('img').src;}
  function openLb(l,i,src){list=l;idx=i;if(src)lbImg.src=src;else show(i);lb.classList.add('open');document.body.style.overflow='hidden';}
  function closeLb(){lb.classList.remove('open');document.body.style.overflow='';}
  if(lb){
    document.addEventListener('click',function(e){
      var a=e.target.closest('[data-lb]');
      if(a){e.preventDefault();var l=$$('[data-lb]').filter(function(x){return x.offsetParent!==null;});openLb(l,l.indexOf(a));}
    });
    lb.querySelector('.x').addEventListener('click',closeLb);
    lb.querySelector('.prev').addEventListener('click',function(){show(idx-1);});
    lb.querySelector('.next').addEventListener('click',function(){show(idx+1);});
    lb.addEventListener('click',function(e){if(e.target===lb)closeLb();});
    document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1);});
  }

  // ---------- Galeri filtresi ----------
  function initFilter(){
    var fb=$$('.filter button');
    fb.forEach(function(b){b.addEventListener('click',function(){
      fb.forEach(function(x){x.classList.remove('on');});b.classList.add('on');
      var f=b.getAttribute('data-f');
      $$('.gallery a').forEach(function(a){a.style.display=(f==='all'||a.getAttribute('data-cat')===f)?'':'none';});
    });});
  }

  initGalleries(document);initFilter();

  // ---------- Admin panelinden gelen veriler ----------
  function gcls(n){return n>=4?'g4':n===3?'g3':n===2?'g2 narrow2':'g1 narrow1';}
  function tags(t){return (t||[]).map(function(x){return '<span>'+esc(x)+'</span>';}).join('');}
  function img0(p){return (p.gorseller&&p.gorseller[0])||'img/logo-yuvarlak.png';}

  function renderHome(P){
    var el=document.getElementById('r-home-urunler');if(!el)return;
    P=P.slice(0,4);
    el.innerHTML='<div class="grid '+gcls(P.length)+'">'+P.map(function(p){
      return '<a class="p-card reveal" href="urunler.html#'+esc(p.id)+'"><div class="p-img"><img src="'+esc(img0(p))+'" alt="'+esc(p.ad)+'" loading="lazy" width="900" height="900"></div><div class="p-body"><h3>'+esc(p.ad)+'</h3><p>'+esc(p.kisa)+'</p><div class="tags">'+tags(p.etiketler)+'</div></div></a>';
    }).join('')+'</div>';
    initReveal(el);
  }
  function renderProducts(P){
    var el=document.getElementById('r-urunler');if(!el)return;
    el.innerHTML=P.map(function(p,i){
      var g=(p.gorseller&&p.gorseller.length)?p.gorseller:['img/logo-yuvarlak.png'];
      var th=g.length>1?'<div class="thumbs">'+g.map(function(f,j){return '<button class="'+(j?'':'on')+'" data-src="'+esc(f)+'" aria-label="Görsel '+(j+1)+'"><img src="'+esc(f)+'" alt="'+esc(p.ad)+'" loading="lazy"></button>';}).join('')+'</div>':'';
      var sp=(p.ozellikler||[]).map(function(r){return '<div><span>'+esc(r[0])+'</span><span>'+esc(r[1])+'</span></div>';}).join('');
      var wa='https://wa.me/'+WA_NUM+'?text='+encodeURIComponent(p.ad+' hakkında bilgi almak istiyorum.');
      return '<div class="product '+(i%2?'rev':'')+'" id="'+esc(p.id)+'"><div class="p-gallery reveal"><div class="main"><img src="'+esc(g[0])+'" alt="'+esc(p.ad)+'" width="900" height="900"></div>'+th+'</div>'+
        '<div class="p-info reveal"><span class="eyebrow">'+esc(p.seri)+'</span><h2>'+esc(p.ad)+'</h2><p>'+esc(p.aciklama)+'</p>'+(sp?'<div class="spec">'+sp+'</div>':'')+
        '<div class="btns"><a class="btn btn-wa" href="'+esc(wa)+'" target="_blank" rel="noopener">'+WA_SVG+'Bilgi Al</a><a class="btn btn-navy" href="'+esc(telHref)+'">Hemen Ara</a></div></div></div>';
    }).join('');
    initGalleries(el);initReveal(el);
    if(location.hash){var t=document.getElementById(location.hash.slice(1));if(t)setTimeout(function(){t.scrollIntoView();},50);}
  }
  var PIN='<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.3 7 13 7 13s7-7.7 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5z"/></svg>';
  function renderRefs(R){
    var html=function(L){return L.map(function(r){return '<div class="r-card reveal"><a class="r-img" href="'+esc(r.img)+'" data-lb><img src="'+esc(r.img)+'" alt="'+esc(r.baslik)+'" loading="lazy" width="900" height="900"><span class="r-tag">'+esc(r.hizmet)+'</span></a><div class="r-body"><h3>'+esc(r.baslik)+'</h3><div class="r-loc">'+PIN+esc(r.konum)+'</div><p>'+esc(r.aciklama)+'</p></div></div>';}).join('');};
    var h=document.getElementById('r-home-ref'),a=document.getElementById('r-ref');
    if(h){if(!R.length){h.closest('section').style.display='none';}else{h.innerHTML=html(R.slice(0,4));initReveal(h);}}
    if(a){a.innerHTML=R.length?html(R):'<p style="text-align:center;color:var(--muted)">Referanslarımız yakında burada olacak.</p>';initReveal(a);}
  }
  function renderGallery(G){
    var el=document.getElementById('r-galeri'),fl=document.getElementById('r-filtre');if(!el)return;
    el.innerHTML=G.map(function(g){return '<a href="'+esc(g.img)+'" data-lb data-cat="'+esc(g.kategori)+'" class="reveal"><img src="'+esc(g.img)+'" alt="'+esc(g.baslik)+'" loading="lazy" width="900" height="900"></a>';}).join('');
    if(fl){var used={};G.forEach(function(g){used[g.kategori]=1;});
      fl.innerHTML='<button class="on" data-f="all">Tümü</button>'+CATS.filter(function(c){return used[c[0]];}).map(function(c){return '<button data-f="'+c[0]+'">'+c[1]+'</button>';}).join('');
      initFilter();}
    initReveal(el);
  }
  function setText(a,val){var n=[].slice.call(a.childNodes).reverse().filter(function(x){return x.nodeType===3&&x.textContent.trim();})[0];if(n)n.textContent=val;}
  function applyContact(c){
    if(!c)return;
    if(c.whatsapp)WA_NUM=String(c.whatsapp).replace(/\D/g,'');
    var digits=String(c.telefon||'').replace(/\D/g,'').replace(/^0+/,'').replace(/^90/,'');
    if(digits)telHref='tel:+90'+digits;
    $$('a[href^="tel:"]').forEach(function(a){a.href=telHref;if(/\d/.test(a.textContent))setText(a,c.telefon);});
    $$('a[href*="wa.me/"]').forEach(function(a){a.href=a.getAttribute('href').replace(/wa\.me\/\d+/,'wa.me/'+WA_NUM);if(a.getAttribute('data-t')==='whatsapp')setText(a,c.telefon);});
    if(c.eposta)$$('a[href^="mailto:"]').forEach(function(a){a.href='mailto:'+c.eposta;if(a.textContent.indexOf('@')>-1&&a.textContent.trim().charAt(0)!=='@')setText(a,c.eposta);});
    if(c.instagram){var ig=String(c.instagram).replace(/^@/,'');$$('a[href*="instagram.com/"]').forEach(function(a){a.href='https://www.instagram.com/'+ig+'/';if(a.textContent.trim().charAt(0)==='@')setText(a,'@'+ig);});}
    $$('[data-t="adres"]').forEach(function(e){e.textContent=c.adres||'';});
    var m=document.getElementById('r-harita');if(m&&c.harita)m.src='https://maps.google.com/maps?q='+encodeURIComponent(c.harita)+'&z=12&output=embed';
  }
  if(window.fetch){
    fetch('data/site.json?v='+Date.now(),{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(d){
      applyContact(d.iletisim);
      if(d.urunler&&d.urunler.length){renderHome(d.urunler);renderProducts(d.urunler);}
      if(d.galeri&&d.galeri.length)renderGallery(d.galeri);
      if(Array.isArray(d.referanslar))renderRefs(d.referanslar);
    }).catch(function(){});
  }

  // ---------- İletişim formu -> WhatsApp ----------
  var form=document.getElementById('teklifForm');
  if(form){form.addEventListener('submit',function(e){
    e.preventDefault();
    var d=new FormData(form);
    var msg='Merhaba Konyalı Enerji,\n\nAd Soyad: '+d.get('ad')+'\nTelefon: '+d.get('tel')+'\nİlçe/Konum: '+(d.get('konum')||'-')+'\nKonu: '+d.get('konu')+'\n\n'+(d.get('mesaj')||'');
    var url='https://wa.me/'+WA_NUM+'?text='+encodeURIComponent(msg);
    var w=window.open(url,'_blank');if(!w)location.href=url;
  });}

  var y=document.getElementById('yil');if(y)y.textContent=new Date().getFullYear();
  $$('video[autoplay]').forEach(function(v){v.muted=true;var p=v.play();if(p&&p.catch)p.catch(function(){});});
})();
