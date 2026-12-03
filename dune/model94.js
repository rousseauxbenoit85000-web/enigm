/* One off-screen hardware-accelerated renderer per machine; snapshots are attached
   to the actual touch controls (never a second, disconnected control panel).
   Three.js r160 when vendored; self-contained WebGL2 ray-marched 3D fallback. */
(function(){
'use strict';
const kinds={wheel:0,lever:1,seal:2,mirror:3,lens:4,tank:5,component:6,valve:7,source:8,receiver:9};
window.createDuneModels94=function(){
 let backend=null;
 if(window.THREE){try{backend=three()}catch(e){console.warn('Dune Three.js:',e.message)}}
 if(!backend){try{backend=native()}catch(e){console.warn('Dune WebGL2:',e.message)}}
 if(!backend)return null;
 const cache=new Map();let dead=false;
 return {backend:backend.name,image(kind,value=0,extra=0){if(dead)return '';let key=[kind,value,extra].join(':');if(!cache.has(key)){try{cache.set(key,backend.draw(kind,value,extra))}catch(e){console.warn('Dune model:',e.message);return ''}}return cache.get(key)},dispose(){if(!dead){dead=true;cache.clear();backend.dispose()}}};
};
function three(){
 const T=window.THREE,canvas=document.createElement('canvas'),renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true});
 renderer.setSize(240,180,false);renderer.setClearColor(0,0);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.6;
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1.85,1.85,1.38,-1.38,.1,30);camera.position.set(2.5,1.9,6.8);camera.lookAt(0,0,0);
 scene.add(new T.HemisphereLight(0xffe6b2,0x71400e,2.1));let light=new T.DirectionalLight(0xffdfae,3.8);light.position.set(-3,4,5);scene.add(light);let rim=new T.PointLight(0xff9a22,21,12);rim.position.set(3,2,-2);scene.add(rim);
 const metal=new T.MeshStandardMaterial({color:0xb97e39,metalness:.78,roughness:.31}),gold=new T.MeshStandardMaterial({color:0xffcb70,metalness:.7,roughness:.22}),dark=new T.MeshStandardMaterial({color:0x4c2b13,metalness:.6,roughness:.45}),silver=new T.MeshStandardMaterial({color:0xc9d2db,metalness:.86,roughness:.18}),blue=new T.MeshStandardMaterial({color:0x67d9ff,roughness:.22,emissive:0x197c99,emissiveIntensity:.7}),orange=new T.MeshStandardMaterial({color:0xffa32f,roughness:.25,emissive:0xe75a07,emissiveIntensity:.65}),green=new T.MeshStandardMaterial({color:0x69edb3,roughness:.28,emissive:0x148b65,emissiveIntensity:.5}),glass=new T.MeshStandardMaterial({color:0xa3dfef,transparent:true,opacity:.23,roughness:.12,metalness:.02,depthWrite:false}),shine=new T.MeshBasicMaterial({color:0xffe09a});
 let root=new T.Group();scene.add(root);
 const mats=[metal,gold,dark,silver,blue,orange,green,glass,shine];
 function add(geo,mat,parent=root,x=0,y=0,z=0){const mesh=new T.Mesh(geo,mat);mesh.position.set(x,y,z);parent.add(mesh);return mesh}
 function cylinder(r,h,mat,p,x=0,y=0,z=0,segments=40){return add(new T.CylinderGeometry(r,r,h,segments),mat,p,x,y,z)}
 function ring(r,t,mat,p,x=0,y=0,z=0){return add(new T.TorusGeometry(r,t,10,48),mat,p,x,y,z)}
 function box(w,h,d,mat,p,x=0,y=0,z=0){return add(new T.BoxGeometry(w,h,d),mat,p,x,y,z)}
 function sphere(r,mat,p,x=0,y=0,z=0){return add(new T.SphereGeometry(r,20,16),mat,p,x,y,z)}
 function bolts(r,p,n=8){for(let i=0;i<n;i++){let a=i*2*Math.PI/n;sphere(.055,gold,p,r*Math.cos(a),r*Math.sin(a),.2)}}
 function clear(){root.traverse(o=>{if(o.geometry)o.geometry.dispose()});root.clear()}
 function draw(kind,value,extra){clear();root.rotation.set(0,0,0);camera.position.set(2.5,1.9,6.8);camera.lookAt(0,0,0);
 if(kind==='wheel'){
  const g=new T.Group();root.add(g);g.rotation.z=Math.PI/2;g.rotation.y=value*Math.PI/5;
  cylinder(.81,1.72,metal,g);cylinder(.84,.15,gold,g,0,-.8);cylinder(.84,.15,gold,g,0,.8);
  for(let j=0;j<20;j++){let a=j*Math.PI/10;let b=box(.08,1.35,.055,j%2?dark:gold,g,.81*Math.cos(a),0,.81*Math.sin(a));b.rotation.y=-a}
  box(1.46,.63,.08,dark,root,0,0,.86);box(1.46,.025,.09,gold,root,0,.33,.87);box(1.46,.025,.09,gold,root,0,-.33,.87);
 }else if(kind==='lever'){
  box(1.9,1.55,.24,dark,root);box(1.6,1.3,.24,metal,root,0,0,.15);box(1.23,.38,.12,dark,root,0,0,.31);for(const x of [-.7,.7])for(const y of [-.55,.55])sphere(.06,gold,root,x,y,.3);
  let g=new T.Group();root.add(g);g.position.z=.42;g.rotation.z=value===0?.85:-.85;ring(.31,.1,gold,g,0,-.35,0);box(.19,.93,.2,metal,g,0,.14,0);sphere(.28,gold,g,0,.68,0);
 }else if(kind==='seal'){
  const g=new T.Group();root.add(g);g.rotation.z=-value*2*Math.PI/3;cylinder(1.04,.24,dark,g).rotation.x=Math.PI/2;ring(1.03,.095,gold,g,0,0,.17);ring(.31,.045,gold,g,0,0,.2);for(let i=0;i<3;i++){let a=i*2*Math.PI/3;let b=box(.035,.65,.07,gold,g,.62*Math.sin(a),.62*Math.cos(a),.16);b.rotation.z=-a}bolts(.91,g,9);sphere(.14,gold,g,0,0,.26);
 }else if(kind==='mirror'){
  const g=new T.Group();root.add(g);g.rotation.z=[Math.PI/4,-Math.PI/4,0,Math.PI/2][value]||0;box(1.7,.52,.27,metal,g);box(1.52,.38,.08,silver,g,0,0,.17);box(1.58,.04,.12,gold,g,0,.23,.17);box(1.58,.04,.12,gold,g,0,-.23,.17);sphere(.13,gold,g,-.77,0,.1);sphere(.13,gold,g,.77,0,.1);ring(.83,.075,dark,root,0,0,-.25);
 }else if(kind==='lens'||kind==='source'||kind==='receiver'){
  const g=new T.Group();root.add(g);cylinder(.95,.25,dark,g).rotation.x=Math.PI/2;ring(.85,.12,gold,g,0,0,.17);ring(.66,.05,metal,g,0,0,.23);bolts(.83,g,10);
  if(kind==='source'||kind==='receiver'||value){const mat=kind==='source'?orange:kind==='receiver'?(value?shine:dark):blue;const o=sphere(.59,mat,g,0,0,.18);o.scale.z=.29;ring(.48,.025,gold,g,0,0,.39)}
 }else if(kind==='tank'){
  camera.position.set(2.2,1.35,6.8);camera.lookAt(0,0,0);cylinder(.69,.2,metal,root,0,-1);cylinder(.69,.2,gold,root,0,1);cylinder(.61,1.8,glass,root);let h=Math.min(3.2,value)/3.2*1.72;if(h>0)cylinder(.54,h,blue,root,0,-.88+h/2);for(let i=0;i<4;i++){let a=i*Math.PI/2;cylinder(.045,1.8,gold,root,.62*Math.cos(a),0,.62*Math.sin(a))}for(const y of [-.89,.89]){let r=ring(.65,.065,gold,root,0,y);r.rotation.x=Math.PI/2}
 }else if(kind==='component'){
  if(value===0){cylinder(.65,1.6,metal,root);cylinder(.69,.23,gold,root,0,-.73);cylinder(.69,.23,gold,root,0,.73);cylinder(.45,.94,blue,root);for(let i=0;i<4;i++){let a=i*Math.PI/2;cylinder(.055,1.25,gold,root,.55*Math.cos(a),0,.55*Math.sin(a))}}
  else if(value===1){box(1.2,.52,1.1,metal,root,0,-.65);let crystal=add(new T.OctahedronGeometry(.83,0),orange,root,0,.23,0);crystal.scale.set(.67,1.25,.78);crystal.rotation.y=.3}
  else{let shape=cylinder(.9,.35,metal,root,0,0,0,3);shape.rotation.x=Math.PI/2;shape.rotation.y=Math.PI/3;let inner=cylinder(.64,.42,green,root,0,0,.1,3);inner.rotation.copy(shape.rotation)}
 }else if(kind==='valve'){
  const g=new T.Group();root.add(g);g.rotation.z=value*Math.PI/3;cylinder(.46,.3,dark,root).rotation.x=Math.PI/2;ring(.83,.12,metal,g);for(let i=0;i<5;i++){let a=i*Math.PI*2/5;let b=box(.1,.65,.14,gold,g,.48*Math.sin(a),.48*Math.cos(a),.04);b.rotation.z=-a;sphere(.13,gold,g,.83*Math.sin(a),.83*Math.cos(a),0)}sphere(.25,gold,g,0,0,.12);
 }
 renderer.render(scene,camera);return canvas.toDataURL('image/png');
 }
 return{name:'Three.js',draw,dispose(){clear();mats.forEach(m=>m.dispose());renderer.dispose();renderer.forceContextLoss?.()}};
}
function native(){
 const canvas=document.createElement('canvas');canvas.width=192;canvas.height=144;const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,preserveDrawingBuffer:true,premultipliedAlpha:false});if(!gl)throw Error('WebGL2 indisponible');
 const compile=(t,s)=>{let sh=gl.createShader(t);gl.shaderSource(sh,s);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh};
 const vs=compile(gl.VERTEX_SHADER,`#version 300 es
 void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`);
 const fs=compile(gl.FRAGMENT_SHADER,`#version 300 es
 precision highp float;uniform int kind;uniform float v,extra;out vec4 frag;
 const float PI=3.14159265;mat2 rot(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
 float box(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
 float cyl(vec3 p,float r,float h){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h);return min(max(d.x,d.y),0.)+length(max(d,0.));}
 float tor(vec3 p,float r,float t){return length(vec2(length(p.xy)-r,p.z))-t;}
 vec2 pick(vec2 a,vec2 b){return a.x<b.x?a:b;}
 vec2 sc(vec3 p){vec2 q=vec2(99.,0.);vec3 w=p;
 if(kind==0){w.xy=rot(PI/2.)*w.xy;float a=atan(w.z,w.x)+v*PI/5.;float groove=pow(abs(sin(a*10.)),16.)*.045;q=vec2(cyl(w,.77+groove,.83),1.);q=pick(q,vec2(cyl(w-vec3(0.,.77,0.),.85,.07),2.));q=pick(q,vec2(cyl(w+vec3(0.,.77,0.),.85,.07),2.));q=pick(q,vec2(box(p-vec3(0.,0.,.77),vec3(.69,.3,.06)),3.));}
 else if(kind==1){q=vec2(box(p,vec3(.91,.69,.12)),3.);q=pick(q,vec2(box(p-vec3(0.,0.,.1),vec3(.78,.57,.13)),1.));w=p-vec3(0.,0.,.33);w.xy=rot(v<.5?-.85:.85)*w.xy;q=pick(q,vec2(box(w-vec3(0.,.12,0.),vec3(.09,.45,.10)),2.));q=pick(q,vec2(length(w-vec3(0.,.63,0.))-.25,2.));q=pick(q,vec2(length(w+vec3(0.,.26,0.))-.24,1.));}
 else if(kind==2){w=p;w.xy=rot(v*2.*PI/3.)*w.xy;vec3 z=w;z.yz=z.zy;q=vec2(cyl(z,.96,.15),3.);q=pick(q,vec2(tor(p-vec3(0.,0.,.13),.96,.08),2.));q=pick(q,vec2(tor(p-vec3(0.,0.,.18),.29,.04),2.));float a=atan(w.y,w.x);if(abs(sin(a*1.5))<.055&&length(w.xy)>.30&&length(w.xy)<.9)q=pick(q,vec2(abs(w.z-.17)-.015,2.));}
 else if(kind==3){w.xy=rot(v<.5?-PI/4.:v<1.5?PI/4.:v<2.5?0.:PI/2.)*w.xy;q=vec2(tor(p,.75,.07),3.);q=pick(q,vec2(box(w,vec3(.83,.24,.14)),2.));q=pick(q,vec2(box(w-vec3(0.,0.,.14),vec3(.75,.16,.03)),4.));}
 else if(kind==4||kind==8||kind==9){q=vec2(tor(p,.82,.16),1.);q=pick(q,vec2(tor(p-vec3(0.,0.,.16),.81,.06),2.));if(kind!=4||v>.5){w=p;w.z*=2.6;q=pick(q,vec2((length(w)-.60)/2.6,kind==4?5.:kind==8?6.:v>.5?6.:3.));}}
 else if(kind==5){q=vec2(cyl(p-vec3(0.,.94,0.),.66,.08),2.);q=pick(q,vec2(cyl(p+vec3(0.,.94,0.),.66,.08),1.));float h=clamp(v,0.,3.2)*.52;if(h>.01)q=pick(q,vec2(cyl(p-vec3(0.,-.85+h*.5,0.),.52,h*.5),5.));for(int i=0;i<4;i++){float a=float(i)*PI*.5;q=pick(q,vec2(cyl(p-vec3(.63*cos(a),0.,.63*sin(a)),.05,.87),2.));}}
 else if(kind==6){if(v<.5){q=vec2(cyl(p,.45,.76),5.);q=pick(q,vec2(cyl(p-vec3(0.,.69,0.),.58,.1),2.));q=pick(q,vec2(cyl(p+vec3(0.,.69,0.),.58,.1),1.));}else if(v<1.5){q=vec2(box(p+vec3(0.,.66,0.),vec3(.58,.22,.53)),1.);w=p-vec3(0.,.17,0.);q=pick(q,vec2((abs(w.x)*1.25+abs(w.y)*.65+abs(w.z)-.83)*.6,6.));}else{float tri=max(abs(p.x)*.866+p.y*.5,-p.y)-.54;q=vec2(max(tri,abs(p.z)-.25),7.);q=pick(q,vec2(tor(p,.8,.08),1.));}}
 else if(kind==7){w.xy=rot(v*PI/3.)*w.xy;q=vec2(tor(p,.79,.12),2.);for(int i=0;i<5;i++){vec3 b=w;b.xy=rot(float(i)*2.*PI/5.)*b.xy;q=pick(q,vec2(box(b-vec3(.4,0.,0.),vec3(.34,.055,.06)),1.));}q=pick(q,vec2(length(p)-.25,2.));}return q;}
 vec3 normal(vec3 p){vec2 e=vec2(.002,0.);return normalize(vec3(sc(p+e.xyy).x-sc(p-e.xyy).x,sc(p+e.yxy).x-sc(p-e.yxy).x,sc(p+e.yyx).x-sc(p-e.yyx).x));}
 void main(){vec2 uv=(gl_FragCoord.xy-vec2(96.,72.))/72.;vec3 f=normalize(vec3(-.25,-.17,-1.)),r=normalize(cross(f,vec3(0,1,0))),u=cross(r,f);vec3 ro=-f*4.+(r*uv.x+u*uv.y)*1.3,rd=f;float t=0.;vec2 h;bool hit=false;for(int i=0;i<62;i++){h=sc(ro+rd*t);if(h.x<.003){hit=true;break;}t+=max(h.x*.82,.002);if(t>7.)break;}if(!hit){frag=vec4(0.);return;}vec3 p=ro+rd*t,n=normal(p);vec3 l=normalize(vec3(-.65,.85,1.2)),l2=normalize(vec3(1.,.4,-.4));float diffuse=max(dot(n,l),0.),rim=max(dot(n,l2),0.),spec=pow(max(dot(n,normalize(l-rd)),0.),36.);vec3 color=vec3(.58,.33,.13);if(h.y==2.)color=vec3(.95,.67,.29);if(h.y==3.)color=vec3(.13,.075,.035);if(h.y==4.)color=vec3(.73,.79,.86);if(h.y==5.)color=vec3(.10,.62,.85);if(h.y==6.)color=vec3(1.,.48,.08);if(h.y==7.)color=vec3(.10,.78,.51);float grain=fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);vec3 c=color*(.30+diffuse*.92+rim*.40)*( .91+.09*grain)+vec3(1.,.81,.49)*spec*.75;if(h.y>=5.)c+=color*.30;frag=vec4(pow(clamp(c,0.,1.),vec3(.85)),1.);}`);
 const program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);const k=gl.getUniformLocation(program,'kind'),v=gl.getUniformLocation(program,'v'),ex=gl.getUniformLocation(program,'extra');const vao=gl.createVertexArray();gl.bindVertexArray(vao);gl.viewport(0,0,192,144);
 return{name:'WebGL2',draw(kind,value,extra){gl.uniform1i(k,kinds[kind]??0);gl.uniform1f(v,value);gl.uniform1f(ex,extra);gl.drawArrays(gl.TRIANGLES,0,3);return canvas.toDataURL('image/png')},dispose(){gl.deleteVertexArray(vao);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);gl.getExtension('WEBGL_lose_context')?.loseContext()}};
}
})();
