// Orthographic projection of a tube around a parametric trefoil.
// The depth buffer removes occluded segments while keeping the drawing vector-based.
import { writeFileSync } from 'node:fs';
const {sin,cos,PI,hypot,max,min,sqrt,round,floor}=Math;
const tau=PI*2;
const normal=v=>v.map(x=>x/hypot(...v));
const cross=([x,y,z],[a,b,c])=>[y*c-b*z,z*a-x*c,x*b-y*a];
const rotate=([x,y,z],a)=>[x*cos(a)-y*sin(a),y*cos(a)+x*sin(a),z];
function plot(out,params){
 const {tilt=0,turn=0,spin=0,r=.52,style=0,lines=54,rings=196,twist=0,depth=1.15, width=.82,col='#244995',yscale=1}=params;
 function curve(t){
   let u=style===0 ? [sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-depth*sin(3*t)] : [(2+cos(3*t))*cos(2*t),(2+cos(3*t))*sin(2*t),depth*sin(3*t)];
   let [x,y,z]=rotate(u,turn), [v,w]=rotate([y,z,0],tilt);
   return rotate([x,v,w],spin);
 }
 const frames=t=>{
   let p=curve(t), q=curve(t+.0001), h=curve(t-.0001),T=normal(q.map((x,i)=>x-h[i])), N=normal(cross(T,[0,0,1])), B=cross(T,N);
   return a=>p.map((x,i)=>x+r*(cos(a+t*twist)*N[i]+sin(a+t*twist)*B[i]));
 };
 const S=390,dim=Math.ceil(S*8);
 const buf=new Float32Array(dim*dim);buf.fill(-50);
 const coord=x=>round(S*(4+x));
 const R=round(S*r);
 const samples=Array.from({length:2300},(_,i)=>curve(tau*i/2300));
 let xlo=min(...samples.map(v=>v[0]))-r, ylo=min(...samples.map(v=>v[1]))-r,
     xhi=max(...samples.map(v=>v[0]))+r, yhi=max(...samples.map(v=>v[1]))+r;
 for(let i=0;i<1000;i++){
   let [x,y,z]=curve(i*tau/1000),x0=coord(x),y0=coord(y);
   for(let j=-R;j<=R;j++){
     let b=R*R-j*j, m=floor(sqrt(b)), start=x0+(y0+j)*dim;
     for(let k=-m;k<=m;k++){
       let idx=start+k;buf[idx]=max(buf[idx],z+sqrt(b-k*k)/S);
     }
   }
 }
 const sf=400/(xhi-xlo),ht=sf*(yhi-ylo)*yscale;
 let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 404 '+(ht+4).toFixed(2)+'" fill="none" stroke="'+col+'" stroke-linecap="round" stroke-linejoin="round">\n';
 function line(seq){
   let d='',on=false,last=null;
   for(let i=0;i<seq.length;i++){
     let [x,y,z]=seq[i];
     if(z+.031<buf[coord(x)+coord(y)*dim]){on=false;continue}
     let a=round((x-xlo)*sf*10)/10, b=round((y-ylo)*sf*10*yscale)/10;
     if(on&&i!==seq.length-1&&hypot(a-last[0],b-last[1])<1.65) continue;
     d+=(on?' ':'M')+a+' '+b;last=[a,b];on=true;
   }
   if(d)svg+='<path d="'+d+'"/>\n';
 }
 svg+='<g stroke-width="'+width+'">\n';
 let ts=Array.from({length:1601},(_,i)=>frames(tau*i/1600));
 for(let i=0;i<lines;i++)line(ts.map(f=>f(tau*i/lines)));
 svg+='</g>\n<g stroke-width=".53" opacity=".78">\n';
 for(let i=0;i<rings;i++){
   let f=frames(tau*i/rings);line(Array.from({length:181},(_,j)=>f(tau*j/180)));
 }
 svg+='</g>\n</svg>\n';
 writeFileSync(out,svg);
}
const drawings = process.argv[2] ? JSON.parse(process.argv[2]) : {"dist/trefoil.svg":{tilt:.40,turn:.39,spin:-.03,r:.55,lines:54,rings:0,twist:3,col:"#1a4192",yscale:.84}};
for (const [file, parameters] of Object.entries(drawings)) plot(file, parameters);
