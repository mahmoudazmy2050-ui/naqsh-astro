/* Interactive Lottie: a Naqsh star that draws itself, spins with scroll and reacts to hover and click. Full mode only. */
(function(){
if(document.documentElement.classList.contains('lite')||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var host=document.querySelector('.foot');if(!host)return;
var box=document.createElement('button');box.type='button';box.className='lot-star';box.setAttribute('aria-label','Naqsh star animation');
host.insertBefore(box,host.firstChild);
var s=document.createElement('script');s.src=window.BASE+'vendor/lottie_light.min.js';
s.onload=function(){
 var a=lottie.loadAnimation({container:box,renderer:'svg',loop:true,autoplay:false,path:window.BASE+'js/naqsh-star.json'});
 var vis=false;new IntersectionObserver(function(e){vis=e[0].isIntersecting;vis?a.play():a.pause()}).observe(box);
 box.addEventListener('pointerenter',function(){a.setSpeed(3)});box.addEventListener('pointerleave',function(){a.setSpeed(1)});
 box.addEventListener('click',function(){a.setDirection(-a.playDirection);a.play()});
 var last=scrollY;addEventListener('scroll',function(){var v=Math.min(4,1+Math.abs(scrollY-last)/12);last=scrollY;a.setSpeed(v)},{passive:true});
};
document.head.appendChild(s);
})();
