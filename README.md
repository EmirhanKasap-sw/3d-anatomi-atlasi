<div align="center">

# 🧬 3D Etkileşimli İnsan Anatomisi Atlası

**Three.js** ve **Vite** ile geliştirilmiş; **6 anatomik sistem**, gerçek zamanlı **3D kan akışı** ve fizyolojik animasyonlar, **3D MRI kesit alma**, **X-Ray modları**, **Özel İncele Stüdyosu** ve **Etkileşimli Quiz Modu** sunan web tabanlı 3D eğitim platformu.

[![Canlı Demo](https://img.shields.io/badge/🌐%20CANLI%20DEMO-3D--ANATOMI--ATLASI.VERCEL.APP-0284c7?style=for-the-badge)](https://3d-anatomi-atlasi.vercel.app)

![Three.js](https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=threedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![WebGL](https://img.shields.io/badge/WebGL-990000?style=flat-square&logo=webgl&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

</div>

---

## ✨ Öne Çıkan Özellikler

* **🦴 6 Bağımsız Anatomik Sistem:** İskelet, Eklemler & Bağlar, Kas, Dolaşım, Sinir Sistemi ve İç Organlar tek tıkla açılıp kapatılabilir.
* **🫁 İç Organlar Alt Sistem Filtreleri:** Solunum, Sindirim, Boşaltım, Üreme ve Lenfoid/Endokrin bezler ayrı ayrı filtrelenebilir.
* **🩸 Gerçek Zamanlı 3D Kan Akışı Simülasyonu:** Atardamar (oksijenli) ve toplardamar (oksijensiz) yolları boyunca kalp ritmine senkronize akan binlerce 3D partikül.
* **💓 Fizyolojik Animasyonlar ve Aktivite Modları:**
  * **Dinlen** (`68 BPM • 14/dk`), **Yürü** (`105 BPM • 22/dk`) ve **Koş** (`165 BPM • 36/dk`) modlarıyla dinamik kalp atışı, senkronize akciğer/göğüs kafesi solunumu ve sinir sinyali dalgaları.
* **🎯 Etkileşimli Quiz (Test) Modu:** İlgili sistemi izole edip animasyonları otomatik duraklatan, 3D konumsal olarak yakın komşu yapılardan şık üreten orta zorlukta skor ve seri takipli anatomi testi.
* **🔬 Özel İncele (İzolasyon) & Stüdyo Barı:** Seçili yapıyı sahnede yalnız bırakarak **Komşular (hayalet görünüm)**, standart açılar (**Ön / Arka / Yan / Üst**), **360° vitrin dönüşü**, **cm cinsinden boyut profili** ve **sesli Latince telaffuz** desteği.
* **🩻 Katman Bazlı X-Ray Modları:** İskelet, Kas, Beyin ve İç Organlar için şeffaf inceleme modları.
* **🔪 3D MRI Kesit Alma (Clipping Planes):** Yatay (`Y`), Yan (`X`) ve Ön-Arka (`Z`) eksenlerinde gerçek zamanlı kesit kaydırma ve yön çevirme.
* **🔍 Akıllı Terminoloji Araması:** Türkçe, Latince ve halk dilindeki isimlerle *(örn. kaval, köprücük, adem elması)* anlık arama ve doğrudan yapıya odaklanma.
* **🎨 4 Görsel Tema & Mobil Uyum:** ✨ Siyah, 🌌 Lacivert, 🔮 Siber ve ☀️ Klinik temaları; yüzde takipli `LoadingManager` yükleme ekranı ve mobilde açılır-kapanır çekmece menü.

---

## 🛠️ Teknoloji Yığını ve Mimari

* **3D Motoru:** Three.js (`GLTFLoader`, `DRACOLoader`, `OrbitControls`, `LoadingManager`, `Plane` Clipping, `Points` Partikül Sistemi)
* **Derleme & Yayın:** Vite + Vercel (CI/CD otomatik dağıtım)
* **Arayüz:** Vanilla JavaScript (ES Modules), Modern CSS3 (Glassmorphism, Responsive Drawer)
* **3D Model Optimizasyonu:** Blender & Z-Anatomy tabanlı, Draco sıkıştırmalı modüler `.glb` katmanları

```text
3d-anatomi-atlasi/
├── public/                 # Draco sıkıştırmalı 3D modeller (.glb)
│   ├── skeleton.glb
│   ├── joints.glb
│   ├── muscles.glb
│   ├── cardiovascular.glb
│   ├── nervous.glb
│   └── organs.glb
├── src/
│   ├── main.js             # Sahne, animasyon, kan akışı, kesit, stüdyo ve quiz motoru
│   ├── skeletonData.js     # İskelet sistemi Türkçe/Latince sözlüğü
│   ├── jointsData.js       # Eklemler ve bağlar sözlüğü
│   ├── muscleData.js       # Kas sistemi sözlüğü
│   ├── cardiovascularData.js
│   ├── nervousData.js
│   ├── organsData.js
│   └── inspectDetailsData.js
└── index.html              # Ana arayüz ve responsive stiller
```

---

## 🚀 Kurulum ve Çalıştırma

```bash
git clone [https://github.com/EmirhanKasap-sw/3d-anatomi-atlasi.git](https://github.com/EmirhanKasap-sw/3d-anatomi-atlasi.git)
cd 3d-anatomi-atlasi
npm install
npm run dev
```
