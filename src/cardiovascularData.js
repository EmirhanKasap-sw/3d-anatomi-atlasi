// Dolaşım Sistemi Veri Tabanı (Türkçe, Halk Dili, Latince ve Görevler)

export const cardioDictionary = {
  // --- KALP ODACIKLARI VE KAPAKÇIKLAR ---
  Left_ventricle: {
    title: "Sol Karıncık", colloquial: "Kalbin ana pompası", latin: "Ventriculus sinister",
    desc: "Kalbin en kalın kas duvarına sahip odacığıdır. Akciğerlerden gelen oksijenden zengin temiz kanı Aort aracılığıyla tüm vücuda pompalar."
  },
  Right_ventricle: {
    title: "Sağ Karıncık", colloquial: "Kalp sağ alt odacık", latin: "Ventriculus dexter",
    desc: "Vücuttan dönen oksijeni azalmış kirli kanı akciğer atardamarı üzerinden temizlenmek üzere akciğerlere pompalar."
  },
  Left_atrium: {
    title: "Sol Kulakçık", colloquial: "Kalp sol üst odacık", latin: "Atrium sinistrum",
    desc: "Akciğer toplardamarlarından gelen temiz kanı karşılar ve mitral kapak üzerinden sol karıncığa aktarır."
  },
  Right_atrium: {
    title: "Sağ Kulakçık", colloquial: "Kalp sağ üst odacık", latin: "Atrium dextrum",
    desc: "Üst ve alt ana toplardamarlarla vücuttan dönen kirli kanı toplar ve sağ karıncığa gönderir."
  },
  Left_coronary_artery: {
    title: "Sol Koroner Atardamar", colloquial: "Kalbi besleyen sol damar", latin: "A. coronaria sinistra",
    desc: "Kalp kasının büyük bölümüne (özellikle sol karıncığa) oksijenli kan taşır. Tıkanması kalp krizine yol açar."
  },
  Right_coronary_artery: {
    title: "Sağ Koroner Atardamar", colloquial: "Kalbi besleyen sağ damar", latin: "A. coronaria dextra",
    desc: "Kalbin sağ tarafını, alt duvarını ve ritim merkezini (SA/AV düğümleri) besler."
  },
  Anterior_interventricular_artery: {
    title: "Ön İnterventriküler Atardamar (LAD)", colloquial: "Kalbin ana besleyici dalı", latin: "Ramus interventricularis anterior",
    desc: "Sol koroner arterin en kritik dalıdır. Sol karıncığın ön duvarını ve kalp bölmesini besler."
  },
  Circumflex_artery_of_heart: {
    title: "Sirkumfleks Atardamar (LCx)", colloquial: "Kalp yan besleyici damarı", latin: "Ramus circumflexus",
    desc: "Kalbin sol yan ve arka duvarını dolaşarak besleyen koroner damardır."
  },
  Coronary_sinus: {
    title: "Koroner Sinüs", colloquial: "Kalbin ana toplardamarı", latin: "Sinus coronarius",
    desc: "Kalp kasını besledikten sonra kirlenen kanı toplayıp doğrudan sağ kulakçığa boşaltır."
  },
  Great_cardiac_vein: {
    title: "Büyük Kalp Toplardamarı", colloquial: "Kalp ön toplardamarı", latin: "V. cardiaca magna",
    desc: "Kalbin ön yüzündeki kirli kanı toplayarak koroner sinüse taşır."
  },

  // --- ANA DAMARLAR (AORT, VENA CAVA, AKCİĞER) ---
  Ascending_aorta: {
    title: "Çıkan Aort", colloquial: "Ana atardamar başlangıcı", latin: "Aorta ascendens",
    desc: "Sol karıncıktan çıktığı ilk bölümdür. Kalbi besleyen koroner atardamarlar buradan ayrılır."
  },
  Aortic_arch: {
    title: "Aort Kavisi", colloquial: "Ana atardamar kemeri", latin: "Arcus aortae",
    desc: "Kalbin üstünde kavis yaparak başa, beyne ve kollara giden üç büyük ana atardamarı verir."
  },
  Thoracic_aorta: {
    title: "Göğüs Aortu", colloquial: "Göğüs ana atardamarı", latin: "Aorta thoracica",
    desc: "Göğüs boşluğunda omurga boyunca aşağı iner; kaburga araları, yemek borusu ve bronşları besler."
  },
  Abdominal_aorta: {
    title: "Karın Aortu", colloquial: "Karın ana atardamarı", latin: "Aorta abdominalis",
    desc: "Diyaframdan geçtikten sonra karın içi organlara (karaciğer, mide, böbrek, bağırsak) ve bacaklara kan dağıtır."
  },
  Superior_vena_cava: {
    title: "Üst Ana Toplardamar", colloquial: "Üst vücut ana toplardamarı", latin: "V. cava superior",
    desc: "Baş, boyun, kollar ve üst göğüsten gelen kirli kanı kalbin sağ kulakçığına getirir."
  },
  "Inferior_vena_cava_(thoracic_part)": {
    title: "Alt Ana Toplardamar (Göğüs Bölümü)", colloquial: "Alt vücut ana toplardamarı", latin: "V. cava inferior (pars thoracica)",
    desc: "Bacaklar ve karın organlarından toplanan kirli kanı diyaframı geçip sağ kulakçığa ulaştırır."
  },
  "Inferior_vena_cava_(abdominal_part)": {
    title: "Alt Ana Toplardamar (Karın Bölümü)", colloquial: "Karın ana toplardamarı", latin: "V. cava inferior (pars abdominalis)",
    desc: "Vücudun en geniş toplardamarıdır; karın organları ve alt ekstremitelerin kirli kanını kalbe taşır."
  },
  Pulmonary_trunk: {
    title: "Akciğer Atardamar Kökü", colloquial: "Akciğer ana damarı", latin: "Truncus pulmonalis",
    desc: "Sağ karıncıktan çıkıp sağ ve sol akciğer atardamarlarına ayrılır; kirli kanı oksijenlenmek üzere akciğerlere götürür."
  },
  Left_pulmonary_artery: {
    title: "Sol Akciğer Atardamarı", colloquial: "Sol akciğer damarı", latin: "A. pulmonalis sinistra",
    desc: "Kirli kanı temizlenmek üzere sol akciğere taşır."
  },
  Right_pulmonary_artery: {
    title: "Sağ Akciğer Atardamarı", colloquial: "Sağ akciğer damarı", latin: "A. pulmonalis dextra",
    desc: "Kirli kanı temizlenmek üzere sağ akciğere taşır."
  },
  Brachiocephalic_trunk: {
    title: "Brakiyosefalik Kök", colloquial: "Sağ kol ve baş ana damarı", latin: "Truncus brachiocephalicus",
    desc: "Aort kavisinden çıkan ilk büyük daldır; sağ şah damarı ve sağ kol atardamarına ayrılır."
  },

  // --- BAŞ VE BOYUN DAMARLARI ---
  Left_common_carotid_artery: {
    title: "Sol Ana Karotis Atardamarı", colloquial: "Sol şah damarı", latin: "A. carotis communis sinistra",
    desc: "Aort kavisinden doğrudan çıkar ve boynun solundan başa, yüze ve beyne temiz kan taşır."
  },
  Right_common_carotid_artery: {
    title: "Sağ Ana Karotis Atardamarı", colloquial: "Sağ şah damarı", latin: "A. carotis communis dextra",
    desc: "Boynun sağından yukarı çıkarak başa ve beyne kan taşır; boyundan nabız hissedilen ana damardır."
  },
  Internal_carotid_artery: {
    title: "İç Karotis Atardamarı", colloquial: "Beyin şah damarı", latin: "A. carotis interna",
    desc: "Kafatası içine girerek beynin ön ve orta kısımları ile gözleri besleyen ana atardamardır."
  },
  External_carotid_artery: {
    title: "Dış Karotis Atardamarı", colloquial: "Yüz ve kafa derisi şah damarı", latin: "A. carotis externa",
    desc: "Yüz, çene, dil, tiroid bezi ve saçlı deriyi besleyen dallara ayrılır."
  },
  Internal_jugular_vein: {
    title: "İç Juguler Toplardamar", colloquial: "Boyun ana toplardamarı", latin: "V. jugularis interna",
    desc: "Beyinden, yüzden ve boyundan dönen kirli kanı kalbe taşıyan en büyük boyun toplardamarıdır."
  },
  External_jugular_vein: {
    title: "Dış Juguler Toplardamar", colloquial: "Yüzeyel boyun toplardamarı", latin: "V. jugularis externa",
    desc: "Boynun yan tarafında deri altında seyreder; başın dış kısımlarından kirli kan toplar."
  },
  Vertebral_artery: {
    title: "Omurga Atardamarı", colloquial: "Ense beyin damarı", latin: "A. vertebralis",
    desc: "Boyun omurlarının içinden geçerek beyincik ve beyin sapını besler."
  },
  Basilar_artery: {
    title: "Baziler Atardamar", colloquial: "Beyin sapı ana damarı", latin: "A. basilaris",
    desc: "İki vertebral arterin birleşmesiyle oluşur; beyin sapı, beyincik ve beynin arka kısmını besler."
  },
  Cavernous_sinus: {
    title: "Kavernöz Sinüs", colloquial: "Beyin tabanı toplardamar kesesi", latin: "Sinus cavernosus",
    desc: "Göz çukurunun hemen arkasında yer alan, gözden ve beyinden gelen toplardamar kanını toplayan kritik venöz yapıdır."
  },
  Superior_sagittal_sinus: {
    title: "Üst Sagital Sinüs", colloquial: "Beyin üst orta toplardamar kanalı", latin: "Sinus sagittalis superior",
    desc: "İki beyin yarımküresi arasında önden arkaya uzanır; beyin toplardamar kanını ve BOS sıvısını toplar."
  },

  // --- KOL VE EL DAMARLARI ---
  Left_subclavian_artery: {
    title: "Sol Köprücükaltı Atardamarı", colloquial: "Sol kol ana atardamarı", latin: "A. subclavia sinistra",
    desc: "Köprücük kemiğinin altından geçerek sol kola ve beyin sapına temiz kan taşır."
  },
  Right_subclavian_artery: {
    title: "Sağ Köprücükaltı Atardamarı", colloquial: "Sağ kol ana atardamarı", latin: "A. subclavia dextra",
    desc: "Köprücük kemiğinin altından geçerek sağ kola ve omurga atardamarına kan sağlar."
  },
  Axillary_artery: {
    title: "Koltukaltı Atardamarı", colloquial: "Koltuk altı ana damarı", latin: "A. axillaris",
    desc: "Köprücükaltı atardamarının devamıdır; omuz, göğüs duvarı ve kola kan taşır."
  },
  Brachial_artery: {
    title: "Kol Atardamarı", colloquial: "Tansiyon ölçülen kol damarı", latin: "A. brachialis",
    desc: "Üst kol boyunca uzanır. Tansiyon aletiyle kan basıncının ölçüldüğü ana damardır."
  },
  Radial_artery: {
    title: "Dış Önkol Atardamarı", colloquial: "Bilek nabız damarı", latin: "A. radialis",
    desc: "Önkolun başparmak tarafında seyreder. El bileğinden nabız sayılan ana atardamardır."
  },
  Ulnar_artery: {
    title: "İç Önkol Atardamarı", colloquial: "Önkol iç atardamarı", latin: "A. ulnaris",
    desc: "Önkolun serçe parmak tarafında uzanır ve avuç içi kemerini besler."
  },
  Median_cubital_vein: {
    title: "Orta Dirsek Toplardamarı", colloquial: "Kan alınan kol damarı", latin: "V. mediana cubiti",
    desc: "Dirsek iç yüzünde bulunur. Kan tahlili ve damar yolu açmada en sık kullanılan toplardamardır."
  },
  Cephalic_vein: {
    title: "Sefalik Toplardamar", colloquial: "Kol dış yüzeyel toplardamarı", latin: "V. cephalica",
    desc: "El sırtından başlayıp kolun dış kenarı boyunca omuza kadar çıkan yüzeyel toplardamardır."
  },
  Basilic_vein: {
    title: "Bazilik Toplardamar", colloquial: "Kol iç yüzeyel toplardamarı", latin: "V. basilica",
    desc: "Kolun iç yüzü boyunca yukarı uzanan büyük yüzeyel toplardamardır."
  },

  // --- KARIN VE İÇ ORGAN DAMARLARI ---
  Coeliac_trunk: {
    title: "Çölyak Kökü", colloquial: "Mide-karaciğer-dalak ana damarı", latin: "Truncus coeliacus",
    desc: "Karın aortundan çıkan ilk büyük daldır; mide, karaciğer, dalak ve pankreası besler."
  },
  Common_hepatic_artery: {
    title: "Ana Karaciğer Atardamarı", colloquial: "Karaciğer atardamarı", latin: "A. hepatica communis",
    desc: "Karaciğer, safra kesesi, mide ve onikiparmak bağırsağına oksijenli kan taşır."
  },
  Hepatic_portal_vein: {
    title: "Karaciğer Kapı Toplardamarı", colloquial: "Portal ven", latin: "V. portae hepatis",
    desc: "Bağırsaklardan emilen besinlerce zengin kanı işlenmek üzere karaciğere taşır."
  },
  Splenic_artery: {
    title: "Dalak Atardamarı", colloquial: "Dalak damarı", latin: "A. splenica",
    desc: "Dalağı, pankreası ve midenin bir kısmını besleyen kıvrımlı atardamardır."
  },
  Left_renal_artery: {
    title: "Sol Böbrek Atardamarı", colloquial: "Sol böbrek damarı", latin: "A. renalis sinistra",
    desc: "Süzülmek üzere yüksek basınçlı temiz kanı doğrudan sol böbreğe taşır."
  },
  Right_renal_artery: {
    title: "Sağ Böbrek Atardamarı", colloquial: "Sağ böbrek damarı", latin: "A. renalis dextra",
    desc: "Süzülmek üzere temiz kanı doğrudan sağ böbreğe taşır."
  },
  Superior_mesenteric_artery: {
    title: "Üst Bağırsak Atardamarı", colloquial: "İnce bağırsak ana damarı", latin: "A. mesenterica superior",
    desc: "İnce bağırsakların tamamını ve kalın bağırsağın ilk yarısını besler."
  },
  Inferior_mesenteric_artery: {
    title: "Alt Bağırsak Atardamarı", colloquial: "Kalın bağırsak alt damarı", latin: "A. mesenterica inferior",
    desc: "Kalın bağırsağın son bölümlerini ve rektumu besler."
  },

  // --- KALÇA VE BACAK DAMARLARI ---
  Common_iliac_artery: {
    title: "Ana İliak Atardamar", colloquial: "Leğen ana atardamarı", latin: "A. iliaca communis",
    desc: "Karın aortunun ikiye ayrılmasıyla oluşur; leğen organlarına ve bacaklara kan götürür."
  },
  Femoral_artery: {
    title: "Uyluk Atardamarı", colloquial: "Kasık / Bacak ana atardamarı", latin: "A. femoralis",
    desc: "Kasıktan bacağa inen en büyük bacak atardamarıdır. Anjiyo işlemlerinde sıkça giriş yolu olarak kullanılır."
  },
  Femoral_vein: {
    title: "Uyluk Toplardamarı", colloquial: "Bacak ana derin toplardamarı", latin: "V. femoralis",
    desc: "Bacaktaki derin kirli kanı yukarı, kalbe doğru taşır."
  },
  Popliteal_artery: {
    title: "Diz Arkası Atardamarı", colloquial: "Diz arkası damarı", latin: "A. poplitea",
    desc: "Diz ekleminin arkasından geçer ve alt bacak ile ayağı besleyen dallara ayrılır."
  },
  Great_saphenous_vein: {
    title: "Büyük Safen Toplardamarı", colloquial: "Vücudun en uzun toplardamarı", latin: "V. saphena magna",
    desc: "Ayak bileğinden kasığa kadar bacağın iç yüzünde uzanır. Varislerin sık görüldüğü ve bypass ameliyatlarında kullanılan damardır."
  },
  Anterior_tibial_artery: {
    title: "Ön Kaval Atardamarı", colloquial: "Alt bacak ön damarı", latin: "A. tibialis anterior",
    desc: "Alt bacağın ön kaslarını besler ve ayak sırtına uzanır."
  },
  Posterior_tibial_artery: {
    title: "Arka Kaval Atardamarı", colloquial: "Alt bacak arka damarı", latin: "A. tibialis posterior",
    desc: "Baldır kaslarını ve ayak tabanını besler."
  },
  Dorsalis_pedis_artery: {
    title: "Ayak Sırtı Atardamarı", colloquial: "Ayak nabız damarı", latin: "A. dorsalis pedis",
    desc: "Ayak üstünden nabzın kontrol edildiği ve ayak parmaklarını besleyen damardır."
  }
};

// Ham Z-Anatomy dolaşım isminden akıllı Türkçe bilgi üretici
export function getCardioInfo(rawName) {
  let clean = rawName.replace(/_\d+$/, '').replace(/[()]/g, '');

  if (cardioDictionary[rawName]) return cardioDictionary[rawName];
  if (cardioDictionary[clean]) return cardioDictionary[clean];

  // Sondaki 'l' (sol) veya 'r' (sağ) harfini ayır
  let side = "";
  if (clean.endsWith('l') || clean.endsWith('r')) {
    const withoutSide = clean.slice(0, -1);
    const sideLabel = clean.endsWith('l') ? " (Sol)" : " (Sağ)";
    if (cardioDictionary[withoutSide]) {
      const base = cardioDictionary[withoutSide];
      return { ...base, title: base.title + sideLabel };
    }
    clean = withoutSide;
    side = sideLabel;
  }

  const lower = clean.toLowerCase();
  const readable = clean.replace(/_/g, ' ');

  if (lower.includes('leaflet') || lower.includes('valve')) {
    return {
      title: `Kalp Kapakçığı Yapısı${side}`,
      colloquial: "Kalp kapağı",
      latin: readable,
      desc: "Kanın kalp odacıkları ve ana damarlar arasında tek yönlü akmasını sağlayıp geri kaçışı önleyen kapakçık yapısıdır."
    };
  }
  if (lower.includes('papillary')) {
    return {
      title: `Papiller Kalp Kası${side}`,
      colloquial: "Kalp iç destek kası",
      latin: readable,
      desc: "Kalp karıncıklarının iç duvarında yer alır; kasılma sırasında kapakçıkların ters dönmesini engeller."
    };
  }
  if (lower.includes('sinus')) {
    return {
      title: `Venöz Sinüs${side}`,
      colloquial: "Beyin toplardamar kanalı",
      latin: readable,
      desc: "Beyin zarları arasında yer alan ve beyindeki kirli kanı boyun toplardamarlarına toplayan venöz kanaldır."
    };
  }
  if (lower.includes('lung') || lower.includes('pulmonary')) {
    const isVein = lower.includes('vein');
    return {
      title: isVein ? `Akciğer Toplardamar Dalı${side}` : `Akciğer Atardamar Dalı${side}`,
      colloquial: isVein ? "Temiz kan akciğer damarı" : "Kirli kan akciğer damarı",
      latin: readable,
      desc: isVein
        ? "Akciğerlerde oksijenlenmiş temiz kanı kalbin sol kulakçığına taşıyan damar dalıdır."
        : "Kirli kanı gaz alışverişi yapılmak üzere akciğer segmentlerine dağıtan damar dalıdır."
    };
  }
  if (lower.includes('cerebral') || lower.includes('cerebellar') || lower.includes('meningeal') || lower.includes('sulcus') || lower.includes('gyrus') || lower.includes('calloso')) {
    return {
      title: `Beyin Atardamar Dalı${side}`,
      colloquial: "Beyin damarı",
      latin: readable,
      desc: "Beyin dokusuna, beyinciğe veya beyin zarlarına kesintisiz oksijenli kan ulaştıran damar dalıdır."
    };
  }
  if (lower.includes('vein') || lower.includes('venous') || lower.includes('vena')) {
    return {
      title: `Toplardamar${side}`,
      colloquial: "Ven (Kirli kan damarı)",
      latin: readable,
      desc: "Dokularda oksijeni kullanılmış kanı toplayarak kalbe geri taşıyan toplardamar dalıdır."
    };
  }
  if (lower.includes('artery') || lower.includes('arteries') || lower.includes('arterial') || lower.includes('branch') || lower.includes('arch')) {
    return {
      title: `Atardamar Dalı${side}`,
      colloquial: "Arter (Temiz kan damarı)",
      latin: readable,
      desc: "Kalpten pompalanan oksijenden zengin temiz kanı ilgili doku ve organlara ulaştıran atardamar dalıdır."
    };
  }

  return {
    title: `${readable}${side}`,
    colloquial: "Dolaşım sistemi yapısı",
    latin: readable,
    desc: "Kalp ve damar ağının kan dolaşımını sağlayan anatomik parçasıdır."
  };
}
