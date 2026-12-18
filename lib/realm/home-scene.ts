// H3 Grounded Convergence, Home-landmark-v0.1.scad. CAD X,Y,Z -> world X,-Z,Y.
// The placeholder information plate is deliberately omitted: HTML is the reading plane.
type Vec = [number, number, number];
type Box = [number, number, number, number, number, number];
const H3: [Box, number][] = [
  [[27,39,15,24,3,76],1], [[-42,-35,27,33,3,76],2],
  [[-42,12,27,33,70,76],2], [[23,39,27,33,70,76],2],
  [[32,39,27,33,3,76],2], [[-36,-30,17,22,3,57],0],
  [[-36,-8,17,22,51,57],0], [[-14,-8,17,22,51,64],0],
  [[-14,27,17,22,58,64],0], [[-43,39,17,34,0,3],2],
  [[-34,15,8,17,0,2],2], [[27,42,8,17,0,2],2]
];
const sub=(a:Vec,b:Vec):Vec=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const dot=(a:Vec,b:Vec)=>a.reduce((s,x,i)=>s+x*b[i],0);
const cross=(a:Vec,b:Vec):Vec=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=(a:Vec):Vec=>{const n=Math.hypot(...a);return a.map(v=>v/n) as Vec;};
function view(eye:Vec, target:Vec) {
  const z=unit(sub(eye,target)),x=unit(cross([0,1,0],z)),y=cross(z,x);
  return [x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1];
}
function multiply(a:number[],b:number[]) {
  return Array.from({length:16},(_,i)=>{const r=i%4,c=Math.floor(i/4);return [0,1,2,3].reduce((s,k)=>s+a[k*4+r]*b[c*4+k],0);});
}
function projection(aspect:number) {
  const f=1/Math.tan(42*Math.PI/360),n=.2,far=160;
  return [f/aspect,0,0,0,0,f,0,0,0,0,(far+n)/(n-far),-1,0,0,2*far*n/(n-far),0];
}
function geometry() {
  const data:number[]=[];
  const faces:[Vec,number[]][]=[[[0,0,1],[4,5,6,7]],[[0,0,-1],[1,0,3,2]],[[1,0,0],[5,1,2,6]],[[-1,0,0],[0,4,7,3]],[[0,1,0],[7,6,2,3]],[[0,-1,0],[0,1,5,4]]];
  function box(x:number,y:number,z:number,w:number,h:number,d:number,material:number) {
    const a=x-w/2,b=x+w/2,c=y-h/2,e=y+h/2,f=z-d/2,g=z+d/2;
    const corners:Vec[]=[[a,c,f],[b,c,f],[b,e,f],[a,e,f],[a,c,g],[b,c,g],[b,e,g],[a,e,g]];
    for(const [normal,ids] of faces) for(const i of [0,1,2,0,2,3]) data.push(...corners[ids[i]],...normal,material);
  }
  for(const [[x0,x1,d0,d1,y0,y1],m] of H3)
    box((x0+x1)/20,(y0+y1)/20,-(d0+d1)/20,(x1-x0)/10,(y1-y0)/10,(d1-d0)/10,m);
  // Environmental extension, not part of the original CAD: approach, terraces and distant massing.
  box(0,-.15,0,165,.3,165,3);
  box(0,.09,2,9,.18,9,2); box(0,.035,10,4.6,.07,9,2);
  for(const x of [-2.35,2.35]) box(x,.205,5,.075,.05,12,4);
  box(3.86,3.65,-1.48,.045,6.7,.045,4);
  box(-3.57,2.7,-1.68,.04,5.0,.04,4);
  for(const x of [-14,13]) {
    box(x,.25,-8,7,.5,9,2); box(x,3,-11,1.1,6,2.2,2);
    box(x+3.2,2.05,-11,.7,4.1,2,1); box(x+1.6,5.7,-11,4.5,.55,2,2);
    box(x, .53,-4,5,.05,.065,4);
  }
  for(let i=0;i<10;i++) {
    const x=(i-4.5)*9;
    box(x,1.1+(i%3)*.35,-42-(i%2)*9,4.5,2.2+(i%3)*.7,5,2);
  }
  return new Float32Array(data);
}
const vertex=`#version 300 es
precision highp float; precision highp int;
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in float material;
uniform mat4 vp; uniform mat4 lightVP;
out vec3 p; out vec3 n; out vec4 lightPos; flat out int m;
void main(){p=position;n=normal;m=int(material);lightPos=lightVP*vec4(p,1.);gl_Position=vp*vec4(p,1.);}`;
const frag=`#version 300 es
precision highp float; precision highp int;
in vec3 p; in vec3 n; in vec4 lightPos; flat in int m;
uniform vec3 eye; uniform float night; uniform sampler2D shadowMap;
out vec4 color;
float shadow(){
 vec3 q=lightPos.xyz/lightPos.w*.5+.5;
 if(q.x<0.||q.x>1.||q.y<0.||q.y>1.||q.z>1.)return 1.;
 float s=0.;
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)s+=q.z-.0015<=texture(shadowMap,q.xy+vec2(float(x),float(y))/1024.).r?1.:0.;
 return s/9.;
}
void main(){
 vec3 day[5]=vec3[5](vec3(.72,.79,.88),vec3(.48,.62,.81),vec3(.31,.43,.60),vec3(.64,.72,.82),vec3(.14,.47,1.));
 vec3 dark[5]=vec3[5](vec3(.54,.66,.83),vec3(.36,.51,.77),vec3(.23,.34,.52),vec3(.105,.16,.25),vec3(.13,.51,1.));
 vec3 base=mix(day[m],dark[m],night);
 vec3 sun=normalize(vec3(-12.,19.,13.));float diff=max(dot(n,sun),0.);
 float shade=shadow(); vec3 lit=base*(.63+diff*.82*mix(.26,1.,shade));
 lit+=base*max(dot(n,normalize(vec3(8.,4.,-12.))),0.)*.2;
 if(m==4)lit=base*(1.+night*.55);
 // Thin surface joints lend scale to the monolithic members without adding geometry.
 if(m<3 && abs(n.y)<.5){
   vec2 uv=vec2(abs(n.z)>.5?p.x:p.z,p.y);
   vec2 seam=abs(fract(uv/vec2(1.2,1.8)+.5)-.5)/max(fwidth(uv/vec2(1.2,1.8)),vec2(.001));
   float joint=1.-min(min(seam.x,seam.y),1.);
   lit*=1.-joint*.12;
 }
 if(m==3){vec2 g=abs(fract(p.xz/2.+.5)-.5)/max(fwidth(p.xz/2.),vec2(.001));float line=1.-min(min(g.x,g.y),1.);lit=mix(lit,base*mix(.73,1.35,night),line*.37);}
 float fog=1.-exp(-length(eye-p)*mix(.017,.021,night));fog=pow(fog,1.5);
 vec3 haze=mix(vec3(.76,.84,.93),vec3(.065,.115,.20),night);
 color=vec4(mix(lit,haze,fog),1.);
}`;
const depthFragment=`#version 300 es
precision highp float; precision highp int;
void main(){}`;
function program(gl:WebGL2RenderingContext,vs:string,fs:string) {
  const shaders:WebGLShader[]=[]; const p=gl.createProgram()!;
  try {
    for(const [kind,source] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]] as const) {
      const s=gl.createShader(kind)!;shaders.push(s);gl.shaderSource(s,source);gl.compileShader(s);
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s)||"Shader compilation failed");
      gl.attachShader(p,s);
    }
    gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p)||"Shader linking failed");return p;
  } catch(e){gl.deleteProgram(p);throw e;} finally{shaders.forEach(s=>gl.deleteShader(s));}
}
export type Camera = {angle:number; approach:number};
export function createHomeScene(canvas:HTMLCanvasElement) {
  const gl=canvas.getContext("webgl2",{alpha:false,antialias:true,powerPreference:"low-power"});
  if(!gl)throw Error("Interactive rendering unavailable");
  const main=program(gl,vertex,frag),depth=program(gl,vertex,depthFragment);
  const verts=geometry(),buffer=gl.createBuffer()!,vao=gl.createVertexArray()!;
  gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,verts,gl.STATIC_DRAW);
  for(const [index,size,offset] of [[0,3,0],[1,3,12],[2,1,24]]){gl.enableVertexAttribArray(index);gl.vertexAttribPointer(index,size,gl.FLOAT,false,28,offset);}
  const tex=gl.createTexture()!;gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,1024,1024,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  const fb=gl.createFramebuffer()!;gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,tex,0);
  gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error("Shadow rendering unavailable");
  const lightVP=multiply([1/25,0,0,0,0,1/25,0,0,0,0,-2/90,0,0,0,-1,1],view([-12,19,13],[0,0,-3]));
  const matrix=(p:WebGLProgram,name:string,m:number[])=>gl.uniformMatrix4fv(gl.getUniformLocation(p,name),false,m);
  gl.enable(gl.DEPTH_TEST);
  gl.viewport(0,0,1024,1024);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(depth);matrix(depth,"vp",lightVP);gl.drawArrays(gl.TRIANGLES,0,verts.length/7);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  const u={vp:gl.getUniformLocation(main,"vp"),light:gl.getUniformLocation(main,"lightVP"),eye:gl.getUniformLocation(main,"eye"),night:gl.getUniformLocation(main,"night"),shadow:gl.getUniformLocation(main,"shadowMap")};
  return {
    render(camera:Camera,night:boolean) {
      const {clientWidth:w,clientHeight:h}=canvas;if(!w||!h)return;
      const ratio=Math.min(devicePixelRatio||1,w<700?1.4:1.65,Math.sqrt(2300000/(w*h)));
      const width=Math.round(w*ratio),height=Math.round(h*ratio);
      if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
      const aspect=w/h,wide=aspect>1.28;
      const dist=(wide?18.5:Math.max(19,18/aspect))-camera.approach*(wide?4.8:3.5);
      const eye:Vec=[Math.sin(camera.angle)*dist,4.4+camera.approach*.4,Math.cos(camera.angle)*dist-1];
      const target:Vec=[wide?-4.6:0,3.4,-2];
      gl.viewport(0,0,width,height);gl.clearColor(...(night?[.065,.115,.20,1]:[.76,.84,.93,1]) as [number,number,number,number]);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.useProgram(main);gl.bindVertexArray(vao);gl.uniformMatrix4fv(u.vp,false,multiply(projection(aspect),view(eye,target)));gl.uniformMatrix4fv(u.light,false,lightVP);
      gl.uniform3fv(u.eye,eye);gl.uniform1f(u.night,night?1:0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(u.shadow,0);
      gl.drawArrays(gl.TRIANGLES,0,verts.length/7);
    },
    dispose(){gl.deleteProgram(main);gl.deleteProgram(depth);gl.deleteBuffer(buffer);gl.deleteVertexArray(vao);gl.deleteTexture(tex);gl.deleteFramebuffer(fb);}
  };
}
