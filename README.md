<div align="center">

# 🧬 3D Etkileşimli İnsan Anatomisi Atlası

**Three.js** ve **Vite** ile geliştirilmiş; 5 anatomik sistem, gerçek zamanlı fizyolojik animasyonlar, 3D MRI kesit alma, X-Ray görünümü ve izolasyon (özel inceleme) modu sunan web tabanlı 3D eğitim platformu.

[![Canlı Demo](https://img.shields.io/badge/🌐_Canlı_Demo-3d--anatomi--atlasi.vercel.app-0284c7?style=for-the-badge)](https://3d-anatomi-atlasi.vercel.app)

![Three.js](https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=threedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![WebGL](https://img.shields.io/badge/WebGL-990000?style=flat-square&logo=webgl&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

</div>

---

<!-- Ekran görüntülerini eklediğinde aşağıdaki yorum satırlarını açabilirsin -->
<!--
## 📸 Ekran Görüntüleri

| Masaüstü Görünümü & MRI Kesit | Özel İncele & X-Ray Modu | Mobil Arayüz |
| :---: | :---: | :---: |
| ![Masaüstü](screenshots/desktop.png) | ![X-Ray](screenshots/xray.png) | ![Mobil](screenshots/mobile.png) |
-->

## ✨ Öne Çıkan Özellikler

* **🦴 5 Bağımsız Anatomik Sistem:** İskelet, Kas, Dolaşım, Sinir Sistemi ve İç Organlar tek tıkla açılıp kapatılabilir.
* **❤️ Fizyolojik Animasyonlar ve Aktivite Modları:**
  * **Dinlen** (`68 BPM • 14/dk`), **Yürü** (`105 BPM • 22/dk`) ve **Koş** (`155 BPM • 36/dk`) modlarıyla dinamik kalp atışı ve senkronize akciğer solunumu.
* **🩻 Katman Bazlı X-Ray Modları:** İskelet, Kas, Beyin ve İç Organlar için şeffaf inceleme modları.
* **🔪 3D MRI Kesit Alma (Clipping Planes):** Yatay (`Y`), Yan (`X`) ve Ön-Arka (`Z`) eksenlerinde gerçek zamanlı kesit kaydırma.
* **🔍 Özel İncele (İzolasyon) Modu:** Seçilen herhangi bir kemik, damar veya organı sahnede yalnız bırakarak `Box3` tabanlı otomatik odaklanma ile 360° detaylı inceleme.
* **🔎 Akıllı Terminoloji Araması:** Türkçe, Latince ve halk dilindeki isimlerle *(örn. kaval, köprücük, adem elması)* anlık arama ve doğrudan yapıya odaklanma.
* **🎨 4 Görsel Tema:** ✨ Siyah, 🌌 Lacivert, 🔮 Siber ve ☀️ Klinik tema geçişleri.
* **📱 Responsive Mobil Arayüz & Preloader:** Yüzde takipli `LoadingManager` yükleme ekranı, mobilde açılır-kapanır çekmece menü ve küçültülebilir alt bilgi kartı.

---

## 🛠️ Teknoloji Yığını ve Mimari

* **3D Motoru:** Three.js (`GLTFLoader`, `DRACOLoader`, `OrbitControls`, `LoadingManager`, `Plane` Clipping)
* **Derleme & Yayın:** Vite + Vercel (CI/CD otomatik dağıtım)
* **Arayüz:** Vanilla JavaScript (ES Modules), Modern CSS3 (Glassmorphism, Responsive Drawer)
* **3D Model Optimizasyonu:** Draco sıkıştırmalı modüler `.glb` anatomi katmanları

```text
3d-anatomi-atlasi/
├── public/                     # Draco sıkıştırmalı 3D modeller
