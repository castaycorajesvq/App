/* Siete noches · revelado de película: halo, halación, grano, aberración y color. WebGL con salida limpia si no lo hay. */
(function(){
'use strict';
const V='attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const H='precision mediump float;varying vec2 u;uniform sampler2D t;';
const BRIGHT=H+'uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);c+=texture2D(t,u+o*px).rgb;}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.74,1.05,l),1.);}';
const BLUR=H+'uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.2;c+=(texture2D(t,u+d).rgb+texture2D(t,u-d).rgb)*.17;c+=(texture2D(t,u+d*2.).rgb+texture2D(t,u-d*2.).rgb)*.12;c+=(texture2D(t,u+d*3.2).rgb+texture2D(t,u-d*3.2).rgb)*.075;c+=(texture2D(t,u+d*4.6).rgb+texture2D(t,u-d*4.6).rgb)*.035;gl_FragColor=vec4(c,1.);}';
const FIN='precision highp float;varying vec2 u;uniform sampler2D t,b,w;uniform float time,mono,glow,grain,ca,fade,flash,asp,vig,warm;uniform vec4 rev;uniform vec3 fcol;uniform vec2 weave;'+
'float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}'+
'void main(){vec2 v=u+weave;vec2 c=v-.5;float r2=dot(c,c);vec2 o=c*ca*(.4+r2*3.);'+
'vec3 k=vec3(texture2D(t,v+o).r,texture2D(t,v).g,texture2D(t,v-o).b);'+
'vec3 bl=texture2D(b,v).rgb,wd=texture2D(w,v).rgb;'+
'k=1.-(1.-k)*(1.-bl*glow*.75);k+=wd*vec3(1.,.34,.16)*glow*.34;'+
'float L=dot(k,vec3(.3,.59,.11));vec3 cu=mix(vec3(L),k,1.06);k=cu*cu*(3.-2.*cu)*.35+cu*.65;'+
'k=mix(k,k*vec3(1.05,1.,.93)+vec3(.012,.004,.0),warm);'+
'float R=smoothstep(.44,.56,k.r-max(k.g,k.b)*1.02);vec3 g=vec3(dot(k,vec3(.34,.52,.14)));g=g*vec3(.97,1.,.96)+vec3(.01,.02,.02);'+
'vec3 mk=mix(g,vec3(k.r*1.02,k.g*.42,k.b*.42),R);'+
'vec2 rd=(u-rev.xy)*vec2(1.,asp);float an=atan(rd.y,rd.x);float d=length(rd)+sin(an*7.+rev.z*5.)*.014+sin(an*17.-rev.z*9.)*.009+sin(an*41.+rev.z*14.)*.004;float ins=1.-smoothstep(rev.z-.03,rev.z,d);'+
'float edge=smoothstep(rev.z-.09,rev.z-.02,d)*ins*rev.w;'+
'k=mix(k,mk,mono*(1.-ins));k+=vec3(1.,.95,.8)*edge*.9;'+
'k*=1.-vig*r2*1.5;'+
'float n=h(gl_FragCoord.xy*.5+fract(time)*vec2(517.,831.))-.5;float n2=h(floor(gl_FragCoord.xy*.33)+fract(time*1.7)*331.)-.5;'+
'k+=(n*.7+n2*.5)*grain*(1.1-L*.6);'+
'k=mix(k,fcol,flash);k*=1.-fade;gl_FragColor=vec4(k,1.);}';
window.N7FX=function(cv,src){
 const st={mono:0,glow:.8,grain:.075,ca:.0016,fade:0,flash:0,fcol:[1,1,1],vig:.55,warm:1,rev:[.5,.5,0,0]};
 let gl=null; try{ gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'}); }catch(e){}
 if(!gl){ const c=cv.getContext('2d'); return {st,gl:false,resize(w,h){ cv.width=w; cv.height=h; },render(){ c.filter=st.mono>.5&&st.rev[2]<.5?'grayscale(1)':'none'; c.drawImage(src,0,0,cv.width,cv.height); c.filter='none'; if(st.fade>0){ c.fillStyle='rgba(0,0,0,'+st.fade+')'; c.fillRect(0,0,cv.width,cv.height);} if(st.flash>0){ c.fillStyle='rgba(255,255,255,'+st.flash+')'; c.fillRect(0,0,cv.width,cv.height);} }}; }
 let P={},tex,fb=[];
 function sh(ty,s){ const o=gl.createShader(ty); gl.shaderSource(o,s); gl.compileShader(o); if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)&&!gl.isContextLost()) console.error(gl.getShaderInfoLog(o)); return o; }
 function prog(f){ const p=gl.createProgram(); gl.attachShader(p,sh(gl.VERTEX_SHADER,V)); gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f)); gl.bindAttribLocation(p,0,'p'); gl.linkProgram(p); const u={}; return {p,u:n=>u[n]||(u[n]=gl.getUniformLocation(p,n))}; }
 function mk(w,h){ const t=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t); for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D,a,b); if(w) gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null); return t; }
 function init(){ P={a:prog(BRIGHT),b:prog(BLUR),f:prog(FIN)}; const q=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,q); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0); tex=mk(); fb=[]; }
 init();
 let lost=false; cv.addEventListener('webglcontextlost',e=>{ e.preventDefault(); lost=true; }); cv.addEventListener('webglcontextrestored',()=>{ lost=false; init(); size(cv.width,cv.height); });
 function size(w,h){ fb.forEach(f=>{ gl.deleteTexture(f.t); gl.deleteFramebuffer(f.f); }); fb=[4,4,10,10].map(k=>{ const W=Math.max(8,w/k|0),H2=Math.max(8,h/k|0),t=mk(W,H2),f=gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER,f); gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0); return {t,f,w:W,h:H2}; }); }
 function pass(pr,inT,out,set){ gl.useProgram(pr.p); gl.bindFramebuffer(gl.FRAMEBUFFER,out?out.f:null); gl.viewport(0,0,out?out.w:cv.width,out?out.h:cv.height); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,inT); gl.uniform1i(pr.u('t'),0); set(pr.u); gl.drawArrays(gl.TRIANGLES,0,3); }
 return {st,gl:true,resize(w,h){ cv.width=w; cv.height=h; size(w,h); },
 render(time){ if(lost||!fb.length) return;
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,tex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
  const [a,b,c,d]=fb;
  pass(P.a,tex,a,u=>gl.uniform2f(u('px'),1.2/src.width,1.2/src.height));
  pass(P.b,a.t,b,u=>gl.uniform2f(u('d'),1.1/a.w,0)); pass(P.b,b.t,a,u=>gl.uniform2f(u('d'),0,1.1/a.h));
  pass(P.b,a.t,c,u=>gl.uniform2f(u('d'),1.5/c.w,0)); pass(P.b,c.t,d,u=>gl.uniform2f(u('d'),0,1.5/c.h));
  const tw=Math.floor(time*12)/12;
  pass(P.f,tex,null,u=>{ gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D,a.t); gl.uniform1i(u('b'),1); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D,d.t); gl.uniform1i(u('w'),2);
   for(const k of ['mono','glow','grain','ca','fade','flash','vig','warm']) gl.uniform1f(u(k),st[k]);
   gl.uniform1f(u('time'),tw%97); gl.uniform1f(u('asp'),cv.height/cv.width); gl.uniform4fv(u('rev'),st.rev); gl.uniform3fv(u('fcol'),st.fcol);
   gl.uniform2f(u('weave'),Math.sin(tw*3.1)*.00035,Math.cos(tw*2.3)*.0003); });
 }}; };
})();
