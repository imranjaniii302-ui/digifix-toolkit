/* Unban, Resume, Telegram log/token, My Commands, watermark, admin design. */
(function(){
var N=window.Native;
function $(i){return document.getElementById(i)}
function get(k,d){try{var v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){alert("Could not save: storage is full or blocked.")}}
function del(k){try{localStorage.removeItem(k)}catch(e){}}
function json(k,d){try{return JSON.parse(get(k,""))||d}catch(e){return d}}
function btn(t,f,cls){var b=document.createElement("button");b.className="btn"+(cls||"");b.textContent=t;b.onclick=f;pBody.appendChild(b);return b;}
function field(id,label,type){return "<label>"+label+"</label>"+(type==="area"?"<textarea id='"+id+"' rows='3'></textarea>":"<input id='"+id+"'>");}
function select(id,label,list){return "<label>"+label+"</label><select id='"+id+"' class='btn dark'>"+list.map(function(x,i){return "<option value='"+i+"'>"+x+"</option>"}).join("")+"</select>";}
window.wmOn=function(){return get("digifix_editor_watermark_enabled","1")!=="0"};
function wmButton(){var b=btn("",function(){set("digifix_editor_watermark_enabled",wmOn()?"0":"1");paint();if(window._edImg&&$("edCanvas"))edFilter("Original");});
  function paint(){b.textContent="Watermark: "+(wmOn()?"On":"Off")}paint();}
function openExt(u,t){if(N)N.open(u,t);else window.open(u,"_blank","noopener")}

/* ---- WhatsApp safety + unban ---- */
var BAN=["Account banned (permanent message)","Temporarily banned (timer shown)","Banned after using unofficial app","Banned for spam or bulk messages","Login blocked, review button shown","Business account banned"];
var STYLE=["Simple and clear","Respectful request","Urgent help","Sorry and promise"];
var OPEN=["Please review my account.","I kindly request you to review my account.","I need this account urgently and ask for your help.","I am sorry for any mistake on my side and ask for another chance."];
function draft(){
  var n=$("uName").value.trim()||"[your name]",num=$("uNumber").value.trim()||"[your number]",st=+$("uStyle").value;
  return {s:"Request to review my WhatsApp account "+num,
  b:"Hello WhatsApp Support,\n\nMy name is "+n+". My WhatsApp number is "+num+".\nBan type shown in app: "+BAN[+$("uType").value]+"\nMy email: "+($("uEmail").value.trim()||"[your email]")+"\n\nWhat happened:\n"+($("uWhy").value.trim()||"[write your reason]")+"\n\n"+OPEN[st]+" I promise to follow the WhatsApp Terms of Service. Please restore it if possible.\n\nThank you for your time.\n"+n+"\n"+num};
}
function unban(){
  show("WHATSAPP SAFETY AND UNBAN","Protect your account, or ask WhatsApp to review a ban. Unban is not guaranteed.",
    "<div class='out'>SAFETY CHECKLIST\n- Use only official WhatsApp\n- No bulk messages to strangers\n- Do not open unknown links\n- Turn on two-step verification\n- Check privacy and linked devices\n- Keep a backup, never share your OTP\n- Scam message: open chat > Block > Report</div><h2>WhatsApp Unban Mail</h2>"+
    field("uName","Full Name")+field("uNumber","WhatsApp Number with Country Code")+field("uEmail","Email")+select("uType","Ban Type",BAN)+select("uStyle","Mail Style",STYLE)+field("uWhy","Your Reason","area")+"<div class='out' id='uOut'></div>");
  var saved=json("unban_draft",null);
  if(saved)Object.keys(saved).forEach(function(k){if($(k))$(k).value=saved[k]});
  function paint(){var d=draft();$("uOut").textContent="Subject: "+d.s+"\n\n"+d.b;}
  ["uName","uNumber","uEmail","uType","uStyle","uWhy"].forEach(function(i){$(i).oninput=$(i).onchange=paint});paint();
  btn("Make Mail",paint);
  btn("Copy Mail",function(){paint();copyText($("uOut").textContent,"Mail copied.")});
  btn("Save Draft",function(){var o={};["uName","uNumber","uEmail","uType","uStyle","uWhy"].forEach(function(i){o[i]=$(i).value});set("unban_draft",JSON.stringify(o));alert("Draft saved on this device.")});
  btn("Send Mail",function(){var d=draft(),to=$("uType").value==="5"?"smb@whatsapp.com":"support@whatsapp.com";
    if(N)N.mail(to,d.s,d.b);else window.open("mailto:"+to+"?subject="+encodeURIComponent(d.s)+"&body="+encodeURIComponent(d.b));});
  btn("WhatsApp Help",function(){openExt("https://faq.whatsapp.com/","WhatsApp Help")});
  btn("Clear",function(){del("unban_draft");unban()});
}

/* ---- Resume maker: 36 templates, 60 headers, 4 layouts, 18 colors ---- */
var COL="#b00020 #0d47a1 #004d40 #4a148c #e65100 #263238 #880e4f #1b5e20 #3e2723 #006064 #311b92 #bf360c #212121 #01579b #827717 #5d4037 #c62828 #283593".split(" ");
var LAY=["Classic","Modern","Sidebar","Minimal"],photo=null;
var FIELDS=[["rName","Full Name"],["rJob","Job Title"],["rPhone","Phone"],["rEmail","Email"],["rCity","City"],["rSum","Summary",1],["rSkill","Skills",1],["rExp","Experience",1],["rEdu","Education",1],["rLang","Languages"]];
function val(i){return $(i).value.trim()}
function wrap(x,text,w){var out=[];String(text).split("\n").forEach(function(p){var l="";p.split(/\s+/).forEach(function(word){
  while(x.measureText(word).width>w){var k=word.length;while(k>1&&x.measureText(word.slice(0,k)).width>w)k--;if(l){out.push(l);l=""}out.push(word.slice(0,k));word=word.slice(k);}
  var t=l?l+" "+word:word;if(x.measureText(t).width>w&&l){out.push(l);l=word}else l=t;});out.push(l)});return out;}
function deco(x,h,w,hh){x.save();x.beginPath();x.rect(0,0,w,hh);x.clip();x.globalAlpha=.22;x.fillStyle=x.strokeStyle="#fff";x.lineWidth=4+h%3*4;
  var type=h%6,gap=60+Math.floor(h/6)*14;
  for(var i=0;i<w+hh;i+=gap){x.beginPath();
    if(type===0){x.moveTo(i,0);x.lineTo(i-hh,hh);x.stroke()}else if(type===1){x.arc(i,hh/2,gap/3,0,7);x.fill()}else if(type===2){x.arc(w,0,i+20,0,7);x.stroke()}
    else if(type===3){x.fillRect(i,hh-(i%200),gap/2,i%200)}else if(type===4){x.moveTo(i,hh);x.lineTo(i+gap/2,hh/3);x.lineTo(i+gap,hh);x.fill()}else{x.moveTo(0,i/4);x.bezierCurveTo(w/3,i/4-90,w*.6,i/4+90,w,i/4);x.stroke()}}
  x.restore();}
function render(){
  var c=$("rCan"),x=c.getContext("2d"),W=1240,H=1754,lay=+$("rLay").value,col=COL[+$("rCol").value],head=+$("rHead").value,fit=true;
  for(var sc=1;sc>=.5;sc-=.05){
    x.fillStyle="#fff";x.fillRect(0,0,W,H);x.textAlign="left";x.textBaseline="top";
    var side=lay===2?400:0,hh=lay===3?200:320,left=side?side+50:70,width=W-left-70,y;
    if(side){x.fillStyle=col;x.fillRect(0,0,side,H);deco(x,head,side,H);}else if(lay!==3){x.fillStyle=col;x.fillRect(0,0,W,hh);deco(x,head,W,hh);}else{x.fillStyle=col;x.fillRect(70,205,W-140,6);}
    var px=side?200:lay===1?170:W-190,py=side?200:hh/2+(lay===3?-5:0),r=side?130:lay===3?80:110;
    x.save();x.beginPath();x.arc(px,py,r,0,7);x.fillStyle="#ddd";x.fill();x.clip();
    if(photo){var m=Math.min(photo.width,photo.height);x.drawImage(photo,(photo.width-m)/2,(photo.height-m)/2,m,m,px-r,py-r,r*2,r*2);}
    else{x.fillStyle=col;x.textAlign="center";x.textBaseline="middle";x.font="bold "+r*.8+"px Arial";x.fillText((val("rName")||"CV").split(/\s+/).map(function(s){return s[0]}).join("").slice(0,2).toUpperCase(),px,py);}
    x.restore();x.textAlign="left";x.textBaseline="top";
    var nx=side?left:lay===1?320:70,nw=side?width:lay===1?W-390:W-380;
    x.fillStyle=side||lay===3?"#111":"#fff";var ny=side?80:hh/2-80;
    x.font="bold "+68*sc+"px Arial";wrap(x,val("rName")||"Your Name",nw).forEach(function(l){x.fillText(l,nx,ny);ny+=76*sc});
    x.font=34*sc+"px Arial";wrap(x,val("rJob"),nw).forEach(function(l){x.fillText(l,nx,ny);ny+=42*sc});
    y=Math.max(side?ny+40:hh+40,lay===3?240:0);
    var cy=side?370:null;
    function sec(title,text,sx,sy,w,color,tcolor){if(!text)return sy;x.fillStyle=color;x.font="bold "+34*sc+"px Arial";x.fillText(title.toUpperCase(),sx,sy);sy+=46*sc;
      x.fillStyle=tcolor;x.font=28*sc+"px Arial";wrap(x,text,w).forEach(function(l){x.fillText(l,sx,sy);sy+=38*sc});return sy+28*sc;}
    var contact=[val("rPhone"),val("rEmail"),val("rCity")].filter(Boolean).join("\n");
    if(side){cy=sec("Contact",contact,45,cy,310,"#fff","#fff");cy=sec("Skills",val("rSkill"),45,cy,310,"#fff","#fff");cy=sec("Languages",val("rLang"),45,cy,310,"#fff","#fff");}
    else y=sec("Contact",contact,left,y,width,col,"#222");
    y=sec("Summary",val("rSum"),left,y,width,col,"#222");y=sec("Experience",val("rExp"),left,y,width,col,"#222");y=sec("Education",val("rEdu"),left,y,width,col,"#222");
    if(!side){y=sec("Skills",val("rSkill"),left,y,width,col,"#222");y=sec("Languages",val("rLang"),left,y,width,col,"#222");}
    fit=Math.max(y,cy||0)<H-40;if(fit)break;
  }
  $("rWarn").textContent=fit?"A4 preview.":"Too much text for one page. Please shorten it.";
}
function pdf(){ /* ek A4 page, canvas JPEG ke sath */
  var bin=atob($("rCan").toDataURL("image/jpeg",.92).split(",")[1]),content="q 595 0 0 842 0 0 cm /I Do Q";
  var obj=["<</Type/Catalog/Pages 2 0 R>>","<</Type/Pages/Kids[3 0 R]/Count 1>>","<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>",
    "<</Type/XObject/Subtype/Image/Width 1240/Height 1754/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+bin.length+">>\nstream\n"+bin+"\nendstream","<</Length "+content.length+">>\nstream\n"+content+"\nendstream"];
  var out="%PDF-1.4\n",off=[];obj.forEach(function(o,i){off.push(out.length);out+=(i+1)+" 0 obj\n"+o+"\nendobj\n"});
  var xr=out.length;out+="xref\n0 6\n0000000000 65535 f \n"+off.map(function(o){return ("000000000"+o).slice(-10)+" 00000 n \n"}).join("")+"trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n"+xr+"\n%%EOF";
  return btoa(out);
}
function resume(){
  photo=null;
  var T=[];for(var i=0;i<36;i++)T.push("Template "+(i+1));
  var H=[];for(i=0;i<60;i++)H.push("Header "+(i+1));
  show("RESUME MAKER","Your details stay on this device only.",FIELDS.map(function(f){return field(f[0],f[1],f[2]?"area":"")}).join("")+
    "<label>Photo</label><input type='file' id='rPhoto' accept='image/*'>"+select("rTpl","Template",T)+select("rHead","Header Design",H)+select("rLay","Layout",LAY)+select("rCol","Color",COL.map(function(c,i){return "Palette "+(i+1)}))+"<canvas id='rCan' width='1240' height='1754'></canvas><p id='rWarn'></p>");
  var d=json("resume_draft",{});Object.keys(d).forEach(function(k){if($(k))$(k).value=d[k]});
  var ids=FIELDS.map(function(f){return f[0]}).concat("rTpl","rHead","rLay","rCol");
  function change(){var o={};ids.forEach(function(i){o[i]=$(i).value});set("resume_draft",JSON.stringify(o));render();}
  ids.forEach(function(i){$(i).oninput=$(i).onchange=change});
  function apply(t){$("rTpl").value=t;$("rLay").value=t%4;$("rCol").value=t%18;$("rHead").value=(t*7)%60;change();}
  $("rTpl").onchange=function(){apply(+this.value)};
  $("rPhoto").onchange=function(e){var f=e.target.files[0];if(!f)return;var im=new Image();im.onload=function(){photo=im;render()};im.src=URL.createObjectURL(f)};
  btn("1-Click Make",function(){apply((+$("rTpl").value+1)%36)});
  btn("Save PNG",function(){render();saveCanvas("rCan","digifix-resume.png")});
  btn("Save PDF",function(){render();var b=pdf();if(N)N.save("digifix-resume.pdf",b,"application/pdf");else{var a=document.createElement("a");a.href="data:application/pdf;base64,"+b;a.download="digifix-resume.pdf";a.click();}});
  btn("Copy Text",function(){copyText(FIELDS.map(function(f){return val(f[0])?f[1]+": "+val(f[0]):""}).filter(Boolean).join("\n"),"Resume text copied.")});
  btn("Clear Draft",function(){del("resume_draft");resume()});
  render();
}

/* ---- Telegram log + token ---- */
var LOG=[],baseLog=window.tgLog;
window.tgLog=function(m){
  m=String(m).replace(/\d{6,}:[A-Za-z0-9_-]{20,}/g,"****");
  var level=/^(IN|OUT|ERROR) /.test(m)?"":"INFO ";
  LOG.push("["+new Date().toTimeString().slice(0,8)+"] "+level+m);if(LOG.length>500)LOG.shift();
  if($("tgLogBox")&&$("tgLogBox").style.display!=="none")$("tgLogBox").textContent=LOG.join("\n");
  baseLog(m);
};
function telegram(){
  btn("View Log",function(){var b=$("tgLogBox");b.style.display=b.style.display==="none"?"block":"none";b.textContent=LOG.join("\n")||"Log is empty.";});
  var box=document.createElement("div");box.id="tgLogBox";box.className="out";box.style.display="none";pBody.appendChild(box);
  btn("Copy Log",function(){copyText(LOG.join("\n"),"Log copied.")});
  btn("Clear Log",function(){LOG=[];box.textContent="Log is empty."});
  btn("Start Bot",function(){if(!window._tg.token||!Object.keys(window._tg.cmds).length)return alert("First complete Steps 2 and 3");tgStart();});
  btn("Save Token (encrypted)",function(){if(!N)return alert("For your safety, the website keeps the token only while this page is open.");
    if(!window._tg.token||!window._tg.bot)return alert("First connect the bot in Step 2");
    alert(N.tokenSave(window._tg.token)?"Token saved, encrypted with Android Keystore.":"This phone cannot store the token securely (Android 6 or newer needed).");});
  btn("Remove Token",function(){tgStop();window._tg.token="";window._tg.bot="";$("tgToken").value="";if(N)N.tokenRemove();tgLog("Token removed.");});
  var t=N&&N.tokenLoad();
  if(t){$("tgToken").value=t;var p=document.createElement("p");p.textContent="Saved token loaded (hidden). Complete Step 1, enter the bot username, then Connect Bot.";pBody.insertBefore(p,pBody.firstChild);}
  var note=document.createElement("p");note.textContent=N?"The bot runs only while this app is open.":"For your safety, the token is kept only while this page is open. The bot runs only while this page is open.";pBody.appendChild(note);
}

/* ---- WhatsApp My Commands (is device par) ---- */
var SYS=[".menu",".song",".video",".tiktok",".ai",".lyrics",".app",".autoai",".help"];
function commands(){
  var wrapDiv=document.createElement("div");pBody.appendChild(wrapDiv);var editing=-1;
  wrapDiv.innerHTML="<h2>My Commands</h2><p>Saved on this device. They are not sent to a WhatsApp bot server yet.</p>"+field("cT","Trigger (example: .price)")+field("cR","Reply text or link","area")+"<div id='cList'></div>";
  function list(){return json("wa_commands",[])}
  function store(l){set("wa_commands",JSON.stringify(l));paint()}
  function paint(){var box=$("cList");box.innerHTML="";list().forEach(function(c,i){
    var p=document.createElement("div");p.className="out";p.textContent=c.trigger+(c.enabled?"":" (off)")+" → "+c.reply;box.appendChild(p);
    [["Test Reply",function(){alert(c.enabled?c.reply:"This command is disabled.")}],["Edit",function(){editing=i;$("cT").value=c.trigger;$("cR").value=c.reply}],
     [c.enabled?"Disable":"Enable",function(){var l=list();l[i].enabled=!l[i].enabled;store(l)}],["Delete",function(){var l=list();l.splice(i,1);editing=-1;store(l)}]].forEach(function(a){
      var b=document.createElement("button");b.className="btn dark";b.textContent=a[0];b.onclick=a[1];box.appendChild(b)});});}
  function add(t,f){var b=document.createElement("button");b.className="btn";b.textContent=t;b.onclick=f;wrapDiv.insertBefore(b,$("cList"));}
  add("Add / Save Command",function(){var t=$("cT").value.trim().toLowerCase(),r=$("cR").value.trim(),l=list();
    if(!/^\.[a-z0-9_]{1,30}$/.test(t))return alert("Trigger must start with a dot and have no spaces.");
    if(SYS.indexOf(t)>=0)return alert(t+" is a system command.");
    if(!r)return alert("Enter a reply.");
    if(l.some(function(c,i){return c.trigger===t&&i!==editing}))return alert("This trigger already exists.");
    var c={trigger:t,replyType:"text",reply:r,enabled:true};if(editing>=0&&l[editing])l[editing]=c;else l.push(c);editing=-1;$("cT").value=$("cR").value="";store(l);});
  add("Copy Menu",function(){copyText(SYS.concat(list().filter(function(c){return c.enabled}).map(function(c){return c.trigger})).join("\n"),"Menu copied.")});
  paint();
}

/* ---- AI Ultra HD status ---- */
function ultra(){show("AI ULTRA HD","AI enhancement needs a server.","<div class='out'>0 credits\nStatus: Not connected\n\nAI Ultra HD is not connected yet. No photo is sent anywhere.</div>");btn("Back to Editor",function(){openTool("editor","DIGIFIX APP")});}

/* ---- Admin design ---- */
var admin=window.showAdminPanel;
window.showAdminPanel=function(){
  admin();if(!adminOn)return;
  function changed(m){parent.postMessage("digifix-design","*");alert(m)}
  btn("Design 1 (Purple)",function(){set("digifix_admin_design_choice","1");changed("Design 1 applied.")});
  btn("Design 2 (Red Blue)",function(){set("digifix_admin_design_choice","2");changed("Design 2 applied.")});
  var l=document.createElement("label");l.textContent="Change Design Picture (this device only)";pBody.appendChild(l);
  var f=document.createElement("input");f.type="file";f.accept="image/*";pBody.appendChild(f);
  f.onchange=function(){var file=f.files[0];if(!file)return;var im=new Image();im.onload=function(){
    var s=Math.min(1,1080/im.width),c=document.createElement("canvas");c.width=im.width*s;c.height=im.height*s;c.getContext("2d").drawImage(im,0,0,c.width,c.height);
    set("digifix_custom_picture",c.toDataURL("image/jpeg",.85));changed("Picture changed. Nothing was cropped.");};im.src=URL.createObjectURL(file);};
  btn("Restore Original Picture",function(){del("digifix_custom_picture");changed("Original picture restored.")});
  btn("Reset",function(){if(!confirm("Reset Toolkit design and admin features?"))return;
    ["digifix_admin_design_choice","digifix_custom_picture","digifix_features","favs","digifix_editor_watermark_enabled"].forEach(del);remoteFeatures=remoteFeatures.filter(function(x){return !x.local});changed("Toolkit design has been reset.");});
};

var old=window.openTool;
window.openTool=function(kind,label){
  if(kind==="unban")return unban();
  if(kind==="resume")return resume();
  if(kind==="ultra")return ultra();
  old(kind,label);
  if(kind==="telegram")setTimeout(telegram,0);
  if(kind==="whatsapp")setTimeout(commands,0);
  if(kind==="editor"&&!/video/i.test(label||"")){wmButton();btn("AI Ultra HD",ultra);}
  if(kind==="settings")wmButton();
  if(kind==="store")btn("Resume Maker",resume);
};
POWER.splice(POWER.length-1,0,["RESUME MAKER","resume","\uD83D\uDCC4","Make your CV"]);
var grid=$("powerGrid"),last=grid.lastElementChild,n=last.cloneNode(true);
n.querySelector(".pic-name").innerHTML="RESUME <b>MAKER</b>";n.querySelector(".pic-sub").textContent="Make your CV";n.querySelector(".pic-ic").textContent="\uD83D\uDCC4";
n.setAttribute("onclick","openTool('resume','RESUME MAKER')");grid.insertBefore(n,last);
})();
