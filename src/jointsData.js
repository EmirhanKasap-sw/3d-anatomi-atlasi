const jointsDictionary = [
  // Omurga ve Gövde Bağları
  { keys: ['intervertebral disc', 'intervertebral disk'], title: 'Omurlar Arası Disk', latin: 'Discus intervertebralis', colloquial: 'Omurga diski', desc: 'Omurlar arasında yastık görevi görerek darbe emen ve omurgaya esneklik kazandıran fibrokartilaj yapıdır.' },
  { keys: ['anterior longitudinal'], title: 'Ön Uzunlamasına Bağ', latin: 'Ligamentum longitudinale anterius', colloquial: 'Ön omurga bağı', desc: 'Omur gövdelerinin ön yüzü boyunca uzanarak omurganın aşırı geriye bükülmesini sınırlar.' },
  { keys: ['posterior longitudinal'], title: 'Arka Uzunlamasına Bağ', latin: 'Ligamentum longitudinale posterius', colloquial: 'Arka omurga bağı', desc: 'Omurilik kanalı içinde uzanarak omurganın aşırı öne eğilmesini dengeler.' },
  { keys: ['ligamentum flavum', 'flavum'], title: 'Sarı Bağ', latin: 'Ligamentum flavum', colloquial: 'Omurga sarı bağı', desc: 'Komşu omur laminalarını birbirine bağlayan elastik lifli bağdır.' },
  { keys: ['supraspinous', 'interspinous'], title: 'Omurga Dikensi Bağları', latin: 'Ligamentum supraspinale / interspinale', colloquial: 'Sırt omurga bağı', desc: 'Omurların dikensi çıkıntılarını birbirine bağlayarak öne eğilmede stabilite sağlar.' },
  { keys: ['nuchal'], title: 'Ense Bağı', latin: 'Ligamentum nuchae', colloquial: 'Ense bağı', desc: 'Kafatasını boyun omurlarına bağlayarak başın ağırlığını destekler.' },
  { keys: ['costotransverse', 'costovertebral', 'sternocostal'], title: 'Kaburga Eklem Bağları', latin: 'Ligamenta costovertebralia / sternocostalia', colloquial: 'Kaburga bağı', desc: 'Kaburgaları omurgaya ve göğüs kemiğine sabitleyerek solunum hareketlerine rehberlik eder.' },


  // Omuz, Dirsek ve El Eklemleri
  { keys: ['glenohumeral', 'coracohumeral', 'coracoacromial', 'acromioclavicular', 'sternoclavicular', 'costoclavicular'], title: 'Omuz Eklem Bağı', latin: 'Ligamenta articulationis humeri', colloquial: 'Omuz bağı', desc: 'Omuz eklemini, köprücük kemiğini ve kürek kemiğini sabitleyen güçlü bağ dokusudur.' },
  { keys: ['ulnar collateral', 'radial collateral', 'anular ligament', 'annular ligament'], title: 'Dirsek Eklem Bağı', latin: 'Ligamenta articulationis cubiti', colloquial: 'Dirsek bağı', desc: 'Dirsek ekleminin yanlara esnemesini önleyerek güvenli bükülme ve dönme sağlar.' },
  { keys: ['interosseous membrane of forearm'], title: 'Ön Kol Kemikler Arası Zarı', latin: 'Membrana interossea antebrachii', colloquial: 'Ön kol zarı', desc: 'Radius ve ulna kemiklerini birbirine bağlayarak yük paylaşımı ve kas tutunması sağlar.' },
  { keys: ['carpal', 'radiocarpal', 'palmar', 'dorsal', 'metacarpal', 'phalangeal'], title: 'El ve Bilek Bağı', latin: 'Ligamenta manus', colloquial: 'El/bilek bağı', desc: 'El bileği ve parmak kemiklerini bir arada tutarak hassas kavrama hareketlerini destekler.' },

  // Kalça, Diz ve Ayak Eklemleri
  { keys: ['sacroiliac', 'sacrotuberous', 'sacrospinous', 'iliolumbar', 'pubic symphysis', 'inguinal'], title: 'Leğen Kemiği (Pelvis) Bağı', latin: 'Ligamenta pelvis', colloquial: 'Pelvis bağı', desc: 'Omurga ile leğen kemiği arasındaki yük aktarımını sağlayan çok güçlü bağlardır.' },
  { keys: ['iliofemoral', 'ischiofemoral', 'pubofemoral', 'head of femur', 'acetabular'], title: 'Kalça Eklem Bağı / Kapsülü', latin: 'Ligamenta articulationis coxae', colloquial: 'Kalça bağı', desc: 'Uyluk başını kalça yuvasında sabitleyerek ayakta durma ve yürüme dengesini korur.' },
  { keys: ['anterior cruciate', 'acl'], title: 'Ön Çapraz Bağ (ÖÇB)', latin: 'Ligamentum cruciatum anterius', colloquial: 'Ön çapraz bağ', desc: 'Kaval kemiğinin öne kaymasını ve dizin aşırı dönmesini engelleyen ana diz bağıdır.' },
  { keys: ['posterior cruciate', 'pcl'], title: 'Arka Çapraz Bağ (AÇB)', latin: 'Ligamentum cruciatum posterius', colloquial: 'Arka çapraz bağ', desc: 'Kaval kemiğinin arkaya kaymasını önleyerek diz eklemine derin stabilite kazandırır.' },
  { keys: ['medial meniscus', 'lateral meniscus', 'meniscus'], title: 'Menisküs', latin: 'Meniscus medialis / lateralis', colloquial: 'Diz menisküsü', desc: 'Diz ekleminde uyluk ve kaval kemikleri arasında şok emici yastık görevi gören C şeklindeki kıkırdaktır.' },
  { keys: ['tibial collateral', 'fibular collateral', 'patellar ligament', 'popliteal'], title: 'Diz Yan / Kapak Bağı', latin: 'Ligamenta articulationis genus', colloquial: 'Diz bağı', desc: 'Diz ekleminin yan stabilitesini sağlayan ve diz kapağını kaval kemiğine bağlayan yapılardır.' },
  { keys: ['interosseous membrane of leg'], title: 'Bacak Kemikler Arası Zarı', latin: 'Membrana interossea cruris', colloquial: 'Bacak zarı', desc: 'Tibia ve fibula kemiklerini birbirine sabitleyerek alt bacak kaslarına tutunma yüzeyi oluşturur.' },
  { keys: ['talofibular', 'calcaneofibular', 'deltoid', 'plantar', 'tarsal', 'metatarsal', 'tibiofibular'], title: 'Ayak Bileği ve Ayak Bağı', latin: 'Ligamenta pedis', colloquial: 'Ayak bileği bağı', desc: 'Ayak bileğini burkulmalara karşı koruyan ve ayak kemerini destekleyen bağlardır.' },

  // Genel Kapsül / Kıkırdak / Bağ Yedeği
  { keys: ['articular capsule', 'capsule'], title: 'Eklem Kapsülü', latin: 'Capsula articularis', colloquial: 'Eklem kapsülü', desc: 'Eklem yüzeylerini çepeçevre saran, eklem sıvısını içeride tutan koruyucu bağ dokusudur.' },
  { keys: ['cartilage', 'labrum', 'disc', 'disk'], title: 'Eklem Kıkırdağı / Diski', latin: 'Cartilago articularis', colloquial: 'Eklem kıkırdağı', desc: 'Kemik uçlarını kaplayarak sürtünmeyi azaltan ve eklem hareketini pürüzsüzleştiren yapıdır.' },
  { keys: ['ligament', 'membrane', 'retinaculum'], title: 'Eklem Bağı (Ligament)', latin: 'Ligamentum', colloquial: 'Eklem bağı', desc: 'Kemikleri birbirine bağlayarak eklemin kararlılığını ve hareket sınırlarını koruyan lifli dokudur.' }
];

export function getJointInfo(meshName = '') {
  const cleanName = meshName.toLowerCase().replace(/_/g, ' ');
  for (const item of jointsDictionary) {
    if (item.keys.some((k) => cleanName.includes(k))) {
      return {
        title: item.title,
        latin: item.latin,
        colloquial: item.colloquial,
        desc: item.desc
      };
    }
  }
  return null;
}
