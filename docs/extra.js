/* Adhoore tools ko asal banata hai. tools.html ke baad load hota hai. */
(function(){
var N=window.Native;
function $(i){return document.getElementById(i)}
function get(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function ext(u,t){if(N)N.open(u,t);else window.open(u,"_blank","noopener");}
function save(name,dataUrl){if(N){N.save(name,dataUrl.split(",")[1],dataUrl.slice(5,dataUrl.indexOf(";")));return;}
  var a=document.createElement("a");a.href=dataUrl;a.download=name;document.body.appendChild(a);a.click();a.remove();}
window.saveCanvas=function(id,name){save(name,$(id).toDataURL("image/png"));};
window.copyText=function(t,m){if(N)N.copy(t);else if(navigator.clipboard)navigator.clipboard.writeText(t);alert(m||"Copied.");};
window.openProvider=function(n,u){ext(u,n);};
window.openFeature=function(i){var f=remoteFeatures[i];if(f&&/^https:\/\//.test(f.url))ext(f.url,f.name);};
/* ---- zip (stored) ---- */
var CRC=[];for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;CRC[n]=c>>>0;}
window.makeZip=function(files){
  var enc=new TextEncoder(),out=[],cen=[],off=0;
  function le(v,b){var a=[];for(var i=0;i<b;i++)a.push((v>>>(8*i))&255);return a;}
  Object.keys(files).forEach(function(name){
    var nm=enc.encode(name),d=enc.encode(files[name]),c=0xffffffff;
    for(var i=0;i<d.length;i++)c=CRC[(c^d[i])&255]^(c>>>8);c=(c^0xffffffff)>>>0;
    var meta=[].concat(le(20,2),le(0x800,2),le(0,2),le(0,4),le(c,4),le(d.length,4),le(d.length,4),le(nm.length,2),le(0,2));
    var h=[].concat(le(0x04034b50,4),meta);out.push(new Uint8Array(h),nm,d);
    cen.push(new Uint8Array([].concat(le(0x02014b50,4),le(20,2),meta,le(0,2),le(0,2),le(0,2),le(0,4),le(off,4))),nm);
    off+=h.length+nm.length+d.length;});
  var cl=cen.reduce(function(s,a){return s+a.length},0),count=Object.keys(files).length;
  var end=new Uint8Array([].concat(le(0x06054b50,4),le(0,4),le(count,2),le(count,2),le(cl,4),le(off,4),le(0,2)));
  return new Blob(out.concat(cen,[end]),{type:"application/zip"});
};
/* ---- App / Game / Website maker ---- */
function page(title,body,js){return "<!doctype html><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'><title>"+title+"</title><style>body{margin:0;padding:18px;background:#08040f;color:#fff;font-family:Arial;text-align:center}button,input,textarea{font:700 18px Arial;padding:13px;margin:5px;border-radius:10px;border:2px solid #ff1f2d;background:#150a25;color:#fff}canvas{max-width:100%;border:2px solid #06f}</style><h2>"+title+"</h2>"+body+"<script>"+(js||"")+"<\/script>";}
function build(type,q){
  var t=esc(q),l=q.toLowerCase();
  if(type==="website")return page(t,"<p>Welcome to "+t+".</p><button onclick=\"document.getElementById('c').hidden=0\">Contact</button><p id=c hidden>Add your contact details here.</p>","");
  if(l.indexOf("snake")>=0)return page(t,"<p id=s>Score 0</p><canvas id=c width=360 height=360></canvas><br><button onclick=d(0,-1)>▲</button><br><button onclick=d(-1,0)>◀</button><button onclick=d(0,1)>▼</button><button onclick=d(1,0)>▶</button>",
    "var x=c.getContext('2d'),B,v,f,n;function reset(){B=[[9,9]];v=[1,0];f=[4,4];n=0}function d(a,b){if(a!=-v[0]||b!=-v[1])v=[a,b]}reset();setInterval(function(){var h=[(B[0][0]+v[0]+18)%18,(B[0][1]+v[1]+18)%18];if(B.some(function(p){return p[0]==h[0]&&p[1]==h[1]}))return reset();B.unshift(h);if(h[0]==f[0]&&h[1]==f[1]){n++;f=[Math.random()*18|0,Math.random()*18|0]}else B.pop();x.fillStyle='#000';x.fillRect(0,0,360,360);x.fillStyle='#0f6';B.forEach(function(p){x.fillRect(p[0]*20,p[1]*20,19,19)});x.fillStyle='#f22';x.fillRect(f[0]*20,f[1]*20,19,19);s.textContent='Score '+n},170)");
  if(l.indexOf("calc")>=0)return page(t,"<input id=a type=number><input id=b type=number><br><button onclick=g('+')>+</button><button onclick=g('-')>-</button><button onclick=g('*')>x</button><button onclick=g('/')>/</button><h1 id=r>0</h1>",
    "function g(o){var p=+a.value,q=+b.value;r.textContent=o=='+'?p+q:o=='-'?p-q:o=='*'?p*q:q?p/q:'Cannot divide by 0'}");
  if(l.indexOf("note")>=0)return page(t,"<textarea id=n rows=10 style=width:90%></textarea><p>Saved automatically</p>","try{n.value=localStorage.getItem('note')||''}catch(e){}n.oninput=function(){try{localStorage.setItem('note',n.value)}catch(e){}}");
  if(type==="game")return page(t,"<h1 id=s>0</h1><button style=padding:40px onclick=\"s.textContent=+s.textContent+1\">TAP</button>","");
  return page(t,"<input id=i placeholder='Type here'><button onclick=\"r.textContent=i.value\">Start</button><p id=r></p>","");
}
window.makeMaker=function(mk){
  var q=$("mkPrompt").value.trim()||"digifix",html=build(mk,q),o=$("mkOut");
  window._made={"index.html":html,"README.txt":"Made with Digifix Toolkit: "+q+"\nOpen index.html\n"};
  o.innerHTML="<iframe sandbox='allow-scripts' style='width:100%;height:560px;border:0'></iframe><button class=btn id=zipb>Save Zip File</button>";
  o.firstChild.srcdoc=html;
  $("zipb").onclick=function(){var r=new FileReader();r.onload=function(){save("digifix-"+mk+".zip",r.result)};r.readAsDataURL(makeZip(window._made));};
};
/* ---- Termux ---- */
var fs=get("tm_fs",{"/":null}),cwd="/";
function P(p){var a=(p[0]==="/"?p:cwd+"/"+p).split("/"),o=[];a.forEach(function(s){if(s==="..")o.pop();else if(s&&s!==".")o.push(s)});return "/"+o.join("/");}
function sim(c){
  var m=c.match(/^echo\s+(.*?)\s*>\s*(\S+)$/);if(m){fs[P(m[2])]=m[1]+"\n";return "";}
  var a=c.split(/\s+/),x=a[0],p=a[1]?P(a[1]):null;
  if(x==="help")return "ls cd pwd cat echo mkdir touch cp mv rm date whoami id uname clear exit help\n(Website: practice terminal. df, ping, getprop work only in the app.)";
  if(x==="pwd")return cwd; if(x==="date")return String(new Date()); if(x==="echo")return c.slice(5);
  if(x==="whoami")return "digifix"; if(x==="id")return "uid=1000(digifix)"; if(x==="uname")return "Web practice terminal";
  if(x==="ls")return Object.keys(fs).filter(function(k){return k!=="/"&&k.slice(0,k.lastIndexOf("/")||1)===cwd}).map(function(k){return k.split("/").pop()+(fs[k]===null?"/":"")}).join("\n");
  if(["cd","cat","mkdir","touch","cp","mv","rm"].indexOf(x)<0)return "Not available on website: "+x;
  if(x==="cd"){p=p||"/";if(fs[p]!==null)return "No such folder";cwd=p;return "";}
  if(!p)return "Name required";
  if(x==="mkdir"||x==="touch"){if(!(p in fs))fs[p]=x==="mkdir"?null:"";return "";}
  if(typeof fs[p]!=="string")return "No such file (folders are not supported here)";
  if(x==="cat")return fs[p];
  if(x==="rm"){delete fs[p];return "";}
  if(!a[2])return "Target required";var t=P(a[2]);if(t===p)return "Same file";fs[t]=fs[p];if(x==="mv")delete fs[p];return "";
}
window.runTermux=function(){
  var i=$("tmIn"),c=i.value.trim(),o=$("tmOut");if(!c)return;i.value="";
  if(c==="clear"){o.textContent="$";return;} if(c==="exit"){closePanel();return;}
  var r=/^(pkg|apt)\b/.test(c)?"pkg / apt install works only in real Termux, not here.":N?N.shell(c):sim(c);
  if(!N)set("tm_fs",fs);
  o.textContent+="\n$ "+c+"\n"+r;
};
/* ---- 40 wallpapers ---- */
var W="CRIMSON NIGHT,RED STORM,BLACK FIRE,NEON PULSE,DARK WAVE,RUBY GLOW,SHADOW LINE,EMBER SKY,VOID RED,STEEL DARK,FLAME RING,NIGHT CORE,RED CIRCUIT,DARK STORM,BLOOD MOON,IRON PULSE,SMOKE RED,LASER DARK,CRIMSON WAVE,BLACK ORBIT,RED MIST,DARK FLAME,NEON GRID,RUBY NIGHT,SHADOW FIRE,EMBER WAVE,VOID PULSE,RED HORIZON,DARK CIRCUIT,FLAME CORE,BLACK STORM,CRIMSON GRID,RED ORBIT,NIGHT FLAME,DARK MIST,RUBY WAVE,STEEL FIRE,RED SHADOW,VOID FLAME,CRIMSON CORE".split(",");
window.wall=function(i){
  var c=$("dCanvas"),x=c.getContext("2d"),w=c.width,h=c.height,hue=[345,0,10,320,220][i%5];
  var g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,"#000");g.addColorStop(1,"hsl("+hue+",90%,"+(12+i%7*2)+"%)");x.fillStyle=g;x.fillRect(0,0,w,h);
  x.strokeStyle="hsla("+hue+",100%,55%,.4)";x.lineWidth=4+i%4*3;
  for(var r=1;r<4+i%5;r++){x.beginPath();x.arc(w/2,h*.45,r*(60+i%6*14),0,7);x.stroke();}
  for(var s=-h;s<w;s+=90+i*3){x.beginPath();x.moveTo(s,0);x.lineTo(s+h/2,h);x.lineWidth=2;x.stroke();}
  x.fillStyle="#fff";x.textAlign="center";x.font="bold 110px Arial";x.fillText("DIGIFIX",w/2,h*.47);x.font="bold 46px Arial";x.fillText(W[i],w/2,h*.53);
};
/* ---- tool screens ---- */
var old=window.openTool;
window.openTool=function(kind,label){
  var T={invitation:"Dawat",thumbnail:"Nayi Video",meme:"Ziddi Boy",dp:"digifix studio"};
  if(T[kind]){old(kind,label);$("dTitle").value=T[kind];makeDesign("logo");return;}
  if(kind==="wallpapers"){
    show("WALLPAPERS","40 wallpapers",'<canvas id="dCanvas" width="1080" height="1920"></canvas><button class="btn" onclick="saveCanvas(\'dCanvas\',\'digifix-wallpaper.png\')">Save Wallpaper</button><div class="grid">'+W.map(function(n,i){return '<button class="btn dark" onclick="wall('+i+')">'+n+"</button>"}).join("")+"</div>");wall(0);return;}
  if(kind.indexOf("social-")===0){
    var s={"social-youtube":["YouTube","https://www.youtube.com/@digifixstudio"],"social-whatsapp":["WhatsApp Channel","https://whatsapp.com/channel/0029VbDdwnhKGGGOSd9rHl1D"],"social-facebook":["Facebook","https://www.facebook.com/profile.php?id=61595968534749"]}[kind];
    show(s[0].toUpperCase(),"digifix studio",'<button class="btn">Open '+s[0]+"</button>");pBody.firstChild.onclick=function(){ext(s[1],s[0])};return;}
  if(kind==="favorites"){
    var f=get("favs",[]);
    show("FAVORITES","Tap a star to add or remove",'<div class="grid"></div>');
    POWER.forEach(function(p){if(p[1]==="favorites")return;
      var row=document.createElement("div"),on=f.indexOf(p[0])>=0;
      row.innerHTML='<button class="btn dark">'+(on?"★ Saved":"☆ Add")+'</button><button class="btn">'+p[0]+"</button>";
      row.firstChild.onclick=function(){if(on)f.splice(f.indexOf(p[0]),1);else f.push(p[0]);set("favs",f);openTool("favorites");};
      row.lastChild.onclick=function(){openTool(p[1],p[0])};
      var g=pBody.firstChild;if(on)g.insertBefore(row,g.firstChild);else g.appendChild(row);});return;}
  if(kind==="settings"){
    show("SETTINGS","Toolkit settings",'<button class="btn" onclick="openTool(\'wallpapers\')">Wallpapers</button><button class="btn" onclick="openTool(\'share\')">Share Toolkit</button><button class="btn" onclick="openTool(\'social-whatsapp\')">WhatsApp Channel</button><button class="btn" onclick="openTool(\'social-facebook\')">Facebook</button><button class="btn" onclick="openTool(\'social-youtube\')">YouTube Channel</button>');return;}
  if(kind==="share"){
    var t="DIGIFIX Ziddi Boy Toolkit https://imranjaniii302-ui.github.io/digifix-toolkit/";
    show("SHARE TOOLKIT",t,'<button class="btn">Share</button>');pBody.firstChild.onclick=function(){if(N)N.share(t);else if(navigator.share)navigator.share({text:t}).catch(function(){});else copyText(t)};return;}
  if(kind==="paid"){
    show("PAID PLAN","Request with your Gmail. The owner approves it.",'<button class="btn">Open Paid Plan</button>');pBody.firstChild.onclick=function(){ext("https://digifixstudio.pythonanywhere.com/paid","Paid Plan")};return;}
  old(kind,label);
  if(kind==="virtual"){
    var d=document.createElement("div"),names=["TextNow","2ndLine","Talkatone","Google Voice"],urls=["https://www.textnow.com/","https://www.2ndline.co/","https://www.talkatone.com/","https://voice.google.com/"],n=0;
    d.innerHTML='<label>Use for</label><select class="btn dark"><option>WhatsApp<option>TikTok<option>Telegram<option>Facebook<option>Instagram<option>Any App</select><button class="btn">Change Number (next provider)</button>';
    d.lastChild.onclick=function(){n=(n+1)%4;ext(urls[n],names[n])};pBody.insertBefore(d,pBody.firstChild);}
};
/* embed mode pehle hi chal chuka hota hai, is liye dobara kholo */
var q=new URLSearchParams(location.search),k=q.get("tool");
if(q.get("embed")==="1"&&k&&k!=="owner")openTool(k,q.get("label")||"");
})();
