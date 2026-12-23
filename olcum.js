// Saf hesaplar: metin çözümleme, kelime eşleştirme, ses ölçümü.
const kucuk=s=>s.toLocaleLowerCase('tr');
const sade=s=>kucuk(s).replace(/â/g,'a').replace(/î/g,'i').replace(/û/g,'u').replace(/[^a-zçğıöşü0-9]/g,'');
const hece=w=>(kucuk(w).match(/[aeıioöuüâîû]/g)||[]).length||1;

function coz(t){ // -> [{w,v}] kelime ya da {d:1|2} durak
  let v=false;const o=[];
  for(const p of t.trim().split(/\s+/)){
    if(p==='/'||p==='//'){o.push({d:p.length});continue}
    if(!p)continue;
    if(p[0]==='*')v=true;
    const w=p.replace(/\*/g,'');
    if(w)o.push({w,v,k:!!sade(w)});
    if(p.lastIndexOf('*')>0)v=false;
  }
  return o;
}
const duz=t=>coz(t).filter(x=>x.w).map(x=>x.w).join(' ');

function uzaklik(a,b){
  let p=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}
  return p[b.length];
}
// Her hedef kelime için 2 anlaşıldı, 1 yakın, 0 yok
function esle(hedef,duyulan){
  const a=hedef.map(sade),b=duyulan.map(sade).filter(Boolean),n=a.length,m=b.length;
  const puan=(x,y)=>x===y?2:(x.length>3&&uzaklik(x,y)<=Math.max(1,Math.floor(x.length/4))?1:0);
  const S=Array.from({length:n+1},()=>new Float64Array(m+1));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--){const s=puan(a[i],b[j]);S[i][j]=Math.max(S[i+1][j],S[i][j+1],s?S[i+1][j+1]+s:0)}
  const r=new Array(n).fill(0);let i=0,j=0;
  while(i<n&&j<m){const s=puan(a[i],b[j]);if(s&&S[i][j]===S[i+1][j+1]+s){r[i]=s;i++;j++}else if(S[i][j]===S[i+1][j])i++;else j++}
  return r;
}

function perde(x,sr,b,son){ // Hz ya da 0
  const N=320;if(b+N+116>=son)return 0;
  let e0=0;for(let i=0;i<N;i++)e0+=x[b+i]**2;
  if(e0<1e-7)return 0;
  const lo=Math.floor(sr/400),hi=Math.ceil(sr/70),r=new Float64Array(hi+2);let en=0;
  for(let l=lo-1;l<=hi+1;l++){let s=0,e=0;for(let i=0;i<N;i++){const y=x[b+i+l]||0;s+=x[b+i]*y;e+=y*y}r[l]=s/Math.sqrt(e0*e+1e-12);if(l>=lo&&l<=hi&&r[l]>en)en=r[l]}
  if(en<.6)return 0;
  for(let l=lo;l<=hi;l++)if(r[l]>.9*en&&r[l]>=r[l-1]&&r[l]>=r[l+1]){const q=r[l-1]-2*r[l]+r[l+1];return sr/(l+(q?.5*(r[l-1]-r[l+1])/q:0))}
  return 0;
}

function olc(x,sr){
  const h=Math.round(sr*.01),n=Math.round(sr*.03),db=[];
  for(let i=0;i+n<=x.length;i+=h){let s=0;for(let j=i;j<i+n;j++)s+=x[j]*x[j];db.push(10*Math.log10(s/n+1e-10))}
  if(db.length<40)return null;
  const sir=[...db].sort((a,b)=>a-b),q=p=>sir[Math.floor((sir.length-1)*p)],tepe=q(.95),taban=q(.05);
  if(tepe<-58)return null;
  const esik=Math.max(tepe-28,Math.min(taban+8,tepe-12));
  const kos=a=>{const o=[];let b=0;for(let i=1;i<=a.length;i++)if(i===a.length||a[i]!==a[b]){o.push([b,i,a[b]]);b=i}return o};
  let akt=db.map(d=>d>=esik);
  for(const[b,s,v]of kos(akt))if(v&&s-b<6)akt.fill(false,b,s);
  for(const[b,s,v]of kos(akt))if(!v&&s-b<25&&b>0&&s<akt.length)akt.fill(true,b,s);
  const ilk=akt.indexOf(true),son=akt.lastIndexOf(true)+1;
  if(ilk<0||son-ilk<20)return null;
  const K=kos(akt.slice(ilk,son)).map(([b,s,v])=>[b+ilk,s+ilk,v]),dur=K.filter(k=>!k[2]),soz=K.filter(k=>k[2]);
  const ort=(b,s)=>{let t=0;for(let i=b;i<s;i++)t+=db[i];return t/(s-b)};
  const uz=soz.reduce((a,k)=>k[1]-k[0]>a[1]-a[0]?k:a);
  const ic=db.slice(uz[0]+20,uz[1]-20),io=ic.reduce((a,b)=>a+b,0)/(ic.length||1);
  const dus=soz.filter(k=>k[1]-k[0]>=80).map(k=>ort(k[1]-30,k[1]-3)-ort(k[0],k[1]));
  // perde: 8 kHz'e indir, sonra özilinti
  const f=Math.max(1,Math.floor(sr/8000)),ys=sr/f,y=new Float32Array(Math.floor(x.length/f));
  for(let i=0;i<y.length;i++){let s=0;for(let j=0;j<f;j++)s+=x[i*f+j];y[i]=s/f}
  const F=[];for(let i=ilk;i<son;i+=2)if(akt[i]){const p=perde(y,ys,Math.round(i*.01*ys),y.length);if(p)F.push(p)}
  let ton=null,hz=null;
  if(F.length>=25){const s=[...F].sort((a,b)=>a-b);hz=s[s.length>>1];const t=F.map(v=>12*Math.log2(v/hz)).filter(v=>Math.abs(v)<12).sort((a,b)=>a-b);ton=t[Math.floor((t.length-1)*.9)]-t[Math.floor((t.length-1)*.1)]}
  const D=240,zarf=[];for(let i=0;i<D;i++){const b=ilk+Math.floor((son-ilk)*i/D),s=Math.max(b+1,ilk+Math.floor((son-ilk)*(i+1)/D));let m=-99,a=0;for(let j=b;j<s;j++){m=Math.max(m,db[j]);a+=akt[j]}zarf.push([Math.max(.03,Math.min(1,(m-esik+6)/(tepe-esik+10))),a>0?1:0])}
  return{sure:(son-ilk)*.01,sus:dur.length,susT:dur.reduce((a,k)=>a+k[1]-k[0],0)*.01,uzunSus:dur.filter(k=>k[1]-k[0]>=70).length,
    enUzun:(uz[1]-uz[0])*.01,denge:ic.length>30?Math.sqrt(ic.reduce((a,b)=>a+(b-io)**2,0)/ic.length):null,
    ton,hz,son:dus.length?dus.reduce((a,b)=>a+b,0)/dus.length:null,zarf};
}
// 20 ms adımlı ezgi: kişinin ortanca perdesine göre yarım ses; sessiz ya da ötümsüz yerde null
function ezgi(x,sr){
  const f=Math.max(1,Math.floor(sr/8000)),ys=sr/f,y=new Float32Array(Math.floor(x.length/f));
  for(let i=0;i<y.length;i++){let s=0;for(let j=0;j<f;j++)s+=x[i*f+j];y[i]=s/f}
  const P=[];for(let t=0;t*.02*ys<y.length;t++)P.push(perde(y,ys,Math.round(t*.02*ys),y.length));
  const v=P.filter(Boolean).sort((a,b)=>a-b);if(v.length<20)return null;
  const o=v[v.length>>1],Q=P.map(p=>p?12*Math.log2(p/o):null);
  // oktav düzeltmesi: her kare kendisi, bir oktav altı ya da üstü olabilir; en sürekli yol seçilir
  const K=[0,-12,12],I=[];Q.forEach((q,i)=>q!==null&&I.push(i));
  let m=null,geri=[];
  I.forEach((i,n)=>{const d=n?i-I[n-1]:0,h=d<8?.5:.5*Math.exp(-(d-7)/12),Y=[];
    m=K.map((k,a)=>{const c=(a?.8:0)+Math.max(0,Math.abs(Q[i]+k)-10)*.5;if(!n)return c;let en=1e9;K.forEach((r,b)=>{const t=m[b]+h*Math.max(0,Math.abs(Q[i]+k-Q[I[n-1]]-r)-1);if(t<en){en=t;Y[a]=b}});return c+en});geri.push(Y)});
  let j=m.indexOf(Math.min(...m));for(let n=I.length-1;n>=0;n--){const i=I[n];Q[i]+=K[j];if(n)j=geri[n][j]}
  // tek başına kalan ya da aralık dışı kareleri at
  I.forEach(i=>{if(Math.abs(Q[i])>13)Q[i]=null});
  return Q.map((q,i)=>{if(q===null)return null;const k=[Q[i-1],q,Q[i+1]].filter(a=>a!=null).sort((a,b)=>a-b);return k[k.length>>1]});
}
if(typeof module!=='undefined')module.exports={coz,duz,esle,olc,sade,hece,ezgi};
