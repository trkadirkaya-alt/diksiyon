{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const S1=(n,b=1)=>n.toLocaleString('tr',{maximumFractionDigits:b,minimumFractionDigits:b});
const EX={};for(const m of MOD)for(const e of m.ex)EX[e.id]={...e,mod:m};
EX.own={id:'own',ad:'Kendi metnim',tip:'oku',hiz:[100,135],metin:'',not:'Sunumunu, konuşmanı ya da video metnini burada prova et.',mod:null};
const SIRA=MOD.flatMap(m=>m.ex.map(e=>e.id));

/* ---- kayıt: {anahtar:{at,...}}; en yeni at kazanır. Önce tarayıcı, varsa kişiye özel db ---- */
const LS='diksiyon-v1';let D={},uzak=null,ayar={cur:'olc',hiz:{},ses:'k'};
try{D=JSON.parse(localStorage.getItem(LS))||{};ayar={...ayar,...JSON.parse(localStorage.getItem(LS+'-ayar'))}}catch{}
const yerel=()=>{try{localStorage.setItem(LS,JSON.stringify(D));localStorage.setItem(LS+'-ayar',JSON.stringify(ayar))}catch{}};
const it=k=>uzak?uzak.db.doc(uzak.yol+k).set(D[k]).catch(()=>{}):0;
const yaz=(k,v)=>{D[k]={...v,at:Date.now()};yerel();it(k);ilerleme()};
async function bagla(){
  if(!self.claude?.use)return;
  const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);
  const id=db&&user&&await user.id();if(!id)return;
  const yol='data/users/'+id+'/',s=await db.collection('data/users/'+id).get();
  if(s.metadata?.fromCache&&!s.docs.length)return;
  const G={};for(const d of s.docs)G[d.id]=d.data();
  uzak={db,yol};
  for(const k in G)if(!D[k]||(G[k].at||0)>(D[k].at||0))D[k]={...G[k]};
  for(const k in D)if(!G[k]||(D[k].at||0)>(G[k].at||0))it(k);
  yerel();if(D.metin&&document.activeElement!==$('own')){$('own').value=D.metin.t||'';if(ayar.cur==='own')sec('own')}
  ilerleme();
}
const konusmalar=()=>Object.entries(D).filter(([k,v])=>k.startsWith('kon-')&&!v.sil).map(([k,v])=>({k,...v})).sort((a,b)=>a.at-b.at);
const kayitlar=()=>Object.entries(D).filter(([k,v])=>k.startsWith('rec-')&&!v.sil).map(([k,v])=>({k,...v})).sort((a,b)=>a.at-b.at);
const bitti=id=>!!D['ex-'+id]?.ok;
// adım içinde kalınan yer: ayar.kal {egzersiz ya da 'kon': {i, at}}; iki gün geçerli
const kalan=id=>{const k=ayar.kal?.[id];return k&&Date.now()-k.at<1728e5?k:null};
const kalYaz=(id,o)=>{ayar.kal??={};if(o)ayar.kal[id]={...o,at:Date.now()};else delete ayar.kal[id];yerel()};
// egzersizi tamamlanmış sayar; tekrar bilgisi (z zorluk, g aralık gün, son vade) korunur
const tamam=(id,ek)=>{if(EX[id]?.mod)yaz('ex-'+id,{...D['ex-'+id],ok:true,...ek})};

/* ---- ağız ---- */
const SEKIL={...UNLU,_s:{w:140,h:9,dil:.9},_m:{w:112,h:0,dil:.4},_n:{w:112,h:16,dil:.8},_f:{w:116,h:7,dil:.3},_ş:{w:74,h:13,dil:.8}};
let on='',ag={w:118,h:78,dil:.25},hed={...ag},raf=0;const sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
function ciz(){
  const $=i=>document.getElementById(on+i);
  const{w,h,dil}=ag,x=200,y=128,L=x-w-16,R=x+w+16,k=Math.max(20,46-w*.13),a=-(h**1)*1.33;
  const dis=`M${L} ${y}C${x-w*.72} ${y-h*.95-k*.7} ${x-w*.34} ${y-h-k*1.25} ${x-13} ${y-h-k}Q${x} ${y-h-k*.72} ${x+13} ${y-h-k}C${x+w*.34} ${y-h-k*1.25} ${x+w*.72} ${y-h*.95-k*.7} ${R} ${y}C${x+w*.62} ${y+h*1.15+k*1.5} ${x-w*.62} ${y+h*1.15+k*1.5} ${L} ${y}Z`;
  const ic=`M${x-w} ${y}C${x-w*.55} ${y+a} ${x+w*.55} ${y+a} ${x+w} ${y}C${x+w*.55} ${y-a} ${x-w*.55} ${y-a} ${x-w} ${y}Z`;
  $('dis').setAttribute('d',dis);$('golge').setAttribute('d',dis);$('golge').setAttribute('transform','translate(0 14)');$('ic').setAttribute('d',ic);$('icK').setAttribute('d',ic);
  const t=Math.min(26,h*.62+3),u=y-h;
  $('ust').setAttribute('d',`M${x-w} ${u-20}H${x+w}V${u+t*.55}Q${x} ${u+t*1.35} ${x-w} ${u+t*.55}Z`);
  let c='';for(const q of[-54,-34,-15,0,15,34,54])if(Math.abs(q)<w*.8)c+=`M${x+q} ${u-12}V${u+t*(1.02-Math.abs(q)/w*.25)}`;$('disc').setAttribute('d',c);
  $('alt').setAttribute('d',h>30?`M${x-w*.6} ${y+h+20}V${y+h-9}Q${x} ${y+h-17} ${x+w*.6} ${y+h-9}V${y+h+20}Z`:'M0 0');
  const dy=y+h*(.6-dil*.45);
  $('dil').setAttribute('cx',x);$('dil').setAttribute('cy',dy+h*.6);$('dil').setAttribute('rx',w*.68);$('dil').setAttribute('ry',h*.6);
  $('dilc').setAttribute('d',h>18?`M${x} ${dy+h*.12}V${dy+h*.42}`:'M0 0');
  const g=y+h+(1.125*k-.1375*h)*.5;$('isik').setAttribute('d',`M${x-w*.34} ${g-h*.09-2}Q${x-w*.12} ${g} ${x+w*.1} ${g}`);$('ust').style.display=h<4?'none':'';$('disc').style.display=h<4?'none':'';
}
function adim(){let f=0;for(const k in hed){const d=hed[k]-ag[k];ag[k]+=d*.32;f=Math.max(f,Math.abs(d)*(k==='dil'?60:1))}ciz();raf=f>.4?requestAnimationFrame(adim):0}
function agiz(s){hed={w:s.w,h:s.h,dil:s.dil};if(sakin||document.hidden){ag={...hed};ciz()}else if(!raf)raf=requestAnimationFrame(adim)}
const harf=c=>{c={â:'a',î:'i',û:'u'}[c]||c;return UNLU[c]||('mbp'.includes(c)?SEKIL._m:'fv'.includes(c)?SEKIL._f:'sz'.includes(c)?SEKIL._s:'şjçc'.includes(c)?SEKIL._ş:SEKIL._n)};
function unlu(u){for(const b of $('vow').children)b.setAttribute('aria-pressed',b.textContent===u);$('ipucu').innerHTML=u?`<strong>${UNLU[u].ad}.</strong> ${UNLU[u].ip}`:'Çizim, çalışılan sesin ağız biçimini gösterir. Ayrıntı için bir ünlüye dokun.';if(u)agiz(UNLU[u])}
$('vow').innerHTML=Object.keys(UNLU).map(u=>`<button aria-pressed="false" aria-label="${u} ünlüsü">${u}</button>`).join('');
$('vow').onclick=e=>{const b=e.target.closest('button');if(b)unlu(b.textContent)};

/* ---- egzersiz ---- */
const ADRES=location.href.split('#')[0];
// uygulama mikrofon vermediğinde kayıt aynı egzersizle sitede yapılır
const kamB=()=>{const mik=!['nefes','isinma'].includes(E.tip);$('bKam').hidden=!(mikYok&&mik);$('bKam').href=ADRES+'#studyo-'+E.id;$('bNas').hidden=!mikYok||!mik||!$('yardim').hidden};
const tanB=()=>{$('bTan').hidden=!SR||!!ayar.tani||mikYok||tanYok||['nefes','isinma'].includes(E.tip)};
let E=EX.olc,P=[],konu=0,kayit=null,temT=0,nefT=0,tts=null,konusan=false,cal=0,isn=null,ab=null,kn=null;
const bekle=ms=>new Promise(r=>setTimeout(r,ms));
$('sec').innerHTML=MOD.map(m=>`<optgroup label="${m.ad}">${m.ex.map(e=>`<option value="${e.id}">${e.ad}</option>`).join('')}</optgroup>`).join('')+'<optgroup label="Serbest çalışma"><option value="own">Kendi metnim</option></optgroup>';
function metinCiz(durumlar){
  let i=0,c=0;const o=[];
  for(const p of P){if(p.d){o.push(`<i>${p.d===2?'//':'/'}</i>`);if(p.d===2)c++;continue}
    const n=p.k?i++:-1,s=durumlar&&n>=0?['yok','yakin',''][durumlar[n]]:'';
    o.push(`<span data-i="${n}" data-c="${c}" class="${s}">${p.v?`<b>${esc(p.w)}</b>`:esc(p.w)}</span>`)}
  $('metin').innerHTML=o.join(' ');
}
function sec(id){
  if(kayit)return;dur();E=EX[id]||EX.olc;kq=null;$('bGol').textContent=E.kul?'Dinle, tekrarla':'Gölgele';ayar.cur=E.id;yerel();$('sec').value=E.id;
  const own=E.id==='own',nef=E.tip==='nefes',oku=E.tip==='oku',is=E.tip==='isinma',mik=!nef&&!is,or=!!ornek();
  if(own)E.metin=$('own').value;
  P=oku?coz(E.metin||'Metnini yukarıdaki kutuya yaz; burada büyük harflerle görünecek.'):[];
  $('ownbox').hidden=!own;$('nefes').hidden=!nef;$('isn').hidden=!is;$('metin').hidden=!mik;
  if(oku)metinCiz();else if(E.tip==='serbest')$('metin').textContent=KONU[konu];else if(E.tip==='ses')$('metin').textContent=E.id==='m2a'?'mmmmmmmmmm':'ssssssssss';
  $('not').textContent=E.not;$('bKay').hidden=!mik||mikYok;$('yardim').hidden=!mikYok||!mik||or;kamB();$('bNef').hidden=!nef;$('bIsn').hidden=!is;$('bGec').hidden=true;$('bTem').hidden=$('tempo').hidden=!oku;$('bDin').hidden=!(oku&&(or||tts));$('bGol').hidden=$('sesSec').hidden=$('kaynak').hidden=!or;$('bKon').hidden=E.tip!=='serbest';$('bYuk').hidden=!mik;tanB();$('bGol').classList.toggle('main',mikYok);
  if(oku){const v=ayar.hiz[E.id]||(or?Math.round(ornekHiz()/5)*5:Math.round((E.hiz[0]+E.hiz[1])/10)*5);$('hiz').value=v;hizYaz()}
  if(nef){$('nAd').textContent='Hazır';$('nSay').textContent=E.faz.filter(Boolean).join('–');$('nTur').textContent=E.tur+' tur'}
  $('teknik').hidden=!E.mod;if(E.mod)$('teknik').innerHTML=`<h3>${E.mod.ad}: teknik</h3><ol>${E.mod.tek.map(t=>`<li>${t}</li>`).join('')}</ol>`;
  $('durum').textContent='';$('sonuc').hidden=true;$('bos').hidden=!mik;
  if(E.tip==='ses'){unlu('');agiz(E.id==='m2a'?SEKIL._m:SEKIL._s)}else if(nef){unlu('');agiz(SEKIL._m)}else if(is){unlu('');isnCiz(0,E.adim[0][2])}
  if(or&&location.hash==='#studyo'){getir(dosyaAd()).catch(()=>{});if(E.kul)getir(kulAd()).catch(()=>{})}dersCiz();kalCiz();kulCiz();
}
// yarım kalan adım: kaldığı yerden sürdür ya da baştan başla
function kalCiz(){
  const i=kalan(E.id)?.i||0,ne=!i?'':E.tip==='isinma'?E.adim[i]&&`${i+1}. harekette kalmıştın: ${E.adim[i][0]}.`:E.tip==='nefes'?i<E.tur&&`${i+1}. turda kalmıştın.`:E.tip==='oku'&&ornek()&&kalan(E.id).s===ayar.ses&&i<parcalar().length&&(E.kul?`Tekrarda ${i+1}. sıradaydın.`:`Gölgelemede ${i+1}. bölümde kalmıştın.`);
  $('kaldi').hidden=!ne;$('kaY').textContent=ne||'';$('bIsn').hidden=E.tip!=='isinma'||!!ne;$('bNef').hidden=E.tip!=='nefes'||!!ne;
}
const adimBas=i=>E.tip==='isinma'?isnBas(i):E.tip==='nefes'?nefBas(i):golBas(i);
$('kaldi').onclick=e=>{const b=e.target.closest('[data-k]');if(!b||kayit)return;const i=b.dataset.k==='dev'?kalan(E.id)?.i||0:0;if(!i)kalYaz(E.id,null);adimBas(i)};
const hizYaz=()=>$('hizO').textContent=$('hiz').value+' kelime/dk';
$('hiz').oninput=()=>{hizYaz();ayar.hiz[E.id]=+$('hiz').value;yerel();if(temT)dur();if(cal&&!SES.paused)SES.playbackRate=oran()};
$('sec').onchange=e=>sec(e.target.value);
$('bSon').onclick=()=>{const i=SIRA.indexOf(E.id);sec(SIRA[(i+1)%SIRA.length])};
$('bKon').onclick=()=>{konu=(konu+1)%KONU.length;$('metin').textContent=KONU[konu]};
let ownT;$('own').oninput=()=>{sec('own');clearTimeout(ownT);ownT=setTimeout(()=>yaz('metin',{t:$('own').value}),900)};
$('own').value=D.metin?.t||'';

function dur(){
  if(temT){clearTimeout(temT);temT=0;$('bTem').textContent='Sessiz tempo'}
  if(nefT){clearInterval(nefT);nefT=0;$('bNef').textContent='Sayacı başlat';$('top').style.transform='scale(.45)'}
  if(konusan){konusan=false;tts?.dur()}
  cal++;SES.pause();$('sira').hidden=true;$('bDin').textContent='Örnek dinle';$('bGol').textContent=E.kul?'Dinle, tekrarla':'Gölgele';
  if(isn){clearInterval(isn.t);isn=null;$('bIsn').textContent='Isınmayı başlat';$('bGec').hidden=true}
  if(kn)konKapat();
  if(ab){ab.close().catch(()=>{});ab=null;$('bAB').textContent='Önce örnek, sonra ben'}
  $('metin').querySelectorAll('.on,.cumle,.sen').forEach(s=>s.classList.remove('on','cumle','sen'));kalCiz();
}
/* tempo: hedef toplam süreden durakları düş, kalanını hecelere dağıt */
$('bTem').onclick=()=>{
  if(temT){dur();return}dur();
  const W=P.filter(p=>p.k),hiz=+$('hiz').value,H=W.reduce((a,p)=>a+hece(p.w),0),ic=P.slice(0,-1).reduce((a,p)=>a+(p.d===2?.7:p.d?.3:0),0),top=W.length/hiz*60;
  const olcek=Math.min(1,top*.4/(ic||1)),h=(top-ic*olcek)/H,sp=[...$('metin').querySelectorAll('span')];let i=-1,n=-1;
  $('bTem').textContent='Durdur';unlu('');
  const sira=()=>{
    sp[n]?.classList.remove('on');i++;
    if(i>=P.length){dur();$('durum').textContent='Şimdi aynı hızda sen oku.';return}
    const p=P[i];if(p.d){agiz(SEKIL._m);temT=setTimeout(sira,(p.d===2?.7:.3)*olcek*1000);return}
    n++;sp[n].classList.add('on');const T=(p.k?hece(p.w):.3)*h*1000,L=[...kucuk(p.w)].filter(c=>/[a-zçğıöşüâîû]/.test(c)),t0=performance.now();
    let j=-1;const har=()=>{if(++j<L.length){agiz(harf(L[j]));temT=setTimeout(har,T/L.length)}else temT=setTimeout(sira,Math.max(0,T-(performance.now()-t0)))};har();
  };sira();
};
/* nefes */
$('bNef').onclick=()=>{if(nefT){dur();sec(E.id)}else nefBas(0)};
function nefBas(ilk){
  dur();const AD=['Al','Tut','Ver'];let once='',gec=0,on2=performance.now(),sonT=ilk;for(let i=0;i<ilk;i++)gec+=E.faz[0]+E.faz[1]+E.faz[2]+i*(E.art||0);$('kaldi').hidden=true;$('bNef').hidden=false;$('bNef').textContent='Durdur';
  const tik=()=>{ // ekran kapalıyken sayaç bekler
    const n=performance.now();if(!document.hidden)gec+=Math.min(.5,(n-on2)/1000);on2=n;let g=gec,tur=0,F;
    for(;tur<E.tur;tur++){F=[E.faz[0],E.faz[1],E.faz[2]+tur*(E.art||0)];const tm=F[0]+F[1]+F[2];if(g<tm)break;g-=tm}
    if(tur!==sonT&&tur<E.tur){sonT=tur;kalYaz(E.id,{i:tur})}
    if(tur>=E.tur){kalYaz(E.id,null);dur();$('nAd').textContent='Bitti';$('nSay').textContent='';$('nTur').textContent='Omuzlarını bırak, normal nefes al.';tamam(E.id);$('nDug').firstChild?.classList.add('main');return}
    let k=g,f=0;while(f<2&&k>=F[f]){k-=F[f];f++}
    $('nAd').textContent=AD[f];$('nSay').textContent=Math.ceil(F[f]-k);$('nTur').textContent=(tur+1)+'. tur / '+E.tur;
    const o=k/F[f];$('top').style.transform=`scale(${f===0?.45+.55*o:f===1?1:1-.55*o})`;
    if(once!==tur+'-'+f){once=tur+'-'+f;agiz(f===2?SEKIL._s:SEKIL._m)}
  };tik();nefT=setInterval(tik,60);
};

/* ısınma: süreli adımlar */
const isnCiz=(i,kal)=>{const A=E.adim,[ad,ne,sn]=A[i];$('iAd').textContent=ad;$('iNe').textContent=ne;$('iSn').textContent=Math.ceil(kal)+' sn';$('iCub').innerHTML=A.map((a,j)=>`<i style="--d:${j<i?100:j>i?0:(1-kal/sn)*100}%"></i>`).join('')};
$('bIsn').onclick=()=>{
  if(isn){isn.dur=!isn.dur;isn.son=performance.now();$('bIsn').textContent=isn.dur?'Sürdür':'Duraklat'}else isnBas(0)};
function isnBas(ilk){
  dur();$('kaldi').hidden=true;$('bIsn').hidden=false;isn={i:ilk,g:0,son:performance.now(),t:0,dur:false};$('bIsn').textContent='Duraklat';$('bGec').hidden=false;let ag2=-1;
  isn.t=setInterval(()=>{
    const n=performance.now();if(isn.dur){isn.son=n;return}isn.g+=(n-isn.son)/1000;isn.son=n;
    const A=E.adim;if(isn.g>=A[isn.i][2]){isn.g=0;isn.i++;kalYaz(E.id,isn.i<A.length?{i:isn.i}:null);if(isn.i>=A.length){dur();$('iAd').textContent='Hazırsın';$('iNe').textContent='Omuzlarını bir kez daha bırak.';$('iSn').textContent='';$('iCub').innerHTML=A.map(()=>'<i style="--d:100%"></i>').join('');agiz(UNLU.i);tamam(E.id);$('nDug').firstChild?.classList.add('main');return}}
    isnCiz(isn.i,A[isn.i][2]-isn.g);const k=Math.floor(isn.g/.75)%2;if(k!==ag2){ag2=k;agiz(SEKIL[A[isn.i][3+k]]||SEKIL._m)}
  },100);
}
// ekran kapanınca ısınma duraklar, dönünce “Sürdür”le devam eder
document.addEventListener('visibilitychange',()=>{if(document.hidden&&isn&&!isn.dur)$('bIsn').click();if(!document.hidden){uyIs=false;uyan=null}});
// çalışma sürerken telefonun ekranı kendiliğinden kapanmasın
let uyan=null,uyIs=false;
setInterval(()=>{const s=!document.hidden&&!!(isn&&!isn.dur||nefT||temT||kn||kayit||$('bGol').textContent==='Durdur'||$('bDin').textContent==='Durdur');if(s===uyIs)return;uyIs=s;
  if(s)navigator.wakeLock?.request('screen').then(w=>{if(uyIs)uyan=w;else w.release()}).catch(()=>{});else{uyan?.release().catch(()=>{});uyan=null}},1000);
$('bGec').onclick=()=>{if(isn)isn.g=1e9};

/* ---- örnek kayıt ----
   Kelime zamanları SESV'de. Dosya bir kez indirilir; hız, perde bozulmadan değişir. */
const SES=new Audio();SES.preservesPitch=SES.webkitPreservesPitch=true;const DOS={};let sesU='';
// iPhone sesi yalnız dokunuş anında açar: ilk dokunuşta kısacık bir sessizlik çal
document.addEventListener('click',()=>{const n=800,b=new DataView(new ArrayBuffer(44+n));[0x52494646,36+n,0x57415645,0x666d7420,16,0x00010001,8000,8000,0x00080001,0x64617461,n].reduce((o,v,i)=>{b.setUint32(o,v,true);if(i===5){b.setUint16(o,1,true);b.setUint16(o+2,1,true)}if(i===8){b.setUint16(o,1,true);b.setUint16(o+2,8,true)}if(i===0||i===2||i===3||i===9)b.setUint32(o,v);return o+4},0);for(let i=44;i<44+n;i++)b.setUint8(i,128);sesU='';SES.src=URL.createObjectURL(new Blob([b],{type:'audio/wav'}));SES.play().catch(()=>{})},{once:true,capture:true});
const ornek=()=>SESV[ayar.ses]?.[E.id],dosyaAd=()=>ayar.ses+'-'+(ornek()?.d||E.id);
const ornekHiz=()=>{const w=ornek().w;return w.length/(w.at(-1)[1]-w[0][0])*6000};
const oran=()=>Math.max(.6,Math.min(1.6,+$('hiz').value/ornekHiz()));
const getir=y=>DOS[y]??=fetch('ses/'+y+'.mp3').then(r=>{if(!r.ok)throw Error(r.status);return r.blob()}).then(b=>({b,u:URL.createObjectURL(b)})).catch(e=>{delete DOS[y];throw e});
// a–b saniyelerini çalar; sonuna gelirse true, durdurulursa false döner
async function oynat(y,a,b,r,her){
  const no=cal,{u}=await getir(y);if(no!==cal)return false;
  const ac=s=>new Promise((ok,yok)=>{SES.onloadedmetadata=ok;SES.onerror=yok;SES.src=s});
  if(sesU!==u||SES.readyState<1){await ac(u).catch(()=>ac('ses/'+y+'.mp3'));sesU=u}
  if(no!==cal)return false;SES.currentTime=a;SES.playbackRate=r;await SES.play();
  return new Promise(ok=>{const t=setInterval(()=>{if(no!==cal){clearInterval(t);ok(false);return}her?.(SES.currentTime);if(SES.currentTime>=b||SES.ended){clearInterval(t);SES.pause();ok(true)}},25)});
}
function izle(t){ // t saniyesindeki kelimeyi işaretle, ağzı ona uydur
  const w=ornek().w,sp=izle.sp;let i=-1;t*=100;for(let k=0;k<w.length&&w[k][0]<=t+3;k++)i=k;
  if(i!==izle.i){sp[izle.i]?.classList.remove('on');izle.i=i;gor(sp[i])}
  const ic=i>=0&&t<=w[i][1]+(i+1<w.length&&w[i+1][0]-w[i][1]<14?14:2);sp[i]?.classList.toggle('on',ic);
  if(!ic){agiz(SEKIL._m);return}
  const L=izle.h[i];agiz(harf(L[Math.max(0,Math.min(L.length-1,Math.floor((t-w[i][0])/(w[i][1]-w[i][0])*L.length)))]||'m'));
}
const izleKur=()=>{unlu('');izle.i=-1;izle.sp=[...$('metin').querySelectorAll('span')].filter(q=>+q.dataset.i>=0);izle.h=P.filter(p=>p.k).map(p=>[...kucuk(p.w)].filter(c=>/[a-zçğıöşüâîû]/.test(c)))};
const sira=(t,k,ben)=>{$('sira').hidden=false;$('sira').className=ben?'ben':'';$('sira').firstElementChild.textContent=t;$('sira').children[1].textContent=k||''};
$('sDur').onclick=()=>dur();
// okunan kelime ekranın dışındaysa getir
const gor=e=>{const r=e?.getBoundingClientRect();if(r&&(r.top<84||r.bottom>innerHeight-110))e.scrollIntoView({block:'center',behavior:sakin?'auto':'smooth'})};
$('sesSec').onclick=e=>{const v=e.target.dataset.v;if(!v||kayit)return;ayar.ses=v;yerel();sesYaz();delete ayar.hiz[E.id];sec(E.id)};
const sesYaz=()=>{for(const b of $('sesSec').querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.v===ayar.ses)};
// Cümleleri bir solukta tekrarlanacak parçalara böl: en çok 4,5 saniye
function parcalar(){
  const w=ornek().w,o=[];let n=-1,b=0,r=null;const kes=son=>{if(n<b)return;if(r&&!r.kapali&&(w[n][1]-w[r.a][0])/100<=4.5)r.b=n;else o.push(r={a:b,b:n});r.kapali=son;b=n+1};
  for(const p of P){if(p.k)n++;else if(p.d)kes(p.d===2)}kes(true);return o;
}
$('bGol').onclick=()=>{if($('bGol').textContent==='Durdur')dur();else golBas(0)};
async function golBas(ilk){
  dur();const no=++cal;$('kaldi').hidden=true;$('bGol').textContent='Durdur';$('durum').textContent='';izleKur();
  const w=ornek().w,L=parcalar(),sp=izle.sp,boya=(k,c)=>sp.forEach((s,i)=>{s.classList.toggle('cumle',c==='cumle'&&i>=k.a&&i<=k.b);s.classList.toggle('sen',c==='sen'&&i>=k.a&&i<=k.b)});
  try{
    for(const[i,k]of L.entries()){
      if(i<ilk)continue;if(i)kalYaz(E.id,{i,s:ayar.ses});
      const a=w[k.a][0]/100,b=w[k.b][1]/100,s=(i+1)+' / '+L.length;
      boya(k,'cumle');sira('Dinle',s);if(!await oynat(dosyaAd(),Math.max(0,a-.06),b+.05,oran(),izle))return;
      boya(k,'sen');sira('Şimdi sen söyle',s,true);await bekle(250);
      const r=oran()*.9,t0=performance.now();while(cal===no){const t=a+(performance.now()-t0)/1000*r;if(t>b+.1)break;izle(t);await bekle(40)}
      if(cal!==no)return;await bekle(E.kul?1000:450);if(cal!==no)return;
    }
    if(!E.kul){sp.forEach(s=>s.classList.remove('sen','cumle','on'));sira('Şimdi birlikte','Sesle aynı anda oku',true);await bekle(2200);if(cal!==no)return;
    if(!await oynat(dosyaAd(),0,w.at(-1)[1]/100+.1,oran(),izle))return}
    kalYaz(E.id,null);dur();tamam(E.id);$('durum').textContent=mikYok?(E.kul?'Tekrar':'Gölgeleme')+' bitti. İstersen bir tur daha at.':E.kul?`Tekrar bitti. Şimdi kaydını al; sondaki ${E.son}’leri tek tek dinleyelim.`:'Gölgeleme bitti. Şimdi kaydını al, ezgini örnekle karşılaştır.';
  }catch{if(cal===no){dur();$('durum').textContent='Örnek kayıt açılamadı. Bağlantını denetleyip yeniden dene.'}}
}

/* ---- kulak alıştırması: kelime tam mı söylendi, son ses yutuldu mu? E.kul: ['Tam/Yutulmuş'] ----
   KULS[ses][egzersiz]: her kelime için [[baş,son] tam, [baş,son] yutulmuş] saniyeleri, q-<ses>-<egzersiz>.mp3 içinde */
let kq=null;const kulAd=()=>'q-'+ayar.ses+'-'+E.id,kulCal=(i,y)=>{const[a,b]=KULS[ayar.ses][E.id][i][y];return oynat(kulAd(),a,b,1)};
function kulCiz(){
  const k=$('kul');k.hidden=!E.kul;if(!E.kul)return;const n=E.kul.length,s=E.son,e=ayar.kul?.[E.id];
  if(!kq){k.innerHTML=`<h3>Önce kulağın</h3><p>${n} kelime dinle: ${s} tam mı söylendi, yutuldu mu?${e?` Son sonucun ${e.d} / ${n}.`:''}</p><div class="row"><button data-q="bas">${e?'Yeniden sına':'Kulağını sına'}</button></div>`;return}
  if(!kq.S.length){k.innerHTML=`<h3>${kq.d} / ${n} ilk seferde doğru</h3><p>${kq.d===n?'Kulağın hazır.':'Farkı artık duyuyorsun.'} Şimdi sıra sende: dinle, ardından sen söyle.</p><div class="row"><button class="main" data-q="gol">Dinle, tekrarla</button><button data-q="bas">Yeniden sına</button></div>`;kq=null;return}
  const[i,y]=kq.S[0],[t,z]=E.kul[i].split('/'),c=kq.c;
  k.innerHTML=c==null?`<h3>${kq.n-kq.S.length+1} / ${kq.n}. Ne duydun?</h3><div class="row"><button data-q="0">Tam söylendi</button><button data-q="1">${s} yutuldu</button><button data-q="yine">Yeniden dinle</button></div>`
    :`<h3 role="status">${c===y?'Doğru':'Yanlış'}: “${y?z.toLocaleLowerCase('tr'):t.toLocaleLowerCase('tr')}”, ${y?s+' yutuldu':'tam söylendi'}.</h3><div class="row"><button class="main" data-q="ileri">${kq.S.length>1||c!==y?'Sonraki':'Sonucu gör'}</button><button data-q="iki">İkisini dinle</button></div>${c===y?'':'<p class="dim">Bu kelimeyi sonda bir kez daha soracağım.</p>'}`;
}
$('kul').onclick=async e=>{const b=e.target.closest('[data-q]');if(!b||kayit)return;const q=b.dataset.q;dur();
  const soy=async(i,L)=>{try{for(const y of L){if(!await kulCal(i,y))return;if(L.length>1)await bekle(350)}}catch{$('durum').textContent='Ses açılamadı. Bağlantını denetleyip yeniden dene.'}};
  if(q==='gol'){kulCiz();golBas(0);return}
  if(q==='bas'){const n=E.kul.length,Y=karis(Array.from({length:n},(_,i)=>i%2));kq={d:0,n,S:karis([...Array(n).keys()]).map((i,j)=>[i,Y[j]]),c:null}}
  else if(!kq)return;
  else if(q==='yine'){soy(kq.S[0][0],[kq.S[0][1]]);return}
  else if(q==='iki'){soy(kq.S[0][0],[0,1]);return}
  else if(q==='ileri'){const s=kq.S.shift();if(kq.c!==s[1]){kq.S.push([s[0],Math.random()<.5?0:1,1]);kq.n++}kq.c=null;
    if(!kq.S.length){ayar.kul??={};ayar.kul[E.id]={d:kq.d,at:Date.now()};yerel()}}
  else{const s=kq.S[0];kq.c=+q;if(kq.c===s[1]&&!s[2])kq.d++}
  const c=kq.c,s=kq.S[0];kulCiz();$('kul').querySelector('button')?.focus({preventScroll:true});if(c==null&&s)soy(s[0],[s[1]]);
};
/* ---- yedek ses: kendi metnin ya da kaydı olmayan kelime ---- */
async function sesHazirla(){
  const t=self.claude?.use?await claude.use('tts').catch(()=>null):null;
  if(t){let sat=0;t.onLine?.(({line})=>{if(konusan)cumle(typeof line==='number'?line:sat);sat++});
    tts={dur:()=>t.stop(),soyle:async(L,r)=>{sat=0;await t.speak(L.map(text=>({text})),{language:'tr',rate:r})}}}
  else if(self.speechSynthesis){
    const bul=()=>speechSynthesis.getVoices().find(v=>/^tr/i.test(v.lang));
    const kur=()=>{const v=bul();if(!v||tts)return;tts={dur:()=>speechSynthesis.cancel(),soyle:async(L,r)=>{for(const[i,x]of L.entries()){if(!konusan)return;cumle(i);await new Promise((ok,no)=>{const u=new SpeechSynthesisUtterance(x);u.lang='tr-TR';u.voice=v;u.rate=r;u.onend=ok;u.onerror=no;speechSynthesis.speak(u)})}}};goster()};
    kur();speechSynthesis.addEventListener?.('voiceschanged',kur)}
  goster();
}
const goster=()=>{if(!tts)return;$('bDin').hidden=E.tip!=='oku'};
const cumle=c=>$('metin').querySelectorAll('span').forEach(s=>s.classList.toggle('cumle',+s.dataset.c===c));
$('bDin').onclick=async()=>{
  if($('bDin').textContent==='Durdur'){dur();return}dur();
  if(ornek()){
    const no=++cal;$('bDin').textContent='Durdur';$('durum').textContent='';izleKur();
    try{const bitti=await oynat(dosyaAd(),0,ornek().w.at(-1)[1]/100+.12,oran(),izle);if(cal===no||bitti)dur();return}
    catch{if(cal!==no)return;dur();if(!tts){$('durum').textContent='Örnek kayıt açılamadı. Bağlantını denetleyip yeniden dene.';return}}
  }
  konusan=true;$('bDin').textContent='Durdur';$('durum').textContent='Yapay ses. Akış ve durak için örnek al; uzun ünlülerde nottaki söyleyişe güven.';
  const L=E.metin.split(/\s\/\/\s?/).map(duz).filter(Boolean);
  try{await tts.soyle(L,Math.max(.7,Math.min(1.4,+$('hiz').value/125)))}catch{if(konusan)$('durum').textContent='Örnek ses şu an çalınamadı.'}
  konusan=false;$('bDin').textContent='Örnek dinle';cumle(-1);
};

/* ---- kayıt ---- */
const mobil=/Android|iPhone|iPad|Mobi/i.test(navigator.userAgent)||(/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1);
// Telefonlarda konuşma tanıma mikrofonu kayıttan alır; orada yalnız kayıt yapılır.
const SR=mobil?null:self.SpeechRecognition||self.webkitSpeechRecognition;
let izin=null,mikYok=false,tanYok=false;
const KILIT=['sec','bTem','bDin','bGol','bSon','bKon','bTan','dosya','own'],kilit=v=>{for(const i of KILIT)$(i).disabled=v;for(const b of document.querySelectorAll('#nDug button,#sesSec button'))b.disabled=v};
function mikrofonYok(m){$('durum').textContent=m;$('yardim').hidden=false;$('bNas').hidden=true;if(!ornek())$('bYuk').classList.add('main')}
async function izinBak(){ // 'unavailable': bu uygulama mikrofonu hiç vermiyor
  if(self.claude?.use)izin=await claude.use('permissions').catch(()=>null);
  const bak=async k=>{try{const r=await izin?.state?.(k);return typeof r==='string'?r:r?.state}catch{}};
  if(await bak('microphone')==='unavailable'){mikYok=true;$('bKay').hidden=true;$('bGol').classList.add('main');kamB();if(!$('v-konus').hidden)konHazir();if(E.tip!=='nefes'&&E.tip!=='isinma')mikrofonYok('Bu uygulama sayfaya mikrofon vermiyor. Dinle ve gölgele burada çalışır; kayıt için “Kaydı sitede yap”a bas.');dersCiz()}
  const s=await bak('speech');if(s==='granted'){ayar.tani=true;yerel()}
  tanYok=s==='unavailable'||s==='denied';tanB();
}
/* Tanıma izni kayıttan ayrı istenir: izin verilince sayfa yenilenir ve süren kayıt kaybolurdu. */
$('bTan').onclick=()=>{
  let r;try{r=new SR()}catch{$('bTan').hidden=true;return}
  r.lang='tr-TR';$('durum').textContent='İzin bekleniyor…';ayar.bekle={ne:'tani',at:Date.now()};yerel();
  r.onstart=()=>{ayar.tani=true;delete ayar.bekle;yerel();$('bTan').hidden=true;$('durum').textContent='Kelime tanıma açık. Şimdi “Kaydı başlat”a bas.';setTimeout(()=>r.abort(),200)};
  r.onerror=e=>{if(e.error==='aborted'||ayar.tani&&e.error==='no-speech')return;ayar.tani=false;yerel();$('durum').textContent='Kelime tanıma açılamadı. Kayıt ve ses ölçümü onsuz da çalışır.'};
  try{r.start()}catch{$('durum').textContent='Kelime tanıma açılamadı. Kayıt ve ses ölçümü onsuz da çalışır.'}
};
$('bTamam').onclick=()=>{tamam(E.id);$('durum').textContent='Egzersiz tamamlandı olarak işaretlendi. “Sonraki egzersiz”e geçebilirsin.'};
async function mikAl(duz){
  if(!navigator.mediaDevices?.getUserMedia)throw{name:'NotAllowedError'};
  if(duz)return navigator.mediaDevices.getUserMedia({audio:true});
  try{return await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})}
  catch(e){if(e?.name!=='OverconstrainedError')throw e;return navigator.mediaDevices.getUserMedia({audio:true})}
}
const mikHata=(e,ad)=>({NotFoundError:'Bağlı bir mikrofon bulunamadı.',NotReadableError:'Mikrofonu başka bir uygulama kullanıyor. Onu kapatıp yeniden dene.',NotAllowedError:`Mikrofon izni verilmedi. İzin ver, sonra “${ad}” düğmesine yeniden bas.`+(IOS?' İzin sorulmuyorsa: iPhone’da Ayarlar’ı aç, Safari’yi bul, Mikrofon’u “İzin Ver” yap.':'')}[e?.name]||'Mikrofon açılamadı ('+(e?.name||'bilinmeyen hata')+').');
// mikrofonu aç ve canlı ses geldiğini doğrula; sessiz açılırsa (iPhone'da görülür) öteki ayarla bir kez daha aç
async function mikAc(){
  let st,ac,an;
  for(const duz of IOS?[true,false]:[false,true]){
    st?.getTracks().forEach(t=>t.stop());ac?.close().catch(()=>{});st=await mikAl(duz);
    try{ac=new AudioContext();ac.resume().catch(()=>{});an=ac.createAnalyser();an.fftSize=1024;ac.createMediaStreamSource(st).connect(an)}catch{return{st,ac,an:null}}
    const bf=new Float32Array(1024),t0=performance.now();
    while(performance.now()-t0<1300){an.getFloatTimeDomainData(bf);if(bf.some(v=>v!==0))return{st,ac,an};if(ac.state!=='running')ac.resume().catch(()=>{});await new Promise(r=>setTimeout(r,50))}
  }
  return{st,ac,an};
}
// okuma ekranı: telefonda kayıt başlayınca metin öne gelir, harfler sığdığı kadar büyür
function okuAc(){
  if(!matchMedia('(max-width:820px)').matches)return;
  const m=$('oMet'),k=document.createElement('div');k.innerHTML=$('metin').innerHTML;for(const s of k.querySelectorAll('[class]'))s.removeAttribute('class');
  if(E.tip!=='oku'&&E.not){const s=document.createElement('small');s.textContent=E.not;k.append(s)}
  m.replaceChildren(k);$('oDur').textContent='Kaydediliyor: 0 sn';$('okuma').hidden=false;document.documentElement.classList.add('okur');
  let f=34;do m.style.fontSize=f+'px';while(m.scrollHeight>m.clientHeight+1&&--f>=21);
  m.scrollTop=0;$('okuma').dataset.uzun=m.scrollHeight>m.clientHeight+1?1:'';$('oBit').focus({preventScroll:true});
}
const okuKapa=()=>{if($('okuma').hidden)return;$('okuma').hidden=true;document.documentElement.classList.remove('okur');$('bKay').focus({preventScroll:true})};
$('oBit').onclick=()=>kayit?.bitir();
$('bKay').onclick=async()=>{
  if(kayit){kayit.bitir();return}dur();
  let st,mr,ac,an;$('durum').textContent='Mikrofon açılıyor. İzin sorulursa kabul et.';$('bKay').disabled=true;
  ayar.bekle={ne:'mik',at:Date.now()};yerel();
  try{
    ({st,ac,an}=await mikAc());
    mr=new MediaRecorder(st);
  }catch(e){
    st?.getTracks().forEach(t=>t.stop());ac?.close().catch(()=>{});$('bKay').disabled=false;
    mikrofonYok(mikHata(e,'Kaydı başlat'));return}
  delete ayar.bekle;yerel();$('bKay').disabled=false;$('yardim').hidden=true;$('bYuk').classList.remove('main');
  const par=[],bf=new Float32Array(1024);
  let nihai='',ara='',acik=true,sr=null,kapandi=()=>{};
  if(SR&&ayar.tani&&E.algi!==false&&E.tip!=='ses'){try{sr=new SR();sr.lang='tr-TR';sr.continuous=true;sr.interimResults=true;
    sr.onresult=e=>{ara='';for(let i=e.resultIndex;i<e.results.length;i++)e.results[i].isFinal?nihai+=' '+e.results[i][0].transcript:ara+=' '+e.results[i][0].transcript};
    sr.onerror=e=>{if(/not-allowed|service|audio-capture|language|network/.test(e.error))sr.olu=true;if(e.error==='not-allowed'){ayar.tani=false;yerel();$('bTan').hidden=false}};
    sr.onend=()=>{nihai+=ara;ara='';if(acik&&!sr.olu){try{sr.start()}catch{}}else kapandi()};sr.start()}catch{sr=null}}
  const t0=Date.now(),sinir=E.tip==='serbest'?75:E.id==='own'?300:180;let tepe=-99;
  $('seviye').hidden=!an;$('bKay').textContent='Kaydı bitir';kilit(true);okuAc();
  const sa=setInterval(()=>{const g=(Date.now()-t0)/1000;
    if(an){an.getFloatTimeDomainData(bf);let s=0;for(const v of bf)s+=v*v;const d=10*Math.log10(s/1024+1e-9);tepe=Math.max(tepe,d);$('seviye').firstElementChild.style.width=$('oSev').firstElementChild.style.width=Math.max(0,Math.min(100,(d+60)*2))+'%'}
    const ya='Kaydediliyor: '+Math.floor(g)+' sn'+(an&&g>4&&tepe<-55?'. Ses gelmiyor; mikrofon seçimini ve sesini denetle.':'');$('durum').textContent=ya;$('oDur').textContent=ya+($('okuma').dataset.uzun&&!$('oMet').scrollTop?' · Devamı için metni yukarı kaydır':'');if(g>sinir)kayit?.bitir()},90);
  mr.ondataavailable=e=>{if(e.data.size)par.push(e.data)};
  mr.onstop=async()=>{
    st.getTracks().forEach(t=>t.stop());ac?.close().catch(()=>{});
    if(sr&&!sr.olu)await Promise.race([new Promise(r=>{kapandi=r;try{sr.stop()}catch{r()}}),new Promise(r=>setTimeout(r,2000))]);
    const bl=new Blob(par,{type:mr.mimeType});if(!bl.size){$('durum').textContent='Kayıt boş kaldı. Başka bir uygulama mikrofonu kullanıyorsa kapat ve yeniden dene.';return}
    await isle(bl,sr&&!sr.olu?(nihai+ara).trim():null);
  };
  kayit={bitir(){acik=false;clearInterval(sa);kayit=null;$('seviye').hidden=true;$('bKay').textContent='Kaydı başlat';kilit(false);okuKapa();$('durum').textContent='Ölçülüyor…';if(mr.state!=='inactive')mr.stop()}};
  st.getAudioTracks()[0].onended=()=>kayit?.bitir();mr.start(1000);
};
$('dosya').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;dur();$('durum').textContent='Ölçülüyor…';await isle(f,null)};
$('bNas').onclick=()=>{$('yardim').hidden=false;$('bNas').hidden=true;$('yardim').scrollIntoView({behavior:sakin?'auto':'smooth',block:'center'})};
$('bKop').onclick=async()=>{try{await navigator.clipboard.writeText(ADRES);$('kopO').textContent='Kopyalandı.'}catch{$('kopO').textContent=ADRES}};
// Sesi çöz; video kabı doğrudan açılmazsa videoyu sessizce oynatıp sesini topla
async function sesCoz(f){
  try{return await new OfflineAudioContext(1,1,44100).decodeAudioData(await f.arrayBuffer())}catch(h){if(!/^video/.test(f.type)&&!/\.(mov|mp4|3gp)$/i.test(f.name||''))throw h}
  const v=document.createElement('video'),u=URL.createObjectURL(f),c=new AudioContext(),par=[];let bek=0;v.playsInline=true;$('durum').textContent='Videonun sesi alınıyor…';v.src=u;
  try{
    const k=c.createMediaElementSource(v),t=c.createScriptProcessor(4096,1,1),z=c.createGain();z.gain.value=0;k.connect(t);t.connect(z).connect(c.destination);
    t.onaudioprocess=e=>{if(!v.paused&&!v.ended)par.push(e.inputBuffer.getChannelData(0).slice())};c.resume().catch(()=>{});
    await new Promise((ok,yok)=>{let s=-1;v.onended=ok;v.onerror=yok;v.play().catch(yok);bek=setInterval(()=>{if(v.ended)ok();else if(v.currentTime===s||c.state!=='running')yok(Error('durdu'));s=v.currentTime},3000)});
    const n=par.reduce((a,p)=>a+p.length,0),x=new Float32Array(n);let o=0;for(const p of par){x.set(p,o);o+=p.length}if(!n)throw Error('boş');
    return{length:n,sampleRate:c.sampleRate,numberOfChannels:1,getChannelData:()=>x};
  }finally{clearInterval(bek);v.pause();v.removeAttribute('src');URL.revokeObjectURL(u);c.close().catch(()=>{})}
}

/* ---- ölçüm ve sonuç ---- */
let url=null,son=null;
async function isle(blob,duy){
  let b;try{b=await sesCoz(blob)}catch{$('durum').textContent=/^video/.test(blob.type)?'Bu videonun sesi alınamadı. Sayfayı Safari ya da Chrome’da açıp doğrudan kaydet.':'Bu ses dosyası açılamadı. MP3, WAV ya da M4A dene.';return}
  const x=new Float32Array(b.length);for(let c=0;c<b.numberOfChannels;c++){const d=b.getChannelData(c);for(let i=0;i<x.length;i++)x[i]+=d[i]/b.numberOfChannels}
  const m=olc(x,b.sampleRate);
  if(!m){$('durum').textContent='Kayıtta ses bulunamadı. Mikrofonun açık olduğundan emin ol, biraz daha yakından dene.';return}
  const v={sure:m.sure,sus:m.sus,ton:m.ton,son:m.son},onc=kayitlar().filter(r=>r.ex===E.id).pop();
  let du=null,yarim=false;
  if(E.tip==='ses'){v.enUzun=m.enUzun;v.denge=m.denge}
  else if(E.tip==='serbest'){if(duy){const w=duy.split(/\s+/).filter(sade);v.hiz=w.length/m.sure*60;v.dolgu=w.filter(q=>DOLGU.includes(sade(q))).length}}
  else{const W=P.filter(p=>p.k);let n=W.length; // n: okunan kelime
    if(duy){du=esle(W.map(p=>p.w),duy.split(/\s+/));let z=du.length;while(z&&!du[z-1])z--;if(z<n*.8){n=z;yarim=true}}
    if(!n||n/m.sure*60>260){yarim=true;du=null}
    else{v.hiz=n/m.sure*60;let s=0,son=-1;for(const[i,p]of P.entries())if(p.k&&++s===n)son=i;v.plan=P.slice(0,son).filter(p=>p.d).length;
      if(du){v.anl=du.slice(0,n).reduce((a,s)=>a+s/2,0)/n*100;metinCiz(du.map((s,i)=>i<n?s:2))}}
    if(!du)metinCiz()}
  const uc=E.tip==='ses'?null:uclar(x,b.sampleRate);if(uc?.n){v.ucN=uc.n;v.ucS=uc.s}
  ez=null;let Y=null;if(ornek()&&!yarim)try{Y=await ezgiHesap(x,b.sampleRate)}catch{}
  // örnekle eşleşmeyen ve hızı akla yatkın olmayan kayıt puanlanmaz: ya eksik okundu ya da çok hızlı geçildi
  const tm=temizlik(x,b.sampleRate),uymadi=!!ornek()&&!yarim&&!Y&&E.tip==='oku';if(uymadi&&E.hiz&&(v.hiz>E.hiz[1]*1.5||v.hiz<E.hiz[0]*.55))yarim=true;
  const W=P.filter(p=>p.k).map(p=>p.w),L=yarim?[]:maddeler(E.tip,v,Y,{temiz:tm,ornek:!!ornek(),W,hedef:E.hedef,hiz:E.hiz,kac:du?W.filter((_,i)=>du[i]<2):[]});
  if(L.length&&E.son==='r'&&ez&&ez.puan<=3.4){const{L:S,n,v:o}=sonSes(),k=S.find(q=>q[2]===false);if(n>2)L.unshift({id:'uc',ad:'Sondaki r',puan:o?Math.max(10,Math.round(100*o/n)):30,ne:o===n?'Hepsini duydum.':sonNe('r',n,o),
    adim:k?[`Önce “${kucuk(k[1])} ama” de; r kendiliğinden çıkar.`,`Sonra “ama”yı bırak, r kalsın: “${kucuk(k[1])}”.`,'Aşağıda örnekle kendini arka arkaya dinle.','Yeniden kaydet.']:[],ex:'m5f'})}
  if(L.length){if(L.length>1&&(E.tip==='ses'||tm>=25))v.pu=toplam(L);for(const m of L)v['p_'+m.id]=m.puan}
  for(const k in v)if(v[k]==null)delete v[k];
  const rk='rec-'+Date.now();son={v,duy,onc,du,yarim,ezg:ez?.enc};yaz(rk,{ex:E.id,v});if(!yarim)tamam(E.id);
  if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob);const vd=/^video/.test(blob.type);$('ses').hidden=vd;$('vid').hidden=!vd;$('ses').pause();$('vid').pause();$(vd?'ses':'vid').removeAttribute('src');$(vd?'vid':'ses').src=url;
  $('dalga').innerHTML=m.zarf.map(([h,a],i)=>`<rect class="${a?'':'d'}" x="${i+.15}" width=".7" y="${a?50-h*46:46}" height="${a?h*92:8}"/>`).join('');
  $('sBas').textContent=E.ad+': '+S1(m.sure)+' saniye';$('olcu').innerHTML=olculer(v,onc?.v,m).join('');
  $('duyulan').textContent=yarim?(v.hiz?'Metnin yalnız okuduğun bölümü ölçüldü.':'Metnin tamamı okunmamış görünüyor; hız ve durak planı hesaplanmadı.')+(duy?' Tanınan metin: '+duy:''):duy?'Tanınan metin: '+duy:E.tip==='oku'&&E.algi!==false?'Bu kayıtta kelime tanıma kullanılmadı. Dinlerken takıldığın kelimeleri kendin not et.':'';
  const uy=yarim?'Kayıt metinle eşleşmedi. Ya eksik okundu ya da çok hızlı geçildi. Metni baştan sona, ağır ağır yeniden oku.':E.tip==='ses'?'':tm<25?GUR:tm<31?'Arkada ses var; duraklar eksik ölçülmüş olabilir. Daha sessiz bir yerde kaydedersen sonuç kesinleşir.':uymadi?'Kaydın örnekle tam eşleşmedi, hataların metindeki yerini gösteremiyorum. Metni baştan sona, telefona yakın oku.':'',W2=P.filter(p=>p.k).map(p=>p.w);
  hD=E.tip==='oku'&&E.algi!==false&&!yarim&&W2.length?{no:++hNo,x,sr:b.sampleRate,W:W2,id:E.id,L,v,k:rk,onc,uy,tm,sure:m.sure,R:null,H:[]}:null;
  $('karne').innerHTML=karneHtml(L,v.pu,harfOto()&&onc?.v?.p_harf!=null?'Harflerin de inceleniyor, puan birazdan kesinleşir.':onc?.v?.pu,uy);yerCiz(Y);kulakCiz(du);harfCiz();if(harfOto())harfBak();$('ayr').open=false;
  $('ezgi').hidden=true;$('koc').hidden=true;$('bos').hidden=true;$('sonuc').hidden=false;$('durum').textContent='Ölçüm hazır, aşağıda.';if(ez)ezgiYaz();
  $('sonuc').scrollIntoView({behavior:sakin?'auto':'smooth',block:'start'});
}
/* ---- ezgi: örnek ile kişinin perde eğrisi, kelime kelime hizalı ---- */
let ez=null;
async function ezgiHesap(x,sr){ // -> yerler; eşleşme güvenilir değilse null
  const id=E.id,w=ornek().w,{b}=await getir(dosyaAd()),c=new OfflineAudioContext(1,1,44100),o=(await c.decodeAudioData(await b.arrayBuffer())).getChannelData(0);
  await bekle(30);if(E.id!==id)return null;
  const H=hizala(o,44100,x,sr),eo=ezgi(o,44100),ek=ezgi(x,sr);if(!H||!eo||!ek)return null;
  const K=karsilastir(H,eo,ek,w),C=[];let n=0,s=0;for(const p of P){if(p.k){(C[s]??={a:n,b:n}).b=n;n++}else if(p.d===2&&C[s])s++}
  const W=P.filter(p=>p.k);ez={id,w,K,C,W,o,x,sr,k:tasi(H,w),puan:H.puan,P};
  const F=K.fark.map((v,i)=>[v,i]).filter(q=>q[0]!=null).sort((a,b)=>Math.abs(b[0])-Math.abs(a[0]));ez.F=F;ez.enc=F.slice(0,3).map(([v,i])=>({kelime:W[i].w,fark_yarim_ses:Math.round(v)}));
  return H.puan>3.4?null:yerler(P,w,ez.k,o,44100,x,sr,K);
}
function ezgiYaz(){
  const{F,W,K,C,puan}=ez;if(!F.length)return;
  $('ezC').innerHTML=C.length>1?C.map((q,i)=>`<button data-c="${i}">${esc(W.slice(q.a,q.a+2).map(p=>p.w).join(' ').replace(/[.,;:!?…]+$/,''))}…</button>`).join(''):'';
  const u=F[0],ad=`“${esc(W[u[1]].w.replace(/[.,;:!?…]+$/,''))}”`;
  $('ezN').innerHTML=(puan>3.4?'Kayıt gürültülü ya da metinden farklı olabilir; eğri yaklaşıktır. ':'')+(Math.abs(u[0])<4.5?`Ezgin örneğe çok yakın: ortalama fark ${S1(K.ort)} yarım ses.`:`En çok ayrıldığın yer ${ad}: ${u[0]>0?'örnek alçalırken sen yüksekte kalmışsın':'örnek yükselirken sen alçakta kalmışsın'}. Ortalama fark ${S1(K.ort)} yarım ses.`)+' <span class="dim">Birebir aynısı olması gerekmez; vurgunun yerini ve cümle sonunu karşılaştır.</span>';
  $('ezgi').hidden=false;ezgiCiz(C.findIndex(q=>u[1]>=q.a&&u[1]<=q.b));
}
function ezgiCiz(n){
  ez.n=n;for(const b of $('ezC').children)b.setAttribute('aria-pressed',+b.dataset.c===n);
  const{w,K,C,W}=ez,q=C[n],t0=w[q.a][0]/2-4,t1=w[q.b][1]/2+4,B=Math.max(300,Math.min(1160,$('sonuc').clientWidth)),h=230,X=t=>14+(t-t0)/(t1-t0)*(B-28),Y=v=>92-Math.max(-11,Math.min(11,v))*7.2;
  const yol=d=>{let s='',son=-9;for(let t=Math.max(0,Math.floor(t0));t<t1&&t<d.length;t++)if(d[t]!=null){s+=(t-son>3?'M':'L')+X(t).toFixed(1)+' '+Y(d[t]).toFixed(1);son=t}return s};
  let sag=[-99,-99,-99];const yaz_=W.slice(q.a,q.b+1).map((p,i)=>{const k=q.a+i,x=X((w[k][0]+w[k][1])/4),g=p.w.length*7.4/2;let r=sag.findIndex(s=>x-g>s);if(r<0)r=2;sag[r]=x+g+5;const x2=Math.max(g+2,Math.min(B-g-2,x));return`<text x="${x2.toFixed(0)}" y="${188+r*16}" text-anchor="middle"${p.v?' font-weight="800"':''}>${esc(p.w)}</text>`}).join('');
  $('ezg').innerHTML=`<svg viewBox="0 0 ${B} ${h}" role="img" aria-label="Seçili cümlede örneğin ve senin perde eğrin"><line x1="0" x2="${B}" y1="92" y2="92" stroke="var(--line)"/><path class="o" d="${yol(K.o)}"/><path class="k" d="${yol(K.k)}"/>${yaz_}</svg>`;
}
$('ezC').onclick=e=>{const b=e.target.closest('button');if(b){dur();ezgiCiz(+b.dataset.c)}};
$('bAB').onclick=async()=>{
  if(ab){dur();return}dur();$('ses').pause();$('vid').pause();const c=ab=new AudioContext(),{w,k,C,n,o,x,sr}=ez,q=C[n];$('bAB').textContent='Durdur';c.resume().catch(()=>{});
  const buf=(d,f)=>{const b=c.createBuffer(1,d.length,f);b.copyToChannel(d,0);return b},t=(d,f,a,b,z)=>{a=Math.max(0,a-.08);const s=c.createBufferSource(),g=c.createGain();let m=.01;for(let i=Math.floor(a*f);i<b*f;i+=7)m=Math.max(m,Math.abs(d[i]||0));g.gain.value=Math.min(12,.8/m);s.buffer=buf(d,f);s.connect(g).connect(c.destination);s.start(z,a,b+.12-a);return z+b+.2-a};
  let z=c.currentTime+.08;z=t(o,44100,w[q.a][0]/100,w[q.b][1]/100,z)+.45;const s2=z;z=t(x,sr,k[q.a][0],k[q.b][1],z);
  sira2('Örnek');const id=setInterval(()=>{if(ab!==c){clearInterval(id);sira2('');return}if(c.currentTime>=z){clearInterval(id);dur();sira2('')}else if(c.currentTime>=s2)sira2('Sen')},60);
};
const sira2=t=>{for(const[i,e]of[...document.querySelectorAll('.lej span')].entries())e.style.fontWeight=t===(i?'Sen':'Örnek')?800:400};
const isr=n=>(Math.abs(n)<.05?'':n>0?'+':'−')+S1(Math.abs(n));
function olculer(v,o,m){
  const T=[],kart=(ad,sayi,br,not,bar,eski)=>T.push(`<div>${ad}<strong>${sayi} <small>${br}</small></strong>${bar||''}<p>${not}${eski!=null?` <span class="dim">Önceki: ${eski}.</span>`:''}</p></div>`);
  const cub=(d,a,b,lo,hi)=>{const p=q=>Math.max(0,Math.min(100,(q-lo)/(hi-lo)*100));return`<div class="bar"><u style="left:${p(a)}%;width:${p(b)-p(a)}%"></u><b style="left:${p(d)}%"></b></div>`};
  if(v.enUzun!=null){kart('Kesintisiz ses',S1(v.enUzun),'sn',v.enUzun>=E.hedef?`${E.hedef} saniyelik hedefi geçtin.`:`Hedef ${E.hedef} saniye. İlk iki saniyede havayı kıs.`,cub(v.enUzun,E.hedef,25,0,25),o?.enUzun!=null?S1(o.enUzun)+' sn':null);
    if(v.denge!=null)kart('Dalgalanma','±'+S1(v.denge),'dB',v.denge<2?'Akış düzgün.':v.denge<4?'Hafif titreme var. Kaburgalarını daha yavaş indir.':'Akış dalgalı. Süreyi kısalt, önce düzgünlüğü kur.',cub(v.denge,0,2,0,8),o?.denge!=null?'±'+S1(o.denge)+' dB':null);return T}
  if(v.hiz!=null){const[a,b]=E.hiz,hs=E.tip==='oku'?P.filter(p=>p.k).reduce((s,p)=>s+hece(p.w),0)/P.filter(p=>p.k).length*v.hiz/60:0;kart('Hız',Math.round(v.hiz),'kelime/dk',(v.hiz<a?`Hedef ${a}–${b}. Kelimeleri değil, durakları kısalt.`:v.hiz>b?`Hedef ${a}–${b}. Durakları koru, ünlüleri aç.`:`${a}–${b} hedefinin içindesin.`)+(hs?` Saniyede ${S1(hs)} hece.`:''),cub(v.hiz,a,b,40,200),o?.hiz!=null?Math.round(o.hiz):null)}
  if(v.anl!=null)kart('Anlaşılan kelime','%'+Math.round(v.anl),'',v.anl>=95?'Metin neredeyse eksiksiz anlaşıldı.':'Altı çizili kelimeleri hece hece söyle, sonra cümle içinde yeniden dene.',cub(v.anl,95,100,0,100),o?.anl!=null?'%'+Math.round(o.anl):null);
  if(v.dolgu!=null)kart('Dolgu kelimesi',v.dolgu,'adet',v.dolgu<=2?'Hedefin içindesin. Tanıma “ııı” sesini kaçırabilir, kaydı da dinle.':'Dolgu gelince ağzını kapat ve nefes al.','',o?.dolgu);
  kart('Durak',v.sus,v.plan?`/ ${v.plan} işaretli`:'adet',v.plan?(v.sus<v.plan*.6?'İşaretli durakların çoğunu geçtin.':v.sus>v.plan*1.35?'Fazladan bölünme var; bağlaman gereken yerlerde ulama yap.':'Duraklar metnin planıyla uyumlu.'):`Toplam sessizlik ${S1(m.susT)} sn.`,v.plan?cub(v.sus,v.plan*.6,v.plan*1.35,0,v.plan*2):'',o?.sus);
  if(v.ton!=null)kart('Tonlama aralığı',S1(v.ton),'yarım ses',v.ton<6.5?'Tekdüzeye yakın. Vurgulu kelimede perdeni belirgin değiştir.':v.ton>17?'Çok geniş. Duygulu metinde uygun, haberde fazla.':'Canlı ve denetimli.',cub(v.ton,6.5,17,0,20),o?.ton!=null?S1(o.ton):null);
  if(v.son!=null)kart('Cümle sonu',isr(v.son),'dB',v.son<-9?'Son heceler sönüyor. Son kelime için nefes ayır.':'Son heceler duyuluyor.',cub(v.son,-9,0,-20,3),o?.son!=null?isr(o.son):null);
  return T;
}

/* ---- karne ---- */
const EKS={dur:'durakları düzelt',hiz:'hızını ayarla',ton:'tonunu canlandır',son:'cümle sonlarını güçlendir',soz:'kelimeleri netleştir',uz:'daha uzun sür',den:'sesi düz tut',dol:'dolgu sözlerini bırak',harf:'harflerini düzelt',uc:'sondaki r’yi duyur'};
const GUR='Arkadaki ses yüksek; duraklar ve cümle sonları ölçülemedi. Sessiz bir yerde yeniden kaydet.';
function karneHtml(L,pu,eski,uyari,konus){
  if(!L.length)return`<div class="konce"><h3>Bu kayda puan vermedim</h3><p>${uyari||'Kayıttan yeterli ölçüm çıkmadı. Biraz daha uzun ve telefona yakın konuş.'}</p><div class="row"><button class="main" data-yine="${konus?'k':'s'}">${konus?'Yeniden konuş':'Yeniden kaydet'}</button></div></div>`;
  if(pu==null)return`<div class="konce"><h3>Bu kayda puan vermedim</h3><p>${uyari||'Kayıttan yeterli ölçüm çıkmadı. Biraz daha uzun ve telefona yakın konuş.'}</p><div class="row"><button class="main" data-yine="${konus?'k':'s'}">${konus?'Yeniden konuş':'Yeniden kaydet'}</button></div></div><ul class="mad">${L.map(maddeHtml).join('')}</ul>`;
  const o=once(L),f=typeof eski==='number'?pu-eski:null,ex=o&&EX[o.ex];
  return`<div class="kpu"><strong>${pu}</strong><span>100 üzerinden<br>${typeof eski==='string'?eski:f==null?'Bu senin başlangıç puanın.':f>1?`Geçen sefer ${eski}. ${f} puan arttı.`:f<-1?`Geçen sefer ${eski}. ${-f} puan düştü.`:`Geçen sefer ${eski}. Aynı düzeydesin.`}</span></div>`+(uyari?`<p class="dim">${uyari}</p>`:'')+
   (o?`<div class="konce"><h3>Önce ${konus&&o.id==='uz'?'cevaplarını uzat':EKS[o.id]}</h3><p>${esc(o.ne)}</p><ol>${o.adim.map(a=>`<li>${esc(a)}</li>`).join('')}</ol><div class="row"><button class="main" data-yine="${konus?'k':'s'}">${konus?'Yeniden konuş':'Yeniden kaydet'}</button>${ex&&ex.id!==(konus?'':E.id)?`<button data-git="${ex.id}">Egzersizi aç: ${ex.ad}</button>`:''}</div></div>`
     :`<div class="konce"><h3>Temiz bir ${konus?'konuşma':'kayıt'}</h3><p>Ölçülen her şey hedefin içinde. ${konus?'Bir sonrakinde cevaplarını birer cümle uzat.':'Aynı metni bir kez de bakmadan söyle ya da sonraki egzersize geç.'}</p></div>`)+
   `<ul class="mad">${L.map(maddeHtml).join('')}</ul>`+(!konus&&E.tip==='oku'&&E.algi!==false&&SR&&!ayar.tani&&!tanYok&&!mikYok?'<p class="dim">Hangi kelimenin anlaşılmadığını da görmek istersen kelime tanımayı aç. Açıkken sesini tarayıcının hizmeti yazıya döker.</p><button data-tani>Kelime tanımayı aç</button>':'');
}
const maddeHtml=m=>`<li><strong>${m.ad}</strong><b class="${m.puan<60?'kotu':''}">${durum(m.puan)}, ${m.puan}</b><div><i style="width:${m.puan}%"></i></div>${m.ne?`<p>${esc(m.ne)}</p>`:''}</li>`;
document.addEventListener('click',e=>{
  const y=e.target.closest('[data-yine]'),g=e.target.closest('[data-git]');
  if(e.target.closest('[data-tani]')){$('v-studyo').querySelector('.sheet').scrollIntoView({block:'start'});$('bTan').click()}
  if(g){dur();sec(g.dataset.git);if(location.hash==='#studyo')$('v-studyo').querySelector('.sheet').scrollIntoView({block:'start'});else location.hash='studyo'}
  else if(y){dur();if(y.dataset.yine==='k'){scrollTo(0,0);$('kYeni').click()}else{$('v-studyo').querySelector('.sheet').scrollIntoView({block:'start'});$('bKay').click()}}
});
// metnin üstünde hata etiketleri
const YER={atla:['dur','Örnek burada duruyor, sen durmadan geçtin. Bu kelimeden sonra sus, içinden “bir” de.'],kisa:['nefes al','Burada cümle bitiyor. Durağın çok kısa; nefes alacak kadar bekle.'],faz:['bağla','Burada durak yok ama sen durdun. İki kelimeyi tek nefeste bağla.'],son:['güçlü bitir','Son hece sönüyor. Bu kelimeye nefes ayır, cümlenin başı kadar güçlü söyle.'],vur:['vurgula','Örnek bu kelimede yükseliyor, sende düz kalıyor olabilir. Sesini bir basamak yükselt.'],hiz:['yavaşla','Bu cümlede öteki cümlelerinden belirgin hızlısın. Ünlüleri aç, duraklara uy.']};
let yerL=[];
function yerCiz(Y){
  yerL=[];$('yAc').textContent=$('yMet').textContent='';$('yer').hidden=true;if(!Y)return;
  for(const t of['hiz','vur','son','kisa','atla','faz'])for(const q of Y[t])yerL.push(t==='hiz'?{t,i:q[0],a:q[0],b:q[1]}:{t,i:q,a:t==='vur'||t==='son'?Math.max(0,q-2):Math.max(0,q-1),b:t==='vur'?q:t==='son'?q:q+1});
  if(!yerL.length)return;let n=-1;const o=[],d=(l,k)=>`<button class="${l.t==='vur'||l.t==='hiz'?'y':''}" data-y="${k}" aria-pressed="false">${YER[l.t][0]}</button>`;
  for(const p of P){if(p.d){o.push(`<i style="font-style:normal;color:var(--dim)">${p.d===2?'//':'/'}</i>`);continue}if(!p.k){o.push(esc(p.w));continue}n++;
    const q=yerL.map((l,k)=>[l,k]).filter(z=>z[0].i===n),on=q.filter(z=>z[0].t==='hiz'),ar=q.filter(z=>z[0].t!=='hiz');
    o.push(...on.map(z=>d(...z)),ar.some(z=>z[0].t==='son'||z[0].t==='vur')?`<u>${esc(p.w)}</u>`:esc(p.w),...ar.map(z=>d(...z)))}
  $('yMet').innerHTML=o.join(' ');$('yer').hidden=false;
}
$('yMet').onclick=e=>{const b=e.target.closest('[data-y]');if(!b)return;const l=yerL[b.dataset.y];for(const x of $('yMet').querySelectorAll('button'))x.setAttribute('aria-pressed',x===b);$('yAc').textContent=YER[l.t][1];ikili(l.a,l.b,0)};
// a..b kelimelerini önce örnekten, sonra kişinin kaydından çalar; kim: 1 örnek, 2 kişi, 0 ikisi
function ikili(a,b,kim,bitti_){
  dur();$('ses').pause();$('vid').pause();const hk=hD?.R&&{x:hD.x,sr:hD.sr,k:hD.R.map(r=>[r.a-.08,r.b+.1])},q0=ez?ez.puan>3.4&&hk?{...ez,k:hk.k}:ez:hk;if(!q0)return;const c=ab=new AudioContext(),{w,k,o,x,sr}=q0;if(!o)kim=2;c.resume().catch(()=>{});
  const cal_=(d,f,p,q,z)=>{p=Math.max(0,p-.06);q=Math.min(d.length/f,Math.max(q+.1,p+.25));const s=c.createBufferSource(),g=c.createGain(),bf=c.createBuffer(1,d.length,f);bf.copyToChannel(d,0);let m=.01;for(let i=Math.floor(p*f);i<q*f;i+=7)m=Math.max(m,Math.abs(d[i]||0));g.gain.value=Math.min(12,.8/m);s.buffer=bf;s.connect(g).connect(c.destination);s.start(z,p,q-p);return z+q-p};
  let z=c.currentTime+.06;if(kim!==2)z=cal_(o,44100,w[a][0]/100,w[b][1]/100,z)+.4;if(kim!==1)z=cal_(x,sr,k[a][0],k[b][1],z);
  const id=setInterval(()=>{if(ab!==c||c.currentTime>=z){clearInterval(id);if(ab===c)dur();bitti_?.()}},80);
}
/* ---- harf denetimi: harf/isci.js modeli cihazın içinde çalıştırır, ses hiçbir yere gitmez ----
   ayar.harf 'ac': kişi açtı, her okumadan sonra kendiliğinden çalışır. hD: son okumanın denetim bilgisi; R işçinin
   kelime sonuçları, H hatalı sayılanlar. ayar.hDen: denetim sürerken durur; sayfa o sırada çökerse iki kezden sonra kapatılır. */
const HRF=!/androidplatform/.test(location.host);let hD=null,hNo=0,hIs=null,hBek=null,hAn=0,hBos=0;
const harfOto=()=>HRF&&ayar.harf==='ac'&&!!hD&&hD.sure<=75;
if(ayar.hDen){delete ayar.hDen;ayar.hCok=(ayar.hCok||0)+1;if(ayar.hCok>1&&ayar.harf==='ac')ayar.harf='cok';yerel()}
addEventListener('pagehide',()=>{if(ayar.hDen){delete ayar.hDen;yerel()}});
const hYaz=(t,y,d)=>{$('hYaz').textContent=t;$('hCub').hidden=y==null;if(y!=null)$('hCub').firstElementChild.style.width=y+'%';$('hAc').hidden=!d;if(d)$('hAc').textContent=d};
function harfCiz(){
  $('harf').hidden=!hD||!HRF&&UYG;$('hL').innerHTML='';clearInterval(hAn);if(!hD)return;$('hSite').hidden=HRF;
  if(!HRF){$('hSite').href=ADRES+'#studyo-'+hD.id;hYaz('Hangi harfi yanlış söylediğini sitedeki sürüm bulur. Ses kaydını orada yükle ya da yeniden kaydet.');return}
  if(ayar.harf==='ac')hYaz(hD.sure>75?'Bu kayıt uzun, denetim biraz sürer.':'Birazdan başlıyor.',null,hD.sure>75?'Harflerimi denetle':'');
  else hYaz(ayar.harf==='cok'?'Denetim iki kez yarıda kesildi; telefonunun belleği yetmemiş olabilir. Öteki uygulamaları kapatıp yeniden deneyebilirsin.':'Hangi harfi yanlış söylediğini bulur. İlk açılışta bir kez yaklaşık 80 MB iner, Wi-Fi’de aç. Sonra internetsiz de çalışır, sesin telefonundan çıkmaz.',null,'Harf denetimini aç');
}
$('hAc').onclick=()=>{if(!hD)return;ayar.harf='ac';ayar.hCok=0;yerel();harfBak(true)};
function harfBak(onay){ // onay: indirmeye izin var. Dosyalar silinmişse kendiliğinden 80 MB indirme, sor
  clearTimeout(hBos);
  const q=hD,son_=t=>{clearInterval(hAn);clearTimeout(hBos);hBos=setTimeout(()=>{hIs?.terminate();hIs=null},45000); // boştayken belleği geri ver
    if(ayar.hDen){delete ayar.hDen;yerel()}if(t&&hD===q){hYaz(t,null,'Yeniden dene');harfsiz(q)}};
  if(!hIs){try{hIs=new Worker('harf/isci.js',{type:'module'})}catch{son_('Bu tarayıcı harf denetimini çalıştıramıyor. iPhone’da iOS 16.4 ya da üstü gerekir.');return}
    hIs.onerror=()=>{hIs=null;hBek?.({t:'hata',m:'isci'})};hIs.onmessage=e=>hBek?.(e.data)}
  hYaz('Hazırlanıyor.',0);let t0=0;const is={ne:'bak',no:q.no,x:q.x,sr:q.sr,kelime:q.W,id:q.id,kat:q.tm<25?2.5:q.tm<31?1.5:1};
  hBek=d=>{
    if(d.no!=null&&d.no!==q.no)return;
    if(d.t==='var'){if(d.v){ayar.hVar=1;hIs?.postMessage(is)}else{delete ayar.hVar;if(onay)hIs?.postMessage(is);else{son_();if(hD===q)hYaz('Harf denetiminin dosyaları telefonunda kalmamış ya da yenilenmiş. Bir kez yaklaşık 80 MB iner, Wi-Fi’de aç.',null,'İndir ve denetle');harfsiz(q)}}return}
    if(d.t==='yuzde'){if(hD===q)hYaz(ayar.hVar?'Hazırlanıyor.':`İniyor: %${d.v}. Bu yalnız bir kez olur.`,d.v)}
    else if(d.t==='kur'){ayar.hVar=1;ayar.hDen=1;yerel();if(hD===q)hYaz('Hazırlanıyor.',100)}
    else if(d.t==='bak'){if(!t0){t0=performance.now();if(!ayar.hDen){ayar.hDen=1;yerel()}const top=q.sure*(ayar.hHz||1)*1000+800;clearInterval(hAn);const ad=()=>{if(hD===q)hYaz('Harflerini tek tek dinliyorum.',Math.min(96,(performance.now()-t0)/top*100))};ad();hAn=setInterval(ad,300)}}
    else if(d.t==='sonuc'){ayar.hHz=(performance.now()-t0)/1000/q.sure;ayar.hCok=0;son_();yerel();if(d.R)harfBit(q,d.R);else son_('Bu kayıtta harfleri seçemedim. Telefona biraz daha yakın kaydet.')}
    else if(d.t==='hata')son_(/^indir|eksik|boyut|fetch|network|load/i.test(d.m)?'İndirme yarıda kaldı. İnternetini denetle, yeniden dene; inen bölümler saklandı.':'Harf denetimi bu kez çalışmadı. Öteki uygulamaları kapatıp yeniden dene.');
  };
  hIs.postMessage({ne:'var',no:q.no});
}
// denetim sonuç vermediyse karne “birazdan kesinleşir”de takılı kalmasın
function harfsiz(q){if(hD===q&&E.id===q.id&&q.onc?.v?.p_harf!=null)$('karne').innerHTML=karneHtml(q.L,q.v.pu,'Bu kez harfler ölçülmedi, geçen seferle kıyaslanmaz.',q.uy)}
function harfBit(q,R){
  q.R=R;const n=q.W.length,kot=R.filter(r=>r.h||r.yok).length;
  if(kot>Math.max(4,n*.4)){if(hD===q)hYaz('Kaydın metinle uyuşmuyor, harfleri denetleyemedim. Metni baştan sona, atlamadan oku.');harfsiz(q);return}
  q.H=R.map((r,i)=>({...r,i,w:q.W[i]})).filter(r=>r.h&&r.f?.length).sort((a,b)=>b.pay-a.pay);harfSon(q);
}
function harfSon(q){ // puanı ve listeyi H'ye göre yeniden kurar
  const{v,L,H,W}=q,m=harfMadde(H,W.length),Y=[m,...L];v.p_harf=m.puan;for(const k in v)if(k.startsWith('h_'))delete v[k];for(const h of H){const k='h_'+harfi(h.f);if(k.length>2)v[k]=(v[k]||0)+1}
  if(q.tm>=25&&Y.length>1)v.pu=toplam(Y);if(D[q.k]&&!D[q.k].sil)yaz(q.k,{ex:q.id,v});
  if(hD!==q||E.id!==q.id)return;
  $('karne').innerHTML=karneHtml(Y,v.pu,q.onc?.v?.pu!=null&&q.onc.v.p_harf==null?'Harflerin ilk kez puana katıldı.':q.onc?.v?.pu,q.uy);
  hYaz(H.length?`${W.length} kelimenin ${H.length} tanesinde harf hatası duydum. ${q.tm<25?'Arkadaki ses yüksek, yanılmış olabilirim':'Bazen yanılırım'}: “Dinle”ye bas, doğruysa “Doğruydu”yu seç.`:`${W.length} kelimeyi dinledim, harf hatası duymadım. Küçük hataları kaçırabilirim; aşağıda kulağınla da denetle.`);
  const g=new Set();$('hL').innerHTML=H.filter(h=>{const s=sade(h.w);return!g.has(s)&&g.add(s)}).slice(0,7).map(h=>{let n=-1;const c=new Set(h.f.flatMap(f=>f.t==='ek'?[]:f.t==='sira'?[f.i,f.i+1]:[f.i])),w=[...cipl(h.w)].map(x=>yalinH(x)&&c.has(++n)?`<u>${esc(x)}</u>`:esc(x)).join('');
    return`<li data-i="${h.i}"><span><strong>${w}</strong><small>${esc(harfNe(h.f))} · ${hecele(cipl(h.w))}<br>${esc(harfIp(h.f,h.w)[1])}</small></span><button data-k="0">Dinle</button><button data-k="iyi">Doğruydu</button><button data-k="zor" aria-pressed="${!!ayar.kel?.[sade(h.w)]}">Listeme ekle</button></li>`}).join('');
  if(H.length)$('kulak').hidden=true;else kulakCiz(son?.du);
}
const yalinH=c=>/[a-zçğıöşüâîû]/.test(kucuk(c));
$('hL').onclick=e=>{const b=e.target.closest('button'),l=b?.closest('li');if(!l||!hD?.R)return;const i=+l.dataset.i,k=b.dataset.k,w=cipl(hD.W[i]),s=sade(w);
  if(k==='0'){ikili(i,i,0);return}
  if(k==='iyi'){hD.H=hD.H.filter(h=>sade(h.w)!==s);if(ayar.kel)delete ayar.kel[s];yerel();harfSon(hD);return}
  ayar.kel??={};const v=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',v);if(v)ayar.kel[s]={w,ex:hD.id};else delete ayar.kel[s];yerel();ilerleme()};
// son 15 okumada bozulan harfler: [[harf, kaç kez]]
const harfler=()=>{const s={};for(const r of kayitlar().filter(r=>r.v?.p_harf!=null).slice(-15))for(const k in r.v)if(k.startsWith('h_')&&k.length>2)s[k.slice(2)]=(s[k.slice(2)]||0)+r.v[k];return Object.entries(s).sort((a,b)=>b[1]-a[1])};
const cipl=w=>w.replace(/^[^\p{L}]+|[^\p{L}]+$/gu,'');
// E.son: duraktan önce r ya da h ile biten kelimeler; hışırtı izine bakar. Hemen ardından hışırtılı bir kelime geliyorsa karar vermez
function sonSes(){
  const B=[],g=new Map(),s=E.son;let n=-1;for(const p of ez.P){if(p.k)n++;else if(p.d)B.push(n)}B.push(n);
  for(const i of new Set(B)){const w=cipl(ez.W[i].w),y=ez.W[i+1];if(!sade(w).endsWith(s))continue;const z=y&&/^[cçfhjsş]/.test(sade(y.w))&&ez.k[i+1][0]-ez.k[i][1]<.15?null:sonIz(ez.x,ez.sr,ez.k[i][0]-.05,Math.min(y?ez.k[i+1][0]-.05:1e9,ez.k[i][1]+.9)),e=g.get(sade(w));if(!e||z===false&&e[2]!==false||e[2]==null)g.set(sade(w),[i,w,z])}
  const L=[...g.values()].sort((a,b)=>a[0]-b[0]),O=L.filter(q=>q[2]!=null);return{L,n:O.length,v:O.filter(q=>q[2]).length};
}
const sonNe=(s,n,v)=>v?`Baktığım ${n} kelimenin ${v} tanesinde sondaki ${s}’yi duydum.`:`Sondaki ${s}’lerin hiçbirini duyamadım. Mikrofonun ince sesleri kısmış da olabilir.`;
function kulakCiz(du){
  $('kulak').hidden=true;$('kuN').textContent='Harf hatasını en iyi kulağın bulur. İkisini arka arkaya dinle, farklıysa işaretle.';if(!ez||ez.puan>3.4)return;
  if(E.son&&E.id===ez.id){const s=E.son,{L,n,v}=sonSes();
    $('kuN').textContent=(n<2?`Sondaki ${s}’leri bu kayıtta seçemedim; daha sessiz bir yerde dene.`:v===n?`Sondaki ${s}’lerin hepsini duydum.`:sonNe(s,n,v))+' İkisini arka arkaya dinle, son kararı kulağın versin.';
    const K=L.filter(q=>q[2]===false);kuYaz((K.length?K.slice(0,6):L.slice(0,4)).map(([i,w,z])=>[i,w,z==null?'':z?`${s} duyuldu`:`${s}’yi duyamadım`]));return}
  const g=new Set(),S=ez.W.map((p,i)=>[i,cipl(p.w),zorluk(p.w)+(du&&du[i]<2?9:0)]).filter(q=>{const s=sade(q[1]);if(q[2]<2.4||g.has(s))return false;g.add(s);return true}).sort((a,b)=>b[2]-a[2]).slice(0,5).sort((a,b)=>a[0]-b[0]);if(S.length<2)return;
  kuYaz(S.map(([i,w])=>[i,w,du&&du[i]<2?'anlaşılmadı':'']));
}
function kuYaz(S){
  $('kuL').innerHTML=S.map(([i,w,n])=>`<li data-i="${i}" data-w="${esc(w)}"><span><strong>${esc(w)}</strong><small>${hecele(w)}${n?' · '+n:''}</small></span><button data-k="0">Örnek, sonra ben</button><button data-k="iyi" aria-pressed="false">Aynı</button><button data-k="zor" aria-pressed="${!!ayar.kel?.[sade(w)]}">Farklı</button></li>`).join('');$('kulak').hidden=false;
}
$('kuL').onclick=e=>{const b=e.target.closest('button'),l=b?.closest('li');if(!l)return;const i=+l.dataset.i,k=b.dataset.k;if(k==='0'){ikili(i,i,0);return}
  for(const x of l.querySelectorAll('[aria-pressed]'))x.setAttribute('aria-pressed',x===b);ayar.kel??={};const s=sade(l.dataset.w);if(k==='zor'){ayar.kel[s]={w:l.dataset.w,ex:E.id};l.querySelector('small').textContent=hecele(l.dataset.w)+' · '+ipucu(l.dataset.w)[2]}else{delete ayar.kel[s];l.querySelector('small').textContent=hecele(l.dataset.w)}yerel();ilerleme()};

// beceriler: son beş kaydın madde puanları
const BEC={uc:['Sondaki r','m5f'],harf:['Harfler','m4i'],soz:['Kelimeler','m4i'],hiz:['Hız','m7b'],dur:['Duraklar','m7f'],ton:['Tonlama','m6b'],son:['Cümle sonları','m1d'],uz:['Cevap uzunluğu','m7d']};
function beceri(){const R=[...kayitlar(),...konusmalar()].sort((a,b)=>a.at-b.at);return Object.entries(BEC).map(([k,[ad,ex]])=>{const V=R.filter(r=>r.v?.['p_'+k]!=null&&!(k==='uz'&&r.v.enUzun!=null&&!r.v.n)).slice(-5).map(r=>r.v['p_'+k]);return V.length?{id:k,ad,ex:k==='harf'&&harfler().length?harfEx(harfler()[0][0])[0]:ex,puan:Math.round(V.reduce((a,b)=>a+b,0)/V.length),n:V.length}:null}).filter(Boolean)}
const zayif=()=>beceri().filter(b=>b.puan<85).sort((a,b)=>a.puan-b.puan)[0]||null;
function beceriCiz(){
  const B=beceri(),z=zayif(),K=Object.entries(ayar.kel||{});$('becB').hidden=!B.length&&!K.length;$('bec').innerHTML=B.map(maddeHtml).join('');
  $('becO').innerHTML=z?`<div class="konce"><h3>En çok çalışman gereken: ${kucuk(z.ad)}</h3><p>Ortalaman ${z.puan}. Bu hafta her gün bir kez şunu yap.</p><div class="row"><button class="main" data-git="${z.ex}">${EX[z.ex].ad}</button></div></div>`:'';
  const HL=harfler().slice(0,5);$('hrfB').hidden=!HL.length;$('hrf').innerHTML=HL.map(([h,n])=>`<button data-git="${harfEx(h)[0]}"><strong>${esc(h)}</strong>&nbsp; ${n} kez</button>`).join('');$('hSil').hidden=!HRF||!ayar.hVar;
  $('kelB').hidden=!K.length;$('kel').innerHTML=K.map(([s,q])=>`<li><span><strong>${esc(q.w)}</strong><small>${hecele(q.w)} · ${ipucu(q.w)[2]}</small></span><button data-git="${EX[q.ex]?q.ex:'m4i'}">Çalış</button><button data-ks="${esc(s)}">Öğrendim</button></li>`).join('');
}
$('hSil').onclick=async()=>{hIs?.terminate();hIs=null;clearInterval(hAn);for(const k of['harf','hVar','hDen','hCok'])delete ayar[k];yerel();await self.caches?.delete('harf-1').catch(()=>{});$('hSil').hidden=true;$('yDur').textContent='Harf denetimi kaldırıldı, yer boşaldı. Yeniden açarsan bir kez daha iner.';if(hD)harfCiz()};
$('kel').onclick=e=>{const b=e.target.closest('[data-ks]');if(b){delete ayar.kel[b.dataset.ks];yerel();beceriCiz()}};

/* ---- koç ---- */
let sample=null;
$('bKoc').onclick=async()=>{
  if(!son||!sample)return;const b=$('bKoc'),k=$('koc');b.disabled=true;k.hidden=false;k.textContent='Değerlendiriliyor…';
  const W=P.filter(p=>p.k),kac=son.du?W.filter((_,i)=>son.du[i]<2&&i<=son.du.findLastIndex(s=>s)).map(p=>p.w):[];
  const veri={egzersiz:E.ad,modul:E.mod?.ad,modul_hedefi:E.mod?.hedef,metin:E.tip==='serbest'?KONU[konu]:E.metin,hedef_hiz:E.hiz,hedef_sure_sn:E.hedef,olcum:son.v,onceki_olcum:son.onc?.v||null,yarim_okundu:son.yarim,konusma_tanima_metni:son.duy,tam_taninmayan_kelimeler:kac,ornege_gore_ezgi_farki:son.ezg};
  const ist=`Sen deneyimli bir Türkçe diksiyon ve sahne konuşması eğitmenisin. Aşağıda bir öğrencinin kaydından çıkan ölçümler var. Kaydı DUYMADIN; yalnız ölçümlere dayan, duymuş gibi yazma, emin olmadığın yerde bunu söyle.
Alanlar: hiz kelime/dakika; anl anlaşılan kelime yüzdesi; sus ölçülen durak, plan işaretli durak; ton yarım ses cinsinden perde aralığı (4 altı tekdüze); son cümle sonu ses düşüşü dB (-9 altı sönük); enUzun kesintisiz ses saniye; denge dB dalgalanma; dolgu dolgu kelimesi sayısı; ornege_gore_ezgi_farki örnek okumaya göre perdenin en çok ayrıldığı kelimeler (eksi: örnekten alçak). Metinde / kısa durak, // nefes, *...* vurgu. Konuşma tanıma da hata yapabilir.
Türkçe, "sen" diye, düz metinle yaz; Markdown, yıldız, emoji kullanma. En çok 150 kelime. Üç kısa paragraf: 1) iyi giden bir şey, sayıyla; 2) en önemli tek sorun ve olası nedeni; 3) şimdi yapılacak iki dakikalık, adım adım bir alıştırma ve yeniden kayıtta tutturulacak sayı.
<veri>${JSON.stringify(veri)}</veri>`;
  try{const r=await sample(ist,{onText:({text})=>{k.textContent=text}});k.textContent=r.text}
  catch(e){k.textContent=e?.code==='rate_limited'?'Şu an çok istek var. Birkaç dakika sonra yeniden dene.':'Değerlendirme alınamadı.';if(e?.code==='not_granted')b.hidden=true}
  b.disabled=false;
};

/* ---- program ---- */
$('chips').innerHTML=MOD.map(m=>`<button data-m="${m.id}">${m.ad}</button>`).join('');
$('chips').onclick=e=>{const b=e.target.closest('button');if(!b)return;const s=$('s-'+b.dataset.m);s.querySelector('details').open=true;s.scrollIntoView({behavior:sakin?'auto':'smooth'})};
$('mods').innerHTML=MOD.map((m,i)=>`<section class="band ${i%2?'s':''}" id="s-${m.id}"><div class="in"><details><summary><h2>${i?i+'. hafta: ':''}${m.ad}</h2><p style="font-size:19px">${m.hedef}</p></summary><div class="duo" style="margin-top:20px"><div><h3>Teknik</h3><ol class="tek">${m.tek.map(t=>`<li>${t}</li>`).join('')}</ol></div><div><h3>Egzersizler</h3><ul class="ex">${m.ex.map(e=>`<li><input type="checkbox" id="c-${e.id}" data-e="${e.id}" aria-label="${e.ad} tamamlandı"><label for="c-${e.id}"><strong>${e.ad}</strong><small>${{oku:'Sesli okuma, '+e.hiz?.join('–')+' kelime/dk',nefes:'Nefes sayacı',isinma:'Yönlendirmeli ısınma, '+Math.round((e.adim||[]).reduce((a,x)=>a+x[2],0)/60)+' dakika',ses:'Ses ölçümü, hedef '+e.hedef+' sn',serbest:'Serbest konuşma, 1 dakika'}[e.tip]}</small></label><button data-ac="${e.id}">Çalış</button></li>`).join('')}</ul><h3 style="margin-top:22px">${i?'Haftayı bitirme ölçütü':'Ne kadar?'}</h3><p>${m.olcut}</p></div></div></details></div></section>`).join('');
const haftaAc=()=>{const m=EX[SIRA.find(i=>!bitti(i))||'m8d'].mod;if(!$('mods').querySelector('[open]'))$('s-'+m.id).querySelector('details').open=true};
$('mods').onclick=e=>{const b=e.target.closest('[data-ac]');if(b){sec(b.dataset.ac);location.hash='studyo';scrollTo(0,0)}};
$('mods').onchange=e=>{if(e.target.dataset.e)yaz('ex-'+e.target.dataset.e,{...D['ex-'+e.target.dataset.e],ok:e.target.checked})};

/* ---- sözlük ---- */
let tur='Hepsi';const TUR=['Hepsi',...new Set(SOZ.map(s=>s[4]))];
$('turler').innerHTML=TUR.map(t=>`<button aria-pressed="${t===tur}">${t}</button>`).join('');
$('turler').onclick=e=>{const b=e.target.closest('button');if(!b)return;tur=b.textContent;for(const c of $('turler').children)c.setAttribute('aria-pressed',c===b);sozCiz()};
$('ara').oninput=()=>sozCiz();
function sozCiz(){
  const q=sade($('ara').value),L=SOZ.filter(s=>(tur==='Hepsi'||s[4]===tur)&&(!q||s.slice(0,3).some(x=>sade(x).includes(q))));
  $('soz').innerHTML=L.map(([d,s,y,n])=>`<li><strong>${d}</strong><p>${s?`Söyleyiş: ${s}. `:''}${y?`<s>${y}</s> `:''}<span class="dim">${n}</span>${ORN[d]?`<br>“${ORN[d]}”`:''}</p><button data-s="${esc(d)}" aria-label="${esc(d)} örnek cümlesini dinle">Dinle</button></li>`).join('');$('sozY').hidden=!!L.length;
}
const ORNK=Object.keys(ORN);
async function sozCal(d){const i=ORNK.indexOf(d);dur();const no=++cal;if(i>=0)try{await oynat('s-'+i,0,99,1);return}catch{if(cal!==no)return}
  if(tts){konusan=true;try{await tts.soyle([ORN[d]||d.replace(/ \/ /g,', ')],.85)}catch{}konusan=false}}
$('soz').onclick=async e=>{const b=e.target.closest('button');if(!b)return;b.textContent='Çalıyor';await sozCal(b.dataset.s).catch(()=>{});b.textContent='Dinle'};
/* sınav: on soru, her yanıttan sonra doğrusu dinletilir */
let sn=null;const karis=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function sinavCiz(){
  const k=$('sinav');
  if(!sn){k.innerHTML='<h3>Kendini sına</h3><p>On soru. Hangisi doğru? Yanıtladıkça doğrusunu İstanbul Türkçesiyle dinlersin.</p><button class="main" data-x="bas">Sınavı başlat</button>';return}
  if(sn.i>=sn.S.length){k.innerHTML=`<h3>${sn.d} / ${sn.S.length} doğru</h3><p>${sn.Y.length?'Yeniden çalış: '+sn.Y.map(esc).join(', ')+'.':'Hepsini bildin.'}</p><button class="main" data-x="bas">Yeni sınav</button>`;sn=null;return}
  const q=sn.S[sn.i];k.innerHTML=`<h3>${sn.i+1} / ${sn.S.length}. ${q.u?`“${esc(q.k)}” nasıl okunur?`:'Hangisi doğru?'}</h3><div class="row">${q.s.map(c=>`<button data-c="${esc(c)}"${sn.y?` disabled class="${c===q.d?'dog':'yan'}"`:''}>${esc(c)}</button>`).join('')}</div>`+(sn.y?`<p style="margin:16px 0 12px" role="status"><strong>${sn.y===q.d?'Doğru.':'Doğrusu: '+esc(q.d)+'.'}</strong> ${q.n} ${ORN[q.k]?`“${ORN[q.k]}”`:''}</p><button class="main" data-x="ileri">${sn.i+1<sn.S.length?'Sonraki soru':'Sonucu gör'}</button>`:'');
}
$('sinav').onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.x==='bas'){const H=SOZ.filter(q=>q[2]&&!q[1]&&!q[2].includes(',')||q[4]==='Uzun ünlü'&&/:/.test(q[1])&&!/[\/,]/.test(q[0]));sn={i:0,d:0,Y:[],y:'',S:karis(H).slice(0,10).map(q=>{const d=q[1]||q[0],y=q[1]?q[1].replace(/:/g,''):q[2];return{k:q[0],d,n:q[3],u:!!q[1],s:karis([d,y])}})}}
  else if(b.dataset.x==='ileri'){sn.i++;sn.y='';dur()}
  else{const q=sn.S[sn.i];sn.y=b.dataset.c;if(sn.y===q.d)sn.d++;else sn.Y.push(q.k);sozCal(q.k).catch(()=>{})}
  sinavCiz();$('sinav').querySelector('.main')?.focus({preventScroll:true});
};

/* ---- gelişim ---- */
const gunK=t=>{const d=new Date(t);return d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate()};

/* ---- bugünün dersi ----
   gun-<tarih>: {plan:[id],bit:{id:zorluk}}. Her gün bir yeni egzersiz, vadesi gelen en çok iki tekrar. */
const GUN=864e5,bugunK=()=>'gun-'+gunK(Date.now()),ISI=['m1e','m2e'],NEF=['m1a','m1b','m1f','m1c'];
const gunler=()=>Object.keys(D).filter(k=>k.startsWith('gun-')&&Object.keys(D[k].bit||{}).length>(D[k].dev||0));
function planKur(){
  if(!bitti('olc'))return['m1e','olc','m1a','m1d'];
  const n=gunler().length,p=[bitti('m2e')&&n%2?ISI[1]:ISI[0],NEF.find(i=>!bitti(i))||NEF[n%4]],bas=new Date().setHours(23,59,59,0),var_=i=>p.includes(i);
  const yeni=SIRA.filter(i=>!bitti(i)&&!NEF.includes(i)&&i!=='m1e'&&i!=='m8d');
  if(yeni[0])p.push(yeni[0]);
  const es=SIRA.filter(i=>bitti(i)&&!var_(i)&&EX[i].tip==='oku'&&i!=='olc'&&i!=='m8d'),vade=i=>D['ex-'+i].son||D['ex-'+i].at+3*GUN;
  let tek=es.filter(i=>vade(i)<=bas).sort((a,b)=>(D['ex-'+a].z||2)-(D['ex-'+b].z||2)||vade(a)-vade(b)).slice(0,2);
  if(!tek.length&&yeni[1])tek=[yeni[1]];if(!yeni.length&&tek.length<3)tek=es.sort((a,b)=>vade(a)-vade(b)).slice(0,3);
  p.push(...tek);if(!var_('m7d'))p.push('m7d');if(!yeni.length&&!bitti('m8d'))p.push('m8d');return p;
}
// son bir haftada yarım bırakılan ders; kap: kişi kapattı. Devam edilince bugüne taşınır, dev: taşınan bitmiş adım sayısı
const gunT=k=>{const[y,a,g]=k.slice(4).split('-');return+new Date(y,a,g,12)}; // anahtardaki ay 0'dan sayılır
const yarimDers=()=>{const b=gunT(bugunK()),k=Object.keys(D).filter(k=>/^gun-/.test(k)&&gunT(k)<b&&gunT(k)>b-7.5*GUN).sort((a,c)=>gunT(a)-gunT(c)).pop(),g=D[k];if(!g?.plan?.length||g.kap)return null;const n=g.plan.filter(i=>i in(g.bit||{})).length;return n&&n<g.plan.length?{...g,k}:null};
const bugun=()=>{const g=D[bugunK()];if(g?.plan?.length)return g;const y=yarimDers();return y?{plan:y.plan,bit:y.bit,eski:y.k}:{plan:planKur(),bit:{}}};
const dersKapa=k=>yaz(k,{plan:D[k].plan,bit:D[k].bit,...(D[k].dev?{dev:D[k].dev}:{}),kap:true});
const dersYarim=()=>{const g=D[bugunK()];return g?.plan?.length?g.plan.some(i=>!(i in g.bit)):!!yarimDers()};
const dk=e=>e.tip==='isinma'?e.adim.reduce((a,x)=>a+x[2],0)/60:e.tip==='nefes'?(e.faz.reduce((a,b)=>a+b,0)*e.tur+(e.art||0)*e.tur*(e.tur-1)/2)/60:e.tip==='serbest'?3:e.tip==='ses'?2:Math.max(3,Math.min(5,coz(e.metin).filter(p=>p.k).length/e.hiz[0]*6));
const KUL_NE='Kulağını sına, tekrarla, kaydet',NE={isinma:'Yönlendirmeli ısınma',nefes:'Nefes sayacı',ses:'Uzun ses',serbest:'Hazırlıksız konuş, dolguların yerine sus',oku:'Dinle, gölgele, kaydet'};
function bugunCiz(){
  const g=bugun(),n=g.plan.length,b=g.plan.filter(i=>i in g.bit).length,t=Math.round(g.plan.filter(i=>!(i in g.bit)).reduce((a,i)=>a+dk(EX[i]),0)),bas=!!D[bugunK()]?.plan?.length,s=g.plan.find(i=>!(i in g.bit)),dun=g.eski&&(g.eski==='gun-'+gunK(Date.now()-GUN)?'Dünkü':new Date(gunT(g.eski)).toLocaleDateString('tr',{weekday:'long'}).replace(/^./,c=>c.toLocaleUpperCase('tr'))+' günkü'),adim=b<n&&(b||g.plan.some(kalan));
  $('bBas').textContent=b===n?'Bugünlük tamam':dun?dun+' dersin yarım kaldı':bas?'Kaldığın yerden':'Bugün '+t+' dakika';
  $('bAlt').textContent=b===n?'Sesin dinlensin. Yarın yeni ders burada hazır olacak.':dun?`${n} adımın ${b} tanesi bitti. Kaldığın yerden sürdürebilir, baştan başlayabilir ya da bugünün yeni dersine geçebilirsin.`:!bitti('olc')&&!adim?'İlk ders: ısın, başlangıç kaydını al, nefesini kur. Mikrofonun yoksa dinleyip tekrarlayarak ilerleyebilirsin.':bas?(b?`${n} adımın ${b} tanesi bitti, yaklaşık ${t} dakika kaldı.`:`İlk adımdasın, yaklaşık ${t} dakika sürer.`)+` Sıradaki: ${EX[s].ad}.`:'Isınma, nefes, bir yeni egzersiz ve geçmişten tekrar. Sırayla ilerle, sonunda ne kadar zorlandığını işaretle.';
  $('bBasla').textContent=b===n?'Serbest çalış':dun?'Kaldığın yerden devam et':bas?'Derse devam et':'Derse başla';
  $('bBas2').hidden=!(b===n||adim);$('bBas2').textContent=b===n?'Dersi yeniden yap':'Baştan başla';$('bYeni').hidden=!dun;
  $('yol').innerHTML=g.plan.map((i,k)=>{const e=EX[i],z=g.bit[i];return`<li class="${z!=null?'tam':''}"><span class="no">${k+1}</span><div><strong>${e.ad}</strong><small>${e.kul?KUL_NE:NE[e.tip]}${e.mod.id!=='m0'?' · '+e.mod.ad:''}</small></div><span class="sn">${z!=null?['Bitti','Zordu','İdare eder','Kolaydı'][z]:Math.max(1,Math.round(dk(e)))+' dk'}</span><button data-ac="${i}">${z!=null?'Yinele':'Aç'}</button></li>`}).join('')+(()=>{const k=konusmalar().some(r=>gunK(r.at)===gunK(Date.now()));return`<li class="${k?'tam':''}"><span class="no">+</span><div><strong>Serbest konuşma</strong><small>Uygulama sorar, sen anlatırsın</small></div><span class="sn">${k?'Bitti':'5 dk'}</span><button data-kon>${k?'Yinele':'Aç'}</button></li>`})();
  const y=SIRA.find(i=>!bitti(i)),m=EX[y||'m8d'].mod,w=MOD.indexOf(m),zor=SIRA.filter(i=>D['ex-'+i]?.z===1&&EX[i].tip==='oku'&&(b===n||!g.plan.includes(i))).sort((a,c)=>D['ex-'+a].son-D['ex-'+c].son).slice(0,3).map(i=>EX[i].ad);
  const zy=zayif();$('odak').innerHTML=`<div><h3>${w?w+'. hafta: ':''}${m.ad}</h3><p>${m.hedef}</p><p class="dim">${w?'Ölçütün: ':''}${m.olcut}</p></div>${zy?`<div><h3>Zayıf yönün: ${kucuk(zy.ad)}</h3><p>Son kayıtlarında ortalaman ${zy.puan}. Derse bunu da ekle.</p><button data-git="${zy.ex}">${EX[zy.ex].ad}</button></div>`:''}<div><h3>${zor.length?'Sıradaki tekrarlar':'Nasıl çalışmalı?'}</h3><p>${zor.length?zor.join(', ')+'. Zorlandıkların öne geçer, kolay gelenler seyrekleşir.':'Önce dinle, sonra gölgele, en son kaydet. Her kayıttan sonra yalnız tek bir şeyi düzeltip yeniden söyle.'}</p></div>`;
}
function dersCiz(){
  const g=D[bugunK()],ac=!!g&&ayar.ders===bugunK()&&g.plan.includes(E.id);$('ders').hidden=!ac;$('nasil').hidden=!ac;if(!ac)return;
  const i=g.plan.indexOf(E.id),tek=['isinma','nefes'].includes(E.tip);
  $('dAd').textContent='Bugünün dersi';$('dNo').textContent=(i+1)+' / '+g.plan.length;$('dCub').innerHTML=g.plan.map(k=>`<i style="--d:${k in g.bit?100:k===E.id?35:0}%"></i>`).join('');
  $('nSoru').textContent=tek?'Bittiğinde sıradaki adıma geç.':'Bitirdiğinde işaretle: nasıl gitti?';
  $('nDug').innerHTML=(tek?[[0,'Bitti, sıradaki']]:[[1,'Zorlandım'],[2,'İdare eder'],[3,'Kolaydı']]).map(([z,t])=>`<button data-z="${z}">${t}</button>`).join('');
}
$('nDug').onclick=e=>{const b=e.target.closest('button');if(!b||kayit)return;dur();
  const z=+b.dataset.z,id=E.id,x=D['ex-'+id]||{},k=bugunK(),g=D[k];if(!g)return;
  const ar=!z?null:z===1?1:Math.min(45,z===2?Math.max(3,Math.round((x.g||0)*1.4)):Math.max(7,(x.g||0)*2));
  kalYaz(id,null);tamam(id,z?{z,g:ar,son:Date.now()+ar*GUN}:{});yaz(k,{plan:g.plan,bit:{...g.bit,[id]:z},...(g.dev?{dev:g.dev}:{})});
  const s=g.plan.find(i=>!(i in D[k].bit));if(s){sec(s);$('v-studyo').querySelector('.sheet').scrollIntoView({block:'start'})}else{delete ayar.ders;yerel();location.hash='bugun';bugunCiz()}
};
const derse=id=>{const k=bugunK();if(!D[k]?.plan?.length){const{plan,bit,eski}=bugun();yaz(k,{plan,bit,...(eski?{dev:Object.keys(bit).length}:{})});if(eski)dersKapa(eski)}ayar.ders=k;yerel();location.hash='studyo';sec(id);scrollTo(0,0)};
$('bBasla').onclick=()=>{const g=bugun(),s=g.plan.find(i=>!(i in g.bit));if(s)derse(s);else{location.hash='studyo'}};
// baştan: plan aynı kalır, işaretler ve adım içi yerler silinir
$('bBas2').onclick=()=>{const{plan,eski}=bugun();for(const i of plan)delete ayar.kal?.[i];yaz(bugunK(),{plan,bit:{}});if(eski)dersKapa(eski);derse(plan[0])};
$('bYeni').onclick=()=>{const y=yarimDers();if(y)dersKapa(y.k);bugunCiz();scrollTo(0,0)};
$('yol').onclick=e=>{if(e.target.closest('[data-kon]')){location.hash='konus';return}const b=e.target.closest('[data-ac]');if(b)derse(b.dataset.ac)};
function ilerleme(){
  if(!$('v-bugun').hidden)bugunCiz();
  for(const id of SIRA){const c=$('c-'+id);if(c)c.checked=bitti(id)}
  const R=kayitlar(),N=konusmalar(),G=new Set([...R.map(r=>gunK(r.at)),...SIRA.filter(bitti).map(i=>gunK(D['ex-'+i].at)),...gunler().map(k=>k.slice(4)),...Object.keys(D).filter(k=>k.startsWith('kon-')).map(k=>gunK(D[k].at))]);
  let seri=0;const d=new Date();if(!G.has(gunK(d)))d.setDate(d.getDate()-1);while(G.has(gunK(d))){seri++;d.setDate(d.getDate()-1)}
  const B=SIRA.filter(bitti).length;
  $('gBas').textContent=!R.length&&!N.length?'İlk konuşman burada iz bırakacak':!R.length?'Konuşmaya başladın':B===SIRA.length?'Programı tamamladın':'Sıradaki: '+EX[SIRA.find(i=>!bitti(i))].ad;
  $('gBig').innerHTML=[[seri,'gün üst üste'],[N.length,'konuşma'],[R.length,'kayıt'],[B+'/'+SIRA.length,'egzersiz']].map(([a,b])=>`<div><strong>${a}</strong>${b}</div>`).join('');
  beceriCiz();$('modb').innerHTML=MOD.map(m=>{const n=m.ex.filter(e=>bitti(e.id)).length;return`<span>${m.ad}</span><div><i style="width:${n/m.ex.length*100}%"></i></div><span class="n">${n}/${m.ex.length}</span>`}).join('');
  $('kay').innerHTML=[...R,...N].sort((a,b)=>a.at-b.at).slice(-12).reverse().map(r=>{const v=r.v||{},p=v.n?[v.pu!=null&&v.pu+' puan',v.n+' cevap',Math.round(v.sure)+' sn konuştun',v.ton!=null&&S1(v.ton)+' yarım ses'].filter(Boolean):[v.pu!=null&&v.pu+' puan',v.hiz!=null&&Math.round(v.hiz)+' kelime/dk',v.anl!=null&&'%'+Math.round(v.anl)+' anlaşıldı',v.ton!=null&&S1(v.ton)+' yarım ses',v.enUzun!=null&&S1(v.enUzun)+' sn kesintisiz'].filter(Boolean);
    return`<li><span><strong>${esc(r.k.startsWith('kon-')?'Konuşma':EX[r.ex]?.ad||'Egzersiz')}</strong> <small>${new Date(r.at).toLocaleString('tr',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})}</small><br>${esc(p.join(', '))}</span><button data-sil="${esc(r.k)}">Sil</button></li>`}).join('')||'<li>Henüz kayıt yok. “Konuş” sayfasında ilk konuşmanı yap ya da “Bugün” sayfasındaki ilk derse başla.</li>';
  $('saklama').textContent=uzak?'Sonuçların hesabında, yalnız sana açık biçimde saklanır.':'Sonuçların yalnız bu cihazda duruyor.';
  const g=(ad,k,birim,b,R=kayitlar())=>{const V=R.filter(r=>r.v?.[k]!=null).slice(-30).map(r=>r.v[k]),w=Math.max(260,$('graf').clientWidth/($('graf').clientWidth>980?3:$('graf').clientWidth>640?2:1)-34),h=150;
    if(!V.length)return'';
    const lo=Math.min(...V),hi=Math.max(...V),X=i=>V.length<2?w/2:8+i*(w-60)/(V.length-1),Y=v=>hi===lo?70:112-(v-lo)/(hi-lo)*84,s=V.at(-1);
    return`<div><h3>${ad}</h3><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${ad}, son değer ${S1(s,b)} ${birim}"><path d="M${V.map((v,i)=>X(i)+' '+Y(v)).join('L')}"/>${V.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="${i===V.length-1?6:3.5}"/>`).join('')}<text x="${Math.min(w-4,X(V.length-1)+44)}" y="${Y(s)-12}" text-anchor="end" style="fill:var(--ink);font-weight:700;font-size:16px">${S1(s,b)}</text><text x="0" y="${h-6}">${V.length<2?'İkinci kayıttan sonra çizgiye dönüşür':`En düşük ${S1(lo,b)}, en yüksek ${S1(hi,b)} ${birim}`}</text></svg></div>`};
  $('graf').innerHTML=(g('Kayıt puanı','pu','puan',0)+g('Harfler','p_harf','puan',0)+g('Konuşmada cevap uzunluğu','ort','saniye',0,N.map(r=>({...r,v:{ort:r.v?.n?r.v.sure/r.v.n:null}})))+g('Hız','hiz','kelime/dk',0)+g('Anlaşılan kelime, %','anl','',0)+g('Tonlama aralığı','ton','yarım ses',1))||'<p>Puanın, hızın ve tonlaman ilk kaydından sonra burada çizgi olarak görünecek.</p>';
}
$('kay').onclick=e=>{const b=e.target.closest('[data-sil]');if(!b)return;if(b.dataset.emin){yaz(b.dataset.sil,{sil:true})}else{b.dataset.emin=1;b.textContent='Emin misin? Sil'}};

/* ---- konuş: uygulama sorar, kişi anlatır, susunca sıradaki soruya geçilir ----
   Mikrofon her cevap için yeniden açılır, soru çalarken kapalıdır: iPhone, ses çalarken açık duran mikrofonu susturabiliyor.
   kn: {C cevaplar, st akış, ac, an, iv, rec, bitir, elle, izin}. Karşılıklar yalnız ses ölçümüne göre seçilir. */
const SORU=5,SURUM='9',IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1);
// WhatsApp, Instagram gibi uygulamaların iç tarayıcısı: mikrofon çoğunlukla kapalıdır
const ICERDE=IOS&&!/Safari\//.test(navigator.userAgent)&&!navigator.standalone&&!self.claude;
const kYaz=(s,d,b)=>{if(s!=null)$('kSoru').textContent=s;if(d!=null)$('kDur').textContent=d;if(b!=null)$('kYaz').textContent=b};
const kTek=t=>{$('kTek').textContent='Sürüm '+SURUM+(t?' · '+t:'')};
const kBilgi=(k,ek)=>kTek([ek,/OS (\d+[_.]\d+)/.exec(navigator.userAgent)?.[1].replace('_','.')||navigator.userAgent.match(/(Chrome|Firefox)\/\d+/)?.[0],'ses '+(k.ac?.state||'yok'),'mikrofon '+(k.st?.getAudioTracks()[0]?.readyState||'yok')+(k.st?.getAudioTracks()[0]?.muted?' (susturulmuş)':''),k.db!=null&&Math.round(k.db)+' dB'].filter(Boolean).join(' · '));
addEventListener('error',e=>kTek(e.message));addEventListener('unhandledrejection',e=>kn&&kTek(String(e.reason?.message||e.reason)));
const konHal=h=>{$('v-konus').querySelector('.kon').classList.toggle('dinle',h)};
const konHazir=()=>{if(kn)return;$('kNo').textContent='';konHal(false);kTek();kYaz('Düğmeye bas, konuşalım',mikYok?'Bu uygulama sayfaya mikrofon vermiyor. Yine de konuşabilirsin: soruyu dinle, sesli cevap ver, bitince düğmeye bas. Sesini ölçmek için “Sitede konuş”a bas.':ICERDE?'Bu sayfa başka bir uygulamanın içinde açılmış, mikrofon çalışmayabilir. Bağlantıyı kopyala, Safari’ye yapıştırıp orada aç.':'Ben soracağım, sen anlatacaksın. Acele yok: susunca ya da düğmeye basınca devam ederim.','Konuşmaya başla');$('kGec').hidden=$('kSon').hidden=true;$('kKop').hidden=!mikYok&&!ICERDE;$('kAc').hidden=!mikYok;$('kKop').textContent='Bağlantıyı kopyala';$('kHal').style.setProperty('--s',0);agiz(UNLU.a);setTimeout(kurB);
  const y=konYarim();$('kYeni').hidden=!y;if(y)kYaz('Yarım kalan konuşman var',`${SORU} sorudan ${y.i} tanesi bitti. Devam edebilir ya da baştan başlayabilirsin.`,`${y.i+1}. sorudan devam et`)};
$('kKop').onclick=async()=>{try{await navigator.clipboard.writeText(ADRES);$('kKop').textContent='Kopyalandı'}catch{$('kDur').textContent=ADRES}};
function konMikKapat(k){k.st?.getTracks().forEach(t=>{t.onended=null;t.stop()});k.ac?.close().catch(()=>{});k.st=k.ac=k.an=null}
function konKapat(){const k=kn;kn=null;clearInterval(k.iv);k.bitir?.('dur');konMikKapat(k);cal++;SES.pause();konHal(false);if(!$('v-konus').hidden)konHazir()}
async function konMik(k,duz){ // akışı ve ölçeri kur; canlı ses geliyorsa true
  konMikKapat(k);const st=await mikAl(duz);if(k!==kn){st.getTracks().forEach(t=>t.stop());return false}
  k.st=st;k.ac=new AudioContext();k.ac.resume().catch(()=>{});k.an=k.ac.createAnalyser();k.an.fftSize=2048;k.ac.createMediaStreamSource(st).connect(k.an);
  const bf=new Float32Array(2048),t0=performance.now();
  while(performance.now()-t0<1500){await bekle(60);if(k!==kn)return false;k.an.getFloatTimeDomainData(bf);if(bf.some(v=>v!==0))return true;if(k.ac.state!=='running')k.ac.resume().catch(()=>{})}
  return false;
}
async function konSes(g,i){ // cümleyi söylerken ağız harfleri izler; ses çalınamazsa yazıyla sürer
  const L=[...kucuk(SOHBET[g][i])].filter(c=>/[a-zçğıöşüâîû]/.test(c)),k=kn;let ok=true;konHal(false);
  try{ok=await oynat('c-'+g+i,0,99,1,t=>agiz(harf(L[Math.min(L.length-1,Math.floor(t/((SES.duration||3)-.2)*L.length))]||'m')))}
  catch(e){if(k!==kn)return false;kTek('soru sesi açılamadı: '+(e?.name||'hata'));await bekle(600+L.length*45)}
  if(k===kn)agiz(SEKIL._m);return ok&&k===kn;
}
async function konDinle(){ // -> {neden:'sus'|'bas'|'yok'|'gec'|'sure'|'kesik'|'dur',blob,tepe,tab,ses}
  const k=kn;
  if(!mikYok){
    kYaz(null,'Mikrofon açılıyor.','Bekle');
    let canli=await konMik(k,IOS);if(k!==kn)return{neden:'dur'};
    if(!canli){canli=await konMik(k,!IOS);if(k!==kn)return{neden:'dur'}}
    if(!canli){k.elle=true;kBilgi(k,'ses gelmiyor')}
  }
  return new Promise(ok=>{
    const t0=performance.now(),par=[],bf=new Float32Array(2048),no=$('kNo').textContent;let tab=null,ses=0,son=0,tepe=-120,on2=t0,bas=0,yazi='';
    const de=t=>{if(t!==yazi){yazi=t;kYaz(null,t,null)}},rec=k.st?new MediaRecorder(k.st):null;
    if(rec){rec.ondataavailable=e=>{if(e.data.size)par.push(e.data)};rec.start(500);k.st.getAudioTracks()[0].onended=()=>k.bitir?.(ses>1500?'bas':'kesik')}
    konHal(true);kYaz(null,null,'Cevabım bitti');de(k.elle||mikYok?'Şimdi sen konuş. Bitince düğmeye bas.':'Şimdi sen konuş.');
    k.bitir=neden=>{clearInterval(k.iv);k.bitir=null;konHal(false);$('kNo').textContent=no;$('kHal').style.setProperty('--s',0);
      let bitti=false;const bit=()=>{if(bitti)return;bitti=true;konMikKapat(k);ok({neden,blob:par.length?new Blob(par,{type:rec.mimeType}):null,tepe,tab,ses})};
      if(rec&&rec.state!=='inactive'){rec.onstop=bit;try{rec.stop()}catch{bit()}setTimeout(bit,1500)}else bit()};
    k.iv=setInterval(()=>{const n=performance.now(),dt=n-on2,g0=n-t0;on2=n;
      $('kNo').textContent=no+' · '+Math.floor(g0/60000)+':'+String(Math.floor(g0/1000)%60).padStart(2,'0');
      if(g0>180000){k.bitir('sure');return}if(!k.an)return;
      k.an.getFloatTimeDomainData(bf);let s=0;for(const v of bf)s+=v*v;if(!s&&k.ac.state!=='running')k.ac.resume().catch(()=>{});
      const d=k.db=10*Math.log10(s/2048+1e-12);tepe=Math.max(tepe,d);
      if(s)tab=tab==null||d<tab?d:Math.min(tab+dt*.0012,d); // tam sessizlik (susturulmuş mikrofon) gürültü tabanını bozmasın
      const v=s&&d>Math.max(tab+9,-62)||d>-32;
      if(v){ses+=dt;bas+=dt;if(bas>90)son=n}else bas=0;
      const g=Math.max(0,Math.min(1,(d-Math.max(tab??-75,-75)-4)/30));$('kHal').style.setProperty('--s',g.toFixed(2));agiz({w:112,h:g*64,dil:.35});
      if(k.elle){if(ses>1500){k.elle=false;kTek()}return}
      const sus=son?n-son:0,sinir=ses<3000?5000:3500;
      if(ses>700&&sus>sinir)k.bitir('sus');else if(ses>700)de(sus>1600?'Bitirdin mi? Birazdan devam ediyorum.':'Seni dinliyorum.');else if(g0>20000)k.bitir('yok');else if(g0>9000)de('Şimdi sen konuş. Düşünmek için acele etme.');
    },50);
  });
}
async function konOlc(r){
  if(!r.blob)return null;
  try{const b=await sesCoz(r.blob),x=b.getChannelData(0),m=olc(x,b.sampleRate);if(m)return{...m,uc:uclar(x,b.sampleRate),tm:temizlik(x,b.sampleRate)}}catch(e){kTek('kayıt çözülemedi: '+(e?.name||'hata')+' '+r.blob.type)}
  return r.ses>1000?{sure:r.ses/1000}:null; // çözülemeyen kayıtta yalnız süre bilinir
}
const KART={ki:'Cevapların kısa kaldı. Her soruya en az üç cümleyle karşılık ver.',ha:'Sesin alçak geliyor. Odanın öbür ucundaki birine anlatır gibi konuş.',du:'Uzun süre duraksız konuşuyorsun. Her cümlenin sonunda bir nefeslik sus.',sn:'Cümle sonlarında sesin sönüyor. Son kelimeyi de baştaki kadar duyur.',to:'Ses tonun düz gidiyor. Her cümlede bir kelimeyi seçip yükselt.'};
function konSec(m,r,kul){ // ölçüme göre karşılık; aynı uyarı bir konuşmada bir kez
  const S=[m.sure<6&&'ki',r.tab!=null&&r.tepe<-44&&r.tepe-r.tab<18&&'ha',m.enUzun>9&&'du',m.son!=null&&m.son<-10&&'sn',m.ton!=null&&m.ton<3.5&&'to'].filter(Boolean),a=S.find(k=>!kul.has(k));
  if(a&&kul.son!=='uyari'){kul.add(a);kul.son='uyari';return[a,Math.floor(Math.random()*SOHBET[a].length)]}
  kul.son='iyi';kul.n=(kul.n??Math.floor(Math.random()*4))+1;return['iy',kul.n%SOHBET.iy.length];
}
$('kBtn').onclick=async()=>{
  if(kn){if(kn.bitir)kn.bitir('bas');return}
  dur();$('kSonuc').hidden=true;const y=konYarim(),k=kn=y?{C:y.C,i:y.i,key:y.key}:{C:[],i:0};$('kYeni').hidden=true;kTek();kurB();
  if(!mikYok){ // izin baştan alınır, sonra mikrofon ilk cevaba kadar kapanır
    kYaz(null,'Mikrofon izni sorulursa “İzin ver”e bas.','Bekle');ayar.bekle={ne:'kon',at:Date.now()};yerel();k.izin=true;
    try{const st=await mikAl(IOS);st.getTracks().forEach(t=>t.stop());if(k!==kn)return}
    catch(e){if(k!==kn)return;konKapat();$('kDur').textContent=mikHata(e,'Konuşmaya başla');kTek(e?.name);return}
    k.izin=false;delete ayar.bekle;yerel();
  }
  $('kSon').hidden=false;const kul=new Set();let duy=0,kes=0;
  try{
    if(!y){kYaz('Merhaba','Önce soruyu dinle, sonra sen konuş.','Dinle');if(!await konSes('ac',ayar.kn?1:0))return}
    for(let i=k.i;i<SORU;){
      const q=(ayar.kn||0)%SOHBET.so.length;ayar.kn=q+1;yerel();
      $('kNo').textContent=`Soru ${i+1} / ${SORU}`;$('kGec').hidden=false;kYaz(SOHBET.so[q],'Soruyu dinle.','Dinle');
      if(!await konSes('so',q)){if(k===kn&&k.gec){k.gec=false;continue}return}
      let r;for(;;){
        r=await konDinle();if(k!==kn)return;
        if(r.neden==='kesik'&&kes++<3)continue;
        if(r.neden!=='yok')break;
        // ses hiç gelmediyse bir kez uyar, sonra düğmeyle sürdür: konuşma kapanmaz
        kBilgi(k,'ses duyulmadı');if(duy++){k.elle=true;continue}
        kYaz(null,SOHBET.dum[0],'Dinle');if(!await konSes('dum',0))return;
      }
      $('kGec').hidden=true;if(r.neden==='gec')continue;
      kYaz(null,'','Dinle');const m=await konOlc(r);if(k!==kn)return;
      if(m)k.C.push({q,m,blob:r.blob});
      k.i=++i;konSakla(k);if(!m){if(!mikYok)kYaz(null,'Bu cevabın sesi alınamadı, devam ediyoruz.',null);await bekle(900);if(k!==kn)return;continue}
      const[g,n]=konSec(m,r,kul);kYaz(null,SOHBET[g][n],null);if(!await konSes(g,n))return;await bekle(350);if(k!==kn)return;
    }
    kYaz('Bugünlük bu kadar','','');await konSes('ka',0);if(k===kn)konBitir();
  }catch(e){if(k===kn){konKapat();$('kDur').textContent=e?.name==='NotAllowedError'||e?.name==='NotReadableError'?mikHata(e,'Konuşmaya başla'):'Bir sorun çıktı. Düğmeye basıp yeniden başla.';kTek((e?.name||'')+' '+(e?.message||''))}}
};
$('kGec').onclick=()=>{if(!kn)return;if(kn.bitir)kn.bitir('gec');else{kn.gec=true;cal++;SES.pause()}};
// yarım konuşma: ölçümler ayar.kal.kon'da, sesler yalnız sayfa açıkken bellekte
let kYar=null;
function konSakla(k){if(k.i>=SORU)return;kYar={i:k.i,C:k.C,key:k.key};kalYaz('kon',{i:k.i,key:k.key||'',M:k.C.map(({q,m})=>({q,m:{sure:m.sure,ton:m.ton,son:m.son,enUzun:m.enUzun,sus:m.sus,uc:m.uc&&{n:m.uc.n,s:m.uc.s},tm:m.tm}}))})}
function konYarim(){const s=kalan('kon');if(!s||!(s.i<SORU)||!s.M)return null;return kYar?.i===s.i&&kYar.C.length===s.M.length?kYar:{i:s.i,key:s.key,C:s.M}}
const konUnut=()=>{kYar=null;kalYaz('kon',null)};
$('kYeni').onclick=()=>{konUnut();$('kSonuc').hidden=true;$('kBtn').click()};
$('kSon').onclick=()=>{if(kn)kn.C.length?konBitir():dur()};
// uygulamadan çıkınca mikrofon açık kalmasın
document.addEventListener('visibilitychange',()=>{if(IOS&&document.hidden)kayit?.bitir();if(document.hidden&&kn&&!kn.izin)kn.C.length?konBitir():dur()});
/* kurulum, yedek, paylaşma: yalnız bağımsız sitede. Safari bir hafta açılmayan sitenin kayıtlarını silebilir; ana ekrana eklenen silinmez. */
const SITE=!self.claude&&/^https?:$/.test(location.protocol),KURULU=navigator.standalone||matchMedia('(display-mode:standalone)').matches,UYG=/androidplatform/.test(location.host);let kur=null;
const kurB=()=>{const g=SITE&&!UYG&&!KURULU&&!ICERDE&&!ayar.kur&&!kn&&(kur||IOS);$('kKur').hidden=!g;if(!g)return;$('kKurB').hidden=!kur;$('kKur').firstElementChild.innerHTML=kur?'Uygulama gibi kullan: telefonuna kur, internetsiz de çalışsın.':'<strong>Önce ana ekrana ekle.</strong> Safari’de Paylaş düğmesine, sonra “Ana Ekrana Ekle”ye bas ve oradan aç. Safari, uzun süre açmadığın sitelerin kayıtlarını silebilir.'};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();kur=e;kurB()});addEventListener('appinstalled',()=>{kur=null;ayar.kur=1;yerel();kurB()});
$('kKurB').onclick=async()=>{const e=kur;kur=null;await e?.prompt();kurB()};$('kKurT').onclick=()=>{ayar.kur=1;yerel();kurB()};
if(SITE){$('yedek').hidden=false;navigator.storage?.persist?.().catch(()=>{})}
$('yAl').onclick=async()=>{
  const ad='diksiyon-yedek-'+gunK(Date.now()).replace(/[^\d-]/g,'')+'.json',f=new File([JSON.stringify({tur:'diksiyon',kayit:D,ayar})],ad,{type:'application/json'});
  try{if(mobil&&navigator.canShare?.({files:[f]}))await navigator.share({files:[f]});else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=ad;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000)}$('yDur').textContent='Yedek hazır. Dosyayı sakla; yeni telefonda “Yedekten yükle”ye bas.'}
  catch(e){if(e?.name!=='AbortError')$('yDur').textContent='Yedek alınamadı. Yeniden dene.'}
};
// yedekten yalnız bilinen alanlar, beklenen türde alınır
const say=o=>Object.fromEntries(Object.entries(o||{}).filter(([,v])=>typeof v==='number'&&isFinite(v)));
function temizle(k,v){
  if(!v||typeof v!=='object'||typeof v.at!=='number')return null;
  if(k==='metin')return typeof v.t==='string'?{at:v.at,t:v.t.slice(0,20000)}:null;
  if(/^(rec|kon)-[\w-]+$/.test(k))return{at:v.at,...(v.sil?{sil:true}:{}),...(EX[v.ex]?{ex:v.ex}:{}),v:say(v.v)};
  if(/^ex-/.test(k)&&EX[k.slice(3)])return{...say(v),at:v.at,ok:!!v.ok};
  if(/^gun-[\d-]+$/.test(k)&&Array.isArray(v.plan)&&v.plan.length&&v.plan.every(i=>typeof i==='string'&&EX[i]))return{at:v.at,...(v.kap?{kap:true}:{}),...(v.dev>0?{dev:+v.dev}:{}),plan:v.plan,bit:Object.fromEntries(Object.entries(say(v.bit)).filter(([i])=>EX[i]))};
  return null;
}
$('yDosya').onchange=async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;
  try{const j=JSON.parse(await f.text());if(j.tur!=='diksiyon'||typeof j.kayit!=='object'||!j.kayit)throw 0;let n=0;
    for(const[k,v]of Object.entries(j.kayit)){const t=temizle(k,v);if(t&&(!D[k]||t.at>(D[k].at||0))){D[k]=t;n++}}
    yerel();ilerleme();$('yDur').textContent=n?n+' kayıt yüklendi.':'Bu yedekteki her şey zaten burada.'}
  catch{$('yDur').textContent='Bu dosya bir diksiyon yedeği değil.'}
};
$('yGon').onclick=async()=>{const u=location.href.split('#')[0];try{if(navigator.share)await navigator.share({title:'Diksiyon stüdyosu',text:'Düğmeye bas, konuş, diksiyonunu geliştir:',url:u});else{await navigator.clipboard.writeText(u);$('yDur').textContent='Bağlantı kopyalandı.'}}catch(e){if(e?.name!=='AbortError')$('yDur').textContent=u}};
let kUrl=[];
function konBitir(){
  const C=kn.C,n=kn.i,key=kn.key||'kon-'+Date.now(),yar=C.length&&n<SORU,tek=$('kTek').textContent;if(yar){kn.key=key;konSakla(kn)}else konUnut();konKapat();if(!C.length){if(!mikYok){$('kDur').textContent='Mikrofondan ses alamadım. Başka uygulama mikrofonu kullanıyorsa kapat, sonra yeniden dene. Olmazsa bu ekranın görüntüsünü gönder.';$('kTek').textContent=tek}return}
  const ort=f=>{const a=C.map(c=>f(c.m)).filter(v=>v!=null);return a.length?a.reduce((x,y)=>x+y,0)/a.length:null},T=C.reduce((a,c)=>a+c.m.sure,0),v={sure:T,n:C.length,ton:ort(m=>m.ton),son:ort(m=>m.son),uz:Math.max(0,...C.map(c=>c.m.enUzun||0)),sus:C.reduce((a,c)=>a+(c.m.sus||0),0),ucN:C.reduce((a,c)=>a+(c.m.uc?.n||0),0),ucS:C.reduce((a,c)=>a+(c.m.uc?.s||0),0)};
  if(!v.uz)delete v.uz;const eski=konusmalar().filter(r=>r.k!==key).at(-1)?.v?.pu,tz=C.map(c=>c.m.tm).filter(t=>t!=null).sort((a,b)=>a-b),tm=tz.length?tz[tz.length>>1]:null,L=maddeler('konus',v,null,{temiz:tm});if(L.length>1&&(tm==null||tm>=25))v.pu=toplam(L);for(const m of L)v['p_'+m.id]=m.puan;
  for(const a in v)if(v[a]==null)delete v[a];yaz(key,{v});
  $('kKarne').innerHTML=karneHtml(L,v.pu,eski,tm!=null&&tm<25?GUR:'',1);
  kUrl.forEach(u=>URL.revokeObjectURL(u));kUrl=C.map(c=>c.blob?URL.createObjectURL(c.blob):'');
  $('kCev').innerHTML=C.map((c,i)=>`<li><strong>${SOHBET.so[c.q]}</strong>${kUrl[i]?`<audio controls src="${kUrl[i]}"></audio>`:'<small>Bu cevabın sesi saklanmadı, ölçümü özete katıldı.</small>'}</li>`).join('');
  $('kSonuc').hidden=false;$('kYeni').hidden=!yar;if(yar)kYaz('Yarıda kaldı',`${SORU} sorudan ${n} tanesi bitti. Şimdilik özetin aşağıda.`,`${n+1}. sorudan devam et`);else kYaz('Güzel konuştuk','Özetin aşağıda. İstersen yeni sorularla devam et.','Yeniden konuş');$('kSonuc').scrollIntoView({behavior:sakin?'auto':'smooth',block:'start'});
}

/* ---- gezinme ve açılış ---- */
const V=['bugun','konus','studyo','program','soyleyis','gelisim'];
const ILK=()=>dersYarim()?'bugun':'konus';
function yon(){const h=V.includes(location.hash.slice(1))?location.hash.slice(1):ILK();for(const v of V)$('v-'+v).hidden=v!==h;document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));on=h==='konus'?'k-':'';if(h!=='studyo')okuKapa();if(h!=='studyo'&&!kayit||kn)dur();if(h==='konus')konHazir();else ciz();if(h==='gelisim')ilerleme();if(h==='bugun')bugunCiz();if(h==='program')haftaAc();if(h==='studyo'&&ornek())getir(dosyaAd()).catch(()=>{})}
// #studyo-m2c: doğrudan o egzersizi açar
function derin(){const m=/^#studyo-(\w+)$/.exec(location.hash);if(!m)return;if(EX[m[1]])sec(m[1]);history.replaceState(null,'','#studyo')}
addEventListener('hashchange',()=>{derin();yon();scrollTo(0,0)});
const gr=new ResizeObserver(()=>{if(!$('v-gelisim').hidden&&gr.w!==innerWidth){gr.w=innerWidth;ilerleme()}});gr.observe(document.body);
ciz();for(const[h,o]of[['hero','h-'],['kAg','k-']])$(h).innerHTML=document.querySelector('.mouth svg').innerHTML.replaceAll('id="','id="'+o).replaceAll('url(#','url(#'+o);
$('harfN').hidden=!HRF;for(const i of['tanN','tanN2'])if($(i))$(i).hidden=!SR;
unlu('a');sozCiz();sinavCiz();sesYaz();sec(ayar.cur);derin();yon();ilerleme();
self.claude?.hot?.snapshot(()=>({cur:ayar.cur,own:$('own').value}));
self.claude?.hot?.ready?.(d=>{if(d?.own!=null&&d.own!==$('own').value){$('own').value=d.own;yaz('metin',{t:d.own})}if(d?.cur&&d.cur!==ayar.cur)sec(d.cur)});
const yen=ayar.bekle&&Date.now()-ayar.bekle.at<90000?ayar.bekle.ne:'';if(yen&&!location.hash)location.hash=yen==='kon'?'konus':'studyo';
if(yen==='kon')setTimeout(()=>{$('kDur').textContent='Sayfa yenilendi. İzin verdiysen “Konuşmaya başla” düğmesine bir kez daha bas.'},50);
else if(yen)$('durum').textContent=yen==='mik'?'Sayfa yenilendi. İzin verdiysen şimdi “Kaydı başlat”a bir kez daha bas.':'Sayfa yenilendi. İzin verdiysen “Kelime tanımayı aç”a bir kez daha bas.';
delete ayar.bekle;yerel();tanB();
izinBak().catch(()=>{});sesHazirla().catch(()=>{});bagla().catch(()=>{});
self.claude?.use?.('sample').then(s=>{sample=s;$('bKoc').hidden=!s}).catch(()=>{});
}

if('serviceWorker'in navigator&&!/androidplatform/.test(location.host)){
  // güncelleme gelince yalnız dokunulmamış, yeni açılmış sayfa yenilenir; başlanmış ders kesilmez
  let dok=false;for(const o of['pointerdown','keydown'])addEventListener(o,()=>dok=true,{once:true,capture:true});
  navigator.serviceWorker.onmessage=e=>{if(e.data?.ne==='yeni'&&!dok&&performance.now()<8000)location.reload()};
  navigator.serviceWorker.register('sw.js').catch(()=>{});
}
