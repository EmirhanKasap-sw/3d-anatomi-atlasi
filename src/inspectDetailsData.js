// src/inspectDetailsData.js
// Özel İncele modu için derin anatomik anlatımlar ve akıllı grup tamamlayıcısı

const SPECIAL_ENTRIES = [
  // ================= DOLAŞIM SİSTEMİ =================
  {
    match: /left\s*ventric|ventriculus\s*sinister|sol\s*karıncık/,
    mechanism:
      'Oksijen bakımından zengin temiz kanı yüksek basınçla aort üzerinden tüm vücuda pompalayan ana odacıktır. Sistemik dolaşımın direncini yenebilmek için kas duvarı (miyokard) sağ karıncıktan yaklaşık üç kat daha kalındır.',
    clinical:
      'Uzun süreli yüksek tansiyon (hipertansiyon) bu duvarın aşırı kalınlaşmasına (sol ventrikül hipertrofisi) ve ilerleyen dönemde kalp yetmezliğine zemin hazırlayabilir.',
    tip: 'Kalbin alt ucunu (apeks) oluşturur; göğsün sol tarafında hissettiğin nabız vuruşunun ana kaynağıdır.'
  },
  {
    match: /right\s*ventric|ventriculus\s*dexter|sağ\s*karıncık/,
    mechanism:
      'Vücuttan dönen oksijeni azalmış kirli kanı akciğer atardamarı (pulmoner arter) aracılığıyla gaz alışverişi için akciğerlere gönderir. Akciğer dolaşımı düşük dirençli olduğu için duvarı sol karıncığa göre daha incedir.',
    clinical:
      'Akciğer damarlarında basınç artışı (pulmoner hipertansiyon) veya akciğer embolisi doğrudan sağ karıncık yükünü artırır.',
    tip: 'Kısa mesafeli akciğer dolaşımını yönettiği için sol karıncığa kıyasla yaklaşık beşte bir basınçla çalışır.'
  },
  {
    match: /atrium|auricl|kulakçık/,
    mechanism:
      'Toplardamarlardan gelen kanı karşılayan ve karıncıkların doluşuna katkı sağlayan üst kalp odacığıdır. Sağ kulakçık vücuttan gelen kirli kanı, sol kulakçık ise akciğerlerden dönen temiz kanı toplar.',
    clinical:
      'Kulakçık kaslarının düzensiz titreşmesi (atriyal fibrilasyon) en sık görülen ritim bozukluklarından biridir ve pıhtı riski oluşturabilir.',
    tip: 'Kalbin doğal ritim üreteci olan sinoatriyal (SA) düğüm sağ kulakçık duvarında yer alır.'
  },
  {
    match: /valve|leaflet|cusp|chordae|papillary|kapakçık|kapak/,
    mechanism:
      'Kalp odacıkları ile büyük damarlar arasında tek yönlü geçiş sağlayan ince ama son derece dayanıklı fibröz yapıdır. Karıncık kasılması sırasında kanın geriye kaçmasını mekanik olarak engeller.',
    clinical:
      'Kapakçıklarda daralma (stenoz) veya tam kapanamama (yetmezlik) stetoskopla duyulan kalp üfürümlerine yol açar.',
    tip: 'Kalbin "lup-dup" sesi, kasılma sesinden çok bu kapakçıkların art arda kapanma tınısından doğar.'
  },
  {
    match: /aort/,
    mechanism:
      'Sol karıncıktan çıkıp göğüs ve karın boyunca ilerleyen vücudun en büyük atardamarıdır. Elastik duvar yapısı sayesinde kalp gevşediğinde bile kanı ileri iterek kesintisiz akış (Windkessel etkisi) sağlar.',
    clinical:
      'Damar duvarının zayıflayıp balonlaşması (aort anevrizması) veya katmanlarının ayrılması (diseksiyon) acil cerrahi gerektiren ciddi tablolardır.',
    tip: 'Çapı yaklaşık bir bahçe hortumu kalınlığındadır (2–3 cm) ve kalpten çıkan kanın neredeyse tamamını ilk karşılayan ana hattır.'
  },
  {
    match: /vena\s*cava|ana\s*toplardamar/,
    mechanism:
      'Baş, kollar (üst) ve gövde-bacaklardan (alt) toplanan oksijensiz venöz kanı doğrudan kalbin sağ kulakçığına taşıyan ana dönüş damarıdır.',
    clinical:
      'Düşük basınçlı geniş bir damar olduğundan göğüs içi basınç değişikliklerinden ve derin nefes alma hareketinden doğrudan etkilenir.',
    tip: 'Derin nefes aldığında göğüs içi basınç düşer ve bu damardan kalbe kan dönüşü hızlanır.'
  },
  {
    match: /pulmonary\s*arter|akciğer\s*atardamar/,
    mechanism:
      'Sağ karıncıktan çıkan oksijeni düşük kanı oksijenlenmek üzere sağ ve sol akciğerlere taşıyan ana damar sistemidir.',
    clinical:
      'Bacak toplardamarlarından kopan bir pıhtının bu dalları tıkaması pulmoner emboli tablosuna neden olur.',
    tip: 'Vücutta oksijensiz (kirli) kan taşıyan istisnai atardamar sistemidir.'
  },
  {
    match: /carotid|karotis|şah\s*damar/,
    mechanism:
      'Boynun her iki yanından yukarı çıkarak beynin ön ve orta bölgeleri ile yüz dokularına kesintisiz oksijenli kan sağlayan ana arter hattıdır.',
    clinical:
      'Damar çatallanma noktasında plak birikimi (ateroskleroz) geçici iskemik atak veya inme (felç) riskini artırabilir.',
    tip: 'Boynun yan tarafına hafifçe dokunduğunda en net hissedilen nabız noktasıdır.'
  },
  {
    match: /coronary|koroner/,
    mechanism:
      'Aortun hemen çıkışından ayrılarak kalp kasının (miyokard) kendisini besleyen damar ağıdır. Kalp sürekli çalıştığı için oksijen ihtiyacı çok yüksektir.',
    clinical:
      'Bu dallardan birinin pıhtı veya plakla tıkanması kalp kası dokusunun kansız kalmasına (kalp krizi / miyokard enfarktüsü) yol açar.',
    tip: 'Diğer organlardan farklı olarak kalp kası kanlanmasının büyük kısmını kasılma değil gevşeme (diyastol) anında alır.'
  },
  {
    match: /heart|cor\b|myocard|pericard|kalp/,
    mechanism:
      'Dört odacıklı kas yapısıyla dakikada dinlenme halinde yaklaşık 5 litre, yoğun egzersizde ise 20 litrenin üzerinde kanı tüm dolaşım ağına pompalayan merkez organdır.',
    clinical:
      'Kalp kası hücreleri yenilenme kapasitesi çok sınırlı olduğu için düzenli aerobik aktivite, tansiyon ve kolesterol kontrolü kritik önem taşır.',
    tip: 'Ortalama bir insan ömründe yaklaşık 2,5–3 milyar kez hiç durmadan kasılıp gevşer.'
  },

  // ================= İÇ ORGANLAR =================
  {
    match: /lung|pulmo|akciğer/,
    mechanism:
      'Milyonlarca mikroskobik hava keseciği (alveol) sayesinde solunan havadaki oksijeni kana geçirip kandaki karbondioksiti dışarı atan temel solunum organıdır.',
    clinical:
      'Enfeksiyonlar (zatürre), hava yolu daralması (astım/KOAH) ve sigara kaynaklı alveol hasarı gaz alışverişi yüzeyini doğrudan azaltır.',
    tip: 'Sol akciğer kalbe yer açmak için 2 loblu ve hafifçe daha küçüktür; sağ akciğer ise 3 lobludur.'
  },
  {
    match: /liver|hepar|karaciğer/,
    mechanism:
      'Kandaki toksinleri süzen, safra üreten, glikojeni depolayan ve pıhtılaşma proteinlerinin çoğunu sentezleyen vücudun en büyük metabolik fabrikasıdır.',
    clinical:
      'Yağlanma (hepatosteatoz), viral hepatitler ve uzun süreli alkol kullanımı hücre hasarına ve siroza ilerleyebilir.',
    tip: 'İnsan vücudunda cerrahi olarak büyük bir kısmı alınsa bile kendi dokusunu yenileyebilen nadir iç organdır.'
  },
  {
    match: /stomach|gaster|mide/,
    mechanism:
      'Güçlü hidroklorik asit ve pepsin enzimi salgılayarak besinleri hem kimyasal hem de ritmik kas hareketleriyle mekanik olarak parçalayıp kimus haline getirir.',
    clinical:
      'Koruyucu mukus bariyerinin zayıflaması gastrit ve peptik ülser gelişimine; üst kapakçığın gevşemesi ise reflüye yol açar.',
    tip: 'Mide duvarını kendi asidinden koruyan kalın mukus tabakası birkaç günde bir tamamen yenilenir.'
  },
  {
    match: /kidney|ren\b|böbrek/,
    mechanism:
      'Her biri yaklaşık bir milyon nefron birimiyle günde 150–180 litre kan plazmasını süzerek üre ve fazla elektrolitleri idrarla atar; aynı zamanda kan basıncını ve kırmızı kan hücresi üretimini düzenler.',
    clinical:
      'Yetersiz sıvı alımı böbrek taşı oluşumunu kolaylaştırırken, kontrolsüz diyabet ve tansiyon kronik böbrek hastalığının en yaygın nedenleridir.',
    tip: 'Sağ böbrek üstündeki karaciğerin hacmi nedeniyle sol böbreğe kıyasla biraz daha aşağıda konumlanır.'
  },
  {
    match: /spleen|lien|dalak/,
    mechanism:
      'Yaşlanmış kırmızı kan hücrelerini kandan temizleyen, trombosit depolayan ve kan kaynaklı mikroorganizmalara karşı bağışıklık yanıtı oluşturan lenfoid organdır.',
    clinical:
      'Sol alt kaburgaların hemen arkasında yer aldığı için künt karın travmalarında yırtılma riski yüksek organlardan biridir.',
    tip: 'Bağışıklık sisteminin kanı doğrudan filtreleyen en büyük "güvenlik kontrol noktası" gibidir.'
  },
  {
    match: /pancreas|pankreas/,
    mechanism:
      'Hem sindirim enzimlerini onikiparmak bağırsağına gönderen dış salgı bezi hem de insülin ve glukagon hormonlarıyla kan şekerini dengeleyen iç salgı bezi olarak çift görev yürütür.',
    clinical:
      'İnsülin üreten beta hücrelerinin hasarı veya direnci diyabet hastalığının temel mekanizmasını oluşturur.',
    tip: 'Midenin tam arkasında, omurgaya yaslı derin bir konumda yer aldığı için dışarıdan muayenesi zordur.'
  },
  {
    match: /intestin|colon|duoden|jejun|ileum|cecum|rectum|bağırsak/,
    mechanism:
      'İnce bağırsak besin moleküllerinin neredeyse tamamını emerken, kalın bağırsak su ve mineralleri geri kazanıp yararlı bağırsak mikrobiyotasını barındırır.',
    clinical:
      'Emilim bozuklukları, inflamatuvar bağırsak hastalıkları ve apandisit gibi tablolar bu kanal boyunca ortaya çıkar.',
    tip: 'İnce bağırsağın iç yüzeyindeki villus kıvrımları sayesinde emilim alanı bir tenis kortu büyüklüğüne yaklaşır.'
  },
  {
    match: /trachea|bronch|soluk\s*borusu|bronş/,
    mechanism:
      'Havanın gırtlaktan akciğer derinliklerine çökmeden ulaşmasını sağlayan, C şeklindeki kıkırdak halkalarla desteklenmiş ana iletim tüpüdür.',
    clinical:
      'İç yüzeyindeki titreşimli tüycükler (silyalar) toz ve mukusu yukarı süpürür; kronik tahriş bu temizleme mekanizmasını zayıflatır.',
    tip: 'Kıkırdak halkalarının arka kısmı açıktır; böylece hemen arkasındaki yemek borusu yutkunurken rahatça genişleyebilir.'
  },
  {
    match: /esophag|oesophag|yemek\s*borusu/,
    mechanism:
      'Ağızda çiğnenen lokmaları yerçekimine ihtiyaç duymadan dalgalı kas kasılmalarıyla (peristaltizm) saniyeler içinde mideye ileten kaslı kanaldır.',
    clinical:
      'Alt ucundaki kas halkasının gevşemesi mide asidinin yukarı kaçmasına (gastroözofageal reflü) neden olur.',
    tip: 'Peristaltik dalgalar o kadar etkilidir ki baş aşağı dururken bile yutulan lokma mideye ulaşabilir.'
  },
  {
    match: /diaphragm|diyafram/,
    mechanism:
      'Göğüs ve karın boşluğunu ayıran kubbe şeklindeki ana solunum kasıdır. Kasıldığında düzleşip aşağı inerek göğüs hacmini genişletir ve havayı akciğerlere çeker.',
    clinical:
      'Frenik sinirin tahriş olması diyaframın ani istemsiz kasılmasına yani hıçkırığa neden olur.',
    tip: 'Dinlenme halindeki solunum işinin yaklaşık %70–75’ini tek başına üstlenir.'
  },
  // ================= BOŞALTIM VE ÜREME SİSTEMİ =================
  {
    match: /bladder|vesica\s*urinaria|mesane|idrar\s*kesesi/,
    mechanism:
      'Böbreklerden üreterler aracılığıyla gelen idrarı geçici olarak depolayan esnek, kaslı kesedir. İç yüzeyindeki özel değişici epitel ve detrusor kası sayesinde doldukça basıncı artırmadan genişleyebilir.',
    clinical:
      'İdrar yolu enfeksiyonları (sistit), aşırı aktif mesane ve ileri yaşta mesane çıkış tıkanıklığı en sık görülen klinik durumlardır.',
    tip: 'Genellikle 150–250 ml dolduğunda ilk idrar hissi oluşur; ortalama kapasitesi 400–500 ml civarındadır.'
  },
  {
    match: /ureter|üreter/,
    mechanism:
      'Böbrek havuzcuğundan mesaneye kadar uzanan ince kaslı kanaldır. İdrarı sadece yerçekimiyle değil, ritmik düz kas kasılmalarıyla (peristaltizm) mesaneye doğru tek yönlü iletir.',
    clinical:
      'Böbrekten düşen taşların bu dar kanalda takılması, yan bölgeden kasığa vuran çok şiddetli ağrıya (renal kolik) yol açar.',
    tip: 'Mesaneye eğimli bir açıyla girdiği için mesane kasılırken doğal bir kapakçık gibi kapanıp idrarın böbreğe geri kaçmasını önler.'
  },
  {
    match: /prostat/,
    mechanism:
      'Mesanenin hemen altında, idrar kanalının (üretra) başlangıç kısmını çepeçevre saran ceviz büyüklüğünde salgı bezidir. Sperm hücrelerinin hareketliliğini ve canlılığını koruyan koruyucu sıvının önemli bir bölümünü üretir.',
    clinical:
      'İleri yaşta iyi huylu prostat büyümesi (BPH) içinden geçen üretraya baskı yaparak idrar akışında zayıflamaya neden olabilir.',
    tip: 'İdrar kanalı doğrudan prostatın içinden geçtiği için bu bezdeki ufak hacim değişiklikleri bile idrar alışkanlığını etkiler.'
  },
  {
    match: /testis|testic|epididym|ductus\s*deferens|vas\s*deferens|seminal/,
    mechanism:
      'Üreme hücrelerinin (sperm) üretildiği, olgunlaştığı ve taşındığı; aynı zamanda erkeklik hormonu testosteronun sentezlendiği temel üreme dokusu ve kanal sistemidir.',
    clinical:
      'Sperm üretimi vücut sıcaklığının 1–2 °C altında en verimli şekilde gerçekleştiği için damar genişlemesi (varikosel) veya ani dönme (torsiyon) hızlı değerlendirme gerektirir.',
    tip: 'Testislerin vücut boşluğu dışında skrotum içinde yer almasının temel biyolojik sebebi ideal ısı regülasyonudur.'
  },
  {
    match: /penis|corpus\s*cavernos|corpus\s*spongios|glans|urethra|üretra|systema\s*genitale|üreme/,
    mechanism:
      'Süngerimsi ve zengin damarlı erektil dokular ile idrar/üreme kanalını (üretra) barındıran dış ürogenital yapıdır. Damar içi kan akımı ve otonom sinir ağıyla dinamik olarak kontrol edilir.',
    clinical:
      'Bu bölgedeki yoğun ince damar ağı, genel damar sağlığına ve sinir iletimine doğrudan bağlı olduğu için dolaşım sorunlarının erken belirtisi olabilir.',
    tip: 'İçindeki üretra kanalı hem boşaltım (idrar) hem de üreme sistemi için ortak çıkış hattı görevi görür.'
  },

  // ================= SİNİR SİSTEMİ =================
  {
    match: /cerebellum|beyincik/,
    mechanism:
      'Kas tonusunu, vücut dengesini ve ince motor koordinasyonu milisaniyeler içinde ayarlar. Beynin başlattığı hareket komutlarını pürüzsüz ve hedefe tam oturacak hale getirir.',
    clinical:
      'Beyincik hasarında denge kaybı (ataksi), titreme ve koordinasyonsuz yürüyüş görülür.',
    tip: 'Toplam beyin hacminin yalnızca yaklaşık %10’unu kaplamasına rağmen beyindeki nöronların yarıdan fazlasını barındırır.'
  },
  {
    match: /brainstem|pons|medulla\s*oblongata|midbrain|mesencephalon|beyin\s*sapı/,
    mechanism:
      'Beyni omuriliğe bağlar; solunum ritmi, kalp hızı, kan basıncı, yutma ve uyku-uyanıklık gibi bilinçdışı hayati reflekslerin tamamını otomatik yönetir.',
    clinical:
      'Çok küçük bir alanda kritik çekirdekler toplandığı için bu bölgedeki kanama veya basılar hayati risk taşır.',
    tip: 'On iki çift kraniyal sinirin onu doğrudan beyin sapından çıkış yapar.'
  },
  {
    match: /cerebr|cortex|frontal|parietal|temporal|occipital|hippocamp|thalam|brain|beyin/,
    mechanism:
      'Bilinçli düşünme, hafıza, dil, duyusal algı ve istemli kas hareketlerinin planlandığı merkezi sinir sistemi komuta merkezidir.',
    clinical:
      'Oksijen ve glikoz kesintisine en hassas dokudur; birkaç dakikalık kan akımı kesintisi kalıcı nörolojik kayıplara yol açabilir.',
    tip: 'Vücut ağırlığının yaklaşık %2’sini oluşturur ancak toplam oksijen ve enerji tüketiminin yaklaşık %20’sini harcar.'
  },
  {
    match: /spinal\s*cord|medulla\s*spinalis|omurilik/,
    mechanism:
      'Beyin ile vücut arasındaki tüm motor emirleri ve duyusal sinyalleri ileten ana sinir otoyoludur; ayrıca sıcak bir nesneden eli çekme gibi hızlı refleksleri beyne gitmeden yönetir.',
    clinical:
      'Omurga travmalarında hasar seviyesi ne kadar yukarıdaysa etkilenen vücut bölgesi o kadar geniş olur.',
    tip: 'Yetişkinlerde omurga kanalının en dibine kadar inmez; genellikle L1–L2 bel omuru hizasında sonlanır.'
  },
  {
    match: /sciatic|ischiadic|siyatik/,
    mechanism:
      'Bel ve sakral sinir köklerinden doğup kalça arkasından ayak tabanına kadar uzanan, bacağın arka kaslarını ve alt bacak-ayak duyusunu yöneten vücudun en kalın siniridir.',
    clinical:
      'Bel fıtığı veya piriformis kası sıkışması bu sinir hattı boyunca kalçadan ayağa vuran ağrı ve uyuşmaya (siyatik) yol açar.',
    tip: 'Başlangıç noktasında yaklaşık bir başparmak kalınlığına ulaşabilen en uzun ve en geniş periferik sinirdir.'
  },
  {
    match: /vagus/,
    mechanism:
      'Beyin sapından çıkıp boyun, göğüs ve karın organlarına yayılan ana parasempatik sinirdir. Kalp hızını yavaşlatır, sindirimi aktive eder ve "dinlen-sindir" modunu yönetir.',
    clinical:
      'Aşırı uyarılması ani nabız ve tansiyon düşüşüyle bayılmaya (vazovagal senkop) neden olabilir.',
    tip: 'Adı Latince "gezgin" anlamına gelir çünkü kafatasından çıkıp karın organlarına kadar en uzun yolu kateder.'
  },

  // ================= İSKELET SİSTEMİ =================
  {
    match: /femur|uyluk\s*kemiği/,
    mechanism:
      'Kalça ekleminden dize kadar tüm gövde ağırlığını taşıyan ve koşma/zıplama sırasındaki yüksek mekanik kuvvetleri aktaran vücudun en uzun ve en güçlü kemiğidir.',
    clinical:
      'İleri yaşta kemik erimesiyle birlikte femur boynu kırıkları en sık görülen ortopedik acillerdendir.',
    tip: 'Kendi uzunluğu boyunca uygulanan basınca betonarme yapılardan daha yüksek oranda direnç gösterebilir.'
  },
  {
    match: /clavic|köprücük/,
    mechanism:
      'Göğüs kemiği ile kürek kemiği arasında yatay bir destek kirişi gibi durarak omuz eklemini gövdeden uzak tutar ve kolun geniş açıyla hareket etmesini sağlar.',
    clinical:
      'Açık el veya omuz üzerine düşmelerde darbe enerjisini doğrudan üzerine aldığı için insan vücudunda en sık kırılan kemiklerdendir.',
    tip: 'Anne karnında kemikleşmeye başlayan ilk, gelişimini en son (20’li yaşların başında) tamamlayan kemiktir.'
  },
  {
    match: /humerus|kol\s*kemiği/,
    mechanism:
      'Omuz ile dirsek eklemini birbirine bağlayan, omuz çevresi ve kol kaslarına güçlü tutunma yüzeyleri sunan üst ekstremite ana kemiğidir.',
    clinical:
      'Gövde ortası kırıklarında hemen arkasından dolanan radyal sinir zedelenebilir ve "düşük el" bulgusu gelişebilir.',
    tip: 'Dirseğin iç çıkıntısına çarptığında hissettiğin elektriklenme, kemiğin değil oradan geçen ulnar sinirin uyarılmasıdır.'
  },
  {
    match: /tibia|kaval/,
    mechanism:
      'Diz ekleminden ayak bileğine kadar alt bacağın neredeyse tüm yükünü taşıyan ana taşıyıcı kemiktir; yanındaki fibula ise daha çok denge ve kas tutunması sağlar.',
    clinical:
      'Ön yüzü doğrudan cildin altında yer aldığı için darbelere ve açık kırıklara karşı en savunmasız uzun kemiklerdendir.',
    tip: 'Koşu sırasında her adımda vücut ağırlığının 2,5–3 katı kadar yükü emer.'
  },
  {
    match: /vertebra|atlas|axis|sacrum|omur/,
    mechanism:
      'Üst üste dizilerek baş ve gövde ağırlığını pelvise aktaran, esnek hareket imkânı verirken içindeki kanalda hassas omuriliği koruyan kemik halkasıdır.',
    clinical:
      'Omurlar arasındaki disklerin taşması (boyun veya bel fıtığı) çıkan sinir köklerine bası yaparak kola veya bacağa yayılan ağrı oluşturur.',
    tip: 'Gün içinde yerçekimi diskleri hafifçe sıkıştırdığı için sabah uyandığında akşama göre 1–2 cm daha uzun olursun.'
  },
  {
    match: /rib\b|costa|kaburga/,
    mechanism:
      'Omurga ile göğüs kemiği arasında kafes oluşturarak kalp, akciğerler ve üst karın organlarını dış darbelere karşı korur; nefes alırken kova sapı gibi yükselip göğüs hacmini büyütür.',
    clinical:
      'Göğüs travmalarında kırılan kaburga uçları altındaki akciğer zarına zarar vererek pnömotoraks riski oluşturabilir.',
    tip: 'İnsanlarda genellikle 12 çift bulunur; son iki çift öne bağlanmadığı için "yüzen kaburga" adını alır.'
  },
  {
    match: /sternum|göğüs\s*kemiği/,
    mechanism:
      'Göğüs kafesinin tam ön orta hattında yer alarak kaburgaları birleştiren ve kalbin ön tarafını kalkan gibi örten yassı kemiktir.',
    clinical:
      'Kalp masajı (CPR) bu kemiğin alt yarısına uygulanır; ayrıca açık kalp ameliyatlarında erişim buradan sağlanır.',
    tip: 'Erişkinlikte bile içindeki kırmızı kemik iliği aktif kan hücresi üretimini sürdürür.'
  },
  {
    match: /pelvis|ilium|ischium|pubis|hip\s*bone|coxae|leğen/,
    mechanism:
      'Omurgadan gelen gövde ağırlığını iki uyluk kemiğine eşit dağıtan, aynı zamanda mesane ve üreme organlarını çanak gibi koruyan kemik halkasıdır.',
    clinical:
      'Yüksek enerjili trafik kazalarındaki pelvis kırıkları çevresindeki zengin damar ağı nedeniyle ciddi iç kanama riski taşır.',
    tip: 'İnsan iskeletinde cinsiyet farkının (doğum kanalı açıklığı nedeniyle) en belirgin ayırt edilebildiği bölgedir.'
  },
  {
    match: /skull|cranium|frontal\s*bone|parietal\s*bone|temporal\s*bone|occipital\s*bone|mandib|maxilla|kafatası|çene/,
    mechanism:
      'Birbirine kenetlenmiş kemik plakalarıyla beyni darbelere karşı zırh gibi koruyan ve yüz/çiğneme kaslarına destek oluşturan kafa iskeleti yapısıdır.',
    clinical:
      'Alt çene kemiği (mandibula) kafatasındaki tek hareketli eklemli kemiktir ve çiğneme kuvvetlerini doğrudan taşır.',
    tip: 'Bebeklerde kemikler arasındaki yumuşak bıngıldaklar, ilk yıllarda hızla büyüyen beyne alan açar.'
  },

  // ================= KAS SİSTEMİ =================
  {
    match: /pectoral|göğüs\s*kası/,
    mechanism:
      'Kolu gövdeye yaklaştıran (addüksiyon), içe döndüren ve yatay itiş hareketlerinde (şınav, bench press) ana gücü üreten geniş göğüs kasıdır.',
    clinical:
      'Ağır itiş antrenmanlarında omuz önü gerginliği veya tendon zorlanması gelişebilir; sırt kaslarıyla dengeli çalıştırılması postürü korur.',
    tip: 'Üst (klaviküler) ve orta-alt (sternal) lifleri farklı açılarla uzandığı için kolun farklı açılarında devreye girer.'
  },
  {
    match: /deltoid|omuz\s*kası/,
    mechanism:
      'Ön, yan ve arka olmak üzere üç ayrı başla kolu öne, yana ve geriye kaldıran; omuz eklemini sararak stabilitesini destekleyen ana omuz kasıdır.',
    clinical:
      'Kol kas içi aşı ve enjeksiyonlarının erişkinlerde en sık uygulandığı güvenli anatomik bölgelerden biridir.',
    tip: 'Üçgen şekli nedeniyle adını Yunan alfabesindeki Delta (Δ) harfinden alır.'
  },
  {
    match: /biceps|triceps|brachialis/,
    mechanism:
      'Dirsek ekleminde bükme (fleksiyon - biceps) veya açma (ekstansiyon - triceps) hareketini sağlayan, omuz stabilitesine de katılan zıt yönlü (antagonist) kol kaslarıdır.',
    clinical:
      'Ani ağır kaldırmalarda uzun biceps tendonu omuz ön kısmında iltihaplanabilir (tendinit).',
    tip: 'Üst kol kas hacminin yaklaşık üçte ikisini aslında ön taraftaki biceps değil, arka taraftaki üç başlı triceps oluşturur.'
  },
  {
    match: /quadriceps|rectus\s*femoris|vastus|hamstring|biceps\s*femoris|glute|gastrocnemius|soleus/,
    mechanism:
      'Yürüme, koşma, merdiven çıkma ve çömelme sırasında kalça, diz veya ayak bileği eklemlerine yüksek itiş gücü sağlayan alt ekstremite ana kas grubudur.',
    clinical:
      'Ani sprint veya ısınmadan yüklenmelerde özellikle arka uyluk (hamstring) ve baldır kaslarında lif zorlanması sık görülür.',
    tip: 'Kalçadaki gluteus maximus insan vücudundaki en büyük, baldırdaki soleus ise ayakta durmaya en dayanıklı kaslardandır.'
  },
  {
    match: /latissimus|trapezius|erector|rectus\s*abdominis|oblique|sırt|karın/,
    mechanism:
      'Omurgayı dik tutan, gövdeyi döndüren ve çekiş/denge hareketlerinde üst ve alt vücut arasında kuvvet aktarımını sağlayan merkez (core) ve sırt kaslarıdır.',
    clinical:
      'Uzun süre masa başında oturma bu kas grubunda dengesizlik oluşturarak bel ve boyun ağrılarının başlıca sebebine dönüşür.',
    tip: 'Güçlü bir gövde (core) kuşağı sadece estetik değil, omurga disklerine binen mekanik yükü azaltan doğal bir korset gibidir.'
  }
];

function getFallbackDetails(systemKey, cleanText) {
  const txt = cleanText.toLowerCase();

  if (systemKey === 'cardio') {
    if (/vein|vena|venous|toplardamar/.test(txt)) {
      return {
        mechanism:
          'Dokularda oksijenini bırakmış kanı düşük basınçla toplayıp kalbin sağ tarafına geri taşıyan toplardamar (ven) segmentidir. Çevre iskelet kaslarının kasılması bu dönüşü destekler.',
        clinical:
          'Uzun süre hareketsiz kalmak toplardamar içi akışı yavaşlatarak varis veya derin ven trombozu (pıhtı) riskini artırabilir.',
        tip: 'Özellikle bacak toplardamarlarında yerçekimine karşı kanın geri kaçmasını önleyen tek yönlü kapakçıklar bulunur.'
      };
    }
    return {
      mechanism:
        'Kalpten pompalanan oksijen ve besin yüklü kanı hedef doku ve organlara yüksek basınçlı nabız dalgalarıyla ulaştıran atardamar (arter) dalıdır.',
      clinical:
        'Damar duvarı esnekliğinin korunması, hedef dokunun egzersiz anında artan kan ihtiyacını hızla karşılayabilmesi için kritiktir.',
      tip: 'Atardamar duvarları yüksek basınca dayanabilmek için toplardamarlara göre daha kalın düz kas tabakasına sahiptir.'
    };
  }

  if (systemKey === 'skeleton') {
    if (/cartilag|kıkırdak|disc|menisc|ligament|bağ/.test(txt)) {
      return {
        mechanism:
          'Kemikler arasındaki sürtünmeyi azaltan, darbe enerjisini emen veya eklem stabilitesini koruyan destekleyici bağ/kıkırdak yapısıdır.',
        clinical:
          'Kıkırdak ve bağ dokularının kanlanması kemiklere göre çok daha sınırlı olduğu için yaralanma sonrası iyileşme süreci daha yavaştır.',
        tip: 'Düzenli ve kontrollü eklem hareketi, eklem sıvısının kıkırdağı beslemesini kolaylaştırır.'
      };
    }
    return {
      mechanism:
        'İskelet çatısının mekanik desteğini sağlayan, kasların tutunarak hareket üretmesine kaldıraç görevi gören ve mineral (kalsiyum/fosfor) depolayan canlı kemik dokusudur.',
      clinical:
        'Kemikler statik değil canlı yapılardır; ağırlık taşıyan egzersizler ve yeterli D vitamini kemik yoğunluğunu ömür boyu destekler.',
      tip: 'Kemik dokusu osteoblast ve osteoklast hücreleri sayesinde sürekli mikro düzeyde yıkılıp yeniden inşa edilir.'
    };
  }

  if (systemKey === 'muscle') {
    return {
      mechanism:
        'Sinir sisteminden gelen elektriksel uyarılarla aktin ve miyozin liflerini kaydırarak kasılan, bağlı olduğu eklemde hareket veya duruş stabilitesi üreten iskelet kası yapısıdır.',
      clinical:
        'Yetersiz ısınma veya aşırı ani yüklenmeler kas-tendon bileşkesinde mikro yırtıklara ve zorlanmalara yol açabilir.',
      tip: 'İskelet kasları sadece çekme kuvveti üretebilir; bu yüzden her hareket zıt çalışan bir kas çiftinin iş birliğiyle gerçekleşir.'
    };
  }

  if (systemKey === 'nervous') {
    return {
      mechanism:
        'Beyin ve omurilik ile hedef dokular arasında saniyede onlarca metre hızla elektriksel aksiyon potansiyelleri taşıyan sinir sistemi hattıdır.',
      clinical:
        'Sinir sıkışması veya basısı, bu hattın beslediği alanda karıncalanma, uyuşma ya da kas gücü kaybı şeklinde bulgu verir.',
      tip: 'Miyelin kılıfı sayesinde sinir iletimi yalıtımlı bir kablo gibi atlayarak hızlanır.'
    };
  }

  return {
    mechanism:
      'Vücudun iç dengesini (homeostazi) sürdürmek üzere özelleşmiş doku katmanlarından oluşan, sinir ve damar ağıyla sürekli koordine çalışan iç organ yapısıdır.',
    clinical:
      'İç organlar ağrıdan çok gerilme, basınç veya oksijen azalmasına duyarlı olduğundan belirtiler bazen komşu bölgelere yansıyan ağrı şeklinde hissedilebilir.',
    tip: 'Otonom sinir sistemi bu organın çalışmasını bilinçli çaba gerektirmeden 24 saat otomatik düzenler.'
  };
}

export function getInspectDetails({ title = '', latin = '', meshName = '', systemKey = 'organs' }) {
  const combined = `${title} ${latin} ${meshName}`.toLowerCase();

  for (const entry of SPECIAL_ENTRIES) {
    if (entry.match.test(combined)) {
      return {
        mechanism: entry.mechanism,
        clinical: entry.clinical,
        tip: entry.tip
      };
    }
  }

  return getFallbackDetails(systemKey, combined);
}
