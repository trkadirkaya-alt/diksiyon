// Eğitim içeriği. Metin işaretleri: "/" kısa durak, "//" nefes, *kelime* vurgu.
// id'ler kayıtlı ilerlemeye bağlıdır, değiştirme.
const UNLU={
 a:{w:118,h:78,dil:.25,ad:'Kalın, düz, geniş',ip:'Çeneni serbest bırak. Dilin alçakta ve geride dursun; dudaklarını germe.'},
 e:{w:134,h:50,dil:.6,ad:'İnce, düz, geniş',ip:'Dudak köşeleri hafifçe yana, dil ucu alt dişlerin arkasında.'},
 ı:{w:122,h:22,dil:.4,ad:'Kalın, düz, dar',ip:'Dişler birbirine yakın, dil geride. Dudak köşelerini yana çekersen ses i’ye kayar.'},
 i:{w:150,h:20,dil:.9,ad:'İnce, düz, dar',ip:'Dudaklar yana açılır, dil öne ve yukarı yükselir.'},
 o:{w:72,h:54,dil:.2,ad:'Kalın, yuvarlak, geniş',ip:'Dudaklarını öne topla, ağzının içini boş bırak.'},
 ö:{w:68,h:46,dil:.55,ad:'İnce, yuvarlak, geniş',ip:'Dudağın o’da, dilin e’de olsun.'},
 u:{w:46,h:24,dil:.3,ad:'Kalın, yuvarlak, dar',ip:'Dudaklarını iyice büz, dilini geride tut.'},
 ü:{w:42,h:19,dil:.8,ad:'İnce, yuvarlak, dar',ip:'Dudağın u’da, dilin i’de olsun.'}};

const OLCUM_METNI='Pijamalı hasta, / yağız şoföre / çabucak güvendi. // Sabah erkenden yola çıktılar; / deniz kıyısındaki dar yoldan / ağır ağır geçtiler. // Şoför, / aynadan bakıp sordu: / *Üşüyor* musunuz? // Hasta gülümsedi: / Hayır, / *tam tersine*; / yıllardır ilk kez / bu kadar *rahat* nefes alıyorum. // Köprünün üzerinden geçerken / rüzgâr hızlandı, / martılar çığlık çığlığa havalandı. // İkisi de / bir süre *hiç* konuşmadı. // Bazen en doğru söz, / doğru yerde *susmaktır*.';

const MOD=[
{id:'m0',ad:'Başlangıç ölçümü',hedef:'Nerede olduğunu gör. Hazırlanmadan, her zamanki gibi oku.',tek:['Kaydı sessiz bir odada, telefonu ya da mikrofonu ağzından bir karış uzakta tutarak al.','Metni bir kez içinden oku, sonra durmadan sesli oku. Takılırsan geri dönme.','Kaydı dinle ve seni en çok rahatsız eden tek şeyi not et. İlk haftalarda dikkatini ona ver.'],olcut:'Bir kayıt yeter. Aynı metni sekizinci haftanın sonunda yeniden okuyacaksın.',
 ex:[{id:'olc',ad:'Alfabenin bütün sesleri',tip:'oku',hiz:[100,135],metin:OLCUM_METNI,not:'İlk cümle Türk alfabesinin 29 harfini de içerir.'}]},
{id:'m1',ad:'Nefes ve duruş',hedef:'Cümlenin sonuna kadar yeten, omuzları kaldırmayan bir nefes.',tek:['Ayaklarını kalça genişliğinde aç, dizlerini kilitleme, omuzlarını bırak. Başının tepesinden yukarı çekiliyormuş gibi uza.','Burnundan al. Karnın ve alt kaburgaların yanlara açılsın. Ellerini alt kaburgalarına koyup denetle.','Havayı bir anda boşaltma. Kaburgaların, konuşurken yavaş yavaş insin.','Nefesi hava bitince değil, anlamın durduğu yerde tazele.'],olcut:'“S” sesini 15 saniye titretmeden tut; “Büyüyen cümle”nin son basamağını tek nefeste söyle.',
 ex:[{id:'m1a',ad:'Dört, iki, sekiz',tip:'nefes',faz:[4,2,8],tur:6,not:'Verirken ince bir “sss” çıkar. Hava akışı baştan sona aynı güçte kalsın.'},
 {id:'m1b',ad:'Hızlı al, uzun ver',tip:'nefes',faz:[2,1,12],tur:5,not:'Konuşmadaki gerçek nefes budur: kısa ve sessiz alış, uzun ve denetimli veriş.'},
 {id:'m1e',ad:'Üç dakikalık ısınma',tip:'isinma',not:'Her gün derse bununla başla. Hareketler gevşek ve ağrısız olsun; ağrı duyarsan atla.',
  adim:[['Çiğne','Ağzında kocaman bir lokma varmış gibi, dudakların kapalı, ağır ağır çiğne.',30,'_m','ö'],['Esne','Esner gibi yap: çene insin, boğazın açılsın, “haaa” diye bırak.',25,'a','ı'],['Öp ve gülümse','Dudaklarını öne topla, sonra iyice yana aç: “ü – i, ü – i”.',30,'ü','i'],['Dudak titret','Dudaklarını gevşetip “brrr” diye titret. Titreşim kesilmeden perdeni indir, kaldır.',30,'_m','u'],['Dişleri say','Dil ucunla önce üst, sonra alt dişlerini içeriden tek tek say.',30,'e','_ş'],['Dil at','“La-la-la, ta-da-ra, ta-da-ra” diye başla, giderek hızlan. Çenen kıpırdamasın.',35,'a','_n']]},
 {id:'m1f',ad:'Nefes merdiveni',tip:'nefes',faz:[6,0,8],art:2,tur:8,not:'Alış hep altı sayı. Veriş her turda iki sayı uzar: 8, 10, 12… 22. Zorlandığın basamakta dur, yarın oradan devam et.'},
 {id:'m1c',ad:'Kesintisiz “sss”',tip:'ses',hedef:15,not:'Rahat bir nefes al, kaydı başlat ve tek bir “sss” ver. Önce 15 saniyeyi, sonra 20 saniyeyi hedefle.'},
 {id:'m1d',ad:'Büyüyen cümle',tip:'oku',hiz:[85,130],metin:'Geldim. // Sabah geldim. // Sabah erkenden geldim. // Sabah erkenden, / yağmur başlamadan geldim. // Sabah erkenden, / yağmur başlamadan, / kimseyi uyandırmadan geldim. // Sabah erkenden, / yağmur başlamadan, / kimseyi uyandırmadan, / elimde sıcak ekmekle *geldim*.',not:'Her basamak tek nefes. “Geldim” son basamakta da ilk basamaktaki kadar güçlü duyulsun.'}]},
{id:'m2',ad:'Ses yeri ve rezonans',hedef:'Boğazı sıkmadan dolgun ve uzağa giden bir ses.',tek:['Dudakların kapalı, dişlerin aralık, rahat bir “mmm” çıkar. Titreşimi boğazında değil, dudaklarında ve burun kökünde ara.','Birini onaylarken çıkardığın “hı hı” doğal perdene yakındır. Konuşmaya oradan başla; otorite için sesini zorla kalınlaştırma.','Sesi yükseltmek için boğazını değil, nefes desteğini ve ağız açıklığını kullan.','Boğazını temizlemek yerine yutkun ya da su iç. Fısıldamak da yorgun sesi dinlendirmez.'],olcut:'“Mmm” 12 saniye boyunca dalgalanmadan sürsün; “Üç uzaklık”ta son cümle bağırmadan duyulsun.',
 ex:[{id:'m2e',ad:'Pipetle mırılda',tip:'isinma',not:'Ses terapisinde de kullanılan bir yöntemdir; boğazı zorlamadan sesi öne taşır. Pipetin yoksa dudaklarını “u” gibi büzüp dar bir aralıktan çalış.',
  adim:[['Sessiz üfle','İnce bir pipeti dudaklarının arasına al. Burnundan nefes al, pipetten sessizce ver.',25,'u','ü'],['Tek perde','Pipetin içine rahat bir “uuu” ver. Hava yalnız pipetten çıksın.',35,'u','u'],['Siren','Aynı sesi pesten tize, tizden pese kaydır. Sıkıştığın yerde zorlama.',35,'u','ü'],['Yalnız ezgi','Pipetin içine “Bugün hava çok güzel” cümlesinin yalnız ezgisini mırılda.',35,'u','ü'],['Pipetsiz','Pipeti bırak, aynı cümleyi sesli söyle. Ses daha rahat mı çıkıyor, dinle.',30,'a','ü']]},
 {id:'m2a',ad:'Uzun “mmm”',tip:'ses',hedef:12,not:'Dudaklarında gıdıklanma hissedene kadar sesi öne taşı. Yüksekliği sabit tut.'},
 {id:'m2b',ad:'Mırıltıdan söze',tip:'oku',hiz:[80,120],metin:'Mini mini bir mum, / mırıl mırıl yandı. // Masmavi limanda / minik motorlar mırıldandı. // Memnun musun? // *Memnunum*. // Minarenin gölgesi / meydana indi, / mahalle uyandı.',not:'Her m’de titreşimi bir an tut, sonra ünlüye aç.'},
 {id:'m2c',ad:'Üç uzaklık',tip:'oku',hiz:[60,120],metin:'Beni duyuyor musun? // Beni duyuyor musun? // Beni *duyuyor* musun?',not:'Sırayla yanındaki kişiye, odanın öbür ucuna ve salonun arka sırasına söyle. Bağırma; nefesi ve ağız açıklığını artır.'},
 {id:'m2d',ad:'Kuyu ve ışık',tip:'oku',hiz:[80,115],metin:'Kuyunun dibi / derin ve karanlıktı. // Aşağıdan / boğuk bir uğultu geliyordu. // Yukarıda ise / incecik bir ışık / *titriyordu*. // Çocuk başını kaldırdı, / ışığa baktı / ve gülümsedi.',not:'Kuyu bölümünde perdeni indir, ışık bölümünde yükselt. Geçiş duyulsun.'}]},
{id:'m3',ad:'Ünlüler',hedef:'Sekiz ünlüyü birbirine karıştırmadan, uzunları kısaltmadan söylemek.',tek:['Ünlüleri üç hareket belirler: çene (geniş, dar), dudak (düz, yuvarlak), dil (ince için önde, kalın için geride).','“E” her yerde aynı değildir. “Sen, gel, her, kendi” gibi l, m, n, r ile kapanan hecelerde daha açık; “gece, dede, yedi” gibi açık hecelerde daha kapalı söylenir.','Alıntı kelimelerdeki uzun ünlü yazıda çoğu kez görünmez: şair (şa:ir), tarih (ta:rih), memur (me:mur).','Bazı kelimeler ek alınca uzar: hayat, haya:tı; zaman, zama:nı; hukuk, huku:ku; cevap, ceva:bı.'],olcut:'Kaydını dinlerken ı ile i’yi, o ile u’yu, ö ile ü’yü her seferinde ayırt edebil.',
 ex:[{id:'m3a',ad:'Sekiz ünlü',tip:'oku',algi:false,hiz:[45,75],metin:'a / e / ı / i / o / ö / u / ü // ba be bı bi / bo bö bu bü // ka ke kı ki / ko kö ku kü // ra re rı ri / ro rö ru rü',not:'Ağız çizimini taklit et; abartılı söyle. Aynaya bakarak çalış.'},
 {id:'m3b',ad:'Açık ve kapalı e',tip:'oku',hiz:[85,125],metin:'Dede gece yedide geldi. // Sen kendin gel, / ben her zaman beklerim. // Ece’nin dediği / *erkenden* gerçekleşti. // Pencereden gelen serinlik / herkesi kendine getirdi.',not:'“Dede, gece” kapalı; “sen, ben, her, kendi” daha açık. “Ben” bir “ban”a dönüşmesin.'},
 {id:'m3c',ad:'Görünmeyen uzunlar',tip:'oku',hiz:[80,120],metin:'Şair, / tarihi cahilden değil / âlimden dinler. // Memur, / mavi zarfı / sakin bir sesle okudu. // Âşık, / *hâlâ* / aynı âdeti sürdürür.',not:'şa:ir, ta:rih, ca:hil, a:lim, me:mur, ma:vi, sa:kin, a:şık, ha:la:, a:det'},
 {id:'m3d',ad:'Ek alınca uzayanlar',tip:'oku',hiz:[80,120],metin:'Hayatı seven, / zamanı tanır. // Hukuku bilen, / cevabı arar. // Merakı olan, / *yolunu* bulur.',not:'haya:tı, zama:nı, huku:ku, ceva:bı, mera:kı'},
 {id:'m3f',ad:'Gençliğe Hitabe’den',tip:'oku',hiz:[70,110],metin:'Ey Türk *gençliği*! // Birinci vazifen, / Türk istiklâlini, / Türk Cumhuriyeti’ni, / ilelebet muhafaza / ve müdafaa etmektir. // Mevcudiyetinin ve istikbalinin / yegâne temeli *budur*. // Bu temel, / senin / en kıymetli *hazinendir*.',not:'vazi:fen, istikla:lini, muhafa:za, müda:faa, mevcu:diyetinin, istikba:linin, yega:ne, hazi:nendir. Gazi Mustafa Kemal Atatürk, 1927.'},
 {id:'m3e',ad:'Yuvarlak ünlüler',tip:'oku',hiz:[85,130],metin:'Üzüm üzüme baka baka kararır. // Göz gördü, / gönül sevdi. // Öküz öldü, / ortaklık bozuldu. // Güzün, / gölün üstünü / örtü gibi bir *buğu* bürüdü.',not:'Dudaklar her ö ve ü’de gerçekten öne gelsin.'}]},
{id:'m4',ad:'Ünsüzler',hedef:'Kelime sonlarını yutmayan, ıslıksız ve net bir boğumlanma.',tek:['R: dil ucu üst diş etine hafifçe çarpar. “Ta-da-ra” dizisini hızlandırarak bul. Kelime sonundaki r’yi düşürme: “bir, var, gelir”.','S, Z: dil ucu dişlerin arkasında kalır, aralarına girmez. Ş, J: dil biraz geri çekilir, dudaklar öne gelir.','H: nefes sesidir, duyulmalıdır: “sabah, daha, hepsi, Ahmet”.','Ğ: kalın ünlülerin yanında önceki sesi uzatır (dağ, da:); ince ünlülerin yanında y’ye yaklaşır (eğer, eyer).','İnce l ve ince k: “lale, rol, klasik, kâğıt, hikâye”. Dil öne gelir.','Tekerlemede önce doğruluk, sonra hız. Üç basamak: hece hece, konuşma hızında, sonra hızlı.'],olcut:'Her tekerlemeyi üst üste üç kez, hatasız söyle. Hata yaparsan hızı on kelime düşür.',
 ex:[{id:'m4a',ad:'R: kırk küp',tip:'oku',hiz:[90,150],metin:'Kırk küp, / kırkının da kulpu kırık küp. // Dört deryanın deresini / dört dergâhın derbendine devrederlerse, / dört deryadan dört dert, / dört dergâhtan dört dev çıkar.',not:'Önce 80 kelimeyle başla. R’ler tek vuruş olsun, uzatma.'},
 {id:'m4b',ad:'S, Ş, Z: köşe ve ördek',tip:'oku',hiz:[90,150],metin:'Şu köşe yaz köşesi, / şu köşe kış köşesi, / ortada su şişesi. // Sizin damda var / beş boz başlı beş boz ördek, / bizim damda var / beş boz başlı beş boz ördek.',not:'S’de dudaklar düz, ş’de önde. Geçişi dudağında hisset.'},
 {id:'m4c',ad:'Ç, P, T: çatal sapan',tip:'oku',hiz:[90,150],metin:'Çatalca’da / başı çıbanlı topal çoban / çatal sapan yapar satar. // Bu yoğurdu sarımsaklasak da mı saklasak, / sarımsaklamasak da mı saklasak?',not:'P ve t’de hava patlaması kısa olsun; mikrofona vurmasın.'},
 {id:'m4g',ad:'K, R, T: dal ile kartal',tip:'oku',hiz:[90,150],metin:'Şu karşıda bir dal, / dalda bir kartal. // Dal sarkar, / kartal kalkar; / kartal kalkar, / dal sarkar. // Dal kalkar, / kartal sarkar, / kantar tartar.',not:'“Sarkar” ile “kalkar” karışınca dur; yavaşlat, r ile l’yi ayır.'},
 {id:'m4h',ad:'L, D, N: ala dana',tip:'oku',hiz:[85,145],metin:'El âlem ala dana aldı, / ala danalandı da / biz bir ala dana alıp / ala danalanamadık.',not:'Dil ucu hep aynı noktaya döner. Çeneni değil dilini çalıştır.'},
 {id:'m4i',ad:'Kalemle ve kalemsiz',tip:'oku',hiz:[90,150],metin:'Bir berber, / bir berbere, / bre berber, / gel beraber / bir berber dükkânı açalım, demiş.',not:'Kalemi ön dişlerinin arasında ısırmadan tut ve metni iki kez söyle. Sonra kalemi çıkar, kaydı o zaman al. Çenen ağrırsa bırak.'},
 {id:'m4j',ad:'H: kısa kelimeler',tip:'oku',son:'h',kul:['Hemen/Emen','Ahmet/Amet','Kahve/Kave','Mahkeme/Makeme','Sabah/Saba','Silah/Sila','Tercih/Terci'],hiz:[45,95],metin:'Hava. // Hemen. // Daha. // Sahil. // Kahve. // Ahmet. // Mahkeme. // Sabahı, / sabah. // Silahı, / silah. // Tercihi, / tercih. // *Sabah*, / sahilde / kahve içtik.',not:'H, cama hohlar gibi kısa bir nefestir. Önce “sabahı” de; sonra ı’yı bırak, nefesi bırakma: “sabah”.'},
 {id:'m4d',ad:'H: yutulan ses',tip:'oku',hiz:[90,130],metin:'Ahmet’le Mehmet, / sabah / daha hastaneye varmadan / haberi aldı. // *Hepsi* hemen hazırlandı. // Mahalle halkı / sahilde / ihtiyar kahveciyi bekledi.',not:'“Amet, sabaa, astane” duyuyorsan h’leri abartarak yeniden söyle.'},
 {id:'m4e',ad:'Yumuşak g',tip:'oku',hiz:[85,125],metin:'Dağın eteğinde / yağmur dindi. // Öğretmen, / eğri ağacın altında / sağ elini kaldırdı. // Değer verdiğin söz, / eğer *doğruysa*, / ağırdır.',not:'da:ın, ya:mur, ö:retmen, a:acın, sa:; ama eyri, deyer, eyer'},
 {id:'m4f',ad:'İnce l, ince k',tip:'oku',hiz:[85,125],metin:'Lale, / kâğıda hikâyesini yazdı. // Dükkânın önündeki lamba / hâlâ yanıyor. // Kâtip, / plajda / *klasik* bir plak dinledi.',not:'“Kâ”da dil öne gelir; a’yı e’ye çevirme.'}]},
{id:'m5',ad:'Ulama ve doğal söyleyiş',hedef:'Heceleri tek tek okumadan, yutmadan, bağlayarak konuşmak.',tek:['Ulama: ünsüzle biten kelime, ünlüyle başlayan kelimeye bağlanır. “Son olarak” so-no-la-rak diye akar. Durak varsa ulama yapılmaz.','Y sesi önceki geniş ünlüyü daraltır: “başlayan” başlıyan, “bekleyen” bekliyen. Yazım değişmez.','“‑acağım” konuşmada kısalır: “geleceğim” gelice:m. Resmî okumada heceleri biraz daha açık duyur; “gelcem” ise yutmadır.','N, b’nin önünde m’ye yaklaşır: “İstanbul” İstambul, “onbaşı” ombaşı.','Günlük konuşmada “geliyo, bi” yaygındır. Yayında ve resmî konuşmada r duyulur: “geliyor, bir”.'],olcut:'“Ulama” metnini, duraklar dışında sesin hiç kesilmeden oku.',
 ex:[{id:'m5a',ad:'Ulama',tip:'oku',hiz:[95,135],metin:'Son olarak / akşam üzeri / bir arada olalım. // Topal at, / uzun otlar arasında / ağır ağır otladı. // Kitap okumak, / insanın *ufkunu* açar.',not:'so-no-la-rak, ak-şa-mü-ze-ri, bi-ra-ra-da, to-pa-lat, u-zu-not-la-ra-ra-sın-da'},
 {id:'m5b',ad:'Daralan ünlüler',tip:'oku',hiz:[95,140],metin:'İşe başlayan çok, / sonunu bekleyen azdır. // Gelmeyecek diyenler / yanılacak. // Yarın arayacağım, / *sonra* anlayacağız.',not:'başlıyan, bekliyen, gelmiyecek, arıyıca:m, anlıyıca:z'},
 {id:'m5c',ad:'Sık yanlışlar bir arada',tip:'oku',hiz:[90,130],metin:'Herkes / laboratuvarda yalnız kaldı. // Orijinal kılavuz / *yanlış* yerdeydi. // Müteahhit, / entelektüel bir sürprizle / inisiyatif aldı. // Şoför, / egzozu / kirpiğini kırpmadan inceledi.',not:'Her kelimeyi önce Söyleyiş bölümünden denetle.'},
 {id:'m5d',ad:'N ile b buluşunca',tip:'oku',hiz:[90,135],metin:'On bin onbaşı, / İstanbul’da / binbaşıyı bekledi. // Son bahçede / *bin bir* çiçek açtı.',not:'om bin, ombaşı, İstambul, bimbaşı, som bahçe, bim bir'},
 {id:'m5f',ad:'‑yor: sondaki r',tip:'oku',son:'r',kul:['Geliyor/Geliyo','Biliyor/Biliyo','Gidiyor/Gidiyo','Veriyor/Veriyo','Bekliyor/Bekliyo','İstiyor/İstiyo','Açılıyor/Açılıyo','Değişmiyor/Değişmiyo'],hiz:[50,105],metin:'Geliyor ama, / geliyor. // Biliyor ama, / biliyor. // Veriyor ama, / veriyor. // Gidiyor. // İstiyor. // Bekliyor. // Değişmiyor. // Geliyor mu? / Geliyor. // Kar *yağıyor*, / yollar kapanıyor.',not:'Sondaki r titremez; dil ucu diş etine yaklaşır, kısa bir hışırtıyla biter. “Geliyor ama” deyince r kendiliğinden çıkar; sonra “ama”yı bırak, r kalsın.'},
 {id:'m5e',ad:'Spiker dili: düşmeyen sesler',tip:'oku',hiz:[110,145],metin:'Cumhurbaşkanlığı Senfoni Orkestrası, / bu akşam bir konser veriyor. // Salonun kapıları / yedide *açılıyor*. // Dinleyicilerin tercihi / bu yıl da değişmiyor; / biletler bir günde tükeniyor. // Konseri / radyomuz / *canlı* yayımlıyor.',not:'“Veriyo, bi, cumbaşkanı, terci” duyuyorsan r ve h’leri geri getir. Kurgu metin.'}]},
{id:'m6',ad:'Vurgu ve tonlama',hedef:'Dinleyene neyin önemli olduğunu sesinle göstermek.',tek:['Kelime vurgusu çoğunlukla son hecededir. Yer adlarında öne kayar: ANkara, isTANbul, anTALya. “‑istan” ile bitenlerde sonda kalır: özbekisTAN.','Olumsuzluk eki vurguyu kendinden önceki heceye atar: YAPma (emir), yapMA (yapay).','Cümlede en önemli bilgi yükleme yaklaşır ve vurguyu alır. Her cümlede bir vurgu yeter; hepsini vurgulamak hiçbirini vurgulamamaktır.','“Mi”li soruda ton, “mi”den önceki hecede yükselir. “Ne, kim, nerede” sorularında vurgu soru kelimesindedir.','Vurguyu yalnız yükseklikle yapma: perdeyi değiştir, heceyi uzat ya da öncesinde sus.'],olcut:'“Tek cümle, dört anlam” kaydını birine dinlet; hangi kelimeyi vurguladığını her seferinde bilsin.',
 ex:[{id:'m6a',ad:'Yapma çiçek',tip:'oku',hiz:[70,120],metin:'Vazoya *yapma* çiçek koyma. // *Yapma*, / vazoya çiçek koyma.',not:'İlkinde yapay çiçekten söz ediyorsun: yapMA. İkincisinde “dur” diyorsun: YAPma.'},
 {id:'m6b',ad:'Tek cümle, dört anlam',tip:'oku',hiz:[90,130],metin:'Kim mi? / *Ayşe* dün okula arabayla gitti. // Ne zaman mı? / Ayşe *dün* okula arabayla gitti. // Nereye mi? / Ayşe dün *okula* arabayla gitti. // Neyle mi? / Ayşe dün okula *arabayla* gitti.',not:'Önce soruyu kendine sor, sonra yalnız yanıt olan kelimeyi öne çıkar. Vurgudan sonrası alçalsın.'},
 {id:'m6c',ad:'Soru ezgisi',tip:'oku',hiz:[80,130],metin:'*Geliyor* musun? // *Ne zaman* geliyorsun? // Geliyorsun, / *değil* mi? // Demek geliyorsun!',not:'Dört cümlenin ezgisi birbirinden farklı. Üst üste dinleyince ayrılmalı.'},
 {id:'m6d',ad:'Bir cümle, dört duygu',tip:'oku',hiz:[70,140],metin:'Bunu *sen* mi yaptın? // Bunu *sen* mi yaptın? // Bunu *sen* mi yaptın? // Bunu *sen* mi yaptın?',not:'Sırayla hayranlık, öfke, şüphe ve hayal kırıklığı. Kelimeler aynı, ezgi farklı.'},
 {id:'m6f',ad:'Bir “evet”, beş anlam',tip:'oku',hiz:[40,110],metin:'Evet, / hazırım. // Evet? / Kim arıyor? // Evet! / Sonunda oldu! // Evet… / ama emin değilim. // Evet evet, / biliyorum.',not:'Sırayla kararlı, meraklı, sevinçli, çekingen ve sabırsız. Önce yalnız “evet”leri söyle; cümleyi duymayan biri de anlamı bilsin.'},
 {id:'m6g',ad:'Bir “şimdi”, dört anlam',tip:'oku',hiz:[50,115],metin:'Şimdi! / Hemen gel. // Şimdi, / gelelim asıl konuya. // Şimdi… / diyelim ki haklısın. // Şimdi… / ne desem bilmem ki.',not:'Sırayla buyuran, konuyu açan, varsayan ve kararsız. İlk kelimede anlam belli olsun.'},
 {id:'m6e',ad:'Yunus Emre',tip:'oku',hiz:[70,110],metin:'İlim ilim bilmektir, / ilim *kendin* bilmektir. // Sen kendini bilmezsin, / ya *nice* okumaktır.',not:'Şiirde uyağı değil, anlamı vurgula. Her dizenin sonunu aynı ezgiyle indirme.'}]},
{id:'m7',ad:'Durak, hız ve akıcılık',hedef:'“Iıı” yerine sessizlik; acele yerine denetim.',tek:['Durak anlam birimlerinin arasına konur. Kısa durak düşünceyi böler, uzun durak düşünceyi bitirir.','Önemli sözden önce sus: merak uyandırır. Sonra sus: yerleşmesini sağlar.','Hız sabit kalmasın. Bilineni hızlı, yeniyi yavaş söyle.','Dolgu sesi geldiğini hissedince ağzını kapat ve nefes al. Dinleyen bir saniyelik sessizliği düşünme olarak duyar.','Üç boy durak vardır. Kısa: seslenişten, uzun özneden, sıralı sözlerden sonra; nefes alınmaz. Orta: cümle sonunda, soru ile yanıt arasında; nefes alınır. Uzun: bölüm arasında ve en önemli sözden önce.'],olcut:'Bir dakikalık serbest konuşmada en çok iki dolgu kelimesi.',
 ex:[{id:'m7a',ad:'Durak anlamı kurar',tip:'oku',hiz:[60,115],metin:'Oku, / baban gibi eşek olma. // Oku baban gibi, / *eşek olma*.',not:'Aynı kelimeler, iki zıt anlam. Farkı yalnız durak yaratır.'},
 {id:'m7f',ad:'Üç boy durak',tip:'oku',hiz:[80,115],metin:'Sevgili dinleyenler, / bu akşam size / küçük bir kasabayı anlatacağım. // Bana gelince, / ben orada / yalnız bir gece kaldım. // O geceden aklımda / üç şey var: // deniz kokusu, / uzak bir düdük / ve… // *sessizlik*.',not:'Tek çizgide nefes alma, yalnız dur. Çift çizgide nefes al. Son kelimeden önce içinden ikiye kadar say.'},
 {id:'m7b',ad:'Sunum hızı',tip:'oku',hiz:[100,125],metin:'Bir fikri anlatmak, / onu bilmekten zordur. // Çünkü bilen kişi / nereden başladığını *unutur*. // Dinleyen ise / yolun en başındadır. // Bu yüzden / önce resmi göster, / sonra ayrıntıya in. // Her yeni bilgiden sonra / bir an *bekle*. // O bekleyiş, / dinleyenin sana yetiştiği andır.',not:'Tempo kılavuzunu 110’a ayarla, önce onunla birlikte oku.'},
 {id:'m7c',ad:'Haber hızı',tip:'oku',hiz:[125,155],metin:'İyi akşamlar. // Yurdun batısında kuvvetli yağış bekleniyor. // Meteoroloji yetkilileri, / özellikle kıyı kesimlerinde / *ani su baskınlarına* karşı / dikkatli olunmasını istedi. // Yağışın / yarın öğleden sonra etkisini yitirmesi öngörülüyor. // Vapur seferlerinde aksama yaşanabilir.',not:'Kurgu metin. Hızlanırken ünlüleri kısalt, ünsüzleri düşürme.'},
 {id:'m7d',ad:'Dolgusuz bir dakika',tip:'serbest',hiz:[100,140],not:'Konuya bak, on saniye düşün, bir dakika konuş. “Iıı, şey, yani, hani, işte” yerine sus.'},
 {id:'m7g',ad:'Masal tekerlemesi',tip:'oku',hiz:[100,160],metin:'Evvel zaman içinde, / kalbur saman içinde; / develer tellal iken, / pireler berber iken; / ben anamın beşiğini / tıngır mıngır sallar iken… // Az gittim, / uz gittim; / dere tepe / düz gittim. // Çayır çimen geçerek, / soğuk sular içerek / altı ay bir güz gittim. // Bir de dönüp baktım ki / bir arpa boyu / yol *gitmişim*!',not:'Geleneksel masal girişi. Ritmi koru, her uyakta biraz daha canlan, son sözden önce sus.'},
 {id:'m7e',ad:'Merdiven, Ahmet Haşim',tip:'oku',hiz:[60,95],metin:'Ağır ağır çıkacaksın bu merdivenlerden, / eteklerinde güneş rengi bir yığın yaprak, / ve bir zaman bakacaksın semâya *ağlayarak*. // Sular sarardı, / yüzün perde perde solmakta, / kızıl havâları seyret ki / *akşam* olmakta.',not:'Yavaş olmak uzatmak değildir. Durakları büyüt, heceleri diri tut.'}]},
{id:'m8',ad:'Sahne, kamera, mikrofon',hedef:'Tekniği unutup anlatmaya geçmek.',tek:['Tek kişiye konuş. Kamerada merceği, salonda bir yüzü seç; cümle bitince başka bir yüze geç.','Metni kelime kelime değil, düşünce düşünce ezberle. İlk ve son cümleyi eksiksiz bil.','Mikrofona bir karış uzaktan ve hafif yandan konuş; p ve b patlamaları azalır.','Haberde mesafeli, belgeselde merak dolu, reklamda gülümseyen bir ses kullan. Gülümseme gerçekten duyulur.','Heyecanda ilk bozulan şey nefestir. İlk cümleden önce bir kez uzun ver.','Yerine varınca hemen başlama: yerleş, salona bak, nefes al. Bitince de hemen toplanma; son cümleden sonra iki saniye kal.','Ellerini cebine sokma, kollarını kavuşturma. Hareket, sözün anlatmadığını tamamlıyorsa kalsın.'],olcut:'Bitirme ölçümünü başlangıç kaydınla karşılaştır.',
 ex:[{id:'m8e',ad:'Sahneye beş dakika kala',tip:'isinma',not:'Her sunumdan, çekimden ya da toplantıdan hemen önce yap.',
  adim:[['Yerleş','İki ayağın yere eşit bassın. Omuzlarını kulaklarına çek, bir an tut, bırak.',30,'_m','_m'],['Uzun ver','Dört sayıda al, sekiz sayıda “sss” ile ver. Nabzın yavaşlasın.',60,'_m','_s'],['Dudak ve dil','“Brrr” ile titret, sonra “ta-da-ra, ta-da-ra” de.',45,'_m','a'],['Sesini bul','“Mmm” ile başla, “mmmerhaba”ya aç. Üç kez.',40,'_m','a'],['İlk ve son cümle','İlk cümleni ve son cümleni ezberden, ağır ağır söyle.',70,'e','o'],['Gülümse ve bak','Salonda üç yüz seç: solda, ortada, sağda. Gülümse, nefes al, başla.',55,'i','e']]},
 {id:'m8a',ad:'Sunum açılışı',tip:'oku',hiz:[100,130],metin:'Günaydın. // Size bugün / bir ürün değil, / bir *alışkanlık* anlatacağım. // Her sabah / aynı kapıdan giriyor, / aynı masaya oturuyoruz. // Peki, / en son ne zaman / *gerçekten* dinledik? // Birazdan üç şey göreceğiz: / neyi kaçırdığımızı, / neden kaçırdığımızı / ve yarın sabah / neyi *değiştirebileceğimizi*.',not:'Sorudan sonra gerçekten bekle. Üçlü sıralamada ton basamak basamak yükselsin.'},
 {id:'m8b',ad:'Belgesel seslendirme',tip:'oku',hiz:[75,110],metin:'Gün, / bozkırda sessizce başlar. // Önce rüzgâr uyanır; / sonra otlar, / sonra kuşlar. // Yaşlı bir leylek, / yuvasının kenarında / *kıpırdamadan* bekler. // Acelesi yoktur. // Çünkü burada zamanı / saatler değil, / *mevsimler* gösterir.',not:'Görüntüye yer bırak. Ses alçak, merak yüksek.'},
 {id:'m8c',ad:'Reklam',tip:'oku',hiz:[90,140],metin:'Sabahın ilk kokusu. // Sıcacık, / çıtır çıtır, / *taptaze*. // Mahallenin fırını / bugün de *senin için* erken kalktı. // Haydi, / kahvaltı hazır!',not:'Kurgu metin. Gülümseyerek oku; her sıfata ayrı bir tat ver.'},
 {id:'m8d',ad:'Bitirme ölçümü',tip:'oku',hiz:[100,135],metin:OLCUM_METNI,not:'Başlangıçtaki metnin aynısı. Bu kez duraklara, vurgulara ve cümle sonlarına sahip çık.'}]}];

const KONU=['Çocukluğundan bir koku','Bir kararı değiştiren tek cümle','Hiç bilmeyen birine çay demlemeyi anlat','Yaşadığın sokağın sabahı','Son okuduğun ya da izlediğin şeyin en iyi sahnesi','İşini on yaşındaki bir çocuğa anlat','Katılmadığın bir düşünceyi savun','Bir yanlış anlaşılma hikâyesi','Bugün öğrendiğin küçük bir şey','Bir yabancıya şehrini üç yerle tanıt'];
const DOLGU=['ııı','ıı','ı','eee','ee','şey','yani','hani','işte','aslında','falan','mesela'];

// [doğru biçim, söyleyiş, yaygın yanlış, not, tür]
const SOZ=[
['herkes','','herkez','','Yaygın yanlış'],['yalnız','','yanlız','“Yalın” ile akraba.','Yaygın yanlış'],['yanlış','','yalnış','“Yanılmak” ile akraba.','Yaygın yanlış'],['sürpriz','','süpriz','','Yaygın yanlış'],['şoför','','şöför','','Yaygın yanlış'],['orijinal','','orjinal','','Yaygın yanlış'],['laboratuvar','','labaratuar','','Yaygın yanlış'],['kılavuz','','klavuz','','Yaygın yanlış'],['egzoz','','eksoz, egzos','','Yaygın yanlış'],['entelektüel','','entellektüel','Tek l.','Yaygın yanlış'],['inisiyatif','','insiyatif','','Yaygın yanlış'],['müteahhit','','mütahit','','Yaygın yanlış'],['kirpik','','kiprik','','Yaygın yanlış'],['kibrit','','kirbit','','Yaygın yanlış'],['tıraş','','traş','','Yaygın yanlış'],['makine','','makina','','Yaygın yanlış'],['pantolon','','pantalon','','Yaygın yanlış'],['aferin','','aferim','','Yaygın yanlış'],['çikolata','','çukulata','','Yaygın yanlış'],['restoran','','restorant','','Yaygın yanlış'],['şarj','','şarz','','Yaygın yanlış'],['meyve','','meyva','','Yaygın yanlış'],['çünkü','','çünki','','Yaygın yanlış'],['fasulye','','fasülye','','Yaygın yanlış'],['veteriner','','veterniner','','Yaygın yanlış'],['program','','proğram','','Yaygın yanlış'],['tedbir','','tetbir','','Yaygın yanlış'],['takdir','','taktir','“Taktir” ise damıtma demektir.','Yaygın yanlış'],['sarımsak','','sarmısak','','Yaygın yanlış'],['doküman','','döküman','','Yaygın yanlış'],['parlamento','','parlemento','','Yaygın yanlış'],['dinozor','','dinazor','','Yaygın yanlış'],['erozyon','','erezyon','','Yaygın yanlış'],['ıstırap','','ızdırap','','Yaygın yanlış'],['salep','','sahlep','','Yaygın yanlış'],['yarın','','ya:rın','İlk a kısa.','Yaygın yanlış'],['egemenlik','','eğemenlik','','Yaygın yanlış'],
['hala / hâlâ','hala / ha:la:','','İlki babanın kız kardeşi, ikincisi “henüz”.','Uzun ünlü'],['adet / âdet','adet / a:det','','İlki sayı, ikincisi gelenek.','Uzun ünlü'],['alem / âlem','alem / a:lem','','İlki bayrak ya da minare tepeliği, ikincisi dünya.','Uzun ünlü'],['yar / yâr','yar / ya:r','','İlki uçurum, ikincisi sevgili.','Uzun ünlü'],['katil','katil / ka:til','','Kısa a ile öldürme eylemi, uzun a ile öldüren kişi.','Uzun ünlü'],['hâkim / hakîm','ha:kim / haki:m','','İlki yargıç, ikincisi bilge.','Uzun ünlü'],['mütevazı','müteva:zı','','Alçak gönüllü. “Mütevazi” ise paralel demektir.','Uzun ünlü'],['şair','şa:ir','','','Uzun ünlü'],['tarih','ta:rih','','','Uzun ünlü'],['cahil','ca:hil','','','Uzun ünlü'],['memur','me:mur','','','Uzun ünlü'],['tesir','te:sir','','','Uzun ünlü'],['sakin','sa:kin','','','Uzun ünlü'],['hayat, hayatı','hayat, haya:tı','','Ünlüyle başlayan ek gelince uzar.','Uzun ünlü'],['zaman, zamanı','zaman, zama:nı','','','Uzun ünlü'],['hukuk, hukuku','hukuk, huku:ku','','','Uzun ünlü'],['cevap, cevabı','cevap, ceva:bı','','','Uzun ünlü'],
['kar / kâr','','','İlki yağan kar. İkincisinde k ince, dil önde.','İnce ses'],['kâğıt','kâ:t','kağıt (kalın k)','','İnce ses'],['hikâye','hikâ:ye','','','İnce ses'],['dükkân','dükkâ:n','','','İnce ses'],['mahkûm','mahkû:m','','','İnce ses'],['rol, gol, alkol','','','Sondaki l ince: rolü, golü, alkolü.','İnce ses'],['lale','lâ:le','','','İnce ses'],
['Bebek / bebek','BEbek / beBEK','','İlki semt, ikincisi çocuk.','Vurgu'],['Ordu / ordu','ORdu / orDU','','İlki şehir, ikincisi askerî birlik.','Vurgu'],['Mısır / mısır','MIsır / mıSIR','','İlki ülke, ikincisi tahıl.','Vurgu'],['Aydın / aydın','AYdın / ayDIN','','İlki şehir, ikincisi okumuş kişi.','Vurgu'],['İstanbul','isTANbul','','Konuşmada “istambul” duyulur.','Vurgu'],['Ankara','ANkara','anKAra','','Vurgu'],['kazma','KAZma / kazMA','','İlki “kazı yapma” buyruğu, ikincisi alet.','Vurgu'],['çizme','ÇİZme / çizME','','İlki buyruk, ikincisi ayakkabı.','Vurgu'],['Antalya','anTALya','','','Vurgu'],['Özbekistan','özbekisTAN','','“‑istan” ile bitenlerde vurgu sonda.','Vurgu'],['yapma','YAPma / yapMA','','İlki emir, ikincisi yapay.','Vurgu'],['Türkçe','TÜRKçe','türkÇE','“‑ca, ‑ce” eki vurgu almaz.','Vurgu'],
['ağabey','a:bi','','','Konuşma dili'],['değil','deyil, di:l','','','Konuşma dili'],['eğer','eyer','','','Konuşma dili'],['geleceğim','gelice:m','gelcem','','Konuşma dili'],['yapacağız','yapıca:z','yapcaz','','Konuşma dili'],['başlayan','başlıyan','','Yazımı değişmez.','Konuşma dili'],['onbaşı','ombaşı','','','Konuşma dili'],['bir şey','bi şey','bişi','Hızlı konuşmada r düşer; yayında ve resmî okumada duyur.','Konuşma dili'],['geliyor','','geliyo','Yayında ve resmî konuşmada sondaki r duyulur.','Konuşma dili'],['cumhurbaşkanı','','cumbaşkanı','Hızlanınca “hur” hecesi yutulur.','Konuşma dili'],['tercih','','terci','Sondaki h nefes olarak duyulur.','Konuşma dili']];

// Sözlükte sesle dinlenen örnek cümleler: anahtar SOZ'daki ilk alan.
const ORN={'herkes':'Herkes geldi.','yalnız':'Bu akşam yalnız kaldım.','yanlış':'Yanlış numara.','sürpriz':'Sana bir sürprizim var.','şoför':'Şoför kapıyı açtı.','orijinal':'Bu tablo orijinal mi?','laboratuvar':'Sonuçlar laboratuvarda.','kılavuz':'Kılavuzu dikkatle oku.','egzoz':'Egzoz sesi kesildi.','entelektüel':'Entelektüel bir sohbetti.','inisiyatif':'Bu kez inisiyatif aldı.','müteahhit':'Müteahhit işi bitirdi.','kirpik':'Uzun kirpikleri vardı.','tıraş':'Sabah tıraş oldu.','makine':'Makine yeniden çalıştı.','aferin':'Aferin sana!','şarj':'Telefonun şarjı bitti.',
'hala / hâlâ':'Halam hâlâ gelmedi.','adet / âdet':'Bu, eski bir âdet. İki adet aldım.','alem / âlem':'Bambaşka bir âlem burası.','hâkim / hakîm':'Mahkemede hâkim kararını açıkladı.','mütevazı':'Çok mütevazı bir insandı.','şair':'Genç bir şair.','tarih':'Tarih dersi başladı.','cahil':'Cahil cesareti derler.','memur':'Memur, kapıyı kapattı.','tesir':'Sözleri tesir etti.','sakin':'Sakin ol.','hayat, hayatı':'Hayat güzel. Hayatı seviyorum.','zaman, zamanı':'Zaman geçiyor. Zamanı geldi.','hukuk, hukuku':'Hukuk okudu. Hukuku iyi bilir.','cevap, cevabı':'Cevap ver. Cevabı biliyorum.',
'kar / kâr':'Dün kar yağdı. Bu yıl kâr ettik.','kâğıt':'Bir kâğıt uzattı.','hikâye':'Güzel bir hikâye anlattı.','dükkân':'Dükkân henüz açılmadı.','mahkûm':'Mahkûm serbest bırakıldı.','rol, gol, alkol':'Bu rolü çok sevdi. Golü o attı.','lale':'Bahçede sarı bir lale açtı.',
'Bebek / bebek':'Boğaz’da, Bebek’te oturuyor. Bebek uyudu.','Ordu / ordu':'Tatilde Ordu’ya gittik.','Mısır / mısır':'Mısır’da haşlanmış mısır yedik.','İstanbul':'İstanbul bugün yağmurlu.','Ankara':'Ankara’dan yeni geldim.','Antalya':'Antalya çok sıcaktı.','yapma':'Yapma! Vazoda yapma çiçek var.','Türkçe':'Güzel Türkçe konuşuyor.',
'ağabey':'Ağabeyim aradı.','değil':'Mesele bu değil.','eğer':'Eğer istersen gelirim.','geleceğim':'Yarın geleceğim.','yapacağız':'Bunu birlikte yapacağız.','başlayan':'Yeni başlayan dizi.','bir şey':'Sana bir şey söyleyeceğim.','geliyor':'Tren şimdi geliyor.','cumhurbaşkanı':'Cumhurbaşkanı konuştu.','tercih':'Bu benim tercihim. Hangisini tercih edersin?','program':'Program saat sekizde.','tedbir':'Tedbir almalıyız.','takdir':'Seni takdir ediyorum.','doküman':'Bu doküman çok önemli.','sarımsak':'İki diş sarımsak yeter.','ıstırap':'Büyük bir ıstırap çekti.','yarın':'Yarın görüşürüz.','kibrit':'Kibriti söndür.','pantolon':'Yeni bir pantolon aldım.','çikolata':'Çikolata sever misin?','restoran':'Bu restoran çok güzel.','meyve':'Her gün meyve yerim.','çünkü':'Dün gelemedim, çünkü hastaydım.','fasulye':'Akşama kuru fasulye var.','veteriner':'Kediyi veterinere götürdük.','parlamento':'Parlamento yarın toplanıyor.','dinozor':'Dinozor iskeletini gördük.','erozyon':'Erozyon toprağı götürüyor.','salep':'Sıcak bir salep içtik.','egemenlik':'Egemenlik kayıtsız şartsız milletindir.','yar / yâr':'Yar kenarında durdu. Yâr yolunu gözledi.','katil':'Katil yakalandı.','Aydın / aydın':'Aydın’da oturuyor. O, gerçek bir aydın.','kazma':'Sakın orayı kazma! Bahçede bir kazma buldum.','çizme':'Sakın duvarı çizme! Dolapta bir çizme buldum.','Özbekistan':'Özbekistan’a gideceğiz.','onbaşı':'Onbaşı selam verdi.'};

// Konuş ekranının sesleri: ses/c-<anahtar><sıra>.mp3. so soru, ac açılış, ka kapanış; ötekiler ölçüme göre verilen karşılıklar.
const SOHBET={
 "ac": [
  "Merhaba, hoş geldin. Ben soracağım, sen anlatacaksın. Acele etme. Hazırsan başlayalım.",
  "Yeniden merhaba. Bugün de biraz konuşalım."
 ],
 "so": [
  "Bugün günün nasıl geçti? Bana baştan sona anlat.",
  "En sevdiğin yemeği, hiç bilmeyen birine tarif eder misin?",
  "Çocukluğundan aklında kalan bir günü anlat.",
  "Oturduğun sokağı bana gezdir. Neler görüyorsun?",
  "Seni son zamanlarda en çok ne güldürdü?",
  "Yaptığın işi, beş yaşında bir çocuğa anlatır gibi anlat.",
  "Bir gün boyunca istediğin her şeyi yapabilsen, ne yapardın?",
  "Sevdiğin bir filmi ya da kitabı, sonunu söylemeden anlat.",
  "Kendini otuz saniyede tanıt. Bir iş görüşmesinde olduğunu düşün.",
  "Şehrine ilk kez gelen bir misafiri nereye götürürsün?",
  "Öğrendiğin en zor şey neydi? Nasıl başardın?",
  "Yanında duran herhangi bir eşyayı seç ve onu bana sat.",
  "Sabah kalkınca ilk yarım saatin nasıl geçiyor?",
  "Hayran olduğun birini anlat. Neden o?",
  "Telefonla randevu alıyormuş gibi konuş. Karşındaki benim.",
  "Bir arkadaşın sana haksızlık etti. Ona sakince ne söylersin?",
  "Deniz mi, dağ mı? Beni tercihine ikna et.",
  "Haber sunucusu ol ve bugünün en önemli olayını sun.",
  "Bir düğünde konuşma yapman gerekiyor. Başla bakalım.",
  "Beş yıl sonra kendini nerede görüyorsun?",
  "Hiç unutamadığın bir yolculuğu anlat.",
  "Evde en sevdiğin köşe neresi? Orayı gözümde canlandır.",
  "Keşke daha önce öğrenseydim dediğin bir şey var mı?",
  "Sevdiğin birine teşekkür et. Adını söyleme, nedenini anlat.",
  "Az önce yediğin ya da içtiğin şeyin tadını bana anlat.",
  "Gece gürültü yapan komşunu kibarca uyar.",
  "En iyi arkadaşınla nasıl tanıştın?",
  "Başından geçen komik bir olayı anlat.",
  "Yağmurlu bir pazar gününü nasıl geçirirsin?",
  "Toplantıdasın. Ekibine yeni bir fikir öner ve neden işe yarayacağını söyle.",
  "Lokantada siparişin yanlış geldi. Garsona durumu anlat.",
  "Geçen hafta seni en çok yoran şey neydi?",
  "Masal anlatır gibi başla. Bir varmış, bir yokmuş... Devamını sen getir.",
  "Bir şehir seç ve oranın rehberi ol. Turistlere ilk durağı anlat.",
  "Sence iyi bir dost nasıl olmalı?",
  "Telefonlar bir gün boyunca çalışmasa, neler olurdu?",
  "En sevdiğin şarkıyı söylemeden anlat. Sana ne hissettiriyor?",
  "Yöneticinden bir gün izin isteyeceksin. Nasıl söylersin?",
  "Maç spikeri ol. Son dakika, skor berabere ve takımın atakta!",
  "Bugüne kadar aldığın en iyi öğüt neydi?",
  "Yeni aldığın ürün bozuk çıktı. Müşteri hizmetlerine derdini anlat.",
  "Pencerenden bakınca neler görünüyor?",
  "Kalabalık önünde konuşurken neler hissediyorsun?",
  "Bir çocuğa, dişlerini neden fırçalaması gerektiğini anlat.",
  "Bugün seni mutlu eden küçük bir şeyi anlat.",
  "Pazarda tezgâhın var. Domateslerini müşterilere öv.",
  "On yıl önceki hâline bir mesaj bırak. Ona ne söylerdin?",
  "En çok hangi mevsimi seversin? O mevsimden bir gün anlat.",
  "Bir ödül gecesini sen sunuyorsun. Konukları karşıla.",
  "En huzurlu olduğun yeri, gözümde canlanacak gibi anlat."
 ],
 "iy": [
  "Çok güzel, çok anlaşılırdı.",
  "Çok güzel anlattın.",
  "Teşekkür ederim, merakla dinledim.",
  "Harika, sesin rahat geliyor."
 ],
 "du": [
  "Güzel. Şimdi cümle aralarında biraz daha dur.",
  "Nefes al. Acele etmene gerek yok."
 ],
 "sn": [
  "Cümle sonlarını da duyur, sesin orada düşüyor."
 ],
 "to": [
  "Sesini biraz daha renklendir. Önemli kelimeyi yükselt."
 ],
 "ki": [
  "Biraz daha uzun anlat. En az üç cümle kur."
 ],
 "ha": [
  "Biraz daha yüksek sesle konuş. Odanın öbür ucuna söyle."
 ],
 "dum": [
  "Seni duyamadım. Bir daha söyler misin?",
  "Hâlâ duyamıyorum. Telefonu ağzına biraz daha yaklaştır."
 ],
 "ka": [
  "Bugünlük bu kadar. Sonucun ekranda. Yarın yine konuşalım."
 ]
};
