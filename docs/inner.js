/* Andar wale tools ke extra kaam. Design theme.css se aata hai (home jaisa). */
(function(){
var q=new URLSearchParams(location.search);
function embed(){if(q.get("embed")==="1"){var k=q.get("tool");document.getElementById("powerful").style.display=k==="powerful"?"":"none";window.scrollTo(0,0);}}
var old=window.openTool;
window.openTool=function(kind,label){
  old(kind,label);
  if(q.get("embed")==="1")document.getElementById("powerful").style.display=kind==="powerful"?"":"none";
  if(kind==="editor"&&/video/i.test(label||""))videoTool();
  if(kind==="whatsapp")link("Open Pair Code Site","https://ziddi-x-zalmi.web.app","Your own number only. Never share the pair code. The number can get banned.");
  if(kind==="ai")link("Open Amina Voice AI","https://amina-ai-b52d4.web.app","Voice chat needs the server to be online.");
  if(kind==="telegram")steps();
};
function link(t,u,note){
  var b=document.createElement("button"),p=document.createElement("p");b.className="btn";b.textContent=t;p.textContent=note;
  b.onclick=function(){if(window.Native)Native.open(u,t);else window.open(u,"_blank","noopener")};
  var body=document.getElementById("panelBody");body.appendChild(b);body.appendChild(p);
}
/* Telegram: agla step pehle wala hue baghair nahi */
function steps(){
  window._tg.user="";window._tg.token="";window._tg.running=false;
  var bc=window.tgBotConnectRaw||(window.tgBotConnectRaw=window.tgBotConnect),zu=window.tgZipUploadRaw||(window.tgZipUploadRaw=window.tgZipUpload);
  window.tgBotConnect=function(){if(!window._tg.user)return alert("First complete Step 1");bc();};
  window.tgZipUpload=function(){if(!window._tg.user)return alert("First complete Step 1");if(!window._tg.token)return alert("First complete Step 2");zu();};
}
function videoTool(){
  show("VIDEO ENHANCER","Clean up and filter a short video (up to 60 seconds)",
    '<label>Choose a video</label><input type="file" id="vFile" accept="video/*"><video id="vSrc" playsinline controls style="width:100%"></video><canvas id="vCan" style="width:100%"></canvas>'+
    '<label>Filter</label><select id="vFil" class="btn dark"></select><button class="btn" id="vGo">Make Enhanced Video</button><div class="out" id="vOut">The video plays once while it is processed. Keep this screen open. Output is WebM. Skin smoothing is light; spots are not removed.</div>');
  var F={"Clean Smooth":"saturate(1.15) brightness(1.08) contrast(1.05) blur(0.6px)","Soft Glow":"brightness(1.16) contrast(.98)","Film Look":"saturate(.85) contrast(1.14)","Warm Light":"saturate(1.15) brightness(1.07) sepia(.35)","Cool Fresh":"saturate(1.1) brightness(1.05) hue-rotate(18deg)","Black & White":"grayscale(1) contrast(1.08)"};
  var $=function(i){return document.getElementById(i)},v=$("vSrc"),c=$("vCan"),busy=false;
  Object.keys(F).forEach(function(n){$("vFil").add(new Option(n,n))});
  $("vFile").onchange=function(e){var f=e.target.files[0];if(f)v.src=URL.createObjectURL(f);};
  $("vGo").onclick=function(){
    var out=$("vOut");
    if(busy)return;if(!v.videoWidth){out.textContent="Choose a video first.";return;}
    if(v.duration>60){out.textContent="Please use a video of 60 seconds or less.";return;}
    if(!window.MediaRecorder||!c.captureStream){out.textContent="This phone cannot record video here.";return;}
    var s=Math.min(1,1280/Math.max(v.videoWidth,v.videoHeight));c.width=v.videoWidth*s&~1;c.height=v.videoHeight*s&~1;
    var x=c.getContext("2d"),st=c.captureStream(30),parts=[];
    try{(v.captureStream?v.captureStream().getAudioTracks():[]).forEach(function(t){st.addTrack(t)});}catch(e){}
    var r=new MediaRecorder(st,{videoBitsPerSecond:4000000});busy=true;out.textContent="Processing...";
    r.ondataavailable=function(e){if(e.data.size)parts.push(e.data)};
    r.onstop=function(){busy=false;var blob=new Blob(parts,{type:"video/webm"});window._video=blob;
      out.textContent="Video ready ("+Math.ceil(blob.size/1024)+" KB). ";
      var b=document.createElement("button");b.className="btn";b.textContent="Save Video";out.appendChild(b);
      b.onclick=function(){var fr=new FileReader();fr.onload=function(){
        if(window.Native)Native.save("digifix-video.webm",fr.result.split(",")[1],"video/webm");
        else{var a=document.createElement("a");a.href=fr.result;a.download="digifix-video.webm";a.click();}};fr.readAsDataURL(blob);};};
    function draw(){x.filter=F[$("vFil").value];x.drawImage(v,0,0,c.width,c.height);x.filter="none";if(wmOn()){x.font="bold "+Math.max(14,c.width*.045)+"px Arial";x.textAlign="right";x.fillStyle="#fff";x.fillText("\u24B9 digifix",c.width-12,c.height-14);}if(busy&&!v.ended)requestAnimationFrame(draw);}
    v.onended=function(){if(r.state!=="inactive")r.stop();};
    v.currentTime=0;v.play().then(function(){r.start();draw();}).catch(function(){busy=false;out.textContent="Could not play this video.";});
  };
}
embed();
var k=q.get("tool");if(q.get("embed")==="1"&&k&&k!=="owner"&&k!=="powerful"&&k!=="share")window.openTool(k,q.get("label")||"");
})();
