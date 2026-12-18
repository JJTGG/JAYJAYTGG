// An original, procedurally painted anime-inspired world. Coordinates are art-space
// units rather than CAD measurements; layers are composited by Canvas2D each frame.
type Ctx = CanvasRenderingContext2D;
type Point = [number, number];
type Palette = {
  sky: [string,string,string,string]; horizon: string; sun: string;
  cloud: string; cloudLit: string; cloudShade: string; mountains: string[];
  far: string; water: string; waterLight: string; rock: string[]; vegetation: string[];
  building: string[]; line: string; glow: string; foreground: string; leaf: string;
};
const NIGHT: Palette = {
  sky:["#09172f","#273d73","#716eaa","#f3a9a3"],horizon:"#f5c2af",sun:"#fff0cf",
  cloud:"#7b88b7",cloudLit:"#dfafc6",cloudShade:"#34446c",mountains:["#6d7da7","#4c638f","#304d74","#223b62"],
  far:"#375b81",water:"#233e66",waterLight:"#b2b7c8",rock:["#263453","#3d5170","#607993"],
  vegetation:["#152c47","#264961","#457688"],building:["#263c63","#4f7195","#8babc2"],
  line:"#101f38",glow:"#84e8ff",foreground:"#0c1b31",leaf:"#71bbbf",
};
const DAY: Palette = {
  sky:["#155b9b","#609fd1","#b1d4ed","#ffdbb7"],horizon:"#fff1d0",sun:"#fff9de",
  cloud:"#a8c8dc",cloudLit:"#fff3e2",cloudShade:"#729dbd",mountains:["#9fb9cf","#7899b7","#577f9d","#416c90"],
  far:"#6a91ae",water:"#487eac",waterLight:"#e4e4d8",rock:["#35516a","#577d93","#8ca3a9"],
  vegetation:["#234c56","#39726c","#75a68d"],building:["#436480","#7599b2","#c5d5dd"],
  line:"#294762",glow:"#dbfbff",foreground:"#173b4e",leaf:"#99c6af",
};
const TAU=Math.PI*2;
function random(seed:number) {
  return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
}
function range(r:()=>number,a:number,b:number){return a+(b-a)*r();}
function poly(c:Ctx, pts:Point[], fill:string, stroke?:string, width=1) {
  c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))c.lineTo(...p);c.closePath();
  c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
}
function line(c:Ctx, pts:Point[], color:string, w=1) {
  c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))c.lineTo(...p);c.strokeStyle=color;c.lineWidth=w;c.stroke();
}
function ellipse(c:Ctx,x:number,y:number,rx:number,ry:number,color:string,rotation=0) {
  c.beginPath();c.ellipse(x,y,rx,ry,rotation,0,TAU);c.fillStyle=color;c.fill();
}
function disc(c:Ctx,x:number,y:number,r:number,color:string){ellipse(c,x,y,r,r,color);}
function gradient(c:Ctx,y0:number,y1:number,stops:[number,string][]) {
  const g=c.createLinearGradient(0,y0,0,y1);for(const [at,v] of stops)g.addColorStop(at,v);return g;
}
function glow(c:Ctx,x:number,y:number,r:number,inner:string) {
  const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,inner);g.addColorStop(1,"transparent");
  c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
}
function curve(c:Ctx, x:number,y:number, b:number, color:string, width:number, shift=0) {
  c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+b*.28,y-b*.46,x+b*.7,y-b*.46+shift,x+b,y+shift);
  c.strokeStyle=color;c.lineWidth=width;c.stroke();
}
function cloud(c:Ctx,x:number,y:number,s:number,p:Palette,seed:number) {
  // Layered cumulus silhouettes, shaded internally instead of a uniform thick outline.
  const r=random(seed);c.save();c.translate(x,y);c.scale(s,s);
  const peaks:Point[]=[];
  for(let i=0;i<12;i++){const xx=i*31;peaks.push([xx,-range(r,8,28)-Math.sin(i/11*Math.PI)*range(r,34,68)]);}
  c.beginPath();c.moveTo(-46,17);c.bezierCurveTo(-52,5,-19,-9,0,0);
  for(let i=0;i<peaks.length-1;i++){
    const [px,py]=peaks[i],[nx,ny]=peaks[i+1];
    c.bezierCurveTo(px-10,py-6,px+15,py-8,(px+nx)/2,(py+ny)/2);
  }
  c.bezierCurveTo(353,-24,389,-9,396,12);c.bezierCurveTo(364,25,316,20,269,25);
  c.bezierCurveTo(172,41,54,21,-46,17);c.closePath();
  const g=c.createLinearGradient(0,-100,0,35);g.addColorStop(0,p.cloudLit);g.addColorStop(.28,p.cloud);g.addColorStop(.72,p.cloud);g.addColorStop(1,p.cloudShade);
  c.fillStyle=g;c.fill();
  c.save();c.clip();
  // Illuminated lobes and blue-violet underside washes give the clouds painterly volume.
  for(let i=0;i<peaks.length;i++){
    const [px,py]=peaks[i],rr=range(r,19,46);
    const light=c.createRadialGradient(px,py+8,0,px,py+8,rr);
    light.addColorStop(0,p.cloudLit+"a8");light.addColorStop(1,p.cloudLit+"00");
    c.fillStyle=light;c.fillRect(px-rr,py+8-rr,rr*2,rr*2);
  }
  c.globalAlpha=.49;
  c.beginPath();c.moveTo(-45,15);c.bezierCurveTo(35,-1,64,12,113,5);c.bezierCurveTo(170,1,185,14,235,9);
  c.bezierCurveTo(293,-2,343,17,399,10);c.lineTo(399,37);c.lineTo(-45,42);c.closePath();c.fillStyle=p.cloudShade;c.fill();
  c.restore();
  c.globalAlpha=.28;c.beginPath();c.moveTo(-8,1);
  for(let i=0;i<peaks.length-1;i++){
    const [px,py]=peaks[i],[nx,ny]=peaks[i+1];c.bezierCurveTo(px-10,py-6,px+15,py-8,(px+nx)/2,(py+ny)/2);
  }
  c.strokeStyle=p.horizon;c.lineWidth=1.5;c.stroke();c.restore();
}
function ridge(c:Ctx,base:number,step:number,height:number,color:string,seed:number,detail=false,p?:Palette) {
  const r=random(seed);const pts:Point[]=[[-800,900],[-800,base]];
  for(let x=-760;x<2400;x+=step) {
    const y=base-height*(.16+.84*r())*(.64+.36*Math.sin(x*.002+seed)**2);
    pts.push([x,y]);
  }
  pts.push([2400,base],[2400,900]);poly(c,pts,color);
  if(detail&&p) {
    c.save();c.globalAlpha=.27;
    for(let i=2;i<pts.length-2;i+=2){
      const [x,y]=pts[i];poly(c,[[x,y],[x+step*.53,y+height*.45],[x+step*.96,base+22]],p.horizon);
    }c.restore();
  }
}
function tree(c:Ctx,x:number,y:number,h:number,p:Palette,seed:number,far=false) {
  const r=random(seed),w=h*range(r,.24,.4);
  c.fillStyle=far?p.vegetation[1]:p.vegetation[0];c.fillRect(x-h*.035,y-h*.75,h*.07,h*.75);
  for(let i=0;i<4;i++){
    const top=y-h+i*h*.18,br=w*(.55+i*.17);
    poly(c,[[x+range(r,-2,2),top],[x-br,top+h*.42],[x-br*.24,top+h*.39],[x-br*.56,top+h*.49],[x+br,top+h*.43]],i%2?p.vegetation[0]:p.vegetation[1]);
    poly(c,[[x,top],[x+br*.13,top+h*.28],[x+br,top+h*.43],[x+br*.19,top+h*.39]],p.vegetation[2]);
  }
}
function tower(c:Ctx,x:number,y:number,w:number,h:number,p:Palette,seed:number) {
  const r=random(seed),d=w*.28, roof=h*.06;
  poly(c,[[x,y],[x,y-h],[x+w,y-h],[x+w,y]],p.building[1],p.line,.8);
  poly(c,[[x+w,y-h],[x+w+d,y-h+roof],[x+w+d,y+roof],[x+w,y]],p.building[0],p.line,.7);
  poly(c,[[x,y-h],[x+d*.6,y-h-roof],[x+w+d*.6,y-h-roof],[x+w+d,y-h+roof],[x+w,y-h]],p.building[2],p.line,.7);
  c.fillStyle=p.building[2];c.fillRect(x+w*.08,y-h*.94,w*.09,h*.89);
  c.fillStyle=p.building[0];c.fillRect(x+w*.69,y-h*.89,w*.15,h*.89);
  c.fillStyle=p.building[2];c.fillRect(x+w*.87,y-h*.99,w*.04,h*.99);
  const floors=Math.min(19,Math.max(3,Math.floor(h/9))), cols=Math.max(1,Math.floor(w/7));
  for(let j=1;j<floors;j++)for(let k=0;k<cols;k++){
    c.globalAlpha=r()>.72?.95:.28;c.fillStyle=r()>.6?p.glow:p.building[2];
    c.fillRect(x+w*.22+k*w*.67/cols,y-h+j*h/floors,Math.max(1.5,w*.4/cols),Math.max(1.3,h/floors*.28));
  }c.globalAlpha=1;
  if(h>55&&r()>.43){line(c,[[x+w*.58,y-h-roof],[x+w*.58,y-h-roof-h*.19]],p.building[2],1.2);disc(c,x+w*.58,y-h-roof-h*.19,1.5,p.glow);}
}
function island(c:Ctx,x:number,y:number,s:number,p:Palette,seed:number,city:boolean) {
  const r=random(seed);c.save();c.translate(x,y);c.scale(s,s);
  // An irregular, floating landform; the rocky underside is individually faceted.
  const top:Point[]=[[-180,-7],[-138,-22],[-95,-13],[-56,-29],[7,-25],[66,-34],[128,-15],[176,-4],[155,12],[89,25],[39,29],[-48,20],[-116,14]];
  poly(c,[[-180,-7],[-138,45],[-49,74],[-14,142],[39,113],[71,65],[155,12],[176,-4]],p.rock[0],p.line,1.6);
  poly(c,[[-180,-7],[-138,45],[-49,74],[-77,16]],p.rock[1]);
  poly(c,[[-77,16],[-49,74],[-14,142],[7,39]],p.rock[2]);
  poly(c,[[7,39],[-14,142],[39,113],[71,65]],p.rock[0]);
  poly(c,[[71,65],[155,12],[89,25],[15,40]],p.rock[1]);
  for(let i=0;i<20;i++){
    const xx=range(r,-135,140),yy=range(r,9,37)+Math.abs(xx)*-.08;
    line(c,[[xx,yy],[xx+range(r,-13,13),yy+range(r,10,29)]],p.rock[2],.8);
  }
  poly(c,top,p.vegetation[1],p.line,1.3);
  poly(c,[[-175,-6],[-138,-22],[-95,-13],[-56,-29],[7,-25],[66,-34],[128,-15],[176,-4],[105,-6],[43,-12],[-20,-5],[-80,-1]],p.vegetation[2]);
  for(let i=0;i<14;i++)tree(c,-155+i*23+range(r,-4,4),range(r,-13,1),range(r,10,27),p,seed+i,true);
  if(city) {
    // Layered skyline. Designs are deliberately original, not replicas of existing buildings.
    for(let i=0;i<11;i++){
      const bx=-85+i*14;const tall=26+65*Math.pow(Math.sin(i*.53+.4),2)+r()*34;
      tower(c,bx,-17-r()*10,range(r,9,15),tall,p,seed*11+i);
    }
    tower(c,13,-23,23,146,p,seed+71);tower(c,46,-19,17,78,p,seed+72);
    // Open crown above the tallest tower.
    poly(c,[[11,-169],[22,-189],[32,-169],[28,-162],[16,-162]],p.building[2],p.line,.8);
    line(c,[[13,-163],[34,-163]],p.glow,1.4);
    c.beginPath();c.ellipse(24,-129,29,8,-.22,0,TAU);c.strokeStyle=p.building[2];c.lineWidth=1.8;c.stroke();
    c.beginPath();c.ellipse(24,-129,29,8,-.22,Math.PI,TAU);c.strokeStyle=p.glow;c.lineWidth=1.1;c.stroke();
  } else {
    tower(c,-32,-17,14,52,p,seed+51);tower(c,18,-23,12,36,p,seed+52);
  }
  c.restore();
}
function orbit(c:Ctx,angle:number,p:Palette) {
  c.save();c.translate(1165,250);c.rotate(-.23);
  c.strokeStyle=p.cloudLit;c.globalAlpha=.62;c.lineWidth=1.25;
  c.beginPath();c.ellipse(0,0,174,52,0,.14,Math.PI*1.81);c.stroke();
  c.globalAlpha=.26;c.beginPath();c.ellipse(0,0,187,61,0,0,TAU);c.stroke();
  c.globalAlpha=1;const x=Math.cos(angle)*174,y=Math.sin(angle)*52;glow(c,x,y,22,"#b5f4ff99");disc(c,x,y,3.2,p.glow);
  c.restore();
}
function waterfall(c:Ctx,x:number,y:number,s:number,t:number,p:Palette) {
  c.save();c.translate(x,y);c.scale(s,s);
  const g=c.createLinearGradient(0,0,0,145);g.addColorStop(0,p.glow);g.addColorStop(.6,p.waterLight+"a9");g.addColorStop(1,"transparent");
  c.beginPath();c.moveTo(-4,0);c.bezierCurveTo(5,45,-9,105,-18,147);c.lineTo(8,147);c.bezierCurveTo(13,96,12,42,5,0);c.closePath();c.fillStyle=g;c.fill();
  c.globalAlpha=.76;
  for(let i=0;i<6;i++){const yy=(t*83+i*29)%145;line(c,[[Math.sin(i*3+yy*.03)*4,yy],[Math.sin(i*3+yy*.03)*4-1,yy+13]],p.glow,1.3);}
  c.restore();
}
function pendant(c:Ctx,x:number,y:number,s:number,t:number,p:Palette) {
  const bob=Math.sin(t*.85+x*.024)*5;c.save();c.translate(x,y+bob);c.scale(s,s);
  glow(c,0,0,23,p.glow+"44");poly(c,[[0,-9],[5,0],[0,9],[-5,0]],p.glow);
  poly(c,[[0,-9],[5,0],[0,2]],"#ffffff");c.restore();
}
function foreground(c:Ctx,p:Palette,t:number,r:()=>number,nearLeft:number,nearRight:number) {
  poly(c,[[-850,740],[-80,720],[18,746],[94,757],[162,788],[245,808],[330,849],[480,900],[-850,900]],p.foreground);
  poly(c,[[1600,728],[1490,746],[1432,771],[1373,771],[1282,817],[1180,842],[1040,900],[2400,900]],p.foreground);
  poly(c,[[-850,780],[-55,746],[76,779],[161,800],[241,824],[329,866],[-850,900]],p.vegetation[0]);
  poly(c,[[2400,900],[1200,873],[1340,816],[1470,780],[1600,746],[2400,760]],p.vegetation[0]);
  // Grasses bend with the same wind but at individual phases.
  for(let i=0;i<92;i++){
    const left=i<46,xx=left?range(r,-100,402):range(r,1190,1700);
    const yy=left?Math.max(751,742+Math.max(0,xx)*.34)+range(r,0,33):Math.max(750,753+(1600-xx)*.28)+range(r,0,29);
    const h=range(r,22,84),wind=Math.sin(t*1.8+xx*.028)*h*.17;
    c.beginPath();c.moveTo(xx,yy);c.quadraticCurveTo(xx+wind*.2,yy-h*.6,xx+wind+range(r,-14,14),yy-h);
    c.quadraticCurveTo(xx+wind*.4+4,yy-h*.38,xx+3,yy);c.fillStyle=i%4===0?p.leaf:p.vegetation[i%2];c.fill();
    if(i%9===0){disc(c,xx+wind,yy-h,2.2,p.glow);}
  }
  // Thin branches framing the foreground; no built architecture.
  c.save();c.globalAlpha=.9;
  for(let i=0;i<7;i++){const x=nearLeft-10-i*21, y=710+i*23;line(c,[[x,y+90],[x+25,y+26],[x+32+Math.sin(t+i)*4,y]],p.foreground,3);}
  for(let i=0;i<7;i++){const x=nearRight+10+i*21,y=705+i*23;line(c,[[x,y+100],[x-24,y+24],[x-30+Math.sin(t+i)*4,y]],p.foreground,3);}
  c.restore();
}
function paintSky(c:Ctx,p:Palette,t:number,dark:boolean) {
  c.fillStyle=gradient(c,0,900,[[0,p.sky[0]],[.39,p.sky[1]],[.7,p.sky[2]],[1,p.sky[3]]]);c.fillRect(-1000,0,3600,900);
  glow(c,1165,250,370,dark?"#a9b7ff77":"#fdf3ca88");
  disc(c,1165,250,99,p.sun);
  c.save();c.globalAlpha=.11;
  const lunar=random(77);
  for(let i=0;i<14;i++){const angle=range(lunar,0,TAU),radius=range(lunar,5,77);ellipse(c,1165+Math.cos(angle)*radius,250+Math.sin(angle)*radius,range(lunar,5,17),range(lunar,2,8),p.cloudShade,range(lunar,-.4,.4));}
  c.restore();orbit(c,t*.24,p);
  const r=random(124);
  for(let i=0;i<91;i++){
    const x=range(r,-300,2100),y=range(r,12,440),s=range(r,.35,1.65);
    c.globalAlpha=(dark?.77:.28)*(.66+.34*Math.sin(t*.95+i*2.4));
    disc(c,x,y,s,p.sun);
  }c.globalAlpha=1;
  for(let i=0;i<7;i++){const xx=-370+i*320+Math.sin(t*.08+i)*62;cloud(c,xx,220+(i%3)*58,.74+(i%2)*.34,p,19+i);}
  for(let i=0;i<4;i++){cloud(c,-270+i*610+Math.sin(t*.10+i*1.3)*85,414+(i%2)*20,1.33,p,70+i);}
}
function terrain(c:Ctx,p:Palette,t:number) {
  ridge(c,520,90,194,p.mountains[0],16,true,p);
  ridge(c,555,65,137,p.mountains[1],32,true,p);
  ridge(c,596,95,111,p.mountains[2],66,false);
  ridge(c,634,88,92,p.mountains[3],91,false);
  c.fillStyle=gradient(c,610,900,[[0,p.waterLight],[.08,p.water],[1,p.foreground]]);c.fillRect(-1000,614,3600,286);
  // Lake glints travel across the surface independently at several depths.
  c.save();const r=random(42);
  for(let i=0;i<155;i++){
    const x=range(r,-450,2050),y=range(r,622,893),w=range(r,9,38)*(1+(y-620)/130);
    c.globalAlpha=range(r,.06,.27)*(.65+.35*Math.sin(t*1.35+i));
    const drift=Math.sin(t*.55+i)*7;
    line(c,[[x+drift,y],[x+w+drift,y]],p.waterLight,Math.max(.6,(y-600)/200));
  }
  c.restore();
}
export type WorldFrame={time:number;dark:boolean;width:number;height:number;pointerX:number;pointerY:number;progress:number;arrival:number};
export function paintAnimeWorld(c:Ctx,f:WorldFrame) {
  const {width:w,height:h,time:t,dark}=f,p=dark?NIGHT:DAY;
  if(w<=0||h<=0)return;
  const aspect=w/h,mobile=aspect<.83,scale=h/900,visible=w/scale;
  // Portrait is reframed around the floating settlement, not a resized desktop screenshot.
  const center=mobile?1070:800+(Math.max(0,1.35-aspect)*245);
  const approach=f.arrival*.025+f.progress*.12;
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);
  c.save();c.translate(w/2,h*.5);c.scale(scale*(1+approach),scale*(1+approach));c.translate(-center,-450+f.progress*20);
  const dx=f.pointerX*(mobile?5:14),dy=f.pointerY*6;
  c.save();c.translate(dx*.16,dy*.1);paintSky(c,p,t,dark);c.restore();
  c.save();c.translate(dx*.5,dy*.4);terrain(c,p,t);c.restore();
  // Small settlements form depth. They are a fictional visual metaphor, not portfolio claims.
  c.save();c.translate(dx*.75,dy*.6);
  island(c,435,465,.37,p,19,false);island(c,1500,451,.49,p,26,false);
  island(c,670,595,.58,p,54,false);
  c.globalAlpha=.34;curve(c,380,464,265,p.glow,1.3,65);curve(c,762,582,248,p.glow,1.5,-54);curve(c,1260,524,200,p.glow,1.1,-62);c.globalAlpha=1;
  // Main inhabited island, the visual focal point. Subtle breathing float, not rigid architecture.
  const islandY=561+Math.sin(t*.51)*4;
  island(c,1080,islandY,1.32,p,6,true);
  waterfall(c,1213,islandY+17,1.22,t,p);waterfall(c,1023,islandY+23,.68,t+1,p);
  // Living transit stream: travelling lights with actual position changes along a curved path.
  c.globalAlpha=.25;curve(c,574,594,704,p.glow,3,-42);c.globalAlpha=.9;curve(c,574,594,704,p.glow,1,-42);c.globalAlpha=1;
  for(let i=0;i<4;i++){
    const u=(t*.073+i*.25)%1,v=1-u;
    const x=v*v*v*574+3*v*v*u*(574+704*.28)+3*v*u*u*(574+704*.7)+u*u*u*1278;
    const y=v*v*v*594+3*v*v*u*(594-704*.46)+3*v*u*u*(594-704*.46-42)+u*u*u*552;
    const tail=12+Math.sin(t+i)*2;line(c,[[x-tail,y+3],[x,y]],p.glow,1.5);glow(c,x,y,18,p.glow+"70");disc(c,x,y,2.6,p.sun);
  }
  c.restore();
  // Moving wisps pass in front of the settlement, giving true depth and constant movement.
  c.save();c.globalAlpha=.4;
  cloud(c,810+Math.sin(t*.12)*85,685,1.36,p,403);cloud(c,1350+Math.cos(t*.11)*88,720,.95,p,404);c.restore();
  if(!mobile||visible>500){
    c.save();c.translate(dx*1.4,dy*1.2);foreground(c,p,t,random(888),210,1440);c.restore();
  }
  // Long-lived motes drift in the wind; wrap away from the visible frame.
  const r=random(925);const particles=mobile?37:76;
  for(let i=0;i<particles;i++){
    const start=range(r,-500,2300),x=((start+t*range(r,9,22)+500)%2800)-500;
    const y=range(r,110,865)+Math.sin(t*.62+i)*15,sz=range(r,1.1,3.2);
    c.globalAlpha=.32+.3*Math.sin(i+t*1.1)**2;
    ellipse(c,x,y,sz*1.9,sz,p.glow,-.42);
    if(i%11===0)pendant(c,x,y,sz*.31,t,p);
  }
  c.globalAlpha=1;c.restore();
}
