# 🧬 Etkileşimli 3D Anatomi Atlası

Three.js ve Z-Anatomy modelleri kullanılarak geliştirilmiş, tarayıcı tabanlı etkileşimli 3D insan anatomisi ve fizyoloji simülasyonu.

## ✨ Özellikler

- **4 Tam Anatomik Sistem:** İskelet, Kas, Dolaşım ve Sinir (Beyin + Omurilik + Periferik Sinirler + Göz/Kulak) sistemleri milimetrik hizalanmış katmanlar halinde açılıp kapatılabilir.
- **Akıllı Arama ve Bilgi Kartı:** Türkçe, Latince ve halk dilindeki isimlerle (örn. *kaval*, *köprücük*, *siyatik*, *vagus*) arama yapıp ilgili yapıya otomatik kamera odaklanması.
- **Fizyolojik Aktivite Modları (Dinlen / Yürü / Koş):**
  - Aktiviteye göre hızlanan ve güçlenen 2 aşamalı kalp atışı (kulakçık + karıncık)
  - Göğüs kafesi, omuz, karın ve diyafram senkronize solunum animasyonu
  - Beyinden omurilik ve periferik sinirlere akan elektriksel sinyal (impuls) dalgası
  - Yürüme ve koşma sırasında aktif çalışan bacak kaslarında ısı vurgusu
- **Görselleştirme Araçları:** İskelet ve Kas X-Ray modları, seçili parçayı gizleme, tümünü gösterme ve kamerayı sıfırlama (`R` kısayolu).

## 🛠️ Kullanılan Teknolojiler

- **Three.js** (3D sahne, PBR materyaller, Raycasting, OrbitControls)
- **GLTFLoader & Draco Compression** (Optimize edilmiş 3D model yükleme)
- **Vite** & **Vanilla JavaScript**
- **3D Modeller:** [Z-Anatomy](https://www.z-anatomy.com/) (Açık kaynak anatomi verisi)

## 🚀 Kurulum ve Çalıştırma

```bash
git clone https://github.com/EmirhanKasap-sw/3d-anatomi-atlasi.git
cd 3d-anatomi-atlasi
npm install
npm run dev
```

## 🗺️ Planlanan Geliştirmeler

- [ ] İç Organlar katmanı (Akciğerler, Mide, Karaciğer, Böbrekler)
- [ ] Beyin kabuğu (korteks) için özel X-Ray modu
