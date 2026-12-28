/* Scroll performance helpers.
   - Adds `is-scrolling` to <html> while the user scrolls (passive
     listener + rAF throttle) so CSS can drop backdrop-blur and
     pause decorative animations until scrolling settles.
   - IntersectionObserver toggles `perf-offscreen` on heavy
     sections/cards so their infinite animations pause offscreen.
   Canvas render loops read `isScrolling()` / their own IO. */
let scrolling=false;
export const isScrolling=()=>scrolling;

const PERF_SELECTOR='.lobby-hero,.city-stage,.portal-panel,.lobby-card,.portal-gate,.flip,.school-card';

export function initScrollPerf(){
  if(typeof window==='undefined'||window.__warshtyScrollPerf)return;
  window.__warshtyScrollPerf=true;
  const root=document.documentElement;
  let ticking=false,timer=0;
  const settle=()=>{scrolling=false;root.classList.remove('is-scrolling')};
  const onScroll=()=>{
    if(!scrolling){scrolling=true;root.classList.add('is-scrolling')}
    clearTimeout(timer);timer=setTimeout(settle,140);
    ticking=false;
  };
  addEventListener('scroll',()=>{
    if(!ticking){ticking=true;requestAnimationFrame(onScroll)}
  },{passive:true});
  addEventListener('touchmove',()=>{
    if(!scrolling){scrolling=true;root.classList.add('is-scrolling')}
    clearTimeout(timer);timer=setTimeout(settle,140);
  },{passive:true});

  if(!('IntersectionObserver'in window))return;
  const io=new IntersectionObserver(entries=>{
    for(const e of entries)e.target.classList.toggle('perf-offscreen',!e.isIntersecting);
  },{rootMargin:'240px 0px',threshold:0});
  const seen=new WeakSet();
  const scan=()=>{
    document.querySelectorAll(PERF_SELECTOR).forEach(el=>{
      if(!seen.has(el)){seen.add(el);io.observe(el)}
    });
  };
  scan();
  /* Views/cards mount later (role panels, workshop switch): rescan
     debounced on DOM changes, cheap because of the WeakSet. */
  let scanTimer=0;
  new MutationObserver(()=>{
    clearTimeout(scanTimer);scanTimer=setTimeout(scan,300);
  }).observe(document.body,{childList:true,subtree:true});
}
