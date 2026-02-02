(function(){
  if(window.__woprBranding) return;
  window.__woprBranding=true;

  function injectFooter(){
    if(document.getElementById('wopr-footer')) return;
    var f=document.createElement('div');
    f.id='wopr-footer';
    f.innerHTML='<span>WOPR Systems\u2122 \u00A9 2026</span>'+
      ' <span style="margin:0 8px;color:#004411">|</span> '+
      '<span>In association with and providing funding for <a href="https://wopr.foundation" target="_blank" rel="noopener">The WOPR Foundation\u2122</a></span>';
    document.body.appendChild(f);
  }

  function updateTitle(){
    var h=document.title;
    if(h){
      var cleaned=h.replace(/\s*[-|]\s*(Mastodon|GoToSocial|Lemmy|PeerTube|Element)\s*/gi,'').trim();
      if(cleaned && cleaned.indexOf('WOPR Systems')===-1){
        document.title=cleaned+' | WOPR Systems';
      }
    }
  }

  function init(){
    updateTitle();
    injectFooter();
  }

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',init);
  } else {
    init();
  }

  var _t;
  var obs=new MutationObserver(function(){
    clearTimeout(_t);
    _t=setTimeout(function(){
      updateTitle();
      if(!document.getElementById('wopr-footer')) injectFooter();
    },200);
  });
  obs.observe(document.body||document.documentElement,{childList:true,subtree:true});
})();
