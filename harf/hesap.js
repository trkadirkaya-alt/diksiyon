// Harf denetimi: modelin 20 ms'lik harf olasılıklarından her kelimenin metindeki gibi mi, yoksa bir harfi değişik mi
// söylendiğini hesaplar. Saf hesap; işçide ve node'da çalışır. L: Float32Array (T*N doğal log olasılık)
export const HARF='|-abcdefghijklmnopqrstuvwxyzâçëîöüğış';
export const N=40,BOS=39,ARA=0;
const NO=Object.fromEntries([...HARF].map((c,i)=>[c,i]));
export const yalin=w=>[...w.toLocaleLowerCase('tr')].filter(c=>NO[c]>1).join('');
const kod=s=>[...s].map(c=>NO[c]);
const KAR={r:'lyğ',s:'şz',ş:'sj',z:'s',ç:'cş',c:'çj',p:'b',t:'d',b:'p',d:'t',k:'gh',g:'k',ğ:'gv',l:'nr',n:'lm',m:'n',v:'fy',f:'v',h:'k',y:'ğ',j:'cş',a:'eıo',e:'ai',ı:'iua',i:'ıeü',o:'uö',u:'oüı',ö:'oü',ü:'uöi'};
const UNLU=/[aeıioöuüâîû]/;
// söyleyişte fark sayılmayan yazımlar aynı biçime iner: ğ düşer ya da y olur, şapka, iki ünlü arasındaki geçiş sesi, çift ses
const ES=[s=>s.replace(/([eiöü])ğ/g,'$1y'),s=>s].map(f=>s=>f(s.replace(/â/g,'a').replace(/î/g,'i').replace(/û/g,'u')).replace(/ğ/g,'').replace(/([aeıioöuü])[yv](?=[aeıioöuü])/g,'$1').replace(/(.)\1+/g,'$1'));
const ayni=(w,x)=>{const y=ES[1](x),z=ES[0](x);return ES.some(f=>f(w)===y||f(w)===z)};
function yol(P,T,Y){ // metne zorla hizala: her harfin ilk ve son karesi
  const S=2*Y.length+1,D=new Float64Array(S).fill(-1e30),B=new Uint8Array(T*S),e=i=>i&1?Y[i>>1]:BOS;D[0]=P[BOS];D[1]=P[Y[0]];
  for(let t=1;t<T;t++){const f=t*N;for(let s=S-1;s>=0;s--){let v=D[s],k=0;if(s&&D[s-1]>v){v=D[s-1];k=1}if(s>1&&s&1&&Y[s>>1]!==Y[(s>>1)-1]&&D[s-2]>v){v=D[s-2];k=2}D[s]=v+P[f+e(s)];B[t*S+s]=k}}
  let s=D[S-1]>D[S-2]?S-1:S-2;const ilk=Array(Y.length).fill(-1),sn=Array(Y.length).fill(-1);
  for(let t=T-1;t>=0;t--){if(s&1){ilk[s>>1]=t;if(sn[s>>1]<0)sn[s>>1]=t}s-=B[t*S+s]}
  return{ilk,sn};
}
// kare aralığının Y dizisini verme olasılığı (doğal log); Q: üstel hâli
function ola(Q,a,b,Y){
  const n=Y.length,S=2*n+1;let A=new Float64Array(S),C=new Float64Array(S),g=0;A[0]=Q[a*N+BOS];if(n)A[1]=Q[a*N+Y[0]];
  for(let t=a+1;t<b;t++){const f=t*N;let top=0;for(let s=0;s<S;s++){let v=A[s];if(s)v+=A[s-1];if(s>1&&s&1&&Y[s>>1]!==Y[(s>>1)-1])v+=A[s-2];v*=Q[f+(s&1?Y[s>>1]:BOS)];C[s]=v;top+=v}
    if(!(top>0))return-1e9;for(let s=0;s<S;s++)C[s]/=top;g+=Math.log(top);[A,C]=[C,A]}
  const z=A[S-1]+(n?A[S-2]:0);return z>0?g+Math.log(z):-1e9;
}
function duy(Q,a,b){let o='',p=-1;for(let t=a;t<b;t++){let k=0,m=-1;for(let i=0;i<N;i++)if(Q[t*N+i]>m){m=Q[t*N+i];k=i}if(k!==p&&k!==BOS)o+=k===ARA?' ':HARF[k]||'';p=k}return o.replace(/-/g,'').trim()}
function adaylar(w,var_){
  const A=new Set(),n=w.length;for(let i=0;i<n;i++){const a=w.slice(0,i),b=w.slice(i+1);A.add(a+b);for(const d of KAR[w[i]]||'')if(var_(d))A.add(a+d+b);if(i+1<n){if(w[i]!==w[i+1])A.add(a+w[i+1]+w[i]+w.slice(i+2));A.add(a+w.slice(i+2))}}
  return A;
}
/* -> kelime başına {pay, duy, a, b}: pay, "başka söylendi" ile "metindeki gibi" arasındaki log olasılık farkı (büyükse hata);
   a,b: kelimenin karedeki yeri. Bulunamayan kelimede pay 99 ve duy ''. */
export function incele(L,T,kelime){
  const W=kelime.map(yalin),Y=[],kim=[];W.forEach((w,i)=>{if(Y.length&&w){Y.push(ARA);kim.push(-1)}for(const c of kod(w)){Y.push(c);kim.push(i)}});
  if(!Y.length||T<Y.length)return null;const Q=new Float32Array(T*N);for(let i=0;i<Q.length;i++)Q[i]=Math.max(1e-9,Math.exp(L[i]));
  const{ilk,sn}=yol(L,T,Y),A=[],B=[];kim.forEach((i,j)=>{if(i<0||ilk[j]<0)return;A[i]??=ilk[j];B[i]=sn[j]});
  const V=W.map((w,i)=>w?i:-1).filter(i=>i>=0);
  return W.map((w,i)=>{
    if(!w)return{pay:-99,duy:'',a:0,b:0};if(A[i]==null)return{pay:99,duy:'',a:0,b:0};
    const q=V.indexOf(i),o=V[q-1],s=V[q+1],a=o!=null&&B[o]!=null?B[o]+1:0,b=s!=null&&A[s]!=null?A[s]:T;
    if(b-a<2)return{pay:99,duy:'',a:A[i],b:B[i]};
    const mx=new Float32Array(N);for(let t=a;t<b;t++)for(let k=0;k<N;k++)if(Q[t*N+k]>mx[k])mx[k]=Q[t*N+k];
    const po=x=>ola(Q,a,b,[...(o!=null?[ARA]:[]),...kod(x),...(s!=null?[ARA]:[])]),g=duy(Q,a,b).replace(/ /g,''),C=adaylar(w,d=>mx[NO[d]]>.004);if(g)C.add(g);
    let r=po(w),en=-1e9,ad='';for(const x of new Set([w.replace(/â/g,'a').replace(/î/g,'i').replace(/û/g,'u'),...[...C].filter(x=>x&&ayni(w,x))]))r=Math.max(r,po(x));
    for(const x of C){if(!x||ayni(w,x))continue;const v=po(x);if(v>en){en=v;ad=x}}
    return{pay:en-r,duy:ad,a:A[i],b:B[i]};
  });
}
// metindeki kelime ile duyulan arasındaki farkı harf harf bul: [{t:'dus'|'yer'|'ek'|'sira', h, y}]
export function fark(w,d){
  w=yalin(w);const n=w.length,m=d.length,D=Array.from({length:n+1},(_,i)=>Array.from({length:m+1},(_,j)=>i&&j?0:i+j));
  for(let i=1;i<=n;i++)for(let j=1;j<=m;j++){D[i][j]=Math.min(D[i-1][j]+1,D[i][j-1]+1,D[i-1][j-1]+(w[i-1]===d[j-1]?0:UNLU.test(w[i-1])===UNLU.test(d[j-1])?1:1.9));if(i>1&&j>1&&w[i-1]===d[j-2]&&w[i-2]===d[j-1]&&w[i-1]!==w[i-2])D[i][j]=Math.min(D[i][j],D[i-2][j-2]+1)}
  const o=[];let i=n,j=m;while(i||j){
    if(i&&j&&w[i-1]===d[j-1]&&D[i][j]===D[i-1][j-1]){i--;j--}
    else if(i>1&&j>1&&w[i-1]===d[j-2]&&w[i-2]===d[j-1]&&D[i][j]===D[i-2][j-2]+1){o.unshift({t:'sira',h:w[i-2]+w[i-1],y:w[i-1]+w[i-2],i:i-2});i-=2;j-=2}
    else if(i&&j&&D[i][j]===D[i-1][j-1]+(UNLU.test(w[i-1])===UNLU.test(d[j-1])?1:1.9)){o.unshift({t:'yer',h:w[i-1],y:d[j-1],i:i-1});i--;j--}
    else if(i&&D[i][j]===D[i-1][j]+1){o.unshift({t:'dus',h:w[i-1],i:i-1});i--}
    else{o.unshift({t:'ek',h:d[j-1],i});j--}}
  return o;
}
// hangi pay hata sayılır: temel, örnek kayıtta modelin aynı kelimede gösterdiği yanılgı; kat, gürültülü kayıtta artar
export const HATA=3,KESIN=6,ARTI=3;
export const hatali=(pay,temel=-9,kat=1)=>pay>HATA*kat&&pay>temel+ARTI;
// 16 kHz'e indir (pencereli sinc)
export function indir(x,sr){
  if(sr===16000)return x;const r=sr/16000,n=Math.floor(x.length/r),y=new Float32Array(n),fc=Math.min(1,1/r)*.94,H=Math.ceil(12*Math.max(1,r)),K=256,tb=[];
  for(let q=0;q<K;q++){const h=new Float32Array(2*H),f=q/K;let s=0;for(let i=0;i<2*H;i++){const d=i-H+1-f,z=Math.PI*d*fc;h[i]=(Math.abs(z)<1e-9?1:Math.sin(z)/z)*(.5+.5*Math.cos(Math.PI*Math.max(-1,Math.min(1,d/H))));s+=h[i]}for(let i=0;i<2*H;i++)h[i]/=s;tb.push(h)}
  for(let j=0;j<n;j++){const p=j*r,b=Math.floor(p),h=tb[Math.floor((p-b)*K)];let s=0;for(let i=0;i<2*H;i++){const k=b+i-H+1;if(k>=0&&k<x.length)s+=x[k]*h[i]}y[j]=s}
  return y;
}
// 0,5 saniyeden uzun sessizliklerin ortasını çıkar (iki yanda 0,18 sn kalır): {y, ha: [[yeni kare, eski kare]]}, kare 320 örnek
export function sik(x){
  const h=320,n=Math.floor(x.length/h),d=new Float64Array(n);for(let i=0;i<n;i++){let s=0;for(let j=i*h;j<(i+1)*h;j++)s+=x[j]*x[j];d[i]=10*Math.log10(s/h+1e-10)}
  const q=[...d].sort((a,b)=>a-b),us=q[Math.floor((n-1)*.95)],al=q[Math.floor((n-1)*.05)],e=Math.max(us-42,Math.min(al+6,us-22)),P=[];let b=0;
  for(let i=0,c=0;i<=n;i++){if(i<n&&d[i]<e){c++;continue}if(c>25){P.push([b,i-c+9]);b=i-9}c=0}
  P.push([b,n]);const K=P.filter(p=>p[1]>p[0]),y=new Float32Array(K.reduce((a,p)=>a+p[1]-p[0],0)*h),ha=[];let o=0;for(const[a,z]of K){ha.push([o,a]);y.set(x.subarray(a*h,z*h),o*h);o+=z-a}
  return{y,ha};
}
// uzun kaydı en sessiz yerlerinden en çok 14 saniyelik parçalara böl: [[baş,son]] örnek sırası, 320'nin katı
export function bol(x,en=14,az=5){
  const h=320,n=Math.floor(x.length/h),d=new Float64Array(n);for(let i=0;i<n;i++){let s=0;for(let j=i*h;j<(i+1)*h;j++)s+=x[j]*x[j];d[i]=10*Math.log10(s/h+1e-10)}
  const c=new Float64Array(n);let t=0;for(let i=0;i<n;i++){t+=d[i];if(i>=9)t-=d[i-9];if(i>=4)c[i-4]=t/Math.min(9,i+1)}
  const o=[];let b=0;while(n-b>en*50){let m=1e9,k=b+en*50;for(let i=b+az*50;i<Math.min(b+en*50,n-50);i++)if(c[i]<m){m=c[i];k=i}o.push([b*h,k*h]);b=k}
  o.push([b*h,x.length]);return o;
}
