//declaration des variable
var t, h, mn, s, ms, btn_start, btn_stop, btn_reset;

//fonction pour initialise
window.onload= function(){
    sp= document.getElementsByTagName("span")
   btn_start= document.getElementById("start")
btn_stop= document.getElementById("stop")
btn_reset=document.getElementById("reset")
t= null;
h=0;
mn=0;
s=0;
ms=0; 
}
// mis en place du chrono

function opdat_chrono() {
    ms+=1;
    if(ms==10)
    {
        ms=0;
        s+=1;
    }
    if(s==60){
        s=0;
        mn+=1;
    }
    if(mn==60)
    {   
        mn=0;
        h+=1;
    }

sp[0].innerHTML=h+"h";
sp[1].innerHTML=mn+"min"
sp[2].innerHTML=s+"s"
sp[3].innerHTML=ms+"ms"
}

function start() {
    t=setInterval(opdat_chrono,100);
    btn_start.disabled=true;
    
}
function stop() {
    clearInterval(t);
     btn_start.disabled=false;
}
function reset() {
    clearInterval(t);
     btn_start.disabled=false;
     h=0;
mn=0;
s=0;
ms=0;
sp[0].innerHTML=h+"h";
sp[1].innerHTML=mn+"min"
sp[2].innerHTML=s+"s"
sp[3].innerHTML=ms+"ms"

}