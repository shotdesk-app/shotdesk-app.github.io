/* 홈페이지 한/영 토글 — 정적. 각 요소의 한글은 소스에 두고 data-en에 영문.
   방문 시 크레딧 소모 없음(정적 서빙). */
(function(){
  var KEY='shotdesk.site.lang';
  function cur(){try{return localStorage.getItem(KEY)==='en'?'en':'ko'}catch(e){return 'ko'}}
  function apply(lang){
    document.documentElement.lang=lang;
    document.querySelectorAll('[data-en]').forEach(function(el){
      if(el.getAttribute('data-ko')===null)el.setAttribute('data-ko',el.innerHTML);
      el.innerHTML = (lang==='en') ? el.getAttribute('data-en') : el.getAttribute('data-ko');
    });
    document.querySelectorAll('[data-en-alt]').forEach(function(el){
      if(el.getAttribute('data-ko-alt')===null)el.setAttribute('data-ko-alt',el.getAttribute('alt')||'');
      el.setAttribute('alt',(lang==='en')?el.getAttribute('data-en-alt'):el.getAttribute('data-ko-alt'));
    });
    document.querySelectorAll('.langtoggle').forEach(function(b){b.textContent=(lang==='en')?'한국어':'EN';});
    try{document.dispatchEvent(new CustomEvent('sitelang',{detail:lang}));}catch(e){}
  }
  function set(lang){try{localStorage.setItem(KEY,lang)}catch(e){}apply(lang);}
  window.__siteLang={cur:cur,set:set,toggle:function(){set(cur()==='en'?'ko':'en');}};
  function init(){
    document.querySelectorAll('.langtoggle').forEach(function(b){
      b.addEventListener('click',function(e){e.preventDefault();window.__siteLang.toggle();});
    });
    apply(cur());
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
