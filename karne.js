// Karne: ölçümü puana, hataya ve yapılacak işe çevirir. Saf hesap, tarayıcı gerekmez.
const SON_ALT=-12,SON_FARK=6;
const duzey=(x,sr)=>{const h=Math.round(sr*.01),n=h*2,o=[];for(let i=0;i+n<=x.length;i+=h){let s=0;for(let j=i;j<i+n;j++)s+=x[j]*x[j];o.push(10*Math.log10(s/n+1e-10))}return o};
const esikBul=d=>{const s=[...d].sort((a,b)=>a-b),t=s[Math.floor((s.length-1)*.95)],a=s[Math.floor((s.length-1)*.05)];return Math.max(t-28,Math.min(a+8,t-12))};
// kayıt ne kadar temiz: konuşma ile en sessiz anlar arasındaki dB farkı. 31 altı gürültülü, 25 altında duraklar ölçülemez
const temizlik=(y,sr)=>{const s=duzey(y,sr).sort((a,b)=>a-b);return s.length?s[Math.floor((s.length-1)*.95)]-s[Math.floor((s.length-1)*.02)]:0};
// [a,b] saniye aralığındaki en uzun sessizlik, saniye
const bosluk=(d,e,a,b)=>{let m=0,c=0;for(let i=Math.max(0,Math.round(a*100));i<b*100&&i<d.length;i++){if(d[i]<e){if(++c>m)m=c}else c=0}return m/100};
const orta=(d,e,a,b)=>{let s=0,c=0;for(let i=Math.max(0,Math.round(a*100));i<b*100&&i<d.length;i++)if(d[i]>=e-6){s+=d[i];c++}return c?s/c:null};
// cümlenin son hecesinin en güçlü yeri, cümlenin geri kalanından kaç dB alçak? Kelime zamanı sessizliği de içerebilir; sesin gerçek bitişi aranır
const altEsik=d=>{const s=[...d].sort((a,b)=>a-b);return Math.max(s[Math.floor((s.length-1)*.95)]-38,Math.min(s[Math.floor((s.length-1)*.05)]+6,s[Math.floor((s.length-1)*.95)]-20))};
// cümlenin bittiği kare: sonraki kelimeye kadarki en uzun sessizliğin başı; son cümlede sesin son karesi
const bitis=(d,y,t,z)=>{if(z===t.length-1){let q=d.length-1;while(q>0&&d[q]<y)q--;return q}
  const a=Math.round((t[z][0]*.6+t[z][1]*.4)*100),b=Math.min(d.length-1,Math.round((t[z+1][0]*.5+t[z+1][1]*.5)*100));let m=0,c=0,o=-1;for(let i=a;i<=b;i++){if(d[i]<y){if(++c>m){m=c;o=i-c}}else c=0}return m>=9?o:-1};
const dusus=(d,e,t,a,z)=>{const q=bitis(d,altEsik(d),t,z),l=Math.round(t[a][0]*100);if(q<l+50)return null;let p=-99;for(let i=q-34;i+4<=q;i++)p=Math.max(p,(d[i]+d[i+1]+d[i+2]+d[i+3]+d[i+4])/5);const r=orta(d,e,l/100,(q-34)/100);return r==null?null:p-r};
/* Örneğin kelime zamanları (w: 10 ms) ile kişinin aynı kelimelerdeki zamanlarını (k: sn) karşılaştırır.
   Dönen sıra numaraları metindeki kelime sırasıdır; durak hatası "o kelimeden sonra" demektir. */
function yerler(P,w,k,x,xr,y,yr,ezg){
  const A=duzey(x,xr),B=duzey(y,yr),ea=esikBul(A),eb=esikBul(B),s=w.map(([a,b])=>[a/100,b/100]),W=[],im={};
  for(const p of P)if(p.k)W.push(p);else if(p.d&&W.length)im[W.length-1]=Math.max(im[W.length-1]||0,p.d);
  const n=W.length,o={atla:[],kisa:[],faz:[],son:[],hiz:[],vur:[],plan:0,vurgu:0,cumle:0,dus:[]};if(n!==w.length)return null;
  const ara=(d,e,t,i)=>bosluk(d,e,(t[i][0]+t[i][1])/2,(t[i+1][0]+t[i+1][1])/2);
  for(let i=0;i<n-1;i++){const g=ara(A,ea,s,i),u=ara(B,eb,k,i);
    if(im[i]){if(g>=.14){o.plan++;if(u<.09)o.atla.push(i);else if(im[i]===2&&u<.22&&g>.4)o.kisa.push(i)}}
    else if(u>=.32&&g<.1)o.faz.push(i)}
  // cümleler
  const C=[];let b=0;for(let i=0;i<n;i++)if(im[i]===2||i===n-1){C.push([b,i]);b=i+1}
  const T=C.map(([a,z])=>{const f=(t,d,e)=>{let q=0;for(let i=Math.round(t[a][0]*100);i<t[z][1]*100&&i<d.length;i++)q+=d[i]>=e;return q/100};return[f(s,A,ea),f(k,B,eb)]});
  const h=W.map(p=>hece(p.w)),top=T.reduce((q,t)=>[q[0]+t[0],q[1]+t[1]],[0,0]);
  o.cumle=C.length;
  C.forEach(([a,z],i)=>{
    const H=h.slice(a,z+1).reduce((p,q)=>p+q,0);if(C.length>2&&H>=8&&T[i][1]>.3){const r=(T[i][0]/T[i][1])/(top[0]/top[1]);if(r>1.25)o.hiz.push([a,z,r])}
    if(z>a){const g=dusus(A,ea,s,a,z),u=dusus(B,eb,k,a,z);if(g!=null&&u!=null)o.dus.push([z,u,g]);if(g!=null&&u!=null&&u<SON_ALT&&u<g-SON_FARK)o.son.push(z)}
  });
  // vurgulu kelime cümlenin ortancasına göre ne kadar yükseliyor? (eo, ek: örneğin 20 ms karelerine taşınmış ezgiler)
  if(ezg)for(const[a,z]of C){const gor=(e,i,j,q)=>{const v=e.slice(Math.floor(w[i][0]/2),Math.ceil(w[j][1]/2)).filter(x=>x!=null).sort((p,r)=>p-r);return v.length>4?v[Math.floor((v.length-1)*q)]:null},mo=gor(ezg.o,a,z,.5),mk=gor(ezg.k,a,z,.5);
    for(let i=a;i<=z;i++)if(W[i].v){const g=gor(ezg.o,i,i,.85),u=gor(ezg.k,i,i,.85);if(g==null||u==null||mo==null||mk==null)continue;o.vurgu++;if(g-mo>2.5&&u-mk<1.5&&g-mo-(u-mk)>2)o.vur.push(i)}}
  return o;
}
// örnek yokken (serbest konuşma, kendi metni): her duraktan önceki bitiş sönüyor mu?
function uclar(y,sr){
  const d=duzey(y,sr),e=esikBul(d),t=altEsik(d);let n=0,s=0,b=0;const K=[];
  for(let i=0,c=0;i<=d.length;i++){if(i<d.length&&d[i]<t)c++;else{if(c>=35||i===d.length){K.push([b,i-c]);b=i}c=0}}
  for(const[a,q]of K){if(q-a<100)continue;let p=-99;for(let i=q-34;i+4<=q;i++)p=Math.max(p,(d[i]+d[i+1]+d[i+2]+d[i+3]+d[i+4])/5);const r=orta(d,e,a/100,(q-34)/100);if(r==null)continue;n++;if(p-r<SON_ALT)s++}
  return{n,s};
}
const kis=(v,a,b)=>Math.max(a,Math.min(b,v));
/* Puanlar 0–100. 85 ve üstü iyi, 60–84 az kaldı, altı çalış. Yalnız ölçülebilenler puanlanır. */
const PUAN={
  hiz:(h,[a,b])=>kis(100-(h<a?(a-h)/a:h>b?(h-b)/b:0)*250,10,100),
  dur:(at,kisa,faz,plan)=>kis(100*(1-(at+kisa*.5)/plan)-faz*7,10,100),
  ton:(t,vur=0)=>kis((t>=6.5?100:t>=4?60+(t-4)*16:t*15)-Math.min(24,vur*8),10,100),
  son:(s,n)=>kis(100-s/n*120,10,100),
  soz:a=>kis(a>=97?100:100-(97-a)*2.5,10,100),
  uz:(v,h)=>kis(v/h*100,10,100),
  den:d=>kis(d<2?100:100-(d-2)*18,10,100),
  harf:(kesin,olasi,W)=>kis(100-(kesin+olasi*.5)/W*400,10,kesin+olasi?95:100),
  dol:n=>kis(100-Math.max(0,n-2)*12,10,100),
};
const AGIR={uc:3,harf:3,soz:3,dur:2,hiz:2,ton:1.5,son:1.5,uz:2,den:1.5,dol:1.5};
const toplam=L=>{let s=0,c=0;for(const x of L){s+=x.puan*AGIR[x.id];c+=AGIR[x.id]}return c?Math.round(s/c):null};
const durum=p=>p>=85?'İyi':p>=60?'Az kaldı':'Çalış';
// Türkçe heceleme: her hecede bir ünlü; iki ünlü arasındaki son ünsüz sonraki heceye geçer
const hecele=w=>{const s=[...w.replace(/[^\p{L}]/gu,'')],u=c=>/[aeıioöuüâîûAEIİOÖUÜÂÎÛ]/.test(c),I=s.flatMap((c,i)=>u(c)?[i]:[]);if(I.length<2)return s.join('');const k=[0];for(let n=1;n<I.length;n++)k.push(I[n]-I[n-1]>1?I[n]-1:I[n]);return k.map((b,n)=>s.slice(b,k[n+1]).join('')).join('-')};
// harfe göre çalışılacak egzersiz ve ipucu
const HARF=[[/[âîû]/,'m4f','â’da dil öne gelir, ünlü biraz uzar.'],[/ğ/,'m4e','ğ’yi patlatma; önündeki ünlüyü hafif uzat.'],[/h/,'m4d','h’yi yutma; küçük bir nefes duyulsun.'],[/r/,'m4a','r’de dil ucu diş etine bir kez değsin.'],[/[sşz]/,'m4b','s’de dudaklar düz, ş’de önde.'],[/[çpt]/,'m4c','ç, p, t kısa bir patlamayla çıksın.'],[/[öü]/,'m3e','ö ve ü’de dudakların gerçekten öne gelsin.'],[/[ıi]/,'m3a','ı geride, i önde ve gülümseyerek söylenir.'],[/./,'m4i','Ağzını biraz daha aç, son harfi yutma.']];
const ipucu=w=>HARF.find(h=>h[0].test(kucuk(w)));
const vir=(v,b=1)=>v.toFixed(b).replace('.',',');
/* Ölçümü maddelere çevirir. tip: oku | ses | serbest | konus. Y: yerler() sonucu ya da null.
   Her madde: id, ad, puan, ne (ne oldu, ne kadar), adim (ne yapmalı), ex (çalışılacak egzersiz) */
function maddeler(tip,v,Y,o={}){
  const L=[],ek=(id,ad,puan,ne,adim,ex)=>L.push({id,ad,puan:Math.round(puan),ne,adim,ex}),W=o.W||[],al=i=>'“'+(W[i]||'').replace(/[.,;:!?…]+$/,'')+'”';
  if(tip==='ses'){
    ek('uz','Süre',PUAN.uz(v.enUzun,o.hedef),v.enUzun>=o.hedef?`${vir(v.enUzun)} saniye tuttun, ${o.hedef} saniyelik hedefi geçtin.`:`${vir(v.enUzun)} saniye tuttun. Hedefe ${vir(o.hedef-v.enUzun)} saniye kaldı.`,['Dik otur, burnundan karnına doğru nefes al.','İlk iki saniyede havayı kıs, sesi ince tut.',`Yeniden dene. Hedefin ${Math.min(o.hedef,Math.ceil(v.enUzun+2))} saniye.`],'m1a');
    if(v.denge!=null)ek('den','Düzgünlük',PUAN.den(v.denge),v.denge<2?'Sesin baştan sona aynı güçte aktı.':`Sesin ${vir(v.denge)} dB dalgalandı. İyi sınır 2 dB.`,['Süreyi yarıya indir; önce düz çıksın.','Kaburgalarını yavaş indir, omzunu oynatma.','Titremeden bitince iki saniye uzat.'],'m1b');
    return L;
  }
  if(v.anl!=null){const k=o.kac||[];ek('soz','Kelimeler',Math.min(PUAN.soz(v.anl),k.length?95:100),k.length?`${k.length} kelime tam anlaşılmadı: ${k.slice(0,5).map(w=>w.replace(/[.,;:!?…]+$/,'')).join(', ')}${k.length>5?'…':''}.`:'Bütün kelimeler anlaşıldı.',k.length?[`Hece hece söyle: ${hecele(k[0])}.`,ipucu(k[0])[2],'Cümle içinde üç kez yinele, sonra yeniden kaydet.']:[],k.length?ipucu(k[0])[1]:'m4i')}
  if(v.dolgu!=null)ek('dol','Dolgu sözleri',PUAN.dol(v.dolgu),v.dolgu<=2?`${v.dolgu} dolgu sözü duyuldu, sınırın içindesin.`:`${v.dolgu} kez “şey, yani, hani” gibi dolgu sözü kullandın. En çok 2 olmalı.`,['Söz gelmeyince ağzını kapat ve sus.','Sessizlikte burnundan nefes al.','Bir dakikayı yeniden kaydet, dolguları say.'],'m7d');
  if(tip==='konus'){const u=v.sure/v.n;ek('uz','Cevap uzunluğu',PUAN.uz(u,12),u>=12?`Cevapların ortalama ${Math.round(u)} saniye sürdü.`:`Cevapların ortalama ${Math.round(u)} saniye sürdü. Hedef en az 12.`,['Önce cevabı söyle.','Sonra bir neden ekle: “Çünkü…”','Bir örnekle bitir: “Mesela…”'],'m7d')}
  if(v.hiz!=null&&o.hiz){const[a,b]=o.hiz,h=Math.round(v.hiz),z=Y?.hiz[0];
    if(v.hiz>b)ek('hiz','Hız',PUAN.hiz(v.hiz,o.hiz),`Dakikada ${h} kelime söyledin. Hedef ${a}–${b}; ${h-b} kelime hızlısın.`+(z?` En çok ${al(z[0])} ile başlayan cümlede hızlandın.`:''),['/ işaretinde dur, // işaretinde nefes al.',tip==='oku'?`“Sessiz tempo”yu ${Math.round((a+b)/10)*5} hızında aç, metni onunla bir kez oku.`:'Her cümleden sonra bir nefeslik bekle.',`Yeniden kaydet. En çok ${b} kelime.`],'m7b');
    else if(v.hiz<a)ek('hiz','Hız',PUAN.hiz(v.hiz,o.hiz),`Dakikada ${h} kelime söyledin. Hedef ${a}–${b}; ${a-h} kelime yavaşsın.`,['İki çizgi arasını tek parça, tek nefeste söyle.',o.ornek?'“Gölgele” ile örneğin hızına uy.':'Metni önce bir kez sessiz oku, takıldığın yerleri çöz.',`Yeniden kaydet. En az ${a} kelime.`],'m5a');
    else ek('hiz','Hız',100,`Dakikada ${h} kelime. Hedefin (${a}–${b}) içindesin.`+(z?` Yalnız ${al(z[0])} ile başlayan cümlede hızlandın.`:''),[],'m7b')}
  const gur=o.temiz!=null&&o.temiz<25; // gürültüde durak ve cümle sonu ölçülemez, puanlanmaz
  if(gur);else if(Y&&Y.plan>=2){const n=Y.atla.length,k=Y.kisa.length,f=Y.faz.length,p=PUAN.dur(n,k,f,Y.plan);
    ek('dur','Duraklar',p,n+k===0&&!f?`${Y.plan} durağın hepsinde durdun.`:[n&&`Durman gereken ${Y.plan} yerin ${n} tanesinde durmadın`,k&&`${k} yerde nefes almadan geçtin`,f&&`${f} yerde gereksiz durdun`].filter(Boolean).join(', ')+'.',n||k?[`Şu yeri bul: ${al((Y.atla[0]??Y.kisa[0]))}. Ondan sonra dur, içinden “bir” de.`,'O cümleyi üç kez bu durakla söyle.','Yeniden kaydet. En çok bir durak kaçır.']:f?[`${al(Y.faz[0])} kelimesinden sonra durma, sonraki kelimeye bağla.`,'İki çizgi arasını tek nefeste söyle.','Yeniden kaydet.']:[],n||k||!f?'m7f':'m5a')}
  else if(v.plan>=2&&v.sus!=null){const e=Math.max(0,Math.round(v.plan*.75)-v.sus),f=Math.max(0,v.sus-Math.round(v.plan*1.35));ek('dur','Duraklar',PUAN.dur(e,0,f,v.plan),e?`Metinde ${v.plan} durak var, sen ${v.sus} kez durdun.`:f?`Metinde ${v.plan} durak var, sen ${v.sus} kez durdun; söz bölünüyor.`:'Durakların metne uyuyor.',e?['/ işaretinde dur, // işaretinde nefes al.','Metni bir kez yalnız duraklara bakarak oku.','Yeniden kaydet.']:f?['İki çizgi arasını tek nefeste söyle.','Yeniden kaydet.']:[],e||!f?'m7f':'m5a')}
  else if(tip==='konus'||tip==='serbest'){const u=v.uz??v.enUzun;if(u!=null)ek('dur','Duraklar',kis(u<=8?100:100-(u-8)*9,10,100),u<=8?'Cümlelerin arasında yeterince durdun.':`${vir(u)} saniye hiç durmadan konuştun. 8 saniyeyi geçme.`,['Cümle bitince sus ve bir nefes al.','Yeni cümleye nefesten sonra başla.','Uzun cümleyi ikiye böl.'],'m7f')}
  if(v.ton!=null){const n=Y?.vur.length||0,p=PUAN.ton(v.ton,n);ek('ton','Tonlama',p,v.ton<6.5?`Sesin ${vir(v.ton)} yarım ses gezindi, düz geliyor. Canlı konuşma en az 6,5.`:n?`Genel tonun canlı. Ama ${n} vurgulu kelimede sesin yükselmedi: ${Y.vur.slice(0,3).map(al).join(', ')}.`:'Sesin canlı, iniş çıkışları duyuluyor.',v.ton<6.5||n?[n?`${al(Y.vur[0])} kelimesini, karşındaki duymamış gibi bir basamak yüksek söyle.`:'Her cümlede bir kelime seç ve onu bir basamak yüksek söyle.','O kelimeden sonra sesini indir.','Yeniden kaydet, farkı dinle.']:[],'m6b')}
  const sn=Y?.dus.length?[Y.son.length,Y.dus.length]:v.ucN>1?[v.ucS,v.ucN]:null;
  if(sn&&!gur){const[n,t]=sn;ek('son','Cümle sonları',PUAN.son(n,t),n?`${t} cümle sonunun ${n} tanesinde son hece söndü${Y?.son.length?': '+Y.son.slice(0,3).map(al).join(', '):''}.`:'Son heceler sonuna kadar duyuluyor.',n?['Cümleye başlamadan nefes al.',`Son kelimeyi${Y?.son.length?' ('+al(Y.son[0])+')':''} ilk kelime kadar güçlü söyle.`,'Yeniden kaydet, son heceyi dinle.']:[],'m1d')}
  return L;
}
// önce düzeltilecek tek madde: en düşük puan, eşitlikte ağırlığı büyük olan
const once=L=>L.filter(x=>x.puan<85).sort((a,b)=>a.puan-b.puan||AGIR[b.id]-AGIR[a.id])[0]||null;
// kulakla denetlenecek kelimeler: uzun, h/ğ/şapkalı ya da ünsüz yığılmalı olanlar önce
const zorluk=w=>{const k=kucuk(w);return hece(w)+(/[âîû]/.test(k)?2:0)+(/ğ/.test(k)?1:0)+(/h/.test(k)?1.2:0)+(/[^aeıioöuüâîû’'.,;:!?]{3}/.test(k)?1.5:0)+(/r[^\p{L}]*$/u.test(k)?.4:0)};
// duyulan farkın kısa açıklaması; f: hesap.js fark() çıktısı
function harfNe(f){
  const o=[];for(let i=0;i<f.length;i++){const x=f[i];if(x.t==='dus'){let s=x.h;while(f[i+1]?.t==='dus'&&f[i+1].i===f[i].i+1)s+=f[++i].h;o.push(s.length>1?`“${s}” yutuldu`:`“${s}” duyulmadı`)}
    else o.push(x.t==='yer'?`“${x.h}”, “${x.y}” gibi çıktı`:x.t==='sira'?`“${x.h}” yer değiştirip “${x.y}” oldu`:`araya “${x.h}” girdi`)}
  return o.slice(0,2).join(', ');
}
// bozulan harf: çalışılacak egzersizi ve ipucunu seçer
const harfi=f=>{const F=f.filter(q=>q.t!=='ek'),x=F.find(q=>!/[aeıioöuüâîû]/.test(q.h))||F[0];return x?x.t==='sira'?x.h[0]:x.h:''};
const HEX=Object.fromEntries([
  ['h','m4j','h’yi yutma; küçük bir nefes duyulsun.'],['r','m4a','r’de dil ucu diş etine bir kez değsin.'],['ğ','m4e','ğ’yi patlatma; önündeki ünlüyü hafif uzat.'],
  ['s','m4b','s’de dudakların düz ve gergin, hava ince çıksın.'],['ş','m4b','ş’de dudaklarını öne uzat, hava geniş çıksın.'],['z','m4b','z’de boğazın titresin; titremezse s olur.'],['j','m4b','j’de dudakların önde, boğazın titresin.'],
  ['ç','m4c','ç’de dil ucu damağa bassın, kısa bir patlamayla ayrılsın.'],['c','m4c','c’de dil ucu damağa bassın, boğazın titresin.'],['p','m4c','p’de dudaklarını tam kapat, birden aç.'],['b','m4c','b’de dudaklarını tam kapat, boğazın titresin.'],
  ['t','m4c','t’de dil ucu üst dişlerinin arkasına vurup ayrılsın.'],['d','m4h','d’de dil ucu üst dişlerinin arkasına değsin, boğazın titresin.'],['l','m4h','l’de dil ucun üst dişlerinin arkasına dayansın.'],['n','m4h','n’de dil ucun üst damağa değsin, ses burnundan çıksın.'],
  ['m','m2b','m’de dudaklarını tam kapat, titreşimi duy.'],['k','m4g','k’de dilinin arkası damağa vurup ayrılsın.'],['g','m4g','g’de dilinin arkası damağa değsin, boğazın titresin.'],
  ['v','m4i','v’de üst dişlerin alt dudağına hafifçe değsin, boğazın titresin.'],['f','m4i','f’de üst dişlerin alt dudağına değsin, yalnız hava çıksın.'],['y','m4i','y’de dilinin ortası damağa yaklaşsın; ünlülerin arasında kaybolmasın.'],
  ['â','m4f','â’da dil öne gelir, ünlü biraz uzar.'],['a','m3a','a’da çeneni iyice indir.'],['e','m3b','e’de çeneni aç, dudağını yana germe.'],['ı','m3a','ı’da dilini geri çek, dudakların düz kalsın.'],['i','m3a','i’de gülümser gibi yap, dilin önde olsun.'],
  ['o','m3a','o’da dudaklarını yuvarla, çenen insin.'],['u','m3a','u’da dudaklarını iyice büzüp öne uzat.'],['ö','m3e','ö’de o der gibi dudağını yuvarla, dilini öne getir.'],['ü','m3e','ü’de u der gibi dudağını büz, dilini öne getir.']].map(([h,...a])=>[h,a]));
const harfEx=h=>HEX[{î:'i',û:'u'}[h]||h]||['m4i','Heceleri tek tek duyur, hiçbirini yutma.'];
// bir kelimedeki farka göre [egzersiz, ipucu]
function harfIp(f,w){
  if(w&&f.length===1&&f[0].t==='dus'&&f[0].h==='r'&&f[0].i===sade(w).length-1)return['m5f','Sondaki r’yi bırakma; dil ucu diş etine yaklaşsın, kısa bir hışırtıyla bitsin.'];
  if(f.filter(q=>q.t==='dus').length>1)return['m4i','Heceleri tek tek duyur, hiçbirini yutma.'];
  if(f.some(q=>q.t==='sira'))return['m5c','Harflerin sırasını koru: heceleri ayrı söyle, sonra birleştir.'];
  return harfi(f)?harfEx(harfi(f)):['m4i','Araya ses katma; harfleri doğrudan birbirine bağla.'];
}
// H: [{w, duy, f, k}] hatalı kelimeler, payı büyük olan önde; W: metindeki kelime sayısı
function harfMadde(H,W){
  const n=H.length,k=H.filter(h=>h.k).length,x=H[0],[ex,ip]=x?harfIp(x.f,x.w):['m4i',''];
  return{id:'harf',ad:'Harfler',puan:Math.round(PUAN.harf(k,n-k,W)),ne:n?`${n} kelimede harf hatası duydum: ${H.slice(0,3).map(h=>`“${temizK(h.w)}” yerine “${h.duy}”`).join(', ')}${n>3?' ve ötekiler':''}.`:'Harf hatası duymadım.',
    adim:n?[`Hece hece söyle: ${hecele(x.w)}. Sende ${harfNe(x.f)}.`,ip,'Kelimeyi üç kez, sonra cümlesini bir kez söyle.','Yeniden kaydet.']:[],ex};
}
const temizK=w=>w.replace(/^[^\p{L}]+|[^\p{L}]+$/gu,'');
/* Kelime sonundaki r ve h, ünlü bittikten sonra 2,5 kHz üstünde kısa bir hışırtı bırakır; yutulunca iz kalmaz.
   a: kelimenin başı, c: bakılacak son yer (saniye). -> true duyuldu, false duyulmadı, null karar yok (durulmamış ya da gürültülü) */
function sonIz(x,sr,a,c){
  const N=Math.round(sr*.02),H=N>>1,C=new Float64Array(N),S=new Float64Array(N),A=[],o0=Math.max(0,Math.round(a*sr)),son=Math.min(x.length,Math.round(c*sr));
  for(let i=0;i<N;i++){C[i]=Math.cos(2*Math.PI*i/N);S[i]=Math.sin(2*Math.PI*i/N)}
  const guc=(o,p,q,ad)=>{let t=0;for(let k=p;k<=q;k+=ad){let u=0,v=0;for(let i=0,j=0;i<N;i++){const z=x[o+i]*(.5-.5*C[i]);u+=z*C[j];v+=z*S[j];j+=k;if(j>=N)j-=N}t+=u*u+v*v}return 10*Math.log10(t+1e-12)};
  for(let o=o0;o+N<=son;o+=H)A.push(guc(o,2,20,1));if(A.length<20)return null;
  const t=Math.max(...A);let s=A.length-1;while(s>0&&A[s]<=t-18)s--;if(A.length-1-s<10)return null;
  const b=Math.max(0,s-6),U=[];for(let k=b;k<A.length;k++)U.push(guc(o0+k*H,50,Math.min(152,H-2),2));
  const g=[...U].sort((p,q)=>p-q)[Math.floor(U.length*.1)];if(g>t-46)return null;
  const ms=U.filter((u,i)=>u>t-45&&u>A[b+i]-8&&u>g+6).length*10;return ms>50?true:ms<=20?false:null;
}
if(typeof module!=='undefined'){const o=require('./olcum.js');globalThis.hece??=o.hece;globalThis.sade??=o.sade;globalThis.kucuk??=s=>s.toLocaleLowerCase('tr');module.exports={temizlik,yerler,duzey,esikBul,bosluk,uclar,PUAN,toplam,durum,hecele,ipucu,maddeler,once,zorluk,harfMadde,harfNe,harfi,harfEx,harfIp,sonIz}}
