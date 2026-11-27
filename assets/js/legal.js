(function(){
var nav=document.getElementById("nav"),bg=document.getElementById("bg");
if(bg)bg.addEventListener("click",function(){nav.classList.toggle("open")});
[].slice.call(document.querySelectorAll("#links a,.navbtn")).forEach(function(a){a.addEventListener("click",function(){nav.classList.remove("open")})});
})();
