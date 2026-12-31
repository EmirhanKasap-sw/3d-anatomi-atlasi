// İskelet Sistemi Veri Tabanı (Türkçe, Halk Dili, Latince ve Görevler)

const ordinalTR = {
  First: "1.", Second: "2.", Third: "3.", Fourth: "4.", Fifth: "5.",
  Sixth: "6.", Seventh: "7.", Eighth: "8.", Ninth: "9.", Tenth: "10.",
  Eleventh: "11.", Twelfth: "12."
};

const fingerTR = {
  first: "Başparmak (1.)", second: "İşaret / 2. Parmak", third: "Orta / 3. Parmak",
  fourth: "Yüzük / 4. Parmak", fifth: "Serçe / 5. Parmak"
};

const phalanxTypeTR = {
  Proximal: { tr: "Proksimal (Dip) Falanks", latin: "Phalanx proximalis" },
  Middle: { tr: "Orta Falanks", latin: "Phalanx media" },
  Distal: { tr: "Distal (Uç) Falanks", latin: "Phalanx distalis" }
};

export const skeletonDictionary = {
  // --- KAFATASI VE YÜZ ---
  Frontal_bone: {
    title: "Alın Kemiği", colloquial: "Alın kemiği", latin: "Os frontale",
    desc: "Alın bölgesini ve göz çukurlarının üst tavanını oluşturur. Beynin ön (frontal) lobunu darbelerden korur."
  },
  Parietal_bone: {
    title: "Duvar Kemiği", colloquial: "Kafatası yan/tepe kemiği", latin: "Os parietale",
    desc: "Kafatasının üst ve yan duvarlarını oluşturan çift kemiktir. Beynin tepe ve yan kısımlarını sararak korur."
  },
  Occipital_bone: {
    title: "Artkafa Kemiği", colloquial: "Ense kemiği", latin: "Os occipitale",
    desc: "Kafatasının arka ve alt kısmını oluşturur. Omuriliğin beyne bağlandığı büyük delik (foramen magnum) bu kemiktedir."
  },
  Temporal_bone: {
    title: "Şakak Kemiği", colloquial: "Şakak kemiği", latin: "Os temporale",
    desc: "Kafatasının yan alt kısmında yer alır. İçinde işitme ve denge organlarını barındırır."
  },
  Sphenoid_bone: {
    title: "Temel Kemik", colloquial: "Kelebek kemiği", latin: "Os sphenoidale",
    desc: "Kafatası tabanının merkezinde yer alan kelebek şeklindeki kemiktir. Neredeyse tüm kafatası kemiklerini birbirine bağlar."
  },
  Ethmoid_bone: {
    title: "Kalbur Kemiği", colloquial: "Burun kökü kemiği", latin: "Os ethmoidale",
    desc: "Göz çukurları arasında ve burun boşluğunun tavanında bulunan süngerimsi kemiktir. Koku sinirleri bu kemikten geçer."
  },
  Mandible: {
    title: "Alt Çene Kemiği", colloquial: "Alt çene", latin: "Mandibula",
    desc: "Kafatasındaki tek hareketli kemiktir. Çiğneme ve konuşma işlevlerini sağlar, alt dişleri taşır."
  },
  Maxilla: {
    title: "Üst Çene Kemiği", colloquial: "Üst çene", latin: "Maxilla",
    desc: "Yüzün orta kısmını, damak tavanını ve göz çukurunun tabanını oluşturur. Üst dişleri taşır."
  },
  Zygomatic_bone: {
    title: "Elmacık Kemiği", colloquial: "Elmacık kemiği", latin: "Os zygomaticum",
    desc: "Yanak çıkıntısını ve göz çukurunun dış yan duvarını oluşturur. Yüz hatlarına şekil verir."
  },
  Nasal_bone: {
    title: "Burun Kemiği", colloquial: "Burun kemeri", latin: "Os nasale",
    desc: "Burnun üst kısmındaki kemik köprüyü oluşturan küçük çift kemiktir."
  },
  Lacrimal_bone: {
    title: "Gözyaşı Kemiği", colloquial: "Gözyaşı kemiği", latin: "Os lacrimale",
    desc: "Göz çukurunun iç duvarında yer alan yüzün en küçük ve en ince kemiğidir. Gözyaşı kanalına yataklık eder."
  },
  Palatine_bone: {
    title: "Damak Kemiği", colloquial: "Damak kemiği", latin: "Os palatinum",
    desc: "Sert damağın arka kısmını ve burun boşluğunun yan duvarını oluşturan L şeklindeki kemiktir."
  },
  Vomer: {
    title: "Sapan Kemiği", colloquial: "Burun bölmesi kemiği", latin: "Vomer",
    desc: "Burun boşluğunu sağ ve sol olmak üzere ikiye ayıran ince, yassı kemiktir."
  },
  Inferior_nasal_concha_bone: {
    title: "Alt Burun Konkası", colloquial: "Burun eti kemiği", latin: "Concha nasalis inferior",
    desc: "Burun boşluğunun yan duvarında bulunur. Solunan havayı ısıtır, nemlendirir ve filtreler."
  },
  Hyoid_bone: {
    title: "Dil Kemiği", colloquial: "Dil kemiği", latin: "Os hyoideum",
    desc: "Vücutta başka hiçbir kemikle eklem yapmayan tek kemiktir. Dili destekler, yutkunma ve konuşmaya yardım eder."
  },

  // --- KULAK KEMİKÇİKLERİ ---
  Malleus: {
    title: "Çekiç Kemiği", colloquial: "Çekiç (Orta kulak)", latin: "Malleus",
    desc: "Kulak zarına yapışıktır. Ses titreşimlerini zardan alıp örs kemiğine iletir."
  },
  Incus: {
    title: "Örs Kemiği", colloquial: "Örs (Orta kulak)", latin: "Incus",
    desc: "Çekiç ile üzengi arasında köprü görevi görerek ses titreşimlerini iç kulağa doğru aktarır."
  },
  Stapes: {
    title: "Üzengi Kemiği", colloquial: "Üzengi (Vücudun en küçük kemiği)", latin: "Stapes",
    desc: "İnsan vücudundaki en küçük ve en hafif kemiktir. Ses titreşimlerini iç kulaktaki sıvıya iletir."
  },

  // --- SİNÜSLER VE KIKIRDAKLAR ---
  Sinus_of_frontal_bone: {
    title: "Alın Sinüsü", colloquial: "Alın sinüsü", latin: "Sinus frontalis",
    desc: "Alın kemiği içinde yer alan hava boşluğudur. Kafatasını hafifletir ve sese yankı (rezonans) katar."
  },
  Sinus_of_sphenoid_bone: {
    title: "Sfenoid Sinüs", colloquial: "Derin geniz sinüsü", latin: "Sinus sphenoidalis",
    desc: "Kafatası tabanında, burun boşluğunun gerisinde bulunan hava boşluğudur."
  },
  Anterior_cells_of_ethmoid_bone: {
    title: "Ön Etmoid Sinüs Hücreleri", colloquial: "Göz arası sinüsler", latin: "Cellulae ethmoidales anteriores",
    desc: "Gözler arasında bulunan, solunan havayı nemlendiren küçük hava odacıklarıdır."
  },
  Middle_cells_of_ethmoid_bone: {
    title: "Orta Etmoid Sinüs Hücreleri", colloquial: "Göz arası sinüsler", latin: "Cellulae ethmoidales mediae",
    desc: "Etmoid kemiğin orta kısmındaki hava boşluklarıdır."
  },
  Posterior_cells_of_ethmoid_bone: {
    title: "Arka Etmoid Sinüs Hücreleri", colloquial: "Göz arası sinüsler", latin: "Cellulae ethmoidales posteriores",
    desc: "Etmoid kemiğin arka kısmındaki hava boşluklarıdır."
  },
  Nasal_septal_cartilage: {
    title: "Burun Bölmesi Kıkırdağı", colloquial: "Burun kıkırdağı", latin: "Cartilago septi nasi",
    desc: "Burun deliklerini birbirinden ayıran esnek kıkırdak yapıdır."
  },
  Lateral_process_of_nasal_septal_cartilage: {
    title: "Yan Burun Kıkırdağı", colloquial: "Burun yan kıkırdağı", latin: "Processus lateralis cartilaginis septi nasi",
    desc: "Burnun orta yan duvarına esneklik ve şekil verir."
  },
  Major_alar_cartilage: {
    title: "Büyük Kanat Kıkırdağı", colloquial: "Burun ucu kıkırdağı", latin: "Cartilago alaris major",
    desc: "Burun ucunu ve burun kanatlarını şekillendiren esnek kıkırdaktır."
  },
  Thyroid_cartilage: {
    title: "Tiroid Kıkırdağı", colloquial: "Adem elması", latin: "Cartilago thyroidea",
    desc: "Gırtlağın en büyük kıkırdağıdır. Ses tellerini ön taraftan bir kalkan gibi korur."
  },
  Cricoid_cartilage: {
    title: "Krikoid Kıkırdak", colloquial: "Gırtlak halkası", latin: "Cartilago cricoidea",
    desc: "Gırtlağın alt kısmında tam bir halka oluşturan ve hava yolunu sürekli açık tutan kıkırdaktır."
  },
  Arytenoid_cartilage: {
    title: "Aritenoid Kıkırdak", colloquial: "Ses teli kıkırdağı", latin: "Cartilago arytenoidea",
    desc: "Ses tellerinin arkadan bağlandığı ve gerginliğini ayarlayarak ses çıkarmayı sağlayan çift kıkırdaktır."
  },
  Corniculate_cartilage: {
    title: "Kornikulat Kıkırdak", colloquial: "Gırtlak küçük kıkırdağı", latin: "Cartilago corniculata",
    desc: "Aritenoid kıkırdakların tepesinde bulunan ve yutkunma sırasında gırtlağın kapanmasına yardım eden küçük kıkırdaktır."
  },

  // --- OMURGA VE GÖĞÜS ---
  "Atlas_(C1)": {
    title: "Atlas Omuru (C1)", colloquial: "1. Boyun omuru", latin: "Atlas",
    desc: "Kafatasını doğrudan taşıyan ilk boyun omurudur. Başın 'evet' anlamında öne-arkaya eğilmesini sağlar."
  },
  "Axis_(C2)": {
    title: "Aksis Omuru (C2)", colloquial: "2. Boyun omuru", latin: "Axis",
    desc: "Üstündeki çıkıntı sayesinde başın 'hayır' anlamında sağa-sola dönmesini sağlayan ikinci boyun omurudur."
  },
  Sacrum: {
    title: "Kuyruk Sokumu Üstü Kemiği", colloquial: "Sağrı kemiği / Kuyruk sokumu", latin: "Os sacrum",
    desc: "5 omurun kaynaşmasıyla oluşur. Üst gövdenin tüm ağırlığını leğen kemiklerine (kalçaya) aktarır."
  },
  Coccyx: {
    title: "Kuyruk Kemiği", colloquial: "Kuyruk sokumu ucu", latin: "Os coccygis",
    desc: "Omurganın en alt ucudur. Otururken destek sağlar ve pelvik taban kaslarına tutunma noktası oluşturur."
  },
  Manubrium_of_sternum: {
    title: "Göğüs Kemiği Sapı", colloquial: "İman tahtası (Üst kısım)", latin: "Manubrium sterni",
    desc: "İman tahtasının üst parçasıdır. Köprücük kemikleri ve ilk kaburgalarla eklem yapar."
  },
  Body_of_sternum: {
    title: "Göğüs Kemiği Gövdesi", colloquial: "İman tahtası (Orta kısım)", latin: "Corpus sterni",
    desc: "İman tahtasının en uzun orta bölümüdür. Kaburga kıkırdaklarının bağlandığı ana koruyucu kalkandır."
  },
  Xiphoid_process: {
    title: "Kılıçsı Çıkıntı", colloquial: "İman tahtası ucu", latin: "Processus xiphoideus",
    desc: "İman tahtasının en altındaki küçük uçtur. Diyafram ve karın kaslarının tutunma noktasıdır."
  },

  // --- ÜST EKSTREMİTE (KOL VE EL) ---
  Clavicle: {
    title: "Köprücük Kemiği", colloquial: "Köprücük kemiği", latin: "Clavicula",
    desc: "Göğüs kemiği ile kürek kemiğini birbirine bağlar. Omuzu gövdeden uzak tutarak kolun serbestçe hareket etmesini sağlar."
  },
  Scapula: {
    title: "Kürek Kemiği", colloquial: "Kürek kemiği", latin: "Scapula",
    desc: "Sırtın üst kısmında yer alan üçgen yassı kemiktir. Omuz eklemini oluşturur ve çok sayıda sırt/omuz kasına tutunma alanı sağlar."
  },
  Humerus: {
    title: "Pazu Kemiği", colloquial: "Üst kol kemiği", latin: "Humerus",
    desc: "Üst kolun tek ve en uzun kemiğidir. Omuz ile dirsek eklemlerini birbirine bağlar."
  },
  Radius: {
    title: "Döner Kemik", colloquial: "Ön kol dış kemiği (Başparmak tarafı)", latin: "Radius",
    desc: "Ön kolda başparmak hizasında bulunur. Elin avuç içi aşağı-yukarı dönebilmesini (pronasyon/supinasyon) sağlar."
  },
  Ulna: {
    title: "Dirsek Kemiği", colloquial: "Ön kol iç kemiği (Serçe parmak tarafı)", latin: "Ulna",
    desc: "Dirsek çıkıntısını oluşturan ön kol kemiğidir. Dirsek ekleminin menteşe gibi bükülüp açılmasını sağlar."
  },
  Scaphoid_bone: {
    title: "Sandal Kemik", colloquial: "El bileği kemiği", latin: "Os scaphoideum",
    desc: "El bileğinin başparmak tarafındaki en büyük kemiğidir. El üzerine düşmelerde en sık kırılan bilek kemiğidir."
  },
  Lunate_bone: {
    title: "Aysı Kemik", colloquial: "El bileği kemiği", latin: "Os lunatum",
    desc: "El bileğinin merkezinde yer alan yarım ay şeklindeki kemiktir."
  },
  Triquetrum_bone: {
    title: "Üçgen Kemik", colloquial: "El bileği kemiği", latin: "Os triquetrum",
    desc: "El bileğinin serçe parmak tarafında bulunan piramit şeklindeki kemiktir."
  },
  Pisiform_bone: {
    title: "Bezelye Kemik", colloquial: "El bileği çıkıntı kemiği", latin: "Os pisiforme",
    desc: "El bileğinin iç kenarında bezelye tanesi büyüklüğünde bulunan ve bilek bükücü kaslara kaldıraç görevi gören kemiktir."
  },
  Trapezium_bone: {
    title: "Yamuk Kemik (Büyük)", colloquial: "Başparmak bilek kemiği", latin: "Os trapezium",
    desc: "Başparmağın geniş açıda hareket etmesini sağlayan eyer eklemini oluşturur."
  },
  Trapezoid_bone: {
    title: "Yamuksu Kemik (Küçük)", colloquial: "El bileği kemiği", latin: "Os trapezoideum",
    desc: "İşaret parmağı tarak kemiğiyle eklem yapan küçük el bileği kemiğidir."
  },
  Capitate_bone: {
    title: "Başlı Kemik", colloquial: "El bileği merkez kemiği", latin: "Os capitatum",
    desc: "El bileğindeki sekiz kemiğin en büyüğüdür ve bileğin merkez eksenini oluşturur."
  },
  Hamate_bone: {
    title: "Çengelli Kemik", colloquial: "El bileği kemiği", latin: "Os hamatum",
    desc: "Avuç içine bakan kanca şeklindeki çıkıntısıyla sinir ve tendonları koruyan bilek kemiğidir."
  },

  // --- ALT EKSTREMİTE (BACAK VE AYAK) ---
  Hip_bone: {
    title: "Kalça Kemiği", colloquial: "Leğen kemiği", latin: "Os coxae",
    desc: "Üç kemiğin (ilium, iskium, pubis) kaynaşmasıyla oluşur. Omurgayı bacaklara bağlar ve iç organları korur."
  },
  Femur: {
    title: "Uyluk Kemiği", colloquial: "Bacak üst kemiği (En uzun kemik)", latin: "Femur",
    desc: "İnsan vücudundaki en uzun, en ağır ve en güçlü kemiktir. Kalça ile diz arasında tüm vücut yükünü taşır."
  },
  Patella: {
    title: "Diz Kapağı Kemiği", colloquial: "Diz kapağı", latin: "Patella",
    desc: "Diz eklemini önden korur ve uyluk kasının (kuadriseps) bacağı düzleştirme gücünü artıran bir makara gibi çalışır."
  },
  Tibia: {
    title: "Kaval Kemiği", colloquial: "Kaval kemiği", latin: "Tibia",
    desc: "Alt bacağın iç ve ön kısmındaki ana yük taşıyıcı kemiktir. Vücut ağırlığını dizden ayak bileğine iletir."
  },
  Fibula: {
    title: "Kamış Kemiği", colloquial: "Alt bacak ince kemiği", latin: "Fibula",
    desc: "Alt bacağın dış tarafındaki ince kemiktir. Doğrudan ağırlık taşımaz, ayak bileğini sabitler ve kaslara tutunma alanı sunar."
  },
  Calcaneus: {
    title: "Topuk Kemiği", colloquial: "Topuk kemiği", latin: "Calcaneus",
    desc: "Ayağın en büyük kemiğidir. Yürürken ve koşarken yerden gelen darbeyi emer, Aşil tendonu buraya yapışır."
  },
  Talus: {
    title: "Aşık Kemiği", colloquial: "Ayak bileği kemiği", latin: "Talus",
    desc: "Kaval kemiği ile topuk kemiği arasında yer alır. Bacağın tüm yükünü ayağa dağıtır."
  },
  Navicular_bone: {
    title: "Sandal Kemik (Ayak)", colloquial: "Ayak kemeri kemiği", latin: "Os naviculare",
    desc: "Ayağın iç kavsini (kemerini) destekleyen kilit taşlarından biridir."
  },
  Cuboid_bone: {
    title: "Küp Kemik", colloquial: "Ayak dış kenar kemiği", latin: "Os cuboideum",
    desc: "Ayağın dış kenarının dengesini ve yaylanmasını sağlayan küp şeklindeki kemiktir."
  },
  Medial_cuneiform_bone: {
    title: "İç Kamamsı Kemik", colloquial: "Ayak tarağı köprü kemiği", latin: "Os cuneiforme mediale",
    desc: "Ayak başparmağı tarak kemiğini destekleyen iç kamamsı kemiktir."
  },
  Intermediate_cuneiform_bone: {
    title: "Orta Kamamsı Kemik", colloquial: "Ayak tarağı köprü kemiği", latin: "Os cuneiforme intermedium",
    desc: "Ayak kemerinin ortasında yer alan kama şeklindeki kemiktir."
  },
  Lateral_cuneiform_bone: {
    title: "Dış Kamamsı Kemik", colloquial: "Ayak tarağı köprü kemiği", latin: "Os cuneiforme laterale",
    desc: "Ayağın orta-dış kısmında yük dağılımını sağlayan kamamsı kemiktir."
  },
  Sesamoid_bones_of_foot: {
    title: "Ayak Susamsı Kemikleri", colloquial: "Başparmak altı küçük kemikler", latin: "Ossa sesamoidea",
    desc: "Ayak başparmağının altında tendon içinde yer alan, yürüme anında basıncı emen küçük kemiklerdir."
  }
};

// Ham Z-Anatomy mesh isminden akıllıca bilgi üreten ana fonksiyon
export function getSkeletonInfo(rawName) {
  // 1. Sondaki _1, _2 gibi Blender kopya eklerini temizle
  let clean = rawName.replace(/_\d+$/, '');

  // 2. Doğrudan sözlükte varsa getir
  if (skeletonDictionary[clean]) return skeletonDictionary[clean];

  // 3. Z-Anatomy'nin sonuna eklediği 'l' (sol) veya 'r' (sağ) harfini kontrol et
  let side = "";
  if (clean.endsWith('l') || clean.endsWith('r')) {
    const withoutSide = clean.slice(0, -1);
    const sideLabel = clean.endsWith('l') ? " (Sol)" : " (Sağ)";
    if (skeletonDictionary[withoutSide]) {
      const base = skeletonDictionary[withoutSide];
      return { ...base, title: base.title + sideLabel };
    }
    // Dinamik kurallar için de (ör: Costal_cartilage...l) yan harfi ayır
    if (
      withoutSide.includes('rib') ||
      withoutSide.includes('hand') ||
      withoutSide.includes('foot') ||
      withoutSide.includes('bone') ||
      withoutSide.includes('cartilage')
    ) {
      clean = withoutSide;
      side = sideLabel;
    }
  }

  // 4. DİNAMİK KURALLAR: OMURLAR (C3-C7, T1-T12, L1-L5)
  const vertMatch = clean.match(/^Vertebra_([CTL])(\d+)$/);
  if (vertMatch) {
    const [, region, num] = vertMatch;
    if (region === 'C') {
      return {
        title: `${num}. Boyun Omuru (C${num})`,
        colloquial: "Boyun omuru",
        latin: `Vertebra cervicalis ${num}`,
        desc: "Boyun bölgesinde yer alır. Başın ağırlığını taşır, omuriliği korur ve boynun esnek hareketini sağlar."
      };
    }
    if (region === 'T') {
      return {
        title: `${num}. Göğüs (Sırt) Omuru (T${num})`,
        colloquial: "Sırt omuru",
        latin: `Vertebra thoracica ${num}`,
        desc: "Sırt bölgesinde yer alır. Kaburgalarla eklem yaparak göğüs kafesinin arka duvarını oluşturur ve omuriliği korur."
      };
    }
    if (region === 'L') {
      return {
        title: `${num}. Bel Omuru (L${num})`,
        colloquial: "Bel omuru",
        latin: `Vertebra lumbalis ${num}`,
        desc: "Omurganın en kalın ve en güçlü omurlarındandır. Üst gövdenin yükünü taşır ve belin eğilip doğrulmasını sağlar."
      };
    }
  }

  // 5. KABURGALAR (1-12)
  const ribMatch = clean.match(/^([A-Za-z]+)_rib$/);
  if (ribMatch && ordinalTR[ribMatch[1]]) {
    const numStr = ordinalTR[ribMatch[1]];
    const isFloating = ribMatch[1] === "Eleventh" || ribMatch[1] === "Twelfth";
    return {
      title: `${numStr} Kaburga${side}`,
      colloquial: isFloating ? "Yüzen kaburga" : "Kaburga kemiği",
      latin: `Costa ${numStr}`,
      desc: isFloating
        ? "Ön ucu göğüs kemiğine bağlanmayan serbest (yüzen) kaburgadır. Böbrekleri ve arka karın organlarını korur."
        : "Göğüs kafesini oluşturan kavisli kemiktir. Kalp ve akciğerleri korur, nefes alıp vermede görev yapar."
    };
  }

  // 6. KABURGA KIKIRDAKLARI
  const costalMatch = clean.match(/^Costal_cartilage_of_([a-z]+)_rib$/);
  if (costalMatch) {
    const key = costalMatch[1].charAt(0).toUpperCase() + costalMatch[1].slice(1);
    const numStr = ordinalTR[key] || "";
    return {
      title: `${numStr} Kaburga Kıkırdağı${side}`,
      colloquial: "Kaburga kıkırdağı",
      latin: "Cartilago costalis",
      desc: "Kaburgayı ön tarafta iman tahtasına (sternum) bağlayan esnek kıkırdaktır. Nefes alırken göğüs kafesinin genişlemesini sağlar."
    };
  }

  // 7. EL VE AYAK TARAK KEMİKLERİ
  const metaMatch = clean.match(/^([A-Za-z]+)_(metacarpal|metatarsal)_bone$/);
  if (metaMatch && ordinalTR[metaMatch[1]]) {
    const numStr = ordinalTR[metaMatch[1]];
    const isHand = metaMatch[2] === "metacarpal";
    return {
      title: `${numStr} ${isHand ? "El" : "Ayak"} Tarak Kemiği${side}`,
      colloquial: isHand ? "Avuç içi kemiği" : "Ayak tarağı kemiği",
      latin: isHand ? `Os metacarpi ${numStr}` : `Os metatarsi ${numStr}`,
      desc: isHand
        ? "El bileği ile parmaklar arasında köprü kurar, avuç içinin iskeletini ve kavrama gücünü oluşturur."
        : "Ayak bileği ile ayak parmakları arasında yer alır. Yürürken ve koşarken yerden itiş gücünü sağlar."
    };
  }

  // 8. EL VE AYAK PARMAK KEMİKLERİ (FALANKS)
  const phalanxMatch = clean.match(/^(Proximal|Middle|Distal)_phalanx_of_([a-z]+)_finger_of_(hand|foot)$/);
  if (phalanxMatch) {
    const [, type, finger, limb] = phalanxMatch;
    const isHand = limb === "hand";
    const pInfo = phalanxTypeTR[type];
    const fName = fingerTR[finger] || finger;
    return {
      title: `${isHand ? "El" : "Ayak"} ${fName} - ${pInfo.tr}${side}`,
      colloquial: isHand ? "El parmak kemiği" : "Ayak parmak kemiği",
      latin: pInfo.latin,
      desc: isHand
        ? "İnce motor becerileri, tutma ve kavrama hareketlerini sağlayan el parmak kemiğidir."
        : "Yürürken denge kurmayı ve adım atarken yerden destek almayı sağlayan ayak parmak kemiğidir."
    };
  }

  // 9. DİŞLER
  const toothMatch = clean.match(/^(Upper|Lower)_(.+)$/);
  if (toothMatch) {
    const jaw = toothMatch[1] === "Upper" ? "Üst" : "Alt";
    const tType = toothMatch[2];
    const toothMap = {
      medial_incisor: { tr: "Orta Kesici Diş", col: "Ön diş", lat: "Dens incisivus medialis", d: "Besinleri ısırmaya ve kesmeye yarar." },
      lateral_incisor: { tr: "Yan Kesici Diş", col: "Ön yan diş", lat: "Dens incisivus lateralis", d: "Besinleri kesmeye ve parçalamaya yardım eder." },
      canine: { tr: "Köpek Dişi", col: "Köpek dişi", lat: "Dens caninus", d: "Sivri ucuyla besinleri koparmaya yarar." },
      first_premolar: { tr: "1. Küçük Azı Dişi", col: "Küçük azı dişi", lat: "Dens premolaris primus", d: "Besinleri ezerek öğütmeye başlar." },
      second_premolar: { tr: "2. Küçük Azı Dişi", col: "Küçük azı dişi", lat: "Dens premolaris secundus", d: "Besinleri ezip öğütmeye yardımcı olur." },
      first_molar_tooth: { tr: "1. Büyük Azı Dişi", col: "Azı dişi", lat: "Dens molaris primus", d: "Geniş yüzeyiyle besinleri güçlü şekilde öğütür." },
      second_molar_tooth: { tr: "2. Büyük Azı Dişi", col: "Azı dişi", lat: "Dens molaris secundus", d: "Besinlerin tamamen parçalanıp yutulmaya hazır hale gelmesini sağlar." }
    };
    if (toothMap[tType]) {
      const t = toothMap[tType];
      return {
        title: `${jaw} ${t.tr}`,
        colloquial: `${jaw} ${t.col}`,
        latin: t.lat,
        desc: t.d
      };
    }
  }

  return null;
}
