const organsDictionary = [
  // Solunum Sistemi
  { keys: ['superior lobe of right lung'], title: 'Sağ Akciğer Üst Lobu', latin: 'Lobus superior pulmonis dextri', colloquial: 'Sağ akciğer', desc: 'Sağ akciğerin üst kısmını oluşturur ve gaz alışverişinde görev alır.' },
  { keys: ['middle lobe of right lung'], title: 'Sağ Akciğer Orta Lobu', latin: 'Lobus medius pulmonis dextri', colloquial: 'Sağ akciğer', desc: 'Sadece sağ akciğerde bulunan orta loptur.' },
  { keys: ['inferior lobe of right lung'], title: 'Sağ Akciğer Alt Lobu', latin: 'Lobus inferior pulmonis dextri', colloquial: 'Sağ akciğer', desc: 'Diyaframa oturan alt solunum lobudur.' },
  { keys: ['superior lobe of left lung'], title: 'Sol Akciğer Üst Lobu', latin: 'Lobus superior pulmonis sinistri', colloquial: 'Sol akciğer', desc: 'Kalbe yer açan kardiyak çentiği barındıran üst loptur.' },
  { keys: ['inferior lobe of left lung'], title: 'Sol Akciğer Alt Lobu', latin: 'Lobus inferior pulmonis sinistri', colloquial: 'Sol akciğer', desc: 'Sol akciğerin alt kısmını oluşturur.' },
  { keys: ['lung', 'pulmo'], title: 'Akciğer', latin: 'Pulmo', colloquial: 'Ciğer', desc: 'Oksijenin kana geçmesini ve karbondioksitin atılmasını sağlayan temel solunum organıdır.' },
  { keys: ['trachea'], title: 'Soluk Borusu', latin: 'Trachea', colloquial: 'Nefes borusu', desc: 'Gırtlaktan bronşlara hava taşıyan kıkırdak halkalı borudur.' },
  { keys: ['bronchus', 'bronchi'], title: 'Bronş', latin: 'Bronchus', colloquial: 'Hava yolu', desc: 'Soluk borusundan ayrılarak havayı akciğer loblarına dağıtan kanallardır.' },
  { keys: ['epiglottis'], title: 'Gırtlak Kapağı', latin: 'Epiglottis', colloquial: 'Yutak kapağı', desc: 'Yutkunma sırasında soluk borusunu kapatarak besinlerin akciğere kaçmasını önler.' },
  { keys: ['pleura'], title: 'Akciğer Zarı', latin: 'Pleura', colloquial: 'Göğüs zarı', desc: 'Akciğerleri saran ve solunum sırasında sürtünmeyi azaltan çift katlı zardır.' },
  { keys: ['nasal cavity'], title: 'Burun Boşluğu Mukozası', latin: 'Tunica mucosa nasi', colloquial: 'Burun içi', desc: 'Solunan havayı ısıtır, nemlendirir ve filtreler.' },

  // Sindirim Sistemi
  { keys: ['stomach', 'gaster'], title: 'Mide', latin: 'Gaster', colloquial: 'Mide', desc: 'Besinlerin mide asidi ve enzimlerle mekanik ve kimyasal olarak parçalandığı organdır.' },
  { keys: ['liver', 'hepar'], title: 'Karaciğer', latin: 'Hepar', colloquial: 'Karaciğer', desc: 'Kanı temizleyen, safra üreten ve metabolizmayı yöneten en büyük iç organdır.' },
  { keys: ['gallbladder'], title: 'Safra Kesesi', latin: 'Vesica biliaris', colloquial: 'Öd kesesi', desc: 'Karaciğerin ürettiği safrayı depolar ve yağ sindirimi sırasında bağırsağa salgılar.' },
  { keys: ['bile duct'], title: 'Safra Kanalı', latin: 'Ductus choledochus', colloquial: 'Safra yolu', desc: 'Safrayı karaciğer ve safra kesesinden onikiparmak bağırsağına taşır.' },
  { keys: ['pancreas', 'pancreatic'], title: 'Pankreas', latin: 'Pancreas', colloquial: 'Pankreas', desc: 'Kan şekerini düzenleyen insülin/glukagon hormonlarını ve sindirim enzimlerini üretir.' },
  { keys: ['oesophagus', 'esophagus'], title: 'Yemek Borusu', latin: 'Oesophagus', colloquial: 'Yemek borusu', desc: 'Besinleri yutaktan mideye peristaltik dalgalarla ileten kaslı borudur.' },
  { keys: ['duodenum'], title: 'Onikiparmak Bağırsağı', latin: 'Duodenum', colloquial: 'İnce bağırsak başı', desc: 'İnce bağırsağın mideden hemen sonraki ilk bölümüdür; safra ve pankreas sıvısı buraya dökülür.' },
  { keys: ['jejunum'], title: 'Boş Bağırsak (İnce Bağırsak)', latin: 'Jejunum', colloquial: 'İnce bağırsak', desc: 'Besin emiliminin büyük kısmının gerçekleştiği ince bağırsak bölümüdür.' },
  { keys: ['ascending colon'], title: 'Çıkan Kolon (Kalın Bağırsak)', latin: 'Colon ascendens', colloquial: 'Kalın bağırsak', desc: 'Karın sağ tarafında yukarı doğru uzanan kalın bağırsak bölümüdür.' },
  { keys: ['transverse colon'], title: 'Enine Kolon (Kalın Bağırsak)', latin: 'Colon transversum', colloquial: 'Kalın bağırsak', desc: 'Karın boşluğunu sağdan sola yatay geçen kalın bağırsak bölümüdür.' },
  { keys: ['descending colon'], title: 'İnen Kolon (Kalın Bağırsak)', latin: 'Colon descendens', colloquial: 'Kalın bağırsak', desc: 'Karın sol tarafında aşağı doğru uzanan kalın bağırsak bölümüdür.' },
  { keys: ['sigmoid colon'], title: 'Sigmoid Kolon', latin: 'Colon sigmoideum', colloquial: 'Kalın bağırsak', desc: 'Kalın bağırsağın rektuma bağlanan S şeklindeki son kısmıdır.' },
  { keys: ['appendix'], title: 'Apandis', latin: 'Appendix vermiformis', colloquial: 'Kör bağırsak uzantısı', desc: 'Kalın bağırsağın başlangıcına bağlı, bağışıklıkla ilişkili küçük çıkıntıdır.' },
  { keys: ['colon', 'taenia', 'mesocolon'], title: 'Kalın Bağırsak', latin: 'Intestinum crassum', colloquial: 'Kalın bağırsak', desc: 'Su ve elektrolit emilimini tamamlayarak atıkları şekillendirir.' },
  { keys: ['omentum'], title: 'Karın Zarı (Omentum)', latin: 'Omentum', colloquial: 'Karın yağı / zarı', desc: 'Mide ve bağırsakları örten, koruyucu ve yağ depolayan periton katlantısıdır.' },

  // Ağız, Yutak ve Tükürük Bezleri
  { keys: ['tongue'], title: 'Dil', latin: 'Lingua', colloquial: 'Dil', desc: 'Tat alma, çiğneme, yutma ve konuşmada görev alan kaslı organdır.' },
  { keys: ['gingiva'], title: 'Diş Eti', latin: 'Gingiva', colloquial: 'Diş eti', desc: 'Diş köklerini ve çene kemiğini saran koruyucu mukozadır.' },
  { keys: ['soft palate', 'uvula'], title: 'Yumuşak Damak / Küçük Dil', latin: 'Palatum molle / Uvula', colloquial: 'Küçük dil', desc: 'Yutkunma sırasında burun boşluğunu kapatarak besinlerin genze kaçmasını engeller.' },
  { keys: ['nasopharynx', 'oropharynx', 'laryngopharynx'], title: 'Yutak', latin: 'Pharynx', colloquial: 'Geniz / Boğaz', desc: 'Hem solunum hem de sindirim sisteminin ortak geçiş kanalıdır.' },
  { keys: ['parotid', 'submandibular', 'sublingual'], title: 'Tükürük Bezi', latin: 'Glandula salivaria', colloquial: 'Tükürük bezi', desc: 'Sindirimi ağızda başlatan ve ağız içi nemi koruyan tükürüğü salgılar.' },

  // Boşaltım Sistemi
  { keys: ['kidney', 'renal pelvis'], title: 'Böbrek', latin: 'Ren', colloquial: 'Böbrek', desc: 'Kanı süzerek atık maddeleri idrar halinde uzaklaştırır ve sıvı-tuz dengesini korur.' },
  { keys: ['ureter'], title: 'İdrar Kanalı (Üreter)', latin: 'Ureter', colloquial: 'Böbrek kanalı', desc: 'Böbreklerde üretilen idrarı mesaneye taşıyan ince kaslı kanaldır.' },
  { keys: ['urinary bladder'], title: 'Mesane (İdrar Kesesi)', latin: 'Vesica urinaria', colloquial: 'Sidik torbası', desc: 'İdrarı dışarı atılmadan önce depolayan esnek kaslı kesedir.' },
  { keys: ['urethra'], title: 'Üretra', latin: 'Urethra', colloquial: 'İdrar yolu', desc: 'İdrarın mesaneden vücut dışına atılmasını sağlayan kanaldır.' },

  // Endokrin (Hormon) Bezleri
  { keys: ['thyroid'], title: 'Tiroid Bezi', latin: 'Glandula thyroidea', colloquial: 'Guatr bezi', desc: 'Boynun ön kısmında yer alır; metabolizma hızını düzenleyen hormonları salgılar.' },
  { keys: ['parathyroid'], title: 'Paratiroid Bezi', latin: 'Glandula parathyroidea', colloquial: 'Paratiroid', desc: 'Kandaki kalsiyum ve fosfor dengesini düzenler.' },
  { keys: ['suprarenal', 'adrenal'], title: 'Böbrek Üstü Bezi', latin: 'Glandula suprarenalis', colloquial: 'Adrenalin bezi', desc: 'Adrenalin ve kortizol gibi stres ve metabolizma hormonlarını salgılar.' },
  { keys: ['hypophysis'], title: 'Hipofiz Bezi', latin: 'Hypophysis', colloquial: 'Hipofiz', desc: 'Beyin tabanında bulunur ve vücuttaki diğer hormon bezlerini yönetir.' },
  { keys: ['pineal'], title: 'Epifiz Bezi', latin: 'Glandula pinealis', colloquial: 'Epifiz', desc: 'Uyku-uyanıklık döngüsünü düzenleyen melatonin hormonunu salgılar.' },

  // Üreme Sistemi
  { keys: ['prostate'], title: 'Prostat Bezi', latin: 'Prostata', colloquial: 'Prostat', desc: 'Mesanenin hemen altında yer alan, üreme sıvısının bir kısmını üreten bezdir.' },
  { keys: ['testis', 'epididymis', 'ductus deferens', 'seminal', 'ejaculatory', 'penis'], title: 'Üreme Sistemi Yapısı', latin: 'Systema genitale', colloquial: 'Üreme organı', desc: 'Üreme hücrelerinin üretimi ve taşınmasında görev alan anatomik yapıdır.' },
    // Lenfoid Organlar
  { keys: ['spleen'], title: 'Dalak', latin: 'Splen (Lien)', colloquial: 'Dalak', desc: 'Yaşlanmış kan hücrelerini süzen, kan depolayan ve bağışıklık sistemine destek olan lenfoid organdır.' },
  { keys: ['thymus'], title: 'Timus Bezi', latin: 'Thymus', colloquial: 'Timus bezi', desc: 'Göğüs kemiğinin arkasında yer alan, bağışıklık sistemindeki T-lenfositlerin olgunlaşmasını sağlayan organdır.' },
  { keys: ['palatine tonsil', 'tonsil'], title: 'Bademcik', latin: 'Tonsilla palatina', colloquial: 'Bademcik', desc: 'Boğazın iki yanında bulunan, ağız ve burun yoluyla giren mikroplara karşı ilk savunmayı yapan lenfoid dokudur.' },

];

export function getOrganInfo(meshName = '') {
  const cleanName = meshName.toLowerCase().replace(/_/g, ' ');
  for (const item of organsDictionary) {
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
 