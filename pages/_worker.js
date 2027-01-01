const ICON = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 312 312'><rect width='312' height='312' fill='white'/> <path d='M191,277c11-13,73,.26,97-35c17-26,11-75,4-104c-7-27-21-56-44-73C191,23,82,45,49,108c-13,24-13,45-13,71c.35,34,13,64,42,84C107,283,138,267,166,280c-.33,.99-.66,2-1,3c-21,1-51,7-72-.25c-12-4-22-14-31-23c-25-24-35-52-36-86C25,78,107,24,198,37c28,4,54,18,72,40c31,37,55,137,19,176c-13,14-34,20-52,24c-15,3-32,10-46,.35Z'/> <path d='M220,133c-1-.66-3-1-4-2c.33-.99,.66-2,1-3c.66,.17,.66,.17,4,1c-.33,1-.66,3-1,4Z'/> <path d='M143,136c.33-1,.66-3,1-4c.99,0,2,0,3,0c0,1,0,3,0,4c-1,0-3,0-4,0Z'/> <path d='M163,196c6,8,11,60,30,48c10-6,6-60-3-66c-.14-.1-2-.6-2-.66c-.53-.1-.9-.11-1,.03c-8,2-25,18-31,3c-1-3-2-7-.59-10c5,.78,6,4,9,8c9-3,18-11,27-9c24,6,24,114-17,77c-8-7-20-42-11-51Z'/> <path d='M178,280c8,3,7,24,7,32c-2,0-4,0-6,0c-1-10-4-22-1-32Z'/> </svg>";
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const host = url.hostname;
    if (url.pathname === "/icon.svg" || url.pathname === "/favicon.svg") {
      return new Response(ICON, {headers:{"content-type":"image/svg+xml","cache-control":"public, max-age=86400"}});
    }
    if ((url.pathname === "/cat7.glb"||url.pathname==="/three.module.js"||url.pathname==="/GLTFLoader.js"||url.pathname==="/utils/BufferGeometryUtils.js"||url.pathname.startsWith("/sky-")||url.pathname==="/ship1.glb") && env && env.ASSETS) {
      const r = await env.ASSETS.fetch(request);
      const h = new Headers(r.headers);
      h.set("cache-control","public, max-age=604800, immutable");
      return new Response(r.body,{status:r.status,headers:h});
    }
    if (url.pathname === "/feed.xml" || url.pathname === "/rss.xml") {
      const r = await fetch("https://kubobeem.tech/feed.xml");
      return new Response(r.body, {status:r.status, headers:{"content-type":"application/rss+xml; charset=utf-8","cache-control":"public, max-age=3600"}});
    }
    const html = `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>kubobeem.com - くぁーの余ってるドメイン</title>
<meta name="description" content="くぁーの余ってるドメイン。水に kubobeem.tech が降ってくる。">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="alternate" type="application/rss+xml" title="日々のメモ" href="/feed.xml">
<style>
  html,body{margin:0;height:100%;overflow:hidden}
  body{background:#e9e4d8;background-image:radial-gradient(rgba(30,80,110,.20) 1.6px,transparent 1.7px);background-size:26px 26px;color:#1a1a1a;
       font-family:system-ui,-apple-system,"Hiragino Sans","Noto Sans JP",sans-serif;
       -webkit-user-select:none;user-select:none;touch-action:none}
  canvas{position:fixed;inset:0;display:block}
  #letters{pointer-events:none}
  #cards{position:fixed;inset:0;z-index:2;pointer-events:none;perspective:900px}
  .card{
    position:absolute;left:0;top:0;width:104px;height:104px;
    transform-style:preserve-3d;cursor:grab;touch-action:none;
  }
  .face{
    position:absolute;inset:0;border-radius:8px;
    background:linear-gradient(150deg,rgba(250,253,255,.85),rgba(215,240,252,.68));
    border:1.5px solid rgba(255,255,255,.85);
    box-shadow:inset 0 1.5px 1px rgba(255,255,255,.9),inset 0 -8px 14px rgba(10,70,110,.18);
    backdrop-filter:saturate(160%) brightness(1.03);
    -webkit-backdrop-filter:saturate(160%) brightness(1.03);
    display:flex;align-items:center;justify-content:center;text-align:center;
    padding:10px;font-size:12.5px;font-weight:700;line-height:1.45;color:#0b2c3d;
    overflow:hidden;backface-visibility:hidden;
  }
  .face.side{background:linear-gradient(180deg,rgba(120,195,235,.72),rgba(45,130,190,.68));}
  .face.front{background:linear-gradient(180deg,rgba(95,175,225,.75),rgba(25,105,170,.72));}
  .face.bottom{background:rgba(40,110,165,.55);}
  #cat3d{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}
  .part{position:absolute;left:0;top:0;transform-style:preserve-3d}
  .pf{position:absolute;inset:0;border-radius:3px}
  header{position:fixed;top:12px;left:12px;display:flex;align-items:center;gap:10px;
         padding:8px 16px 8px 8px;pointer-events:none;z-index:3;border-radius:999px;
         background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.55);
         box-shadow:inset 0 1.5px 1px rgba(255,255,255,.95),inset 0 -1.5px 2px rgba(255,255,255,.55),inset 1.5px 0 2px rgba(255,255,255,.5),inset -1.5px 0 2px rgba(255,255,255,.5),0 8px 24px rgba(20,60,100,.16);
         -webkit-backdrop-filter:saturate(170%) brightness(1.06);backdrop-filter:saturate(170%) brightness(1.06)}
  header img{width:40px;height:40px;border-radius:10px;border:2px solid #1a1a1a;background:#fff}
  header .t{font-size:15px;font-weight:700;line-height:1.25}
  header .s{font-size:11px;letter-spacing:.08em;opacity:.6}
  nav{position:fixed;left:0;right:0;bottom:18px;display:flex;gap:10px;justify-content:center;
      flex-wrap:wrap;padding:0 12px;z-index:3}
  nav a{display:inline-block;padding:13px 28px;border:1px solid rgba(255,255,255,.7);border-radius:999px;
    color:#10222e;background:rgba(255,255,255,.03);position:relative;overflow:hidden;text-decoration:none;font-size:16px;font-weight:700;
    box-shadow:inset 0 1.5px 1px rgba(255,255,255,.98),inset 0 -1.5px 2px rgba(255,255,255,.6),inset 1.5px 0 2px rgba(255,255,255,.55),inset -1.5px 0 2px rgba(255,255,255,.55),0 10px 28px rgba(8,50,90,.28);
    -webkit-backdrop-filter:saturate(180%) brightness(1.07);backdrop-filter:saturate(180%) brightness(1.07)}
  nav a:hover{background:rgba(255,255,255,.24)}
  nav a:active{transform:translateY(1px)}
  nav a.rss{padding:13px 18px;font-size:13px;font-weight:600}
  .hint{position:fixed;top:76px;left:0;right:0;text-align:center;font-size:12px;
        letter-spacing:.12em;opacity:.5;pointer-events:none;z-index:3}
body.night{color:#e8f2fa}body.night #wx,body.night .hint{color:#dbe9f5}</style>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs id="lgdefs"></defs></svg>
<canvas id="gl"></canvas>
<canvas id="letters"></canvas>
<div id="cards"></div><canvas id="cat3d"></canvas><div id="wx" style="position:fixed;right:14px;top:14px;font-size:12px;letter-spacing:.1em;opacity:.65;pointer-events:none;z-index:2"></div><div id="catload" style="position:fixed;left:0;right:0;top:58%;text-align:center;font-size:12px;letter-spacing:.15em;opacity:.55;pointer-events:none;z-index:2">猫よびだし中</div>
<header>
  <img src="/icon.svg" alt="くぁー" width="40" height="40">
  <div><div class="t">くぁーの余ってるドメイン</div><div class="s">kubobeem.com</div></div>
</header>
<div class="hint">1本指でかき回す　2本指で視点回転・ズーム</div>
<nav>
  <a href="https://kubobeem.me/">kubobeem.me</a>
  <a href="https://kubobeem.tech/">kubobeem.tech</a>
</nav>
<script>
(function(){
"use strict";
var reduced=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
/* ---------- camera (shared JS / GLSL) ---------- */
var CAM=[2.2,1.85,3.3],TGT=[0,-0.25,0],FOVT=0.62; // tan(half fov)
var az=0.588,el=0.50,camK=1.29,azV=0,elV=0;
function updateCam(){
  var r=4.05*camK;
  CAM=[Math.sin(az)*Math.cos(el)*r,TGT[1]+Math.sin(el)*r,Math.cos(az)*Math.cos(el)*r];
  FWD=norm([TGT[0]-CAM[0],TGT[1]-CAM[1],TGT[2]-CAM[2]]);
  RIGHT=norm(cross(FWD,[0,1,0]));UP=cross(RIGHT,FWD);
}
function norm(a){var l=Math.hypot(a[0],a[1],a[2]);return[a[0]/l,a[1]/l,a[2]/l];}
function cross(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
var FWD=norm([TGT[0]-CAM[0],TGT[1]-CAM[1],TGT[2]-CAM[2]]);
var RIGHT=norm(cross(FWD,[0,1,0]));
var UP=cross(RIGHT,FWD);
var PW=3.8,PD=3.4,DEPTH=2.2; // pool half width/depth, floor depth
var W=0,H=0,DPR=1;
function project(p){
  var d=[p[0]-CAM[0],p[1]-CAM[1],p[2]-CAM[2]];
  var z=dot(d,FWD),x=dot(d,RIGHT),y=dot(d,UP),asp=W/H;
  return {x:(x/(z*FOVT*asp)*0.5+0.5)*W, y:(0.5-y/(z*FOVT))*H, scale:1/z};
}
function rayToWater(sx,sy){
  var asp=W/H,nx=(sx/W*2-1)*FOVT*asp,ny=(1-sy/H*2)*FOVT;
  var dir=norm([FWD[0]+RIGHT[0]*nx+UP[0]*ny,
                FWD[1]+RIGHT[1]*nx+UP[1]*ny,
                FWD[2]+RIGHT[2]*nx+UP[2]*ny]);
  if(dir[1]>=-0.001)return null;
  var t=-CAM[1]/dir[1];
  var x=CAM[0]+dir[0]*t,z=CAM[2]+dir[2]*t;
  if(x<-PW||x>PW||z<-PD||z>PD)return null;
  return {x:x,z:z};
}
/* ---------- heightfield simulation ---------- */
var NX=272,NZ=244;
var h=new Float32Array(NX*NZ),v=new Float32Array(NX*NZ);
function idx(x,z){return z*NX+x;}
function addDrop(px,pz,radius,strength){
  var cx=(px/PW*0.5+0.5)*(NX-1),cz=(pz/PD*0.5+0.5)*(NZ-1);
  var r=Math.max(2,radius*NX/(2*PW));
  var x0=Math.max(1,Math.floor(cx-r)),x1=Math.min(NX-2,Math.ceil(cx+r));
  var z0=Math.max(1,Math.floor(cz-r)),z1=Math.min(NZ-2,Math.ceil(cz+r));
  for(var z=z0;z<=z1;z++)for(var x=x0;x<=x1;x++){
    var d=Math.hypot(x-cx,z-cz)/r;
    if(d<1)v[idx(x,z)]+=strength*Math.cos(d*Math.PI*0.5);
  }
}
function stepSim(){
  for(var z=1;z<NZ-1;z++){
    var row=z*NX;
    for(var x=1;x<NX-1;x++){
      var i=row+x;
      var avg=(h[i-1]+h[i+1]+h[i-NX]+h[i+NX])*0.25;
      v[i]+=(avg-h[i])*0.42-h[i]*0.004;
      v[i]*=0.988;
    }
  }
  for(var i=0;i<h.length;i++){h[i]+=v[i];if(h[i]>0.6)h[i]=0.6;if(h[i]<-0.6)h[i]=-0.6;}
}
function heightAt(px,pz){
  var x=Math.max(0,Math.min(NX-1,Math.round((px/PW*0.5+0.5)*(NX-1))));
  var z=Math.max(0,Math.min(NZ-1,Math.round((pz/PD*0.5+0.5)*(NZ-1))));
  return h[idx(x,z)];
}
/* ---------- WebGL ---------- */
var cv=document.getElementById("gl");
var gl=cv.getContext("webgl",{antialias:true})||cv.getContext("experimental-webgl");
var lc=document.getElementById("letters"),lctx=lc.getContext("2d");
function resize(){
  DPR=Math.min(window.devicePixelRatio||1,2);
  W=window.innerWidth;H=window.innerHeight;
  var asp=W/H,k=asp<1?Math.min(1.3,Math.max(1,0.58/asp)):1.0;
  camK=k;updateCam();
  [cv,lc].forEach(function(c){
    c.width=W*DPR;c.height=H*DPR;
    c.style.width=W+"px";c.style.height=H+"px";
  });
  if(gl)gl.viewport(0,0,cv.width,cv.height);
  lctx.setTransform(DPR,0,0,DPR,0,0);
}
window.addEventListener("resize",resize);

var VS="attribute vec2 p;varying vec2 uv;void main(){uv=p;gl_Position=vec4(p,0.,1.);}";
var FS=[
"precision highp float;",
"varying vec2 uv;",
"uniform sampler2D tex;",
"uniform float aspect,time;uniform vec3 skyCol,skyTop;uniform float sunI;uniform sampler2D skyTex;uniform float skyOn;",
"uniform vec3 cam,fwd,right,upv;",
"const float PW=3.8,PD=3.4,DEPTH=2.2,FOVT=0.62;",
"float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}",
"vec3 tileColor(vec2 p,vec3 base){",
"  float n=hash(floor(p*3.0))*0.05+hash(floor(p*9.0))*0.03;",
"  return base*(0.94+n);",
"}",
"vec4 sampleH(vec2 pool){", // pool coords -> texture
"  vec2 t=vec2(pool.x/PW*0.5+0.5,pool.y/PD*0.5+0.5);",
"  return texture2D(tex,t);",
"}",
"float caustic(vec2 pool){",
"  float e=0.035;",
"  float c=sampleH(pool).b;",
"  float lap=sampleH(pool+vec2(e,0.)).b+sampleH(pool-vec2(e,0.)).b",
"           +sampleH(pool+vec2(0.,e)).b+sampleH(pool-vec2(0.,e)).b-4.0*c;",
"  float k=clamp(0.55-lap*2.6,0.0,1.6);",
"  return pow(k,3.0);",
"}",
"void main(){",
"  vec2 ndc=uv;",
"  vec3 dir=normalize(fwd+right*ndc.x*FOVT*aspect+upv*ndc.y*FOVT);",
"  vec3 bg=mix(skyCol,skyTop,smoothstep(0.28,0.95,ndc.y));",
"  if(skyOn>0.5){vec2 suv=vec2(atan(dir.z,dir.x)/6.28318+0.5,clamp(0.52-dir.y*0.85,0.02,0.98));bg=texture2D(skyTex,suv).rgb;}",
"  vec3 col=bg;",
"  float bestT=1e9;vec3 solid=bg;bool hitSolid=false;",
"  // floor",
"  if(dir.y<-0.001){",
"    float t=(-DEPTH-cam.y)/dir.y;",
"    vec3 p=cam+dir*t;",
"    if(t>0.){",
"      bestT=t;hitSolid=true;",
"      vec3 tc=tileColor(p.xz,vec3(0.03,0.30,0.46));",
"      float ca=caustic(p.xz);",
"      solid=tc*(0.75+ca*0.9)+vec3(0.5,0.85,0.95)*ca*0.35;",
"    }",
"  }",
"  if(hitSolid)col=solid;",
"  // water surface",
"  if(dir.y<-0.001){",
"    float t=-cam.y/dir.y;",
"    vec3 p=cam+dir*t;",
"    if(t>0.&&t<bestT){",
"      vec4 s=sampleH(clamp(p.xz,vec2(-PW,-PD),vec2(PW,PD)));",
"      vec2 nxy=s.rg*2.0-1.0;",
"      float inSim=smoothstep(PW,PW*0.75,abs(p.x))*smoothstep(PD,PD*0.75,abs(p.z));",
"      nxy*=inSim;",
"      nxy+=vec2(sin(p.x*2.1+time*1.3)+sin(p.z*3.7-time*1.7),",
"                cos(p.z*2.6+time*1.1)+cos(p.x*4.3+time*1.9))*0.045;",
"      vec3 n=normalize(vec3(-nxy.x*1.35,1.0,-nxy.y*1.35));",
"      vec3 view=normalize(cam-p);",
"      float fres=pow(1.0-max(dot(view,n),0.0),3.0);",
"      fres=mix(0.04,1.0,fres);",
"      // refraction: look at floor through displaced point",
"      vec2 fp=clamp(p.xz+n.xz*0.42,vec2(-PW,-PD),vec2(PW,PD));",
"      vec3 floorCol=tileColor(fp,vec3(0.05,0.38,0.55));",
"      float ca=caustic(fp)*inSim;",
"      floorCol=mix(vec3(0.02,0.30,0.48),floorCol,inSim);",
"      floorCol=floorCol*(0.8+ca*1.0)+vec3(0.55,0.9,1.0)*ca*0.4;",
"      vec3 waterTint=vec3(0.02,0.34,0.52);",
"      vec3 refr=mix(floorCol,waterTint,0.38);",
"      vec3 sky=mix(skyCol,skyTop,clamp(n.y,0.,1.));",
"      if(skyOn>0.5){vec3 rd=reflect(-view,n);vec2 suv2=vec2(atan(rd.z,rd.x)/6.28318+0.5,clamp(0.52-rd.y*0.85,0.02,0.98));sky=texture2D(skyTex,suv2).rgb;}",
"      vec3 sunDir=normalize(vec3(-0.45,0.8,0.35));",
"      vec3 hv=normalize(view+sunDir);",
"      float spec=pow(max(dot(n,hv),0.0),240.0)*0.55*sunI;",
"      float spec2=pow(max(dot(n,hv),0.0),36.0)*0.18;",
"      col=mix(refr,sky,fres*0.75)+vec3(1.0,0.98,0.92)*(spec+spec2);",
"      float fog=smoothstep(3.0,11.0,t);",
"      col=mix(col,skyCol,fog);",
"    }",
"  }",
"  // gentle vignette",
"  col*=1.0-0.10*pow(length(ndc*vec2(0.75,1.0)),2.0);",
"  gl_FragColor=vec4(col,1.0);",
"}"
].join(String.fromCharCode(10));

var tex=null,prog=null,uni={};
if(gl){
  function shader(type,src){
    var sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);
    if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))console.log(gl.getShaderInfoLog(sh));
    return sh;
  }
  prog=gl.createProgram();
  gl.attachShader(prog,shader(gl.VERTEX_SHADER,VS));
  gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,FS));
  gl.linkProgram(prog);gl.useProgram(prog);
  var buf=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buf);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  var loc=gl.getAttribLocation(prog,"p");
  gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  ["tex","aspect","time","cam","fwd","right","upv","skyCol","skyTop","sunI","skyTex","skyOn"].forEach(function(n){
    uni[n]=gl.getUniformLocation(prog,n);
  });
  tex=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
}
var texData=new Uint8Array(NX*NZ*4);
function uploadTex(){
  for(var z=0;z<NZ;z++)for(var x=0;x<NX;x++){
    var i=idx(x,z),o=i*4;
    var hx=h[idx(Math.min(NX-1,x+1),z)]-h[idx(Math.max(0,x-1),z)];
    var hz=h[idx(x,Math.min(NZ-1,z+1))]-h[idx(x,Math.max(0,z-1))];
    texData[o]=Math.max(0,Math.min(255,(hx*2.2+0.5)*255));
    texData[o+1]=Math.max(0,Math.min(255,(hz*2.2+0.5)*255));
    texData[o+2]=Math.max(0,Math.min(255,(h[i]*1.6+0.5)*255));
    texData[o+3]=255;
  }
  gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,NX,NZ,0,gl.RGBA,gl.UNSIGNED_BYTE,texData);
}
/* ---------- falling articles (kubobeem.tech RSS) ---------- */
var articles=[],cards=[],cardSeq=0;
function spawnCard(px,pz){
  if(!articles.length)return;
  var a=articles[cardSeq%articles.length];cardSeq++;
  var el=document.createElement("div");
  el.className="card";el.title=a.title;
  var H2=52;
  [["top","rotateX(90deg) translateZ("+H2+"px)",a.title],
   ["front","translateZ("+H2+"px)",""],
   ["back","rotateY(180deg) translateZ("+H2+"px)",""],
   ["right","rotateY(90deg) translateZ("+H2+"px)",""],
   ["left","rotateY(-90deg) translateZ("+H2+"px)",""],
   ["bottom","rotateX(-90deg) translateZ("+H2+"px)",""]
  ].forEach(function(f){
    var face=document.createElement("div");
    face.className="face "+(f[0]==="top"?"":f[0]==="front"?"front":f[0]==="bottom"?"bottom":"side");
    face.style.transform=f[1];face.textContent=f[2];
    el.appendChild(face);
  });
  el.addEventListener("pointerdown",function(ev){
    ev.stopPropagation();
    var card=cards.find(function(c){return c.el===el;});
    if(!card)return;
    card.grabbed=true;card.grabMoved=0;card.grabT=Date.now();
    card.grabX=ev.clientX;card.grabY=ev.clientY;
    el.setPointerCapture(ev.pointerId);
  });
  el.addEventListener("pointermove",function(ev){
    var card=cards.find(function(c){return c.el===el;});
    if(!card||!card.grabbed)return;
    card.grabMoved+=Math.abs(ev.movementX||0)+Math.abs(ev.movementY||0);
    var pool=rayToWater(ev.clientX,ev.clientY);
    if(pool){
      card.px=Math.max(-PW*0.85,Math.min(PW*0.85,pool.x));
      card.pz=Math.max(-PD*0.8,Math.min(PD*0.88,pool.z));
      if(card.state===1&&Math.random()<0.6)addDrop(card.px,card.pz,0.09,-0.16);
    }
  });
  function release(ev){
    var card=cards.find(function(c){return c.el===el;});
    if(!card||!card.grabbed)return;
    card.grabbed=false;
    if(card.grabMoved<8&&Date.now()-card.grabT<350){
      window.open(a.link,"_blank");
    }else if(card.state===1){
      addDrop(card.px,card.pz,0.15,0.35); // pop back up splash
      card.vy=1.6;
    }
  }
  el.addEventListener("pointerup",release);
  el.addEventListener("pointercancel",release);
  document.getElementById("cards").appendChild(el);
  if(window.__lgApply)window.__lgApply(el.firstChild);
  cards.push({title:a.title,link:a.link,el:el,px:px,pz:pz,y:-60,vy:0,state:0,age:0,alpha:1,
    rot:(Math.random()-0.5)*0.16,vr:(Math.random()-0.5)*0.006,
    spin:Math.random()*360,phase:Math.random()*6.28,sink:0,svy:0,grabbed:false,sx:0,sy:0,w:0,h:0,
    py:1.7,vy:0,vx:0,vz:0,tiltA:0,tiltV:0,yawA:0,yawV:0,
    density:0.62+((a.title.split("").reduce(function(acc,c){return acc+c.charCodeAt(0)*7;},0)%100)/100)*0.78});
  
}
function dropArticles(n){return;
  for(var i=0;i<n;i++){
    (function(i){
      setTimeout(function(){
        var px=0,pz=0,tries=0;
        do{
          var far=Math.random()<0.45;
          px=(Math.random()*2-1)*PW*(far?0.92:0.66);
          pz=far?-1.85+Math.random()*0.85:-0.45+Math.random()*1.05;tries++;
        }while(tries<12&&cards.some(function(c){return Math.hypot(c.px-px,c.pz-pz)<0.85;}));
        spawnCard(px,pz);
      },i*900);
    })(i);
  }
}
fetch("/feed.xml").then(function(r){return r.text();}).then(function(txt){
  var doc=new DOMParser().parseFromString(txt,"text/xml");
  var items=doc.querySelectorAll("item");
  items.forEach(function(it){
    var t=it.querySelector("title"),l=it.querySelector("link");
    if(t&&l)articles.push({title:t.textContent.trim(),link:l.textContent.trim()});
  });
  // shuffle a bit so it is not always newest-first
  articles.sort(function(){return Math.random()-0.5;});
  dropArticles(4);
}).catch(function(){
  articles=[{title:"kubobeem.tech",link:"https://kubobeem.tech/"}];
  dropArticles(4);
});
/* ---------- interaction: 1 finger water, 2 fingers orbit ---------- */
var pointers=new Map(),lastPool=null,orbitMid=null,orbitDist=0;
function pointerPool(e){return rayToWater(e.clientX,e.clientY);}
cv.addEventListener("pointerdown",function(e){
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  cv.setPointerCapture(e.pointerId);
  if(pointers.size===1){
    var p=pointerPool(e);lastPool=p;
    if(p)addDrop(p.x,p.z,0.16,-0.55);
  }else if(pointers.size===2){
    var pts=[...pointers.values()];
    orbitMid={x:(pts[0].x+pts[1].x)/2,y:(pts[0].y+pts[1].y)/2};
    orbitDist=Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y);
    lastPool=null;azV=0;elV=0;
  }
});
function endPointer(e){
  pointers.delete(e.pointerId);
  if(pointers.size<2)orbitMid=null;
  if(pointers.size===0)lastPool=null;
}
cv.addEventListener("pointerup",endPointer);
cv.addEventListener("pointercancel",endPointer);
cv.addEventListener("pointermove",function(e){
  if(pointers.has(e.pointerId))pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pointers.size>=2&&orbitMid){
    var pts=[...pointers.values()];
    var mid={x:(pts[0].x+pts[1].x)/2,y:(pts[0].y+pts[1].y)/2};
    var dist=Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y);
    var dx=mid.x-orbitMid.x,dy=mid.y-orbitMid.y;
    az-=dx*0.006;el=Math.max(0.14,Math.min(1.18,el+dy*0.0042));
    azV=-dx*0.006;elV=dy*0.0042;
    if(orbitDist>0)camK=Math.max(0.75,Math.min(1.9,camK*orbitDist/Math.max(20,dist)));
    orbitMid=mid;orbitDist=dist;updateCam();
    return;
  }
  var p=pointerPool(e),down=pointers.size===1;
  if(p&&lastPool){
    var d=Math.hypot(p.x-lastPool.x,p.z-lastPool.z);
    if(d>0.02){
      addDrop(p.x,p.z,0.11,down?-0.34:-0.16);
      // current pushes floating cubes along the stir
      for(var i=0;i<cards.length;i++){var c=cards[i];
        if(c.state===1&&Math.hypot(c.px-p.x,c.pz-p.z)<0.7){
          c.vx+=(p.x-lastPool.x)*0.06;c.vz+=(p.z-lastPool.z)*0.06;
        }}
      lastPool=p;
    }
  }else if(p&&!down){
    addDrop(p.x,p.z,0.09,-0.07);lastPool=p;
  }
});

/* ---------- walking cat (Quaternius CC0, via Poly Pizza) ---------- */
var cat={x:0.2,z:-0.5,heading:0.6,speed:0.0042,phase:0,turn:0,stepT:0,foot:1};
window.__catState=function(){return cat;};
window.__addDrop=addDrop;
window.__camState=function(){return {cam:CAM,tgt:TGT,fov:FOVT};};
function updateCat(t){
  cat.turn+=(Math.random()-0.5)*0.004;cat.turn*=0.96;
  var edge=Math.max(Math.abs(cat.x)/0.95,Math.abs(cat.z+0.55)/0.65);
  if(edge>0.85){
    var toCenter=Math.atan2(-cat.x,-0.55-cat.z);
    var diff=((toCenter-cat.heading+Math.PI*3)%(Math.PI*2))-Math.PI;
    cat.heading+=diff*0.03;
  }
  cat.heading+=cat.turn;
  cat.x+=Math.sin(cat.heading)*cat.speed;
  cat.z+=Math.cos(cat.heading)*cat.speed;
  cat.x=Math.max(-1.05,Math.min(1.05,cat.x));
  cat.z=Math.max(-1.3,Math.min(0.05,cat.z));
  cat.phase+=0.16;cat.stepT+=1;
  if(Math.floor(performance.now()*0.0055/Math.PI)!==cat.lastStep){cat.lastStep=Math.floor(performance.now()*0.0055/Math.PI); // footfall ripple, alternating feet
    cat.stepT=0;cat.foot*=-1;
    var F=window.__feet;
    if(F){
      var fi=cat.foot>0?0:1;
      addDrop(F[fi][0],F[fi][1],0.085,-0.045);
      addDrop(F[3-fi][0],F[3-fi][1],0.08,-0.038);
    }
  }
}

var skyTexture=gl?gl.createTexture():null,skyReady=false;
(function(){
  var h=(new Date().getUTCHours()+9)%24;
  var name=h>=5&&h<9?"morning2":(h>=9&&h<17?"day2":"night5");
  var img=new Image();
  img.onload=function(){
    if(!gl)return;
    gl.bindTexture(gl.TEXTURE_2D,skyTexture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    skyReady=true;
  };
  img.src="/sky-"+name+".webp";
})();
/* ---------- Tokyo weather ---------- */
var WX={rain:0,wind:0.3,sun:1,sky:[0.78,0.87,0.90],top:[0.96,0.97,0.96],label:""};
function applyWeather(){
  var el=document.getElementById("wx");
  if(el&&WX.label)el.textContent=WX.label;
}
fetch("https://api.open-meteo.com/v1/forecast?latitude=35.68&longitude=139.69&current=temperature_2m,precipitation,weather_code,wind_speed_10m,is_day&timezone=Asia%2FTokyo")
.then(function(r){return r.json();}).then(function(d){
  var c=d.current,code=c.weather_code;
  WX.rain=c.precipitation>0?Math.min(1,0.3+c.precipitation):(code>=51&&code<=82?0.5:0);
  WX.wind=Math.min(1,c.wind_speed_10m/30);
  var cloudy=code>=2;
  if(!c.is_day){WX.sky=[0.30,0.42,0.58];WX.top=[0.12,0.20,0.36];WX.sun=0.6;document.body.classList.add('night');}
  else if(WX.rain>0){WX.sky=[0.55,0.63,0.70];WX.top=[0.72,0.78,0.82];WX.sun=0.3;}
  else if(cloudy){WX.sky=[0.68,0.76,0.82];WX.top=[0.86,0.90,0.92];WX.sun=0.55;}
  else{WX.sky=[0.72,0.86,0.92];WX.top=[0.95,0.98,0.99];WX.sun=1.1;}
  var names={0:"快晴",1:"晴れ",2:"晴れ時々曇り",3:"曇り",45:"霧",48:"霧",51:"小雨",53:"雨",55:"雨",61:"雨",63:"雨",65:"大雨",71:"雪",73:"雪",75:"大雪",80:"にわか雨",81:"にわか雨",82:"大雨",95:"雷雨"};
  WX.label="東京 "+(names[code]||"")+" "+Math.round(c.temperature_2m)+"℃";
  applyWeather();
}).catch(function(){});
/* ---------- main loop ---------- */
resize();
for(var k=0;k<0;k++)addDrop((Math.random()*2-1)*PW*0.8,(Math.random()*2-1)*PD*0.8,0.12,-0.3);
if(!reduced)setInterval(function(){if(cards.length<36)dropArticles(1);},5500);
if(!reduced)setInterval(function(){
  var fl=cards.filter(function(c){return c.state===1;});
  if(fl.length){var c=fl[Math.floor(Math.random()*fl.length)];
    addDrop(c.px,c.pz,0.07,-0.10);}
},900);
var t=0;
function frame(){
  if(pointers.size<2&&(Math.abs(azV)>0.0002||Math.abs(elV)>0.0002)){
    az+=azV;el=Math.max(0.14,Math.min(1.18,el+elV));
    azV*=0.94;elV*=0.94;updateCam();
  }
  t+=0.016;
  if(!reduced){stepSim();stepSim();}
  if(gl){
    uploadTex();
    gl.uniform1i(uni.tex,0);
    gl.uniform1f(uni.aspect,W/H);
    gl.uniform1f(uni.time,t);
    gl.uniform3f(uni.skyCol,WX.sky[0],WX.sky[1],WX.sky[2]);
    gl.uniform3f(uni.skyTop,WX.top[0],WX.top[1],WX.top[2]);
    gl.uniform1f(uni.sunI,WX.sun);
    gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,skyTexture);
    gl.uniform1i(uni.skyTex,1);gl.uniform1f(uni.skyOn,skyReady?1:0);
    gl.activeTexture(gl.TEXTURE0);
    gl.uniform3fv(uni.cam,CAM);
    gl.uniform3fv(uni.fwd,FWD);
    gl.uniform3fv(uni.right,RIGHT);
    gl.uniform3fv(uni.upv,UP);
    gl.drawArrays(gl.TRIANGLES,0,3);
  }
  // article blocks: real buoyancy physics, density varies per article
  for(var li=cards.length-1;li>=0;li--){
    var L=cards[li];L.age++;
    var halfH=0.16;
    var surfH=heightAt(L.px,L.pz)*0.14;
    if(L.state===0){ // falling through air
      L.vy-=0.028;L.py+=L.vy;L.spin+=6;
      if(L.py-halfH<=surfH){
        L.state=1;
        addDrop(L.px,L.pz,0.20,-0.35-Math.abs(L.vy)*1.1);
      }
    }else{
      for(var sub2=0;sub2<2;sub2++){
        var surfH2=heightAt(L.px,L.pz)*0.14;
        var sub=Math.max(0,Math.min(1,(surfH2-(L.py-halfH))/(2*halfH)));
        // gravity vs buoyancy, mass = density
        var acc=-0.011+sub/L.density*0.011;
        // quadratic water drag + linear
        acc-=L.vy*Math.abs(L.vy)*1.9*sub+L.vy*0.035*sub;
        if(L.grabbed)acc+=(-0.42-L.py)*0.004;
        L.vy+=acc;L.py+=L.vy;
        var floorY=-DEPTH+halfH+0.02;
        if(L.py<floorY){L.py=floorY;if(L.vy<0)L.vy*=-0.22;}
        if(L.py>0.4){L.py=0.4;L.vy*=-0.3;}
        // horizontal: wave slope push + drag
        var slopeX=(heightAt(L.px+0.18,L.pz)-heightAt(L.px-0.18,L.pz));
        var slopeZ=(heightAt(L.px,L.pz+0.18)-heightAt(L.px,L.pz-0.18));
        L.vx+=slopeX*0.0016*sub;L.vz+=slopeZ*0.0016*sub;
        var hd=sub>0?0.985:0.999;
        L.vx*=hd;L.vz*=hd;
        L.px+=L.vx;L.pz+=L.vz;
        if(L.px<-PW*0.88){L.px=-PW*0.88;L.vx=Math.abs(L.vx)*0.55;}
        if(L.px>PW*0.88){L.px=PW*0.88;L.vx=-Math.abs(L.vx)*0.55;}
        if(L.pz<-PD*0.9){L.pz=-PD*0.9;L.vz=Math.abs(L.vz)*0.55;}
        if(L.pz>PD*0.9){L.pz=PD*0.9;L.vz=-Math.abs(L.vz)*0.55;}
        // tilt: buoyancy torque toward wave slope, damped spring
        var tiltTarget=Math.max(-0.5,Math.min(0.5,slopeX*2.2));
        L.tiltV+=(tiltTarget-L.tiltA)*0.02*sub-L.tiltV*0.08;
        L.tiltA+=L.tiltV;
        L.yawV*=0.97;L.yawA+=L.yawV;
      }
      var subNow=Math.max(0,Math.min(1,(surfH-(L.py-halfH))/(2*halfH)));
      if(Math.abs(L.vy)>0.03&&subNow>0&&subNow<1&&Math.random()<0.6)
        addDrop(L.px,L.pz,0.09,L.vy>0?0.13:-0.15);
      // cube-cube collision with mass
      for(var oi=0;oi<cards.length;oi++){
        var O=cards[oi];if(O===L||O.state!==1||oi<li)continue;
        var dx=L.px-O.px,dz=L.pz-O.pz,dy=L.py-O.py;
        var d=Math.hypot(dx,dz),minD=0.52;
        if(d>0.001&&d<minD&&Math.abs(dy)<0.34){
          var nx=dx/d,nz=dz/d,overlap=minD-d;
          var mL=L.density,mO=O.density,mt=mL+mO;
          L.px+=nx*overlap*(mO/mt);L.pz+=nz*overlap*(mO/mt);
          O.px-=nx*overlap*(mL/mt);O.pz-=nz*overlap*(mL/mt);
          var vn=(L.vx-O.vx)*nx+(L.vz-O.vz)*nz;
          if(vn<0){
            var j=-(1+0.45)*vn/(1/mL+1/mO);
            L.vx+=j/mL*nx;L.vz+=j/mL*nz;
            O.vx-=j/mO*nx;O.vz-=j/mO*nz;
            L.yawV+=j*0.15;O.yawV-=j*0.15;
            L.tiltV+=j*0.1;O.tiltV-=j*0.1;
            if(Math.abs(vn)>0.008)addDrop((L.px+O.px)/2,(L.pz+O.pz)/2,0.10,-0.12);
          }
        }
      }
      L.spin+=(Math.round(L.spin/360)*360-L.spin)*0.08;
      
    }
    if(L.alpha<=0){L.el.remove();cards.splice(li,1);continue;}
    var proj=project([L.px,L.py,L.pz]);
    var sc=Math.max(0.8,Math.min(1.25,proj.scale*2.5));
    var depthFade=L.py<0?Math.max(0.45,1+L.py*0.28):1;
    var slope=(heightAt(L.px+0.15,L.pz)-heightAt(L.px-0.15,L.pz))*40;
    var tilt=L.state===1?50+L.tiltA*57.3
                         :Math.sin(L.spin*Math.PI/180)*62;
    var yaw=L.state===1?-24-(az-0.588)*57.3+L.yawA*57.3
                        :Math.cos(L.spin*Math.PI/180)*18;
    var fade=Math.max(0,L.alpha*depthFade);
    for(var fi=0;fi<L.el.children.length;fi++)
      L.el.children[fi].style.opacity=fade;
    L.el.style.transform=
      "translate("+proj.x+"px,"+proj.y+"px) translate(-50%,-50%) "+
      (L.state===1
        ?"perspective(900px) rotateX("+(-tilt)+"deg) rotateY("+yaw+"deg) scale("+sc+")"
        :"perspective(900px) rotateX("+L.spin+"deg) rotateY("+(L.spin*0.7)+"deg) scale("+sc+")");
  }
  updateCat(t);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* ---------- Liquid Glass: edge refraction displacement maps ---------- */
(function(){
  var defs=document.getElementById("lgdefs");
  var NS="http://www.w3.org/2000/svg";
  function sdf(x,y,w,h,r){
    var qx=Math.abs(x-w/2)-(w/2-r),qy=Math.abs(y-h/2)-(h/2-r);
    var ax=Math.max(qx,0),ay=Math.max(qy,0);
    return Math.hypot(ax,ay)+Math.min(Math.max(qx,qy),0)-r;
  }
  function makeMap(w,h,r){
    var scale=0.5,mw=Math.max(2,Math.round(w*scale)),mh=Math.max(2,Math.round(h*scale));
    var c=document.createElement("canvas");c.width=mw;c.height=mh;
    var g=c.getContext("2d"),img=g.createImageData(mw,mh);
    var zone=Math.min(12,h*0.26);
    for(var y=0;y<mh;y++)for(var x=0;x<mw;x++){
      var px=(x+0.5)/scale,py=(y+0.5)/scale;
      var d=-sdf(px,py,w,h,r); // distance inside from edge
      var e=1.5;
      var gx=sdf(px+e,py,w,h,r)-sdf(px-e,py,w,h,r);
      var gy=sdf(px,py+e,w,h,r)-sdf(px,py-e,w,h,r);
      var gl=Math.hypot(gx,gy)||1;gx/=gl;gy/=gl; // outward normal
      var m=d<zone?Math.pow(1-d/zone,2.1):0;
      var o=(y*mw+x)*4;
      img.data[o]=Math.max(0,Math.min(255,128+gx*m*127));
      img.data[o+1]=Math.max(0,Math.min(255,128+gy*m*127));
      img.data[o+2]=128;img.data[o+3]=255;
    }
    g.putImageData(img,0,0);
    return c.toDataURL();
  }
  function apply(){
    defs.innerHTML="";
    var els=document.querySelectorAll("header,nav a");
    els.forEach(function(el,i){
      var rct=el.getBoundingClientRect();
      var w=Math.round(rct.width),h=Math.round(rct.height);
      if(w<4||h<4)return;
      var id="lg"+i;
      var f=document.createElementNS(NS,"filter");
      f.setAttribute("id",id);
      f.setAttribute("x","-8%");f.setAttribute("y","-25%");
      f.setAttribute("width","116%");f.setAttribute("height","150%");
      f.setAttribute("color-interpolation-filters","sRGB");
      var fe=document.createElementNS(NS,"feImage");
      fe.setAttribute("href",makeMap(w,h,h/2));
      fe.setAttribute("x","0");fe.setAttribute("y","0");
      fe.setAttribute("width",w);fe.setAttribute("height",h);
      fe.setAttribute("preserveAspectRatio","none");
      fe.setAttribute("result","map");
      var disp=document.createElementNS(NS,"feDisplacementMap");
      disp.setAttribute("in","SourceGraphic");disp.setAttribute("in2","map");
      disp.setAttribute("scale","38");
      disp.setAttribute("xChannelSelector","R");disp.setAttribute("yChannelSelector","G");
      f.appendChild(fe);f.appendChild(disp);defs.appendChild(f);
      var bf="url(#"+id+") saturate(165%) brightness(1.02)";
      el.style.backdropFilter=bf;
      el.style.webkitBackdropFilter=bf;
    });
  }
  apply();
  window.__lgApply=function(el){
    var rct=el.getBoundingClientRect();
    var w=Math.round(rct.width),h=Math.round(rct.height);
    if(w<4||h<4)return;
    var id="lgc"+Math.random().toString(36).slice(2,8);
    var f=document.createElementNS(NS,"filter");
    f.setAttribute("id",id);
    f.setAttribute("x","-8%");f.setAttribute("y","-25%");
    f.setAttribute("width","116%");f.setAttribute("height","150%");
    f.setAttribute("color-interpolation-filters","sRGB");
    var fe=document.createElementNS(NS,"feImage");
    fe.setAttribute("href",makeMap(w,h,h/2));
    fe.setAttribute("x","0");fe.setAttribute("y","0");
    fe.setAttribute("width",w);fe.setAttribute("height",h);
    fe.setAttribute("preserveAspectRatio","none");fe.setAttribute("result","map");
    var disp=document.createElementNS(NS,"feDisplacementMap");
    disp.setAttribute("in","SourceGraphic");disp.setAttribute("in2","map");
    disp.setAttribute("scale","38");
    disp.setAttribute("xChannelSelector","R");disp.setAttribute("yChannelSelector","G");
    f.appendChild(fe);f.appendChild(disp);defs.appendChild(f);
    var bf="url(#"+id+") saturate(165%) brightness(1.02)";
    el.style.backdropFilter=bf;el.style.webkitBackdropFilter=bf;
  };
  var rt=null;
  window.addEventListener("resize",function(){
    clearTimeout(rt);rt=setTimeout(apply,180);
  });
})();
})();
</script>

<script type="importmap">
{"imports":{"three":"/three.module.js","three/addons/loaders/GLTFLoader.js":"/GLTFLoader.js"}}
</script>
<script type="module">
import * as THREE from "three";
import {GLTFLoader} from "three/addons/loaders/GLTFLoader.js";
const canvas=document.getElementById("cat3d");
const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
renderer.setPixelRatio(Math.min(2,devicePixelRatio||1));
const scene=new THREE.Scene();
scene.add(new THREE.HemisphereLight(0xffffff,0x3a7ca8,1.15));
const sun=new THREE.DirectionalLight(0xffffff,1.6);
sun.position.set(2,4,1.5);scene.add(sun);
const camera=new THREE.PerspectiveCamera(64,1,0.05,60);
let catObj=null,mixer=null,catBaseY=0;
new GLTFLoader().load("/cat7.glb",g=>{
  catObj=g.scene;
  const box=new THREE.Box3().setFromObject(catObj);
  const size=box.getSize(new THREE.Vector3());
  const scale=0.44/Math.max(size.x,size.z);
  catObj.scale.setScalar(scale);catBaseY=-box.min.y*scale;
  catObj.traverse(o=>{if(o.isMesh)o.frustumCulled=false;});
  // procedural rig v2: spine x2, neck, head, tail x3, legs hip+knee
  const H=size.y;
  function bone(x,y,z,parent){const b=new THREE.Bone();b.position.set(x,y,z);if(parent)parent.add(b);return b;}
  const root=bone(0,H*0.45,0,null);
  const spine=bone(0,H*0.06,-size.z*0.08,root);
  const chest=bone(0,H*0.05,size.z*0.16,spine);
  const neck=bone(0,H*0.10,size.z*0.14,chest);
  const head=bone(0,H*0.10,size.z*0.10,neck);
  const tail1=bone(0,H*0.08,-size.z*0.30,spine);
  const tail2=bone(0,H*0.10,-size.z*0.14,tail1);
  const tail3=bone(0,H*0.10,-size.z*0.12,tail2);
  const hips=[],knees=[];
  const legPos=[[0.26,0.28],[-0.26,0.28],[0.26,-0.28],[-0.26,-0.28]];
  for(const lp of legPos){
    const hip=bone(size.x*lp[0],-H*0.02,size.z*lp[1],root);
    const knee=bone(0,-H*0.22,0,hip);
    hips.push(hip);knees.push(knee);
  }
  const bones=[root,spine,chest,neck,head,tail1,tail2,tail3,...hips,...knees];
  window.__catBones={hips,knees,head,neck,tails:[tail1,tail2,tail3],spine,chest};
  const meshes=[];
  catObj.traverse(o=>{if(o.isMesh)meshes.push(o);});
  for(const m of meshes){
    const pos=m.geometry.attributes.position;
    const si=new Uint16Array(pos.count*4),sw=new Float32Array(pos.count*4);
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
      let idx=[2,1,0,0],w=[0.6,0.4,0,0];
      if(y<H*0.44&&Math.abs(x)>size.x*0.16){
        const li=(x>=0?0:1)+(z>=0?0:2);
        if(y<H*0.20){idx=[12+li,8+li,0,0];const t=Math.max(0,Math.min(1,(H*0.20-y)/(H*0.14)));w=[t,1-t,0,0];}
        else{idx=[8+li,2,0,0];const t=Math.max(0,Math.min(1,(H*0.44-y)/(H*0.20)));w=[t,1-t,0,0];}
      }else if(z>size.z*0.30&&y>H*0.58){
        idx=[4,3,0,0];const t=Math.max(0,Math.min(1,(z-size.z*0.30)/(size.z*0.18)));w=[t,1-t,0,0];
      }else if(z>size.z*0.16&&y>H*0.52){
        idx=[3,2,0,0];w=[0.6,0.4,0,0];
      }else if(z<-size.z*0.42){
        idx=[7,6,0,0];w=[0.7,0.3,0,0];
      }else if(z<-size.z*0.32){
        idx=[6,5,0,0];w=[0.6,0.4,0,0];
      }else if(z<-size.z*0.24){
        idx=[5,1,0,0];w=[0.6,0.4,0,0];
      }
      si.set(idx,i*4);sw.set(w,i*4);
    }
    m.geometry.setAttribute("skinIndex",new THREE.BufferAttribute(si,4));
    m.geometry.setAttribute("skinWeight",new THREE.BufferAttribute(sw,4));
    const sk=new THREE.SkinnedMesh(m.geometry,m.material);
    sk.frustumCulled=false;
    sk.add(root);
    sk.bind(new THREE.Skeleton(bones));
    m.parent.add(sk);m.parent.remove(m);
  }
  scene.add(catObj);document.getElementById('catload').remove();
  mixer=new THREE.AnimationMixer(catObj);
  const walk=g.animations.find(a=>/walk/i.test(a.name))||g.animations[0];
  if(walk)mixer.clipAction(walk).play();
});
const fishMat=new THREE.MeshStandardMaterial({color:0x9fc8d8,roughness:0.35,metalness:0.55});
const fishes=[];
for(let i=0;i<0;i++){
  const f=new THREE.Group();
  const body=new THREE.Mesh(new THREE.SphereGeometry(0.05,12,8),fishMat);
  body.scale.set(0.8,1.15,3.1);f.add(body);
  const tail=new THREE.Mesh(new THREE.ConeGeometry(0.045,0.09,8),fishMat);
  tail.rotation.x=-Math.PI/2;tail.position.z=-0.16;tail.scale.x=0.3;f.add(tail);
  f.visible=false;scene.add(f);
  fishes.push({g:f,t:-Math.random()*8,x:0,z:0,dx:0,dz:0});
}
const birdMat=new THREE.MeshBasicMaterial({color:0x22303c,side:THREE.DoubleSide});
const birds=[];
for(let i=0;i<7;i++){
  const b=new THREE.Group();
  const wgeo=new THREE.PlaneGeometry(0.18,0.055);
  const wl=new THREE.Mesh(wgeo,birdMat);wl.position.x=-0.09;
  const wr=new THREE.Mesh(wgeo,birdMat);wr.position.x=0.09;
  const pl=new THREE.Group(),pr=new THREE.Group();
  pl.add(wl);pr.add(wr);b.add(pl);b.add(pr);scene.add(b);
  birds.push({g:b,pl,pr,ph:Math.random()*6.28,r:2.6+Math.random()*1.2,h:1.1+Math.random()*0.6,sp:0.05+Math.random()*0.04});
}
const SPN=600,spPos=new Float32Array(SPN*3),spVel=new Float32Array(SPN*3),spLife=new Float32Array(SPN);
for(let i=0;i<SPN;i++)spPos[i*3+1]=-10;
const spGeo=new THREE.BufferGeometry();
spGeo.setAttribute("position",new THREE.BufferAttribute(spPos,3));
const splash=new THREE.Points(spGeo,new THREE.PointsMaterial({color:0xeaf6ff,size:0.016,transparent:true,opacity:0.85,map:(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');const g=x.createRadialGradient(32,32,2,32,32,30);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c);})(),depthWrite:false}));
splash.frustumCulled=false;scene.add(splash);
let spHead=0;
window.__splash=function(x,z,n,power){
  for(let i=0;i<n;i++){
    const j=spHead;spHead=(spHead+1)%SPN;
    spPos[j*3]=x;spPos[j*3+1]=0.01;spPos[j*3+2]=z;
    const a=Math.random()*6.28,r=(0.15+Math.random()*0.5)*power;
    spVel[j*3]=Math.sin(a)*r;spVel[j*3+1]=(0.9+Math.random()*1.1)*power;spVel[j*3+2]=Math.cos(a)*r;
    spLife[j]=0.55+Math.random()*0.4;
  }
};
window.__splashStep=function(){
  for(let i=0;i<SPN;i++){
    if(spLife[i]<=0)continue;
    spLife[i]-=0.016;
    spVel[i*3+1]-=3.4*0.016;
    spPos[i*3]+=spVel[i*3]*0.016;
    spPos[i*3+1]+=spVel[i*3+1]*0.016;
    spPos[i*3+2]+=spVel[i*3+2]*0.016;
    if(spLife[i]<=0||spPos[i*3+1]<-0.02){spLife[i]=0;spPos[i*3+1]=-10;}
  }
  spGeo.attributes.position.needsUpdate=true;
};
const boat=new THREE.Group();scene.add(boat);
window.__boat={g:boat,a:0,t:0};
new GLTFLoader().load("/ship1.glb",g=>{
  const m=g.scene;
  const box=new THREE.Box3().setFromObject(m);
  const size=box.getSize(new THREE.Vector3());
  const sc=0.95/Math.max(size.x,size.z);
  m.scale.setScalar(sc);
  m.position.set(-(box.min.x+box.max.x)/2*sc,-box.min.y*sc+0.10,-(box.min.z+box.max.z)/2*sc);
  boat.add(m);
});
window.__animals={fishes,birds};
const clock=new THREE.Clock();
function frame3d(){
  requestAnimationFrame(frame3d);
  const w=innerWidth,h=innerHeight;
  if(canvas.width!==w*renderer.getPixelRatio()|0){
    renderer.setSize(w,h,false);
    camera.aspect=w/h;camera.updateProjectionMatrix();
  }
  const cs=window.__camState&&window.__camState();
  if(cs){
    camera.fov=2*Math.atan(cs.fov)*180/Math.PI;
    camera.aspect=w/h;camera.updateProjectionMatrix();
    camera.position.set(cs.cam[0],cs.cam[1],cs.cam[2]);
    camera.lookAt(cs.tgt[0],cs.tgt[1],cs.tgt[2]);
  }
  const cat=window.__catState&&window.__catState();
  if(catObj&&cat){
    catObj.position.set(cat.x,catBaseY-0.03+Math.abs(Math.sin(performance.now()*0.0055))*0.012,cat.z);catObj.rotation.z=Math.sin(performance.now()*0.0055)*0.015;

    if(window.__splashStep)window.__splashStep();
    const AN=window.__animals;
    if(AN){
      const now=performance.now()*0.001;
      for(const f of AN.fishes){
        f.t+=0.016;
        if(f.t>4+Math.random()*4&&!f.g.visible){
          f.t=0;f.g.visible=true;
          f.x=(Math.random()*2-1)*1.6;f.z=-0.4-Math.random()*1.4;
          const a=Math.random()*6.28;f.dx=Math.sin(a)*0.55;f.dz=Math.cos(a)*0.55;
          f.g.rotation.y=a;
          if(window.__addDrop)window.__addDrop(f.x,f.z,0.09,-0.07);if(window.__splash)window.__splash(f.x,f.z,70,0.85);
        }
        if(f.g.visible){
          const k=f.t/0.85;
          if(k>=1){f.g.visible=false;if(window.__addDrop)window.__addDrop(f.x+f.dx,f.z+f.dz,0.10,-0.085);if(window.__splash)window.__splash(f.x+f.dx,f.z+f.dz,110,1.25);}
          else{
            f.g.position.set(f.x+f.dx*k,Math.sin(k*Math.PI)*0.42-0.03,f.z+f.dz*k);
            f.g.rotation.x=(k-0.5)*1.9;
          }
        }
      }

    const BT=window.__boat;
    if(BT){
      BT.a+=0.009;BT.t+=1;
      const bx=Math.sin(BT.a)*1.05,bz=-0.55+Math.cos(BT.a)*0.62;
      const vx=Math.cos(BT.a)*1.05,vz=-Math.sin(BT.a)*0.62;
      const sp=Math.hypot(vx,vz),ux=vx/sp,uz=vz/sp;
      BT.g.position.set(bx,0.01+Math.sin(now*2.2)*0.012,bz);
      BT.g.rotation.y=Math.atan2(ux,uz);
      BT.g.rotation.z=Math.sin(now*1.7)*0.06;
      if(BT.t%2===0&&window.__addDrop){
        window.__addDrop(bx+ux*0.32,bz+uz*0.32,0.11,0.022);
        window.__addDrop(bx-ux*0.38,bz-uz*0.38,0.15,-0.024);
        window.__addDrop(bx-ux*0.30-uz*0.13,bz-uz*0.30+ux*0.13,0.09,-0.006);
        window.__addDrop(bx-ux*0.30+uz*0.13,bz-uz*0.30-ux*0.13,0.09,-0.006);
      }
      if(BT.t%8===0&&window.__splash)window.__splash(bx+ux*0.32,bz+uz*0.32,44,1.0);
    }
      for(const b of AN.birds){
        const a=now*b.sp*6.28+b.ph;
        b.g.position.set(Math.sin(a)*b.r,b.h+Math.sin(now*0.7+b.ph)*0.08,-0.6+Math.cos(a)*b.r*0.55);
        b.g.rotation.y=a+Math.PI/2;
        const flap=Math.sin(now*9+b.ph)*0.65;
        b.pl.rotation.z=flap;b.pr.rotation.z=-flap;
      }
    }
    const B=window.__catBones;
    if(B){const t=performance.now()*0.0055;
      const ph=[0,Math.PI,Math.PI,0];
      for(let i=0;i<4;i++){
        B.hips[i].rotation.x=Math.sin(t+ph[i])*0.34;
        B.knees[i].rotation.x=Math.max(0,Math.sin(t+ph[i]-0.9))*0.45*(i<2?1:-0.8);
      }
      B.spine.rotation.x=Math.sin(t*2)*0.012;
      B.chest.rotation.x=Math.sin(t*2+0.6)*0.010;
      B.neck.rotation.x=Math.sin(t*2+1.2)*0.018;
      B.head.rotation.x=Math.sin(t*2+1.8)*0.018;
      B.head.rotation.y=Math.sin(t*0.23)*0.12;
      B.tails[0].rotation.y=Math.sin(t*0.8)*0.10;
      B.tails[1].rotation.y=Math.sin(t*0.8-0.7)*0.14;
      B.tails[2].rotation.y=Math.sin(t*0.8-1.4)*0.18;
    }
    catObj.rotation.y=cat.heading-0.75;
  }
  if(mixer)mixer.update(clock.getDelta());
  if(window.__catBones&&catObj){
    const v=new THREE.Vector3();
    window.__feet=window.__catBones.knees.map(k=>{k.getWorldPosition(v);return [v.x,v.z];});
  }
  renderer.render(scene,camera);
}
frame3d();
</script>
</body>
</html>
`;
    return new Response(html, {status:200, headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=0, must-revalidate"}});
  },
};
