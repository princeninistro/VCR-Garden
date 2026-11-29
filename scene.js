/* Native WebGL procedural garden; no external assets. Shared by both conditions. */
(function(){'use strict';
const canvas=document.getElementById('garden'), gl=canvas.getContext('webgl',{antialias:true,alpha:false,preserveDrawingBuffer:true});

const vs=`attribute vec3 p;attribute vec3 n;attribute vec3 c;uniform mat4 vp;uniform vec3 eye;varying vec3 color;varying float fog;void main(){gl_Position=vp*vec4(p,1.);float l=.58+.42*max(dot(normalize(n),normalize(vec3(-.6,.9,.35))),0.);color=c*l;fog=smoothstep(16.,43.,length(p-eye));}`;
const fs=`precision mediump float;varying vec3 color;varying float fog;void main(){gl_FragColor=vec4(mix(color,vec3(.76,.84,.78),fog*.85),1.);}`;
function shader(t,s){const sh=gl.createShader(t);gl.shaderSource(sh,s);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh;}
let pr;if(gl){pr=gl.createProgram();gl.attachShader(pr,shader(gl.VERTEX_SHADER,vs));gl.attachShader(pr,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);}
const pos=[],norm=[],cols=[];let seed=1926;const rnd=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};
const V=(x,y,z)=>[x,y,z],sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l);};
const col=h=>h.match(/../g).map(x=>parseInt(x,16)/255);const vary=(c,k)=>c.map(v=>Math.min(1,v*k));
function tri(a,b,c,co){const n=unit(cross(sub(b,a),sub(c,a)));for(const p of [a,b,c]){pos.push(...p);norm.push(...n);cols.push(...co);}}
function quad(a,b,c,d,co){tri(a,b,c,co);tri(a,c,d,co);}
function cylinder(x,z,y,h,r1,r2,co,segments=10){for(let i=0;i<segments;i++){let a=i*2*Math.PI/segments,b=(i+1)*2*Math.PI/segments;let p=V(x+r1*Math.cos(a),y,z+r1*Math.sin(a)),q=V(x+r1*Math.cos(b),y,z+r1*Math.sin(b)),r=V(x+r2*Math.cos(b),y+h,z+r2*Math.sin(b)),s=V(x+r2*Math.cos(a),y+h,z+r2*Math.sin(a));quad(p,s,r,q,co);tri(V(x,y+h,z),r,s,co);}}
function box(x,y,z,w,h,d,co){const a=V(x-w/2,y,z-d/2),b=V(x+w/2,y,z-d/2),c=V(x+w/2,y,z+d/2),e=V(x-w/2,y,z+d/2),top=p=>V(p[0],p[1]+h,p[2]);quad(top(a),top(e),top(c),top(b),co);quad(a,top(a),top(b),b,co);quad(b,top(b),top(c),c,co);quad(c,top(c),top(e),e,co);quad(e,top(e),top(a),a,co);}
function sphere(x,y,z,rx,ry,rz,co,segments=10,rings=6){let v=(a,b)=>V(x+rx*Math.sin(b)*Math.cos(a),y+ry*Math.cos(b),z+rz*Math.sin(b)*Math.sin(a));for(let j=0;j<rings;j++){for(let i=0;i<segments;i++){const a=i*2*Math.PI/segments,b=(i+1)*2*Math.PI/segments,c=j*Math.PI/rings,d=(j+1)*Math.PI/rings;quad(v(a,c),v(b,c),v(b,d),v(a,d),vary(co,.88+rnd()*.2));}}}
function disc(x,y,z,rx,rz,co,seg=44){for(let i=0;i<seg;i++){let a=i*2*Math.PI/seg,b=(i+1)*2*Math.PI/seg;tri(V(x,y,z),V(x+rx*Math.cos(b),y,z+rz*Math.sin(b)),V(x+rx*Math.cos(a),y,z+rz*Math.sin(a)),co);}}
const grass=col('7f9c69'),leafs=['375c45','4a7755','65895b','8aa36c','315e4f'].map(col),wood=col('725948'),sand=col('cbbb98'),water=col('65a8a6');
// low-poly terrain, paved loop and pond
for(let x=-25;x<25;x+=2)for(let z=-25;z<25;z+=2){const c=vary(grass,.92+rnd()*.15);quad(V(x,0,z),V(x,0,z+2),V(x+2,0,z+2),V(x+2,0,z),c);}
// oval walkway and pond
for(let i=0;i<72;i++){let a=i*2*Math.PI/72,b=(i+1)*2*Math.PI/72;const pt=(r,t)=>V(r*1.13*Math.cos(t),.018,r*.78*Math.sin(t));quad(pt(7.1,a),pt(5.6,a),pt(5.6,b),pt(7.1,b),vary(sand,.94+rnd()*.1));}
// path entrance
quad(V(-1.4,.022,5),V(-1.4,.022,15),V(1.4,.022,15),V(1.4,.022,5),sand);
disc(0,.025,0,4.6,3.05,col('adae8c'));disc(0,.035,0,4.18,2.72,water);
for(let i=0;i<45;i++){const x=(rnd()-.5)*6.8,z=(rnd()-.5)*4.3;if(x*x/16+z*z/6>0.78)continue;const w=.15+rnd()*.7;quad(V(x,.045,z),V(x,.045,z+.025),V(x+w,.045,z+.025),V(x+w,.045,z),col('a9d3c7'));}
for(let i=0;i<13;i++){const x=(rnd()-.5)*5.8,z=(rnd()-.5)*3.8;if(x*x/16+z*z/6>.85)continue;disc(x,.055,z,.18,.12,col('527c58'),8);if(i%4===0)sphere(x,.10,z,.08,.045,.08,col('f1d4ba'),6,3);}
// stone stepping path beyond pond
for(let i=0;i<7;i++){let z=-5.4-i*.9;box(.1*Math.sin(i),.02,z,1.25,.07,.65,col('b7b5a1'));}
// benches by pond, scene focal point
function bench(x,z){for(let i=0;i<3;i++)box(x,.52,z+(i-1)*.16,1.8,.095,.14,col('a48159'));for(let i=0;i<2;i++){box(x+(i? .7:-.7),.0,z,.12,.53,.48,wood);box(x+(i?.7:-.7),.35,z-.22,.10,.78,.10,wood);}for(let i=0;i<2;i++)box(x,.77+i*.18,z-.22,1.8,.12,.085,col('a48159'));}
bench(-3.3,-4.4);bench(3.5,-4.4);
function tree(x,z,h){disc(x,.012,z,h*.25,h*.20,col('68845e'),14);cylinder(x,z,0,h*.65,h*.065,h*.035,wood,7);for(let i=0;i<4;i++){let a=i*Math.PI/2+rnd()*.6;let r=h*.16;let co=leafs[Math.floor(rnd()*leafs.length)];sphere(x+Math.cos(a)*r,h*(.70+rnd()*.12),z+Math.sin(a)*r,h*.26,h*.29,h*.24,co,9,5);}sphere(x,h*.94,z,h*.22,h*.24,h*.22,leafs[Math.floor(rnd()*leafs.length)],9,5);}
for(let i=0;i<47;i++){let a=i*2*Math.PI/47+rnd()*.18,r=10+rnd()*9;let x=Math.cos(a)*r,z=Math.sin(a)*r;if(z>8&&Math.abs(x)<10)continue;tree(x,z,2.4+rnd()*3.6);}
for(const [x,z,h] of [[-7,4,4.2],[7,3,4.0],[-7,-4,4.5],[7,-3,4.8],[-2,-8,4.7],[3,-8,4.8]])tree(x,z,h);
// planted beds, both variants share the same seeded geometry
const petals=['df9d82','e6c480','d9c1c7','f0dfb4','a7b8cb'].map(col);
for(let side of [-1,1]){const x=side*3.2,z=6.8;disc(x,.025,z,1.8,1.1,col('79634b'));for(let i=0;i<65;i++){let a=rnd()*Math.PI*2,r=Math.sqrt(rnd());let px=x+Math.cos(a)*r*1.65,pz=z+Math.sin(a)*r*.95,h=.19+rnd()*.24; cylinder(px,pz,.03,h,.014,.009,col('466e49'),5);sphere(px,h+.03,pz,.07,.06,.07,petals[i%petals.length],6,3);}}
for(let i=0;i<60;i++){let a=rnd()*2*Math.PI,r=8.1+rnd()*1.1;let x=Math.cos(a)*r*1.08,z=Math.sin(a)*r*.78;if(z>5&&Math.abs(x)<2)continue;sphere(x,.27,z,.35+rnd()*.2,.30+rnd()*.16,.36,leafs[i%leafs.length],7,4);}
// stone lanterns
for(const [x,z] of [[-2.0,5.7],[2.0,5.7],[-5,-2.5],[5,-2.5]]){cylinder(x,z,0,.55,.12,.08,col('b0aa92'),8);box(x,.55,z,.32,.25,.32,col('e3d7af'));cylinder(x,z,.80,.13,.26,.03,col('8e9382'),4);}
const count=pos.length/3;function attr(name,data){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,name);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,3,gl.FLOAT,false,0,0);}if(gl){attr('p',pos);attr('n',norm);attr('c',cols);}
function mul(a,b){const r=new Array(16).fill(0);for(let j=0;j<4;j++)for(let i=0;i<4;i++)for(let k=0;k<4;k++)r[j*4+i]+=a[k*4+i]*b[j*4+k];return r;}
function perspective(f,asp,near,far){const t=1/Math.tan(f/2),d=1/(near-far);return [t/asp,0,0,0,0,t,0,0,0,0,(far+near)*d,-1,0,0,2*far*near*d,0];}
function look(eye,center){const z=unit(sub(eye,center)),x=unit(cross([0,1,0],z)),y=cross(z,x);return [x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1];}
const ctx=gl?null:canvas.getContext('2d');if(!gl&&!ctx){document.getElementById('scene-error').hidden=false;return;}
const vp=gl?gl.getUniformLocation(pr,'vp'):null,ep=gl?gl.getUniformLocation(pr,'eye'):null;if(gl)gl.enable(gl.DEPTH_TEST);let angle=0;let distance=15.6;
const sun=unit([-.6,.9,.35]);const faces=[];if(ctx){for(let i=0;i<pos.length;i+=9){const a=pos.slice(i,i+3),b=pos.slice(i+3,i+6),c=pos.slice(i+6,i+9),n=norm.slice(i,i+3);let l=.58+.42*Math.max(dot(n,sun),0);const color=cols.slice(i,i+3).map(v=>v*l);faces.push({a,b,c,color,flat:Math.max(a[1],b[1],c[1])-Math.min(a[1],b[1],c[1])<.0001&&a[1]<.09?a[1]:null,mid:a.map((v,j)=>(v+b[j]+c[j])/3)});}}
function software(eye,w,h){const z=unit(sub(eye,[0,.6,0])),x=unit(cross([0,1,0],z)),y=cross(z,x),f=h/(2*Math.tan(.86/2));const sky=[.76,.84,.78];ctx.fillStyle='#c2d6c7';ctx.fillRect(0,0,w,h);const list=[];for(const face of faces){const pp=[face.a,face.b,face.c].map(p=>{const v=sub(p,eye),d=-dot(v,z);if(d<.12)return null;return [w/2+dot(v,x)*f/d,h/2-dot(v,y)*f/d,d];});if(pp.some(p=>!p))continue;if(pp.every(p=>p[0]<0)||pp.every(p=>p[0]>w)||pp.every(p=>p[1]<0)||pp.every(p=>p[1]>h))continue;const depth=(pp[0][2]+pp[1][2]+pp[2][2])/3;const dist=Math.hypot(...sub(face.mid,eye));let fog=Math.max(0,Math.min(1,(dist-16)/27));fog=fog*fog*(3-2*fog)*.85;const rgb=face.color.map((v,i)=>Math.round((v*(1-fog)+sky[i]*fog)*255));list.push({pp,depth,rgb,flat:face.flat});}list.sort((a,b)=>a.flat!==null&&b.flat!==null?a.flat-b.flat||b.depth-a.depth:a.flat!==null?-1:b.flat!==null?1:b.depth-a.depth);for(const {pp,rgb} of list){ctx.fillStyle=ctx.strokeStyle='rgb('+rgb.join(',')+')';ctx.lineWidth=.65;ctx.beginPath();ctx.moveTo(pp[0][0],pp[0][1]);ctx.lineTo(pp[1][0],pp[1][1]);ctx.lineTo(pp[2][0],pp[2][1]);ctx.closePath();ctx.fill();ctx.stroke();}}
function draw(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;const dpr=gl?Math.min(devicePixelRatio||1,2):1;if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}const eye=[Math.sin(angle)*distance,7.3,Math.cos(angle)*distance];if(gl){gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(.76,.84,.78,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(vp,false,new Float32Array(mul(perspective(.86,w/h,.1,90),look(eye,[0,.6,0]))));gl.uniform3fv(ep,eye);gl.drawArrays(gl.TRIANGLES,0,count);}else software(eye,w,h);}
window.gardenRenderer=gl?'WebGL':'Canvas 2D perspective projection of 3D mesh';
window.gardenProject=(p)=>{const w=canvas.clientWidth,h=canvas.clientHeight,eye=[Math.sin(angle)*distance,7.3,Math.cos(angle)*distance],z=unit(sub(eye,[0,.6,0])),x=unit(cross([0,1,0],z)),y=cross(z,x),v=sub(p,eye),d=-dot(v,z),f=h/(2*Math.tan(.86/2));return d>.12?[w/2+dot(v,x)*f/d,h/2-dot(v,y)*f/d]:null;};
window.gardenCamera={rotate:d=>{angle+=d;draw();},reset:()=>{angle=0;distance=15.6;draw();},zoom:d=>{distance=Math.max(10,Math.min(22,distance+d));draw();}};
let start=null;canvas.addEventListener('pointerdown',e=>{start=e.clientX;canvas.setPointerCapture(e.pointerId);});canvas.addEventListener('pointermove',e=>{if(start!==null){angle-=(e.clientX-start)*.006;start=e.clientX;draw();}});canvas.addEventListener('pointerup',()=>start=null);canvas.addEventListener('pointercancel',()=>start=null);new ResizeObserver(draw).observe(canvas);draw();window.gardenRendered=true;
})();
