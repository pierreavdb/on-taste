// Sizes each listening demo's frame to its content and keeps the demo in light mode,
// to match the site. The demos are served from this site, so their documents are readable here.
(function(){
  function fit(f){
    try{
      var d=f.contentDocument;
      if(!d||!d.body||d.URL==="about:blank") return;
      d.documentElement.dataset.theme="light";
      f.style.setProperty("--h",Math.ceil(d.documentElement.getBoundingClientRect().height)+"px");
    }catch(e){}
  }
  function watch(f){
    fit(f);
    try{
      if(f._ro) f._ro.disconnect();
      f._ro=new ResizeObserver(function(){fit(f)});
      f._ro.observe(f.contentDocument.body);
    }catch(e){}
  }
  document.querySelectorAll("iframe.demo-frame").forEach(function(f){
    f.addEventListener("load",function(){watch(f)});
    if(f.contentDocument&&f.contentDocument.readyState==="complete") watch(f);
  });
  window.addEventListener("resize",function(){
    document.querySelectorAll("iframe.demo-frame").forEach(fit);
  });
})();
