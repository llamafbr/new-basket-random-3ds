(() => {
  const opening=document.querySelector('.court-opening'),story=document.querySelector('.mode-story');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const sections=[opening,story];
  const paths=['media/apertura.mp4','media/modos.mp4'];
  const articles=[...story.querySelectorAll('article')];
  let pending=false;
  function paint(){
    pending=false;
    sections.forEach((section,index)=>{
      const video=section.querySelector('video'), pin=section.firstElementChild;
      const active=!reduced.matches && Number.isFinite(video.duration) && !video.error;
      section.classList.toggle('is-live',!reduced.matches && !video.error && !!video.canPlayType('video/mp4'));
      const top=parseFloat(getComputedStyle(pin).top)||0;
      const p=active?Math.min(1,Math.max(0,(top-section.getBoundingClientRect().top)/Math.max(1,section.offsetHeight-pin.offsetHeight))):0;
      const time=active?p*Math.max(0,video.duration-.041):0;
      if(active && !video.seeking && Math.abs(video.currentTime-time)>.022)video.currentTime=time;
      if(index===0){
        pin.style.setProperty('--copy',String(Math.max(0,1-p*5)));
        pin.querySelector('.opening-copy').inert=p>=.2;
      }else{
        const frame=time*25,current=frame<54?0:frame<102?1:2;
        articles.forEach((article,i)=>article.hidden=section.classList.contains('is-live')&&i!==current);
      }
    });
  }
  function schedule(){if(!pending){pending=true;requestAnimationFrame(paint)}}
  const near=new Set();
  function load(section){
    const video=section.querySelector('video');
    if(!reduced.matches && !video.hasAttribute('src')){
      video.preload='auto';video.src=paths[sections.indexOf(section)];video.load();
    }
  }
  sections.forEach(section=>{
    const v=section.querySelector('video');
    for(const event of ['loadedmetadata','seeked','error'])v.addEventListener(event,schedule);
  });
  if('IntersectionObserver' in window){
    const watcher=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){near.add(entry.target);load(entry.target)}else near.delete(entry.target);
    }),{rootMargin:'60% 0px'});
    sections.forEach(section=>watcher.observe(section));
  }else sections.forEach(section=>{near.add(section);load(section)});
  reduced.addEventListener('change',()=>{near.forEach(load);schedule()});
  for(const event of ['scroll','resize','pageshow'])addEventListener(event,schedule,{passive:true});
  schedule();
  const picks = document.querySelector('.mode-picks');
  const cards = [...document.querySelectorAll('.mode-card')];
  function select(index) {
    cards.forEach((card,i) => {
      card.hidden = i !== index;
      picks.children[i].setAttribute('aria-pressed',String(i===index));
    });
  }
  cards.forEach((card,i) => {
    const button = document.createElement('button');
    button.textContent = card.querySelector('h3').textContent;
    button.onclick = () => select(i);
    picks.append(button);
  });
  select(0);
  const clip = document.querySelector('.real-shot');
  function loadClip(){clip.src = clip.dataset.src;}
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){loadClip();observer.disconnect();}
    },{rootMargin:'300px'});
    observer.observe(clip);
  } else loadClip();
})();
