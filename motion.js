(()=>{
 const cover=document.querySelector('.cover')
 if(cover){
  const scene=cover.querySelector('.landscape'),images=[...scene.children],controls=cover.querySelectorAll('button')
  let index=0
  function show(n){
   index=(n+images.length)%images.length
   images.forEach((img,i)=>{img.classList.toggle('current',i===index);img.setAttribute('aria-hidden',i!==index)})
   scene.classList.add('ready')
   cover.querySelector('.slides span').textContent='0'+(index+1)+'　/　03'
  }
  show(0)
  controls[0].onclick=()=>show(index-1)
  controls[1].onclick=()=>show(index+1)
  let start
  cover.ontouchstart=e=>start=e.touches[0].clientX
  cover.ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>65)show(index-Math.sign(dx))}
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 if(reduced.matches)return
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   observer.unobserve(entry.target)
   if(!reduced.matches)entry.target.animate([{opacity:.25,transform:'perspective(1100px) translate3d(0,22px,-55px) rotateX(-1deg)'},{opacity:1,transform:'none'}],{duration:570,easing:'ease-out'})
  }
 })
 document.querySelectorAll('.photos,.markets,.journal,.contact,.pair,.album,.grid').forEach(el=>observer.observe(el))
 if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return
 document.querySelectorAll('.cover,.card,.journal a,.photos a,.album a,.contact section,.markets>div>a').forEach(el=>{
  const target=el===cover?el.querySelector('.landscape'):el
  el.onpointermove=e=>{
   if(reduced.matches||e.pointerType==='touch')return
   const b=el.getBoundingClientRect(),amp=el===cover?2:6
   target.style.setProperty('--x',(.5-(e.clientY-b.top)/b.height)*amp+'deg')
   target.style.setProperty('--y',((e.clientX-b.left)/b.width-.5)*amp+'deg')
   target.style.setProperty('--z','9px')
  }
  el.onpointerleave=()=>['--x','--y','--z'].forEach(v=>target.style.removeProperty(v))
 })
})()

