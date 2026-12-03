# Glow & Co.

Modern giyim ve aksesuar butiği için geliştirdiğim, çok sayfalı bir e-ticaret arayüzü. HTML, CSS ve JavaScript ile, çerçeve (framework) kullanmadan sıfırdan yazıldı.

**Canlı demo:** https://selvisyn.github.io/glow-and-co/

<!-- Ekran görüntüsünü repoya "screenshot.png" adıyla yükleyip aşağıdaki satırı açın:
![Glow & Co. ana sayfa](screenshot.png)
-->

> Bu proje bir portföy/demo çalışmasıdır. Ürünler ve görseller temsilidir, ödeme entegrasyonu bulunmaz.

## Özellikler

- **Ürün arama:** Tam ekran arama paneli, yazdıkça sonuç listeleme ve sonuca tıklayınca ürüne gitme. Arama, URL parametresiyle de çalışır
- **Sepet:** Ürün ekleme, çıkarma, adet artırma/azaltma ve otomatik toplam hesaplama
- **Favoriler:** Kalp ikonuyla favoriye ekleme/çıkarma, ayrı bir favoriler sayfası
- **Kalıcı veri:** Sepet ve favoriler `localStorage` ile saklanır, sayfa yenilense de kaybolmaz
- **Canlı sayaçlar:** Navbar'daki sepet ve favori rozetleri anlık güncellenir
- **Kategori filtreleri:** Giyim, çanta, aksesuar ve indirim kategorilerinde filtreleme
- **Bildirimler:** Sepet ve favori işlemleri için toast mesajları
- **Duyarlı tasarım:** Mobil menü ve farklı ekran boyutlarına uyumlu yerleşim
- **Ekstra:** Bülten ve iletişim formu doğrulaması

## Kullanılan Teknolojiler

- HTML5, CSS3, JavaScript (ES6+)
- Bootstrap 5 ve Bootstrap Icons (CDN)
- Google Fonts (Bebas Neue, DM Sans)

## Proje Yapısı

```
├── index.html       # Ana sayfa (kategoriler, ürünler, hakkımızda, iletişim)
├── sepet.html       # Sepet sayfası
├── favoriler.html   # Favoriler sayfası
├── style.css        # Tüm site stilleri
└── main.js          # Arama, sepet, favoriler, filtreleme ve arayüz mantığı
```

## Yerel Çalıştırma

Kurulum gerektirmez.

```bash
git clone https://github.com/selvisyn/glow-and-co.git
cd glow-and-co
```

Ardından `index.html` dosyasını tarayıcıda açmanız yeterli.

## Notlar

- Ödeme adımı bilinçli olarak eklenmemiştir. "Ödemeye Geç" butonu demo bilgilendirmesi gösterir.
- Ürün görselleri harici kaynaklardan yüklenir ve yalnızca gösterim amaçlıdır.

## Geliştirici

**Selvinaz Sayın** — Bilgisayar Mühendisi
[GitHub](https://github.com/selvisyn) · [LinkedIn](https://www.linkedin.com/in/selvinaz-sayin/)
