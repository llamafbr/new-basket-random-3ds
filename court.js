(() => {
  const opening = document.querySelector('.court-opening');
  const pin = opening.querySelector('.opening-pin');
  const film = opening.querySelector('video');
  const copy = opening.querySelector('.opening-copy');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let pending = false;
  function paint() {
    pending = false;
    const distance = Math.max(1, opening.offsetHeight - pin.offsetHeight);
    const progress = reduced.matches ? 0 : Math.min(1, Math.max(0, (60-opening.getBoundingClientRect().top)/distance));
    pin.style.setProperty('--p', progress);
    pin.style.setProperty('--copy', Math.max(0, 1-progress*5));
    copy.inert = progress >= .2;
    if (!reduced.matches && !film.hasAttribute('src')) film.src = 'media/intro.mp4';
    if (Number.isFinite(film.duration)) {
      const time = progress * (film.duration-.04);
      if (Math.abs(film.currentTime-time) > .023) film.currentTime = time;
    }
  }
  function schedule() {
    if (!pending) {pending = true; requestAnimationFrame(paint);}
  }
  for(const event of ['scroll','resize','pageshow']) addEventListener(event,schedule,{passive:true});
  film.addEventListener('loadedmetadata',schedule);
  reduced.addEventListener('change',schedule);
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
