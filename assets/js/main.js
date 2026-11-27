(function(){
var $=function(s,e){return(e||document).querySelector(s)},$$=function(s,e){return[].slice.call((e||document).querySelectorAll(s))};
var rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
// headline word reveal
var h=$("#h1");h.innerHTML=h.textContent.split(" ").map(function(w,i){return'<span class="word" style="animation-delay:'+(.25+i*.08)+'s">'+w+'</span>'}).join(" ");
// subtitle motion
var sub=$("#sub");sub.innerHTML=sub.textContent.split(" ").map(function(w){return'<span style="display:inline-block;white-space:pre;opacity:0">'+w+" </span>"}).join("");
$$("span",sub).forEach(function(s,i){
s.animate([{opacity:0,filter:"blur(8px)",transform:"translateY(26px)"},{opacity:1,filter:"blur(0px)",transform:"translateY(0)"}],{duration:950,delay:900+i*140,easing:"cubic-bezier(.16,1,.3,1)",fill:"forwards"});
s.animate([{color:"#c9a98a"},{color:"#f7f5f0"},{color:"#c9a98a"}],{duration:2600,delay:2400+i*260,iterations:Infinity,easing:"ease-in-out"})});
// smooth scroll
try{if(window.Lenis&&!rm){var L=new Lenis({lerp:.1});(function r(t){L.raf(t);requestAnimationFrame(r)})(0);
$$('a[href^="#"]').forEach(function(a){a.addEventListener("click",function(e){var h=a.getAttribute("href");if(document.body.classList.contains("lg")||/^#(privacy|terms|disclaimer)$/.test(h))return;var t=$(h);if(t){e.preventDefault();L.scrollTo(t,{offset:0})}})})}}catch(e){}
// nav
var nav=$("#nav");function sc(){nav.classList.toggle("solid",scrollY>80||document.body.classList.contains("lg"))}addEventListener("scroll",sc,{passive:true});sc();
$("#bg").onclick=function(){nav.classList.toggle("open")};
$$("#links a,.navbtn").forEach(function(a){a.addEventListener("click",function(){nav.classList.remove("open")})});
// slideshow
var sl=$$(".slide"),dt=$$("#dots button"),cur=0,tm;
function go(i){cur=i;sl.forEach(function(s,k){s.classList.toggle("on",k===i)});dt.forEach(function(d,k){d.classList.toggle("on",k===i)})}
function auto(){clearInterval(tm);if(!rm)tm=setInterval(function(){go((cur+1)%sl.length)},5000)}
dt.forEach(function(d,i){d.onclick=function(){go(i);auto()}});auto();
// ticker
var TK=[{a:["Bridal make-up","Airbrush make-up","Eye make-up","Special occasion makeup","Party looks","Fashion show makeup","Permanent lip makeup","Body art","Makeovers","Saree drape","Haircut","Hairstyling","Women style","Blow dry","Head massage"],d:-1,v:70}];
var tk=$("#tk"),tkp=false,tkl=0;
tk.innerHTML=TK.map(function(r){var h=r.a.map(function(t){return"<span>"+t+"</span>"}).join("");return'<div class="tkrow"><div class="track tkt">'+h+h+'</div></div>'}).join("");
$$(".tkt",tk).forEach(function(el,i){TK[i].el=el;TK[i].p=0});
tk.addEventListener("mouseenter",function(){tkp=true});tk.addEventListener("mouseleave",function(){tkp=false});
function tkLoop(t){var dt=Math.min((t-tkl)/1000||0,.1);tkl=t;if(!tkp){TK.forEach(function(r){var half=r.el.scrollWidth/2;if(!half)return;r.p=(r.p+r.v*dt)%half;r.el.style.transform="translate3d("+(r.d<0?-r.p:r.p-half)+"px,0,0)"})}requestAnimationFrame(tkLoop)}
requestAnimationFrame(tkLoop);
// reveal on scroll
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
$$(".rv").forEach(function(e){io.observe(e)});
// scroll-linked text reveal
var stm=$("#stm");stm.innerHTML=stm.textContent.split(" ").map(function(w){return'<span class="w">'+w+"</span>"}).join(" ");
var ws=$$(".w",stm);
function tr(){var r=stm.getBoundingClientRect(),vh=innerHeight,p=(vh*.85-r.top)/(vh*.55+r.height*.5);p=Math.max(0,Math.min(1,p));var n=Math.round(p*ws.length);ws.forEach(function(w,i){w.classList.toggle("a",i<n)})}
addEventListener("scroll",tr,{passive:true});tr();
// expanding gallery
var ga=$$("#gal a");ga.forEach(function(a){function on(){ga.forEach(function(x){x.classList.toggle("on",x===a)})}a.addEventListener("mouseenter",on);a.addEventListener("click",on)});
// accordion
$$(".it").forEach(function(it){$(".hd",it).onclick=function(){var o=it.classList.contains("o");$$(".it").forEach(function(x){x.classList.remove("o")});if(!o)it.classList.add("o")}});
// reviews
var rq=$$(".rq"),av=$$("#av button"),ri=0,rtm;
function rs(i){ri=i;rq.forEach(function(q,k){q.classList.toggle("on",k===i)});av.forEach(function(b,k){b.classList.toggle("on",k===i)})}
function ra(){clearInterval(rtm);if(!rm)rtm=setInterval(function(){rs((ri+1)%rq.length)},8000)}
av.forEach(function(b,i){b.onclick=function(){rs(i);ra()}});ra();
var cs=[["Exactly the haircut I wanted","Surender B."],["Loved my bob haircut","Reet"],["Polite, friendly and professional staff","Shruti K."],["Best experience for engagement makeup","Pardeep K."]];
var ch=cs.map(function(c){return'<span class="ch"><i>★</i>'+c[0]+' <em>'+c[1]+'</em></span>'}).join("");
$("#rt2").innerHTML=ch+ch+ch+ch;
// lookbook
(function(){var lb=$("#lb"),st=$("#lbs"),fg=$$("figure",st),N=fg.length,W=260,H=358,cur=0;
function size(){var w=st.clientWidth;W=w<700?Math.min(w*.52,220):Math.max(200,Math.min(340,w*.26));H=W*1.375;fg.forEach(function(f){f.style.width=W+"px";f.style.height=H+"px";f.style.marginLeft=-W/2+"px";f.style.marginTop=-H/2-16+"px"})}
function prog(){var r=lb.getBoundingClientRect(),ext=Math.max(1,lb.offsetHeight-innerHeight);return Math.max(0,Math.min(1,-r.top/ext))*(N-1)}
function draw(p){var nr=st.clientWidth<700,vis=nr?2.6:4.6;fg.forEach(function(f,i){var d=(((i-p)%N)+N)%N;if(d>N/2)d-=N;var a=Math.abs(d),sg=d<0?-1:1,n1=Math.min(a,1),n2=Math.max(0,a-1),x=sg*(W*(nr?.52:.62)*n1+W*(nr?.2:.27)*n2),ry=-sg*n1*(nr?50:58),z=-n1*140-n2*70;f.style.opacity=Math.max(0,Math.min(1,N/2-a,vis-a));f.style.zIndex=100-Math.round(a*10);f.style.transform="translateX("+x+"px) translateZ("+z+"px) rotateY("+ry+"deg)"})}
function lp(){var t=prog();cur+=(t-cur)*.14;if(Math.abs(t-cur)<.001)cur=t;draw(cur);requestAnimationFrame(lp)}
size();addEventListener("resize",size);cur=prog();requestAnimationFrame(lp)})();
// faq
var SC='<svg viewBox="0 0 24 24" fill="none" stroke="#f7f5f0" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><g class="sb1"><path d="M8 14.5L19 3.5"/><circle cx="6.5" cy="17.5" r="3"/></g><g class="sb2"><path d="M16 14.5L5 3.5"/><circle cx="17.5" cy="17.5" r="3"/></g></svg>';
$$(".fqb").forEach(function(b){b.insertAdjacentHTML("beforeend",SC)});
function snip(a){return[{transform:"rotate(0)"},{transform:"rotate("+a+"deg)"},{transform:"rotate(0)"},{transform:"rotate("+a+"deg)"},{transform:"rotate(0)"}]}
$$(".fq").forEach(function(f){$(".fqt",f).onclick=function(){var o=f.classList.contains("o");$$(".fq").forEach(function(x){x.classList.remove("o")});if(!o){f.classList.add("o");var s=$(".fqb svg",f);s.animate([{transform:"scale(.3) rotate(-120deg)",opacity:0},{transform:"scale(1.15) rotate(8deg)",opacity:1,offset:.6},{transform:"none",opacity:1}],{duration:650,easing:"cubic-bezier(.16,1,.3,1)"});var o1={duration:900,delay:350,easing:"ease-in-out"};$(".sb1",s).animate(snip(-16),o1);$(".sb2",s).animate(snip(16),o1)}}});
// booking -> WhatsApp
$("#fm").addEventListener("submit",function(e){e.preventDefault();
var t="Hello Advance Cut Unisex Salon, I would like to book an appointment.\nName: "+$("#n").value+"\nPhone: "+$("#p").value+"\nService: "+$("#s").value+(($("#d").value)?"\nDate: "+$("#d").value:"")+(($("#m").value)?"\nNote: "+$("#m").value:"");
open("https://wa.me/918973226000?text="+encodeURIComponent(t),"_blank")});
})();
