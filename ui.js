const $=s=>document.querySelector(s),dlg=$('dialog'),img=$('article img'),pane=$('article'),slide=$('.plans input');
function change(v){slide.value=v;$('.plans').style.setProperty('--at',v+'%')}
slide.oninput=()=>change(slide.value);
document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>change(b.dataset.v))
let zoom=1,base=1;
function size(z){zoom=Math.max(1,Math.min(z,6));img.style.cssText='width:'+base*zoom+'px;height:auto;max-height:none';pane.scrollTo((pane.scrollWidth-pane.clientWidth)/2,(pane.scrollHeight-pane.clientHeight)/2)}
document.querySelectorAll('.pic').forEach(b=>b.onclick=()=>{
 img.classList.toggle('plan',!!b.closest('.mini'));dlg.showModal();img.alt=b.querySelector('img').alt;img.onload=()=>{base=Math.min(pane.clientWidth,pane.clientHeight*img.naturalWidth/img.naturalHeight);size(1)};img.src=b.dataset.full;
})
$('#plus').onclick=()=>size(zoom*1.7);$('#minus').onclick=()=>size(zoom/1.7);$('#close').onclick=()=>dlg.close();
$('form').onsubmit=e=>e.preventDefault()
const gallery=[[0,'Timber studs and shelving'],[3,'From the kitchen'],[8,'The former closet'],[11,'Living room and balcony'],[18,'Light above the ledge'],[26,'Switches and conduit']];
const hero=$('.cover img');let pos=0;
function step(d){
 pos=(pos+d+gallery.length)%gallery.length;
 const [n,c]=gallery[pos],u='media/'+n;
 const url=a=>typeof galleryURL==='function'?galleryURL(a):a;
 hero.srcset=url(u+'s.webp')+' 800w, '+url(u+'.webp')+' 1920w';
 hero.src=url(u+'.webp');hero.alt=c;
 $('.cover button').dataset.full=hero.src;
 $('.cover button').setAttribute('aria-label','Enlarge · '+c);
 $('#caption').textContent=$('.cover figcaption').textContent=c;
 $('#num').textContent=String(pos+1).padStart(2,'0');
 $('.rail').style.setProperty('--pos',pos);
}
$('#next').onclick=()=>step(1);$('#prev').onclick=()=>step(-1);
$('.hero').onkeydown=e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)};
let begin,swiped=false;hero.parentNode.addEventListener("click",e=>{if(swiped){e.stopImmediatePropagation();swiped=false}},true);
hero.ontouchstart=e=>{swiped=false;begin=e.touches[0].clientX};
hero.ontouchend=e=>{const dx=e.changedTouches[0].clientX-begin;if(Math.abs(dx)>45){swiped=true;step(dx<0?1:-1);setTimeout(()=>swiped=false,420)}};
img.onclick=()=>size(zoom>1?1:2.6);
dlg.addEventListener('keydown',e=>{
 if(e.key==='+'||e.key==='=')size(zoom*1.7);
 if(e.key==='-')size(zoom/1.7);
 if(e.key==='0')size(1)
});
