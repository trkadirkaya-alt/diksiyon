// Aynı metni okuyan iki sesi hizalar: MFCC özellikleri + dinamik zaman bükme. Saf hesap, tarayıcı gerekmez.
const HZ=8000,ADIM=160,PEN=256,NF=256,NM=20,NC=12; // 20 ms adım, 32 ms pencere
function indir(x,sr){ // kutu süzgeçli yeniden örnekleme
  const r=sr/HZ,n=Math.floor(x.length/r),y=new Float32Array(n);
  for(let i=0;i<n;i++){const a=Math.floor(i*r),b=Math.max(a+1,Math.floor((i+1)*r));let s=0;for(let j=a;j<b;j++)s+=x[j]||0;y[i]=s/(b-a)}
  return y;
}
function fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]]}}
  for(let l=2;l<=n;l<<=1){const w=-2*Math.PI/l,h=l>>1;for(let k=0;k<h;k++){const c=Math.cos(w*k),s=Math.sin(w*k);for(let i=k;i<n;i+=l){const q=i+h,a=re[q]*c-im[q]*s,b=re[q]*s+im[q]*c;re[q]=re[i]-a;im[q]=im[i]-b;re[i]+=a;im[i]+=b}}}}
const mel=f=>2595*Math.log10(1+f/700),lem=m=>700*(10**(m/2595)-1);
const bank=z=>{const lo=mel(100),hi=mel(3300),p=Array.from({length:NM+2},(_,i)=>lem(lo+(hi-lo)*i/(NM+1))*z*NF/HZ);return Array.from({length:NM},(_,m)=>{const o=[];for(let k=Math.ceil(p[m]);k<=p[m+2];k++){const w=k<p[m+1]?(k-p[m])/(p[m+1]-p[m]):(p[m+2]-k)/(p[m+2]-p[m+1]);if(w>0&&k<=NF/2)o.push([k,w])}return o})};
function ozellik(x,sr,z=1){ // -> {n, F: n×(NC*2+1)}; ortalama ve yayılım eşitlenir
  const BANK=bank(z),y=indir(x,sr),n=Math.max(0,Math.floor((y.length-PEN)/ADIM)+1),K=NC+1,C=new Float32Array(n*K),re=new Float64Array(NF),im=new Float64Array(NF),L=new Float64Array(NM),E=new Float32Array(n),G=new Float64Array(n*NM);
  for(let t=0;t<n;t++){
    for(let i=0;i<PEN;i++){const q=t*ADIM+i;re[i]=(y[q]-(q?y[q-1]*.95:0))*(.54-.46*Math.cos(2*Math.PI*i/(PEN-1)));im[i]=0}
    fft(re,im);let top=0;for(let m=0;m<NM;m++){let s=0;for(const[k,w]of BANK[m])s+=w*(re[k]**2+im[k]**2);top+=s;G[t*NM+m]=s}E[t]=10*Math.log10(top+1e-9);
  }
  const tep=[...E].sort((p,q)=>p-q)[Math.floor(n*.95)]||0,tab=10**((tep-42)/10),tm=tab/NM; // tepeden 42 dB aşağısı sessizlik sayılır
  for(let t=0;t<n;t++){for(let m=0;m<NM;m++)L[m]=Math.log(G[t*NM+m]+tm);C[t*K]=Math.log(10**(E[t]/10)+tab);for(let c=1;c<=NC;c++){let s=0;for(let m=0;m<NM;m++)s+=L[m]*Math.cos(Math.PI*c*(m+.5)/NM);C[t*K+c]=s}}
  for(let c=0;c<K;c++){let o=0,v=0;for(let t=0;t<n;t++)o+=C[t*K+c];o/=n||1;for(let t=0;t<n;t++)v+=(C[t*K+c]-o)**2;v=Math.sqrt(v/(n||1))+1e-6;for(let t=0;t<n;t++)C[t*K+c]=(C[t*K+c]-o)/v*(c?1.15-.05*c:1.6)}
  const W=K*2,F=new Float32Array(n*W);
  for(let t=0;t<n;t++)for(let c=0;c<K;c++){F[t*W+c]=C[t*K+c];const a=Math.max(0,t-2),b=Math.min(n-1,t+2);F[t*W+K+c]=(C[b*K+c]-C[a*K+c])*.35}
  const S=Uint8Array.from(E,v=>v<tep-30?1:0);return{n,F,W,E,S};
}
// konuşmanın başladığı ve bittiği kare (enerji, tepe değerin 32 dB altına inmediği yer)
function sinir(o){const{n,E}=o,s=[...E].sort((p,q)=>p-q),es=Math.max(s[Math.floor(n*.95)]-32,s[Math.floor(n*.05)]+4);let a=0,b=n-1;const v=t=>E[t]>es&&E[Math.min(n-1,t+1)]>es&&E[Math.min(n-1,t+2)]>es;while(a<n-3&&!v(a))a++;while(b>2&&!(E[b]>es&&E[b-1]>es))b--;return[Math.max(0,a-2),Math.min(n-1,b+2)]}
/* a: örnek, b: kişi. ilk/son: örneğin her karesi için kişinin ilk ve son karesi (20 ms). Simetrik ağırlık: çapraz 2, düz 1. */
function buk(a,b){
  const{W}=a,[a0,a1]=sinir(a),[b0,b1]=sinir(b),n=a1-a0+1,m=b1-b0+1;if(n<20||m<20||n*m>4e7)return null;
  const Y=new Uint8Array(n*m);let o=new Float32Array(m).fill(1e9),q=new Float32Array(m);
  for(let i=0;i<n;i++){
    for(let j=0;j<m;j++){let d=0;const p=(a0+i)*W,r=(b0+j)*W;for(let k=0;k<W;k++){const e=a.F[p+k]-b.F[r+k];d+=e*e}d=Math.sqrt(d);const u=Math.abs(i/n-j/m);d+=u*u*30;const si=a.S[a0+i],sj=b.S[b0+j];
      let v=1e9,y=2;if(!i&&!j)v=2*d;
      if(i&&j&&o[j-1]+2*d<v)v=o[j-1]+2*d;
      if(i&&o[j]+d*(si&&sj?.3:1.1)<v){v=o[j]+d*(si&&sj?.3:1.1);y=1}
      if(j&&q[j-1]+d*(si&&sj?.3:1.1)<v){v=q[j-1]+d*(si&&sj?.3:1.1);y=0}
      q[j]=v;Y[i*m+j]=y}
    [o,q]=[q,o];
  }
  const puan=o[m-1]/(n+m),ilk=new Int32Array(a.n),son=new Int32Array(a.n);let i=n-1,j=m-1;son[a0+i]=b0+j;
  while(i||j){const y=Y[i*m+j];if(y===0)j--;else{ilk[a0+i]=b0+j;i--;if(y===2)j--;son[a0+i]=b0+j}}
  ilk[a0]=b0;for(let t=0;t<a0;t++)ilk[t]=son[t]=b0;for(let t=a1+1;t<a.n;t++)ilk[t]=son[t]=b1;
  return{ilk,son,puan};
}
// kişinin ses yolu boyuna en uyan çarpanla hizalar
function hizala(x,xr,y,yr){const a=ozellik(x,xr);let en=null;for(const z of[1,.86,1.16]){const b=ozellik(y,yr,z),h=buk(a,b);if(h&&(!en||h.puan<en.puan))en={...h,z,a,b}}return en}
// örnekteki [başla,bitir] (10 ms) kelime aralıklarını kişinin kaydına taşır -> saniye
function tasi(H,w){const t=.02,k=v=>Math.max(0,Math.min(H.ilk.length-1,Math.round(v/2)));return w.map(([a,b])=>[H.ilk[k(a)]*t,H.son[k(b)]*t+t])}
/* Örneğin karelerine taşınmış iki ezgi ve kelime başına ortalama fark (kişi − örnek, yarım ses) */
function karsilastir(H,eo,ek,w){
  const n=eo.length,o=eo,k=new Array(n).fill(null);
  for(let t=0;t<n&&t<H.ilk.length;t++){const a=H.ilk[t],b=H.son[t],q=[];for(let j=a;j<=b;j++)if(ek[j]!=null)q.push(ek[j]);if(q.length)k[t]=q.reduce((p,r)=>p+r,0)/q.length}
  const fark=w.map(([a,b])=>{let s=0,c=0;for(let t=Math.floor(a/2);t<b/2&&t<n;t++)if(o[t]!=null&&k[t]!=null){s+=k[t]-o[t];c++}return c>=5?s/c:null});
  const g=fark.filter(v=>v!=null);return{o,k,fark,ort:g.length?g.reduce((s,v)=>s+Math.abs(v),0)/g.length:null};
}
if(typeof module!=='undefined')module.exports={ozellik,buk,hizala,tasi,karsilastir};
