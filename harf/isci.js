// Harf denetimi işçisi: modeli bir kez indirir, kaydı cihazın içinde inceler. Ses hiçbir yere gönderilmez.
import * as ort from './ort.js';
import{DOSYA}from'./dosya.js';
import{TABAN}from'./taban.js';
import{incele,indir,sik,bol,fark,hatali,KESIN,N}from'./hesap.js';
const AYAR={executionProviders:['wasm'],enableCpuMemArena:false,enableMemPattern:false};
const SAK='harf-1',kok=new URL('./',import.meta.url).href;let ot=null;
// parçaları tek bir belleğe doğrudan yaz: kopya biriktikçe eski telefonlarda sayfa kapanıyor
async function getir(){
  const c=await caches.open(SAK).catch(()=>null),top=DOSYA.reduce((a,f)=>a+f[1],0),M=new Uint8Array(top-DOSYA[0][1]-DOSYA[1][1]),B=[];let al=0,son=0,yer=0;
  const say=n=>{al+=n;const y=Math.floor(al/top*100);if(y!==son){son=y;postMessage({t:'yuzde',v:y})}};
  for(const[i,[ad,boy]]of DOSYA.entries()){
    const y=i>1?M.subarray(yer,yer+=boy):B[i]=new Uint8Array(boy),u=kok+ad;
    const oku=async r=>{let p=0;const k=r.body.getReader();for(;;){const{done,value}=await k.read();if(done)break;if(p+value.length>boy)return false;y.set(value,p);p+=value.length;say(value.length)}return p===boy};
    const s=await c?.match(u).catch(()=>null),a0=al;if(s){if(await oku(s))continue;await c.delete(u);al=a0}
    const r=await fetch(u,{cache:'no-store'});if(!r.ok)throw new Error('indirme '+r.status);if(!await oku(r))throw new Error('eksik indi');
    await c?.put(u,new Response(new Blob([y]),{headers:{'content-type':'application/octet-stream'}})).catch(()=>{});
  }
  // eski sürümün parçaları yer tutmasın
  if(c)for(const k of await c.keys())if(!DOSYA.some(f=>kok+f[0]===k.url))await c.delete(k);
  return[...B,M];
}
async function ac(){
  const[w,g,m]=await getir();postMessage({t:'kur'});ort.env.wasm.numThreads=1;ort.env.wasm.wasmBinary=w;ort.env.logLevel='error';
  const s=await ort.InferenceSession.create(g,{...AYAR,externalData:[{path:'harf.data',data:m}]});ort.env.wasm.wasmBinary=undefined;return s;
}
const hazir=()=>ot??=ac().catch(e=>{ot=null;throw e});
onmessage=async({data:q})=>{
  try{
    if(q.ne==='var'){const c=await caches.open(SAK).catch(()=>null);let v=!!c;for(const[ad]of DOSYA)v&&=!!await c.match(kok+ad);postMessage({t:'var',no:q.no,v:!!ot||v});return}
    const s=await hazir();if(q.ne!=='bak'){postMessage({t:'hazir'});return}
    const{y:x,ha}=sik(indir(q.x,q.sr)),B=bol(x),E=[];let T=0;
    for(const[i,[a,b]]of B.entries()){
      postMessage({t:'bak',no:q.no,v:Math.round(i/B.length*100)});
      const n=Math.max(b-a+80,3200),y=new Float32Array(n);y.set(x.subarray(a,Math.min(x.length,b+80)));let o=0,v=0;for(const z of y)o+=z;o/=n;for(const z of y)v+=(z-o)**2;v=1/Math.sqrt(v/n+1e-7);for(let j=0;j<n;j++)y[j]=(y[j]-o)*v;
      const r=(await s.run({x:new ort.Tensor('float32',y,[1,n])})).y;E.push([r.data,r.dims[1],a]);T+=r.dims[1];
    }
    const L=new Float32Array(T*N),z=new Float64Array(T);let p=0;for(const[d,t,a]of E){L.set(d,p*N);for(let i=0;i<t;i++){const k=a/320+i;let j=ha.length-1;while(j&&ha[j][0]>k)j--;z[p+i]=(k-ha[j][0]+ha[j][1])*.02}p+=t}
    const R=incele(L,T,q.kelime),tb=TABAN[q.id]||{};
    // rakamla yazılmış sayının okunuşu bilinmez: komşu kelimeleri de sayma
    const say=i=>/\d/.test(q.kelime[i]||'');
    postMessage({t:'sonuc',no:q.no,R:R&&R.map((r,i)=>{const f=r.duy?fark(q.kelime[i],r.duy):[],tut=f.length>1&&f.every(x=>x.t==='ek'); // araya giren hece harf hatası değil, takılmadır
      const h=f.length>0&&!tut&&!say(i-1)&&!say(i+1)&&hatali(r.pay,tb[i],q.kat);return{pay:r.pay,duy:r.duy,a:z[r.a]||0,b:(z[r.b]||0)+.02,yok:r.pay===99&&!say(i-1)&&!say(i+1),h,k:r.pay>KESIN,ham:r.pay>2,f:h?f:null}})});
  }catch(e){postMessage({t:'hata',no:q.no,m:String(e?.message||e).slice(0,160)})}
};
