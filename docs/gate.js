/* Get Key (sirf app) aur Follow Gate (app + website). Design: kaala + neon. */
(function(){
var N=window.Native, L=[
 ["YouTube Subscribe","https://www.youtube.com/@digifixstudio?sub_confirmation=1"],
 ["TikTok Follow","https://www.tiktok.com/@mr.alone.broken"],
 ["WhatsApp Channel Follow","https://whatsapp.com/channel/0029VbDdwnhKGGGOSd9rHl1D"],
 ["Facebook Follow","https://www.facebook.com/profile.php?id=61595968534749"]];
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var css=document.createElement("style");
css.textContent="#gate{position:fixed;inset:0;z-index:99999;overflow:auto;background:radial-gradient(circle at 0 0,#66001a,transparent 45%),radial-gradient(circle at 100% 100%,#002a77,transparent 45%),#05020f;color:#fff;font-family:Oswald,Arial,sans-serif;text-align:center;padding:40px 18px}#gate h1{font-style:italic;font-size:38px;color:#ff1f2d;margin:0}#gate p{margin:8px 0 18px;color:#ddd}#gate input,#gate button{display:block;width:100%;max-width:440px;margin:12px auto;padding:16px;font:700 18px Arial;border-radius:14px}#gate input{background:#0a0a1c;border:2px solid #ff2d95;color:#fff}#gate button{border:2px solid #ff1f2d;background:linear-gradient(#120a22,#000);color:#fff}#gate button:nth-of-type(even){border-color:#06f}";
document.head.appendChild(css);
var th=document.createElement("link");th.rel="stylesheet";th.href="theme.css";

var g;
function box(h){if(!th.parentNode)document.head.appendChild(th);if(!g){g=document.createElement("div");g.id="gate";document.body.appendChild(g);}g.innerHTML="<h1>DIGIFIX</h1><p>Ziddi Boy Toolkit</p>"+h;}
function done(){if(g){g.remove();g=null;}th.remove();}
function open(u,t){try{if(N){N.open(u,t);return;}}catch(e){}var w=null;try{w=window.open(u,"_blank","noopener");}catch(e){}if(!w)window.location.href=u;}
/* Password option (neeche): fixed password jo sirf owner deta hai.
   Plain password code mein nahi, sirf hash hai. Input type=password,
   likha hua nazar nahi aata. Koi apna password set nahi kar sakta. */
var PW_SALT="digifix-gate-v1", PW_HASH="f8780855eeb389208";
function pwHash(salt,pw,cb){
  var str=salt+":"+pw,h1=0xdeadbeef,h2=0x41c6ce57,i,ch;
  for(var r=0;r<1000;r++)for(i=0;i<str.length;i++){ch=str.charCodeAt(i);
    h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677);}
  h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);
  h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
  cb("f"+(h2>>>0).toString(16)+(h1>>>0).toString(16));
}
function pwBlock(){
  return "<hr style='border:1px solid #ff2d95;max-width:440px;margin:26px auto'>"+
    "<p style='font:700 20px Arial;color:#fff;margin:0'>Open with Password</p>"+
    "<input id='pw' type='password' placeholder='Enter password' autocomplete='current-password'>"+
    "<button type='button' id='pwbtn'>Unlock with Password</button>"+
    "<p id='pwm' style='font:400 15px Arial'>Password stays hidden.</p>";
}
function pwBind(onSuccess){
  var btn=g.querySelector("#pwbtn");if(!btn)return;
  function pmsg(t){var m=g.querySelector("#pwm");if(m)m.textContent=t;}
  function go(){
    var pw=g.querySelector("#pw").value;
    if(!pw){pmsg("Enter the password.");return;}
    pwHash(PW_SALT,pw,function(h){
      g.querySelector("#pw").value="";
      if(h===PW_HASH){pmsg("Opening...");onSuccess();}
      else pmsg("Wrong password. Try again, or use Get Key above.");
    });
  }
  btn.onclick=go;
  g.querySelector("#pw").onkeydown=function(e){if(e.key==="Enter")go();};
}
function follow(){
  if(get("follow_done")){done();return;}
  box("<p>Follow / subscribe, then open the toolkit</p>"+L.map(function(x,i){return "<button data-i='"+i+"'>"+x[0]+"</button>"}).join("")+"<button id='cont' style='display:none'>Continue</button>"+(N?"":pwBlock()));
  var hit={};
  g.querySelectorAll("button[data-i]").forEach(function(b){b.onclick=function(){
    var i=b.dataset.i;if(!hit[i])b.textContent=L[i][0]+" \u2713";hit[i]=1;open(L[i][1],L[i][0]);
    if(Object.keys(hit).length===4)g.querySelector("#cont").style.display="block";}});
  g.querySelector("#cont").onclick=function(){set("follow_done","1");done();};
  if(!N)pwBind(function(){done();});
}
var busy=false;
function verify(k){if(!k||busy)return;busy=true;msg("Checking key...");N.verify(k);}
function msg(t){var m=g&&g.querySelector("#km");if(m)m.textContent=t;}
function keyScreen(note){
  var url="https://digifixstudio.pythonanywhere.com/";
  box("<input id='key' placeholder='Enter your key' autocomplete='off'><button type='button' id='un'>Unlock App</button><button type='button' id='free'>Get Free Key - Watch Ads</button><button type='button' id='paid'>Paid Plan</button><p id='km'></p><p><a id='direct' href='"+url+"get-key' style='color:#ff2d95;font:700 16px Arial'>Get Key page na khule to yahan tap karo</a></p>"+pwBlock());
  function go(u,t){msg("Opening "+t+" page...");open(u,t);}
  g.querySelector("#un").onclick=function(){var k=g.querySelector("#key").value.trim();if(k)verify(k);else go(url+"get-key","Get Key");};
  g.querySelector("#free").onclick=function(){go(url+"get-key","Get Key");};
  g.querySelector("#paid").onclick=function(){go(url+"paid","Paid Plan");};
  g.querySelector("#direct").onclick=function(e){if(N){e.preventDefault();go(url+"get-key","Get Key");}};
  pwBind(function(){follow();});
  if(note)msg(note);
}
window.onVerify=function(ok,key,text){busy=false;
  if(ok){set("key",key);follow();}else{if(!g||!g.querySelector("#key"))keyScreen();msg(text);}};
window.onResumeApp=function(){
  if(!g||!g.querySelector("#key"))return;
  var c=(N.paste()||"").trim();
  if(/^[A-Za-z0-9_\-]{8,64}$/.test(c)&&/\d/.test(c)){g.querySelector("#key").value=c;verify(c);}
};
if(N){var k=get("key");keyScreen();if(k){g.querySelector("#key").value=k;verify(k);}}
else follow();
})();
