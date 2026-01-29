# Hasır Bambu Dekorasyon - Dönüşüm Roadmap

## Proje Bilgileri
- **Müşteri:** İzmir Alaçatı Hasır Bambu Dekorasyon Firması
- **Hedef:** SEO güçlü, backend'siz statik site
- **Görsel Depolama:** Cloudflare R2

---

## 🗑️ KALDIRILACAKLAR

### 1. Backend & Admin Tarafı
- [ ] `app/api/` klasörü (upload route)
- [ ] `app/admin-panel/` klasörü (admin panel ve actions)
- [ ] `app/private/` klasörü
- [ ] `components/admin/` klasörü (tüm admin dialog'ları)

### 2. Supabase Bağlantıları
- [ ] `utils/supabase/` klasörü (client, server, middleware)
- [ ] `types/supabase.ts` (Supabase tipleri)
- [ ] `database.types.ts`
- [ ] `lib/r2.ts` (Artık sadece statik URL'ler kullanılacak)
- [ ] `middleware.ts` (Supabase auth middleware)
- [ ] Navbar'daki Supabase kategori fetch'leri
- [ ] Projeler ve Koleksiyonlar sayfalarındaki Supabase fetch'leri

### 3. Gereksiz Sayfalar
- [ ] `app/(main)/koleksiyonlar/` klasörü → **Galeri'ye dönüşecek**
- [ ] `app/(main)/koleksiyonlar/urun/[product]/` → Kaldırılacak
- [ ] `app/(main)/projeler/[slug]/` → Kaldırılacak (detay sayfası yerine galeri modal'ı)

### 4. Gereksiz Bileşenler
- [ ] `components/sections/featured-collections.tsx` → Galeri bileşenine dönüşecek
- [ ] `components/sections/featured-projects.tsx` → Çalışmalarımız'a dönüşecek
- [ ] `components/sections/before-after-slider.tsx` → Korunabilir (öncesi-sonrası)
- [ ] `components/sections/project-idea-cta.tsx` → "Teklif Al" CTA'ya dönüşecek

---

## ✏️ DEĞİŞTİRİLECEKLER

### 1. Marka & İçerik Değişiklikleri
- [ ] Logo/Marka adı: "Virazzel" → Yeni firma adı
- [ ] Slogan ve açıklamalar: İç mimarlık → Hasır bambu dekorasyon
- [ ] Lokasyon: İstanbul Beylikdüzü → İzmir Alaçatı
- [ ] İletişim bilgileri (telefon, email, adres)
- [ ] Sosyal medya linkleri (Instagram önemli)
- [ ] WhatsApp numarası

### 2. Renk Paleti & Tema
- [ ] Mevcut koyu tema → Doğal/sıcak tonlar (bej, kahverengi, yeşil)
- [ ] Primary color: Hasır/bambu tonları
- [ ] Font: Modern ama sıcak bir font

### 3. Ana Sayfa Düzeni
Mevcut bölümler → Yeni bölümler:
- [ ] HeroCarousel → Hero (Hasır dekorasyon görselleri)
- [ ] StatsSection → İstatistikler (yıl deneyim, proje sayısı)
- [ ] FeaturedProjects → Çalışmalarımız Önizleme
- [ ] ProjectIdeaCTA → Ücretsiz Keşif/Teklif Al CTA
- [ ] VideoShowcase → Çalışma videosu (varsa) veya kaldır
- [ ] FeaturedCollections → **KALDIR** (Galeri sayfasına taşındı)
- [ ] BeforeAfterSlider → Öncesi-Sonrası (korunabilir)
- [ ] ProcessTimeline → Çalışma Sürecimiz
- [ ] ServicesSection → Hizmetlerimiz (hasır ürünleri)
- [ ] PartnersSection → **KALDIR** veya "Çalıştığımız Markalar"
- [ ] InstagramFeed → Instagram Galeri (önemli!)
- [ ] CTASection → İletişim CTA

### 4. Navbar Değişiklikleri
- [ ] Projeler dropdown → Çalışmalarımız (tek sayfa)
- [ ] Koleksiyonlar dropdown → Galeri (tek sayfa)
- [ ] Hizmetler → Hizmetlerimiz
- [ ] Supabase bağımlılığını kaldır (statik menü)
- [ ] "Teklif Al" butonu → WhatsApp'a yönlendir

### 5. Footer Değişiklikleri
- [ ] Firma bilgileri güncelle
- [ ] İzmir Alaçatı adresi
- [ ] Yeni iletişim bilgileri
- [ ] Sosyal medya linkleri

---

## ➕ EKLENECEKLER

### 1. Yeni Sayfalar

#### Galeri Sayfası (`/galeri`)
- [ ] Filtrelenebilir fotoğraf galerisi
- [ ] Kategoriler: Teras, Bahçe, Cafe/Restaurant, Otel, Ev
- [ ] Lightbox ile büyük görüntüleme
- [ ] Lazy loading ile performans

#### Hizmetler Sayfası (`/hizmetler`)
- [ ] Hasır Çatı Kaplaması
- [ ] Bambu Pergola
- [ ] Hasır Şemsiye
- [ ] Bahçe & Teras Dekorasyonu
- [ ] Cafe/Restaurant Dekorasyonu
- [ ] Otel & Resort Uygulamaları
- [ ] Her hizmet için detaylı açıklama

#### Blog/İçerik Sayfası (`/blog`) - SEO için önemli
- [ ] Blog listeleme sayfası
- [ ] Blog detay sayfası (`/blog/[slug]`)
- [ ] Statik blog içerikleri (markdown veya JSON)
- [ ] Örnek konular:
  - "Hasır Dekorasyon Trendleri 2026"
  - "Alaçatı'da Hasır Şemsiye Uygulamaları"
  - "Bambu vs Hasır: Hangisini Seçmeli?"
  - "Cafe Dekorasyonunda Hasır Kullanımı"

### 2. SEO Optimizasyonları
- [ ] Her sayfa için meta title/description
- [ ] Open Graph meta tags
- [ ] Twitter Card meta tags
- [ ] JSON-LD yapısal veri (LocalBusiness schema)
- [ ] Sitemap.xml oluştur
- [ ] robots.txt düzenle
- [ ] Canonical URL'ler
- [ ] Alt text'ler (tüm görseller için)
- [ ] H1, H2, H3 hiyerarşisi

### 3. Google Ads Hazırlığı
- [ ] Dönüşüm takibi için Google Tag yerleşimi
- [ ] Landing page optimizasyonu
- [ ] CTA butonları (WhatsApp, Telefon)
- [ ] Form gönderimi için teşekkür sayfası

### 4. Performans Optimizasyonları
- [ ] Next.js Image optimization (R2 görselleri için)
- [ ] Static Site Generation (SSG) tüm sayfalar için
- [ ] Lazy loading components
- [ ] Font optimizasyonu

---

## 📁 YENİ DOSYA YAPISI

```
app/
├── (main)/
│   ├── layout.tsx
│   ├── page.tsx (Ana Sayfa)
│   ├── galeri/
│   │   └── page.tsx
│   ├── hizmetler/
│   │   └── page.tsx
│   ├── hakkimizda/
│   │   └── page.tsx
│   ├── iletisim/
│   │   └── page.tsx
│   └── blog/
│       ├── page.tsx
│       └── [slug]/
│           └── page.tsx
├── layout.tsx
├── globals.css
└── favicon.ico

components/
├── layout/
│   ├── navbar.tsx
│   └── footer.tsx
├── sections/
│   ├── hero.tsx
│   ├── stats-section.tsx
│   ├── our-work-preview.tsx
│   ├── services-section.tsx
│   ├── process-timeline.tsx
│   ├── before-after-slider.tsx (opsiyonel)
│   ├── instagram-feed.tsx
│   └── cta-section.tsx
└── ui/ (mevcut shadcn bileşenleri)

lib/
├── data.ts (tüm statik veriler)
├── blog-data.ts (blog içerikleri)
└── utils.ts

types/
└── index.ts (sadece frontend tipleri)
```

---

## 📊 STATİK VERİ YAPISI

### `lib/data.ts` içeriği:
```typescript
// Galeri görselleri (R2 URL'leri)
export const galleryImages = [
  {
    id: 1,
    src: 'https://r2.domain.com/gallery/image-1.jpg',
    alt: 'Alaçatı cafe hasır şemsiye uygulaması',
    category: 'cafe',
    title: 'Cafe Şemsiye Projesi'
  },
  // ...
]

// Hizmetler
export const services = [
  {
    id: 1,
    title: 'Hasır Çatı Kaplaması',
    description: '...',
    icon: 'roof',
    image: '...'
  },
  // ...
]

// İstatistikler
export const stats = [
  { value: 10, suffix: '+', label: 'Yıllık Deneyim' },
  { value: 500, suffix: '+', label: 'Tamamlanan Proje' },
  // ...
]

// İletişim bilgileri
export const contactInfo = {
  phone: '+90 XXX XXX XX XX',
  whatsapp: '+90 XXX XXX XX XX',
  email: 'info@firma.com',
  address: 'Alaçatı, Çeşme, İzmir',
  workingHours: 'Pzt-Cmt: 09:00-18:00',
  social: {
    instagram: 'https://instagram.com/firma',
    facebook: 'https://facebook.com/firma'
  }
}
```

---

## 🚀 UYGULAMA SIRASI

### Faz 1: Temizlik
1. Backend dosyalarını kaldır
2. Supabase bağlantılarını kaldır
3. Gereksiz sayfaları kaldır
4. Unused dependencies temizle

### Faz 2: Altyapı
1. Statik veri dosyasını oluştur (`lib/data.ts`)
2. Tipleri güncelle (`types/index.ts`)
3. Yeni renk paletini uygula (`globals.css`)

### Faz 3: Sayfa Dönüşümleri
1. Ana sayfa yeniden düzenle
2. Navbar'ı statik hale getir
3. Footer'ı güncelle
4. Galeri sayfası oluştur
5. Hizmetler sayfası oluştur
6. Hakkımızda sayfasını güncelle
7. İletişim sayfasını güncelle

### Faz 4: Blog & SEO
1. Blog sayfası oluştur
2. Blog içerikleri ekle
3. Meta tags ekle
4. Sitemap oluştur
5. JSON-LD ekle

### Faz 5: Son Rötuşlar
1. Görselleri R2'ye yükle
2. Gerçek içerikleri ekle
3. Performans testleri
4. Mobil uyumluluk kontrol
5. Google Analytics/Tag Manager ekle

---

## ❓ MÜŞTERİDEN ALINACAK BİLGİLER

- [ ] Firma adı
- [ ] Logo (varsa)
- [ ] Telefon numarası
- [ ] WhatsApp numarası
- [ ] Email adresi
- [ ] Tam adres
- [ ] Çalışma saatleri
- [ ] Sosyal medya hesapları (özellikle Instagram)
- [ ] Galeri fotoğrafları
- [ ] Firma tanıtım metni
- [ ] Hizmet listesi ve açıklamaları
- [ ] Referans projeler (opsiyonel)

---

## 📝 NOTLAR

- Tüm görseller Cloudflare R2'de depolanacak
- Blog içerikleri statik olacak (markdown veya JSON)
- Form gönderimleri WhatsApp'a yönlendirilecek (backend yok)
- SEO için statik sayfa üretimi (SSG) kullanılacak
- Google Ads dönüşüm takibi için script eklenecek

---

**Onay sonrası Faz 1'den başlayabiliriz.**
