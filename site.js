const $ = id => document.getElementById(id);
const paths = {
  plan:'M3 3H21V21H3ZM11 3V10H3M11 10H15M21 10H19M11 21V16',
  grid:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',
  play:'M6 4L19 12L6 20Z',
  expand:'M9 3H3V9M15 3H21V9M3 15V21H9M21 15V21H15',
  next:'M3 12H21M14 5L21 12L14 19',prev:'M21 12H3M10 5L3 12L10 19',
  close:'M5 5L19 19M19 5L5 19',up:'M12 21V3M5 10L12 3L19 10',
  layers:'M2 7L12 2L22 7L12 12ZM2 12L12 17L22 12M2 17L12 22L22 17',
  download:'M12 2V16M6 10L12 16L18 10M3 16V21H21V16',
  cube:'M12 2L21 7V17L12 22L3 17V7ZM3 7L12 12L21 7M12 12V22',
  open:'M5 19L19 5M6 5H19V18', zoom:'M16 16L22 22M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10M6 10H14M10 6V14'
};
const icon = name => `<svg viewBox="0 0 24 24" fill="${name==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)));
const btn=(act,label,ico,cls='')=>`<button class="${cls}" data-action="${act}" aria-label="${label}">${icon(ico)}${label}</button>`;
const link=(path,label,download=false)=>`<a href="media/${path}" ${download?'download':'target="_blank" rel="noopener"'} aria-label="${label}">${icon(download?'download':'open')}${label}</a>`;
const src=(item,thumb=false)=>'media/'+item.path+(thumb?'.small':'')+'.webp';
const pad=n=>String(n).padStart(2,'0');
const dialog=$('overlay'), pane=$('body'),strip=$('strip');
const ids=Object.keys(rooms);
const featured=ids.flatMap(id=>rooms[id].model);
const plans=ids.flatMap(id=>rooms[id].plans);
const allStudies=studies.flatMap(s=>s.views);
const drawings=plans.concat(studies.flatMap(s=>s.plans||[]));
const records={...rooms,...Object.fromEntries(studies.map(x=>[x.id,x]))};
let key='',room,index=0,mode='',lastFocus,collection=[],slide=0,origin='',scroll=0,filter='all';
$('rooms').innerHTML=ids.map(k=>`<a href="#${k}">${rooms[k].name}</a>`).join('');
function tiles(arr,source=arr){
  return arr.map(v=>`<button class="tile" data-image="${source.indexOf(v)}"><img loading="lazy" src="${src(v,true)}" alt="">${v.title}</button>`).join('');
}
function drawingRow(d){
  return `<button class="line" data-plan="${drawings.indexOf(d)}"><span>${d[0]}</span><p>${d[2]||''}</p>${icon('open')}</button>`;
}
function loadRoom(){
  const id=location.hash.slice(1);
  key=ids.includes(id)?id:ids[0];
  room=rooms[key];
  if(dialog.open)closeModal();
  document.title=room.name+' · Moncado';
  for(const a of $('rooms').children){
    if(a.hash==='#'+key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  }
  const nav=$('rooms'), tab=nav.querySelector('[aria-current]');
  nav.scrollLeft+=tab.getBoundingClientRect().left-nav.getBoundingClientRect().left-(nav.clientWidth-tab.offsetWidth)/2;
  $('palette').textContent=room.palette;
  $('walkthrough').hidden=!room.duration;
  $('duration').textContent=room.duration||'';
  $('interactive').innerHTML=room.tour?icon('cube')+'Explore in 3D':icon('plan')+(room.planLabel||'Floor plan');
  $('interactive').dataset.action=room.tour?'tour':'floor';
  $('interactive').className='pill '+(room.duration?'glass':'light');
  strip.innerHTML=room.views.map((v,i)=>`<button class="thumb" data-idx="${i}"><img src="${src(v,true)}" alt="">${v.title}</button>`).join('');
  $('about').innerHTML=`<div><div class="eyebrow">Design notes</div><h2>${room.heading}</h2><dl>${room.specs.map(([label,val])=>`<div><dt>${label}</dt><dd>${val}</dd></div>`).join('')}</dl></div><div><p>${room.text}</p><p>${room.detail}</p>${room.note?`<p class="note">${room.note}</p>`:''}</div>`;
  $('model').innerHTML=tiles(room.model);
  $('drawings').innerHTML=room.plans.map(drawingRow).join('');
  $('blend').hidden=room.blend===false;
  $('blend').href='media/'+key+'/'+key+'.blend';
  setView(0,false);
  window.scrollTo(0,0);
}
function setView(i,animate=true){
  const n=room.views.length;
  index=(i+n)%n;
  const v=room.views[index], image=$('photo');
  $('hero').dataset.room=key;
  image.style.objectPosition='50% '+v.y+'%';
  image.alt=v.title+' · '+room.name;
  image.src=src(v);
  $('count').innerHTML=pad(index+1)+'<span>/</span>'+pad(n);
  $('title').textContent=index?v.title:room.name;
  [...strip.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===index));
  let target=strip.children[index];
  strip.scrollTo({left:target.offsetLeft-strip.offsetLeft-(strip.clientWidth-target.clientWidth)/2,behavior:animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches?'smooth':'instant'});
}
window.addEventListener('hashchange',loadRoom);
$('rooms').addEventListener('click',e=>{if(e.target.hash==='#'+key){setView(0);window.scrollTo(0,0)}});
$('back').onclick=e=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})};
function show(kind,title,html,tools='',back=false,viewer=false){
  if(!dialog.open)lastFocus=document.activeElement;
  mode=kind;
  dialog.className=viewer?'viewer':'';
  $('heading').textContent=title;
  $('return').hidden=!back;
  $('tools').innerHTML=tools;
  pane.innerHTML=html;
  pane.scrollTop=0;
  if(!dialog.open)dialog.showModal();
  dialog.querySelector('[data-action=close]').focus({preventScroll:true});
}
function closeModal(){
  dialog.close();
  pane.replaceChildren();
  mode=origin='';
  lastFocus?.focus({preventScroll:true});
}
dialog.addEventListener('cancel',e=>{e.preventDefault();goBack()});
function goBack(){
  const previous=origin;
  origin='';
  if(previous==='gallery')gallery(filter);
  else if(previous==='plans')showPlans();
  else if(previous==='archive')archive();
  else return closeModal();
  pane.scrollTop=scroll;
}
function remember(){
  if(['gallery','archive','plans'].includes(mode)){origin=mode;scroll=pane.scrollTop}
}
function gallery(id='all'){
  filter=id;
  collection=id==='all'?featured:rooms[id].model;
  const filters=[['all','All rooms'],...ids.map(k=>[k,rooms[k].name])];
  show('gallery','Gallery',`<div class="pad"><div class="filters">${filters.map(([k,n])=>`<button data-filter="${k}" aria-pressed="${k===id}">${n}</button>`).join('')}</div><div class="grid">${tiles(collection)}</div></div>`,btn('archive','Design studies','layers'));
}
function showPlans(){
  show('plans','Plans & drawings','<div class="pad">'+ids.map(id=>`<section class="study"><h3>${rooms[id].name}</h3>${rooms[id].plans.map(drawingRow).join('')}</section>`).join('')+'</div>',btn('archive','Design studies','layers'));
}
function archive(){
  origin='';
  collection=allStudies;
  show('archive','Design studies',`<div class="pad"><div class="filters"><button data-action="gallery">Current gallery</button><button aria-pressed="true" data-action="archive">Earlier options</button></div>${studies.map(s=>`<section class="study"><h3>${s.name}</h3><p>${s.note}</p><div class="footlinks">${s.tour?`<button data-movie="${s.id}">${icon('play')}Walkthrough</button><button data-tour="${s.id}">${icon('cube')}Explore in 3D</button>`:''}${(s.plans||[]).map(p=>`<button data-plan="${drawings.indexOf(p)}">${icon('plan')}${p[0]}</button>`).join('')}${s.blend===false?'':link(s.id+'/'+s.id+'.blend','Blender model',true)}${s.id==='early'?link('corridor/corridor.blend','Corridor model',true):''}</div><div class="grid">${tiles(s.views,allStudies)}</div></section>`).join('')}</div>`);
}
function photo(i){
  remember();
  slide=(i+collection.length)%collection.length;
  const v=collection[slide];
  show('photo',v.title,`<img class="fullphoto" src="${src(v)}" alt="${v.title}"><div class="controls"><button class="circle" data-step="-1" aria-label="Previous image">${icon('prev')}</button>${pad(slide+1)} / ${pad(collection.length)}<button class="circle" data-step="1" aria-label="Next image">${icon('next')}</button></div>`,link(v.path+'.webp','Full size'),!!origin,true);
}
function drawing(i){
  remember();
  const [title,path]=drawings[i], live=path.endsWith('html');
  show('drawing',title,live?`<iframe src="media/${path}" title="${title}"></iframe>`:`<button class="plan-view" aria-label="Toggle zoom" data-action="zoom"><img src="media/${path}" alt="${title}"></button>`,(live?'':btn('zoom','Zoom','zoom'))+link(path,'Open drawing'),!!origin);
}
function video(id){
  remember();
  const {name,chapters=[]}=records[id];
  const file=id+'/walk.mp4'+(id==='kitchen'||id==='suite'?'?v=3':'');
  show('video',name+' · Walkthrough',`<video class="movie" controls autoplay muted playsinline src="media/${file}" aria-label="${name} walkthrough"></video>`+(chapters.length?`<div class="chips">${chapters.map(([t,title])=>`<button data-time="${t}">${title}</button>`).join('')}</div>`:''),link(file,'Download video',true),!!origin,true);
  const v=pane.querySelector('video');
  const buttons=[...pane.querySelectorAll('[data-time]')];
  let active;
  v.ontimeupdate=()=>{
    const current=buttons.filter(b=>Number(b.dataset.time)<=v.currentTime).pop();
    if(!current || current===active)return;
    active=current;
    buttons.forEach(b=>b===current?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));
    const strip=current.parentElement;
    const item=current.getBoundingClientRect(), bounds=strip.getBoundingClientRect();
    if(item.left<bounds.left || item.right>bounds.right){
      strip.scrollLeft+=item.left-bounds.left-(bounds.width-item.width)/2;
    }
  };
}
function tour(id){
  remember();
  const path=id+'/tour.html'+(id==='suite'?'?v=3':''),name=records[id].name;
  show('tour',name+' · 3D',`<iframe title="Explore ${name} in 3D" allowfullscreen src="media/${path}"></iframe>`,link(path,'Full page'),!!origin,true);
}
function step(n){
  if(mode==='photo')photo(slide+n);else if(!dialog.open)setView(index+n);
}
const actions={
  plans:showPlans,gallery:()=>gallery(),archive,close:closeModal,return:goBack,
  video:()=>video(key),floor:()=>drawing(0),tour:()=>tour(key),
  expand:()=>{collection=room.views;photo(index)},
  zoom:()=>pane.querySelector('.plan-view')?.classList.toggle('zoomed')
};
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b)return;
  const d=b.dataset;
  if(d.action)actions[d.action]();
  if(d.step)step(+d.step);
  if(d.idx)setView(+d.idx);
  if(d.filter)gallery(d.filter);
  if(d.image){if(!dialog.open)collection=room.model;photo(+d.image)}
  if(d.plan)drawing(+d.plan);
  if(d.movie)video(d.movie);
  if(d.tour)tour(d.tour);
  if(d.time){const v=pane.querySelector('video');v.currentTime=+d.time;v.play().catch(()=>{})}
});
document.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||(dialog.open&&mode!=='photo'))return;
  if(['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();step(e.key==='ArrowRight'?1:-1);
    if(!dialog.open&&strip.contains(e.target))strip.children[index].focus({preventScroll:true});
  }
});
let start;
for(const surface of [$('hero'),pane]){
  surface.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
  surface.addEventListener('touchend',e=>{
    if(!start||e.touches.length)return;
    const end=e.changedTouches[0],dx=end.clientX-start.clientX;
    if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(end.clientY-start.clientY)*1.6)step(dx<0?1:-1);
    start=null;
  },{passive:true});
}
loadRoom();
