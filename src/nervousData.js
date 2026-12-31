// Sinir Sistemi ve Duyu Organları Veri Tabanı (Türkçe, Halk Dili, Latince ve Görevler)

export const nervousDictionary = {
  // --- BEYİN VE BEYİN SAPI YAPILARI ---
  Corpus_callosum: {
    title: "Korpus Kallozum", colloquial: "Beyin yarımküreleri köprüsü", latin: "Corpus callosum",
    desc: "Sağ ve sol beyin yarımkürelerini birbirine bağlayan ve aralarındaki tüm bilgi alışverişini sağlayan en büyük sinir lifi demetidir."
  },
  Thalamus: {
    title: "Talamus", colloquial: "Beynin duyu santrali", latin: "Thalamus",
    desc: "Koku hariç tüm duyuların (görme, işitme, dokunma, ağrı) beyin kabuğuna gitmeden önce uğrayıp filtrelendiği ana aktarma merkezidir."
  },
  Hypothalamus: {
    title: "Hipotalamus", colloquial: "Vücudun termostatı ve hormon yöneticisi", latin: "Hypothalamus",
    desc: "Vücut ısısı, açlık, susuzluk, uyku döngüsü, stres tepkisi ve hipofiz bezi üzerinden hormon dengesini yönetir."
  },
  Hippocampus: {
    title: "Hipokampus", colloquial: "Hafıza ve yön bulma merkezi", latin: "Hippocampus",
    desc: "Kısa süreli anıların uzun süreli hafızaya aktarılmasında ve mekânsal yön bulmada temel rol oynar."
  },
  Amygdaloid_body: {
    title: "Amigdala", colloquial: "Korku ve duygu merkezi", latin: "Corpus amygdaloideum",
    desc: "Korku, tehlike algısı, öfke ve duygusal hafızanın işlenmesinden sorumlu limbik sistem yapısıdır."
  },
  Precentral_gyrus: {
    title: "Precentral Girus (Birincil Motor Korteks)", colloquial: "İstemli hareket merkezi", latin: "Gyrus precentralis",
    desc: "Vücuttaki tüm istemli kas hareketlerini başlatan ve yöneten ana beyin bölgesidir."
  },
  Postcentral_gyrus: {
    title: "Postcentral Girus (Birincil Duyu Korteksi)", colloquial: "Dokunma ve his merkezi", latin: "Gyrus postcentralis",
    desc: "Vücuttan gelen dokunma, basınç, sıcaklık ve ağrı duyularının algılandığı beyin kabuğu bölgesidir."
  },
  Central_sulcus: {
    title: "Santral Sulkus (Rolando Yarığı)", colloquial: "Motor ve duyu sınır yarığı", latin: "Sulcus centralis",
    desc: "Ön (frontal) lob ile yan (parietal) lobu birbirinden ayıran ana beyin yarığıdır."
  },
  Calcarine_sulcus: {
    title: "Kalkarin Sulkus", colloquial: "Görme merkezi yarığı", latin: "Sulcus calcarinus",
    desc: "Beynin arka (oksipital) lobunda yer alır; birincil görme korteksi bu yarığın çevresindedir."
  },
  Caudate_nucleus: {
    title: "Kaudat Çekirdek", colloquial: "Hareket ve alışkanlık merkezi", latin: "Nucleus caudatus",
    desc: "Hareketlerin akıcı planlanmasında, öğrenmede ve alışkanlıkların oluşmasında görevli bazal gangliyon yapısıdır."
  },
  Putamen: {
    title: "Putamen", colloquial: "Motor koordinasyon çekirdeği", latin: "Putamen",
    desc: "İstemli hareketlerin düzenlenmesine ve ince motor becerilerin öğrenilmesine yardımcı olur."
  },
  Globus_pallidus: {
    title: "Globus Pallidus", colloquial: "Hareket dengeleyici çekirdek", latin: "Globus pallidus",
    desc: "İstemsiz ve aşırı kas hareketlerini frenleyerek pürüzsüz hareket yapılmasını sağlar."
  },
  Fornix: {
    title: "Forniks", colloquial: "Hafıza sinir kemeri", latin: "Fornix",
    desc: "Hipokampustan çıkan sinyalleri hipotalamus ve diğer limbik bölgelere taşıyan C şeklindeki lif demetidir."
  },
  Midbrain: {
    title: "Orta Beyin", colloquial: "Beyin sapı üst bölümü", latin: "Mesencephalon",
    desc: "Görme ve işitme reflekslerini, göz hareketlerini ve uyanıklık durumunu yöneten beyin sapı parçasıdır."
  },
  Pons: {
    title: "Pons (Varol Köprüsü)", colloquial: "Beyin sapı köprüsü", latin: "Pons",
    desc: "Beyin, beyincik ve omurilik arasında köprü kurar; solunum ritmi, uyku ve yüz hareketlerinde görevlidir."
  },
  Medulla_oblongata: {
    title: "Omurilik Soğanı", colloquial: "Hayat düğümü", latin: "Medulla oblongata",
    desc: "Kalp atışı, solunum, kan basıncı, yutma ve öksürme gibi hayati refleksleri otomatik olarak yönetir."
  },
  Lateral_ventricle: {
    title: "Yan Karıncık (Lateral Ventrikül)", colloquial: "Beyin sıvı boşluğu", latin: "Ventriculus lateralis",
    desc: "Beyni darbelere karşı koruyan beyin-omurilik sıvısının (BOS) üretildiği ve dolaştığı en büyük iç boşluktur."
  },
  Third_ventricle: {
    title: "Üçüncü Karıncık", colloquial: "Orta beyin sıvı boşluğu", latin: "Ventriculus tertius",
    desc: "İki talamus arasında yer alan ve beyin-omurilik sıvısının dolaşımını sağlayan dar boşluktur."
  },
  Fourth_ventricle: {
    title: "Dördüncü Karıncık", colloquial: "Beyincik önü sıvı boşluğu", latin: "Ventriculus quartus",
    desc: "Pons ile beyincik arasında bulunur; BOS sıvısının omurilik kanalına geçişini sağlar."
  },

  // --- 12 KRANİYAL (KAFA) SİNİRİ ---
  "Olfactory_nerve_(I)": {
    title: "Koku Siniri (1. Kafa Siniri)", colloquial: "Koku alma siniri", latin: "N. olfactorius (CN I)",
    desc: "Burun boşluğundaki koku reseptörlerinden aldığı koku sinyallerini doğrudan beyne iletir."
  },
  "Optic_nerve_(II)": {
    title: "Görme Siniri (2. Kafa Siniri)", colloquial: "Göz siniri", latin: "N. opticus (CN II)",
    desc: "Gözün retina tabakasında oluşan görüntü sinyallerini beynin görme merkezine taşır."
  },
  Optic_chiasm: {
    title: "Optik Kiazma", colloquial: "Görme sinirleri çaprazı", latin: "Chiasma opticum",
    desc: "İki gözden gelen görme sinirlerinin kısmen çaprazlaşarak beyne geçtiği kavşak noktasıdır."
  },
  "Oculomotor_nerve_(III)": {
    title: "Göz Hareket Siniri (3. Kafa Siniri)", colloquial: "Göz kası siniri", latin: "N. oculomotorius (CN III)",
    desc: "Göz küresini hareket ettiren kasların çoğunu, üst göz kapağını kaldırmayı ve göz bebeği küçülmesini yönetir."
  },
  "Trochlear_nerve_(IV)": {
    title: "Troklear Sinir (4. Kafa Siniri)", colloquial: "Göz eğik kas siniri", latin: "N. trochlearis (CN IV)",
    desc: "Gözün aşağı ve içe bakmasını sağlayan üst eğik göz kasını (m. obliquus superior) çalıştırır."
  },
  "Trigeminal_nerve_(V)": {
    title: "Üçüz Sinir (5. Kafa Siniri)", colloquial: "Yüz duyu ve çiğneme siniri", latin: "N. trigeminus (CN V)",
    desc: "Yüzün dokunma, ağrı ve sıcaklık duyusunu alır; ayrıca çiğneme kaslarını çalıştırır."
  },
  "Abducens_nerve_(VI)": {
    title: "Abdusens Siniri (6. Kafa Siniri)", colloquial: "Göz dışa bakış siniri", latin: "N. abducens (CN VI)",
    desc: "Göz küresinin dışa (şakak yönüne) doğru dönmesini sağlayan dış düz kası yönetir."
  },
  "Facial_nerve_(VII)": {
    title: "Yüz Siniri (7. Kafa Siniri)", colloquial: "Mimik siniri", latin: "N. facialis (CN VII)",
    desc: "Tüm yüz mimik kaslarını çalıştırır; dilin ön kısmından tat duyusunu alır ve gözyaşı/tükürük bezlerini uyarır."
  },
  "Vestibulocochlear_nerve_(VIII)": {
    title: "İşitme ve Denge Siniri (8. Kafa Siniri)", colloquial: "Kulak siniri", latin: "N. vestibulocochlearis (CN VIII)",
    desc: "İç kulaktan gelen ses (işitme) ve baş pozisyonu (denge) bilgilerini beyne taşır."
  },
  "Glossopharyngeal_nerve_(IX)": {
    title: "Dil-Yutak Siniri (9. Kafa Siniri)", colloquial: "Yutak ve tat siniri", latin: "N. glossopharyngeus (CN IX)",
    desc: "Dilin arka kısmından tat duyusunu alır, yutma refleksine ve öğürme refleksine katılır."
  },
  "Vagus_nerve_(X)": {
    title: "Vagus Siniri (10. Kafa Siniri)", colloquial: "Gezgin sinir / İç organ ana siniri", latin: "N. vagus (CN X)",
    desc: "Vücuttaki en uzun kafa siniridir. Kalp hızını yavaşlatır, sindirimi, solunumu ve ses tellerini yönetir."
  },
  "Accessory_nerve_(XI)": {
    title: "Aksesuar Sinir (11. Kafa Siniri)", colloquial: "Boyun ve omuz kaldırma siniri", latin: "N. accessorius (CN XI)",
    desc: "Başı çeviren (SKM) ve omuzları yukarı kaldıran (trapez) kasları yönetir."
  },
  "Hypoglossal_nerve_(XII)": {
    title: "Dil Altı Siniri (12. Kafa Siniri)", colloquial: "Dil hareket siniri", latin: "N. hypoglossus (CN XII)",
    desc: "Konuşma ve yutma sırasında dilin tüm hareketlerini sağlayan kasları kontrol eder."
  },

  // --- OMURİLİK VE ANA PERİFERİK SİNİRLER ---
  Cauda_equina: {
    title: "Kauda Ekuina", colloquial: "At kuyruğu sinir demeti", latin: "Cauda equina",
    desc: "Omuriliğin bel hizasında sonlanmasından sonra omurga kanalı içinde aşağı uzanan kalın sinir kökü demetidir."
  },
  White_matter_of_spinal_cord: {
    title: "Omurilik Ak Maddesi", colloquial: "Omurilik ana kablo hattı", latin: "Substantia alba medullae spinalis",
    desc: "Beyin ile vücut arasında yukarı ve aşağı yönde elektrik sinyallerini taşıyan miyelinli sinir yollarından oluşur."
  },
  Sympathetic_trunk: {
    title: "Sempatik Sinir Zinciri", colloquial: "Savaş ya da kaç sinir hattı", latin: "Truncus sympathicus",
    desc: "Omurganın iki yanında uzanır; stres ve tehlike anında kalp hızını, solunumu ve dikkati artıran otonom hattır."
  },
  Sciatic_nerve: {
    title: "Siyatik Sinir", colloquial: "Vücudun en kalın ve uzun siniri", latin: "N. ischiadicus",
    desc: "Bel ve kalçadan çıkıp bacağın arkasından ayağa kadar uzanır. Bel fıtığı baskısında şiddetli bacak ağrısına (siyatik) yol açar."
  },
  Femoral_nerve: {
    title: "Femoral Sinir", colloquial: "Uyluk ön yüz siniri", latin: "N. femoralis",
    desc: "Ön uyluk kaslarını (quadriceps) çalıştırarak dizin açılmasını sağlar ve bacağın ön-iç yüzünün duyusunu alır."
  },
  Tibial_nerve: {
    title: "Tibial Sinir", colloquial: "Baldır ve ayak tabanı siniri", latin: "N. tibialis",
    desc: "Siyatik sinirin ana dalıdır; baldır kaslarını çalıştırıp parmak ucunda yükselmeyi ve ayak tabanı hissini sağlar."
  },
  Common_fibular_nerve: {
    title: "Ortak Peroneal (Fibular) Sinir", colloquial: "Ayak kaldırma siniri", latin: "N. fibularis communis",
    desc: "Diz dış yanından geçer; ayağı yukarı kaldırmayı sağlar. Hasarında 'düşük ayak' tablosu gelişir."
  },
  Median_nerve: {
    title: "Median Sinir", colloquial: "Karpal tünel siniri", latin: "N. medianus",
    desc: "Önkolun ortasından avuç içine iner. El bileğinde sıkışması Karpal Tünel Sendromu'na (parmaklarda uyuşma) yol açar."
  },
  Ulnar_nerve: {
    title: "Ulnar Sinir", colloquial: "Dirsek elektriklenme siniri", latin: "N. ulnaris",
    desc: "Dirseğin iç çıkıntısından yüzeyel geçer (dirseği çarpınca elektriklenme hissi veren sinirdir) ve serçe/yüzük parmağını besler."
  },
  Radial_nerve: {
    title: "Radial Sinir", colloquial: "Bilek ve parmak açma siniri", latin: "N. radialis",
    desc: "Üst kol kemiğinin arkasından dolanır; triceps kasını, el bileğini ve parmakları geriye açan kasları yönetir."
  },
  Axillary_nerve: {
    title: "Aksiller Sinir", colloquial: "Omuz kası siniri", latin: "N. axillaris",
    desc: "Koltuk altından omuza döner; deltoid kasını çalıştırarak kolun yana kaldırılmasını sağlar."
  },
  Musculocutaneous_nerve: {
    title: "Muskulokütanöz Sinir", colloquial: "Pazı (Biceps) siniri", latin: "N. musculocutaneus",
    desc: "Kolun ön yüzündeki biceps kasını çalıştırır ve önkolun dış kenarının dokunma duyusunu alır."
  },
  Intercostal_nerves: {
    title: "İnterkostal Sinirler", colloquial: "Kaburga arası sinirler", latin: "Nn. intercostales",
    desc: "Kaburgaların alt kenarı boyunca uzanır; solunum kaslarını çalıştırır ve göğüs/karın derisinin duyusunu alır."
  },
  Pudendal_nerve: {
    title: "Pudendal Sinir", colloquial: "Pelvik taban ana siniri", latin: "N. pudendus",
    desc: "Leğen tabanı kaslarını, idrar-dışkı tutma kontrolünü ve genital bölgenin duyusunu yönetir."
  },

  // --- GÖZ VE KULAK DUYU YAPILARI ---
  Cornea: {
    title: "Kornea", colloquial: "Gözün saydam ön tabakası", latin: "Cornea",
    desc: "Gözün en önünde bulunan saat camı şeklindeki saydam tabakadır; ışığın göze girerken ilk kırıldığı yerdir."
  },
  Iris: {
    title: "İris", colloquial: "Gözün renkli kısmı", latin: "Iris",
    desc: "Göz bebeğinin boyutunu değiştirerek göze giren ışık miktarını ayarlayan renkli kas halkasıdır."
  },
  Lens: {
    title: "Göz Merceği (Lens)", colloquial: "Doğal göz lensi", latin: "Lens",
    desc: "Yakın ve uzak nesnelere net odaklanabilmek için kalınlığını değiştirerek ışığı retina üzerine odaklar."
  },
  Retina: {
    title: "Retina (Ağ Tabaka)", colloquial: "Gözün görüntü sensörü", latin: "Retina",
    desc: "Işığı elektrik sinyallerine dönüştürerek görme siniri aracılığıyla beyne gönderen ışığa duyarlı tabakadır."
  },
  Sclera: {
    title: "Sklera", colloquial: "Göz akı", latin: "Sclera",
    desc: "Göz küresine şeklini veren ve iç yapıları koruyan sert, beyaz bağ dokusu tabakasıdır."
  },
  Vitreous_body: {
    title: "Vitröz Cisim", colloquial: "Göz içi jeli", latin: "Corpus vitreum",
    desc: "Göz küresinin içini dolduran, gözün yuvarlak şeklini koruyan şeffaf jel benzeri maddedir."
  },
  Lacrimal_gland: {
    title: "Gözyaşı Bezi", colloquial: "Gözyaşı üreten bez", latin: "Glandula lacrimalis",
    desc: "Göz çukurunun üst-dış köşesinde yer alır; gözü nemlendiren ve koruyan gözyaşını üretir."
  },
  Cochlea: {
    title: "Koklea (Salyangoz)", colloquial: "İç kulak işitme organı", latin: "Cochlea",
    desc: "Salyangoz kabuğu şeklindeki iç kulak yapısıdır; ses titreşimlerini sinir sinyallerine çevirir."
  },
  Tympanic_membrane: {
    title: "Timpanik Membran", colloquial: "Kulak zarı", latin: "Membrana tympanica",
    desc: "Dış kulak ile orta kulağı ayırır; havadan gelen ses dalgalarıyla titreşerek sesi kemikçiklere aktarır."
  },
  Auditory_tube: {
    title: "Östaki Borusu", colloquial: "Kulak basınç dengeleme kanalı", latin: "Tuba auditiva",
    desc: "Orta kulağı genize bağlayarak kulak zarının iki tarafındaki hava basıncını eşitler."
  }
};

// Ham Z-Anatomy sinir sistemi isminden akıllı Türkçe bilgi üretici
export function getNervousInfo(rawName) {
  let clean = rawName.replace(/_\d+$/, '').replace(/[()*']/g, '');

  if (nervousDictionary[rawName]) return nervousDictionary[rawName];
  if (nervousDictionary[clean]) return nervousDictionary[clean];

  // Sondaki 'l' (sol) veya 'r' (sağ) harfini ayır
  let side = "";
  if (clean.endsWith('l') || clean.endsWith('r')) {
    const withoutSide = clean.slice(0, -1);
    const sideLabel = clean.endsWith('l') ? " (Sol)" : " (Sağ)";
    if (nervousDictionary[withoutSide]) {
      const base = nervousDictionary[withoutSide];
      return { ...base, title: base.title + sideLabel };
    }
    // Parantezli kafa sinirleri için (örn: Vagus_nerve_(X)l -> Vagus_nerve_(X))
    const rawWithoutSide = rawName.replace(/_\d+$/, '').slice(0, -1);
    if (nervousDictionary[rawWithoutSide]) {
      const base = nervousDictionary[rawWithoutSide];
      return { ...base, title: base.title + sideLabel };
    }
    clean = withoutSide;
    side = sideLabel;
  }

  const lower = clean.toLowerCase();
  const readable = clean.replace(/_/g, ' ');

  if (lower.includes('brachial_plexus')) {
    return {
      title: `Brakiyal Pleksus Yapısı${side}`,
      colloquial: "Kol sinir ağı",
      latin: readable,
      desc: "Boyundan çıkıp omuz, kol ve ele giden tüm motor ve duyu sinirlerini dağıtan ana sinir ağıdır."
    };
  }
  if (lower.includes('gyrus') || lower.includes('gyri')) {
    return {
      title: `Beyin Kıvrımı (Girus)${side}`,
      colloquial: "Beyin kabuğu kıvrımı",
      latin: readable,
      desc: "Beyin kabuğunun (korteks) yüzey alanını artırarak daha fazla sinir hücresi barındırmasını sağlayan kıvrım bölgesidir."
    };
  }
  if (lower.includes('sulcus') || lower.includes('sulci') || lower.includes('fis-')) {
    return {
      title: `Beyin Yarığı (Sulkus)${side}`,
      colloquial: "Beyin oluğu",
      latin: readable,
      desc: "Beyin kabuğundaki kıvrımları ve işlevsel lobları birbirinden ayıran anatomik oluktur."
    };
  }
  if (lower.includes('cerebell') || lower.includes('vermis') || lower.includes('flocculus') || lower.includes('culmen') || lower.includes('declive') || lower.includes('lobule')) {
    return {
      title: `Beyincik Yapısı${side}`,
      colloquial: "Denge ve koordinasyon merkezi",
      latin: readable,
      desc: "Vücut dengesini, duruşu ve ince kas koordinasyonunu sağlayan beyincik (cerebellum) bölümüdür."
    };
  }
  if (lower.includes('tract') || lower.includes('fasciculus')) {
    return {
      title: `Omurilik Sinir Yolu (Traktus)${side}`,
      colloquial: "Beyin-omurilik iletişim hattı",
      latin: readable,
      desc: "Beyin ile omurilik arasında motor emirleri veya duyu sinyallerini ileten sinir lifi demetidir."
    };
  }
  if (lower.includes('nucleus') || lower.includes('nuclei')) {
    return {
      title: `Sinir Çekirdeği (Nükleus)${side}`,
      colloquial: "Beyin içi kontrol düğümü",
      latin: readable,
      desc: "Merkezi sinir sisteminde belirli bir görevi (hareket, duyu veya refleks) yöneten sinir hücresi topluluğudur."
    };
  }
  if (lower.includes('ganglion') || lower.includes('ganglia')) {
    return {
      title: `Sinir Düğümü (Gangliyon)${side}`,
      colloquial: "Sinir aktarma istasyonu",
      latin: readable,
      desc: "Merkezi sinir sistemi dışında yer alan, sinyalleri aktaran ve işleyen sinir hücresi kümesidir."
    };
  }
  if (lower.includes('eyeball') || lower.includes('lacrimal') || lower.includes('zonular')) {
    return {
      title: `Göz ve Gözyaşı Yapısı${side}`,
      colloquial: "Görme organı parçası",
      latin: readable,
      desc: "Görme işlevini veya gözün nemlenip korunmasını destekleyen anatomik yapıdır."
    };
  }
  if (lower.includes('nerve') || lower.includes('branch') || lower.includes('root')) {
    return {
      title: `Periferik Sinir Dalı${side}`,
      colloquial: "Vücut sinir hattı",
      latin: readable,
      desc: "Beyin ve omurilikten gelen hareket emirlerini kaslara, dokunma/ağrı duyularını ise merkeze taşıyan sinir dalıdır."
    };
  }

  return {
    title: `${readable}${side}`,
    colloquial: "Sinir sistemi yapısı",
    latin: readable,
    desc: "Sinir sisteminin sinyal iletimi ve yönetiminden sorumlu anatomik parçasıdır."
  };
}
