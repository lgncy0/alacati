// Alaçatı Hasır Bambu Dekorasyon - Statik Veriler

// Firma Bilgileri
export const companyInfo = {
  name: 'Alaçatı Hasır',
  slogan: 'Doğanın Zarafeti, Elinizin Altında',
  description: 'İzmir Alaçatı merkezli, 35 yılı aşkın tecrübemizle hasır ve bambu dekorasyon alanında hizmet veriyoruz. Cafe, restaurant, otel, villa ve ev projeleriniz için doğal ve estetik çözümler sunuyoruz.',
  phone: '0531 391 68 96',
  whatsapp: '905313916896',
  email: 'info@alacatihasir.com',
  address: 'Alaçatı Mahallesi, Çeşme, İzmir',
  workingHours: 'Pazartesi - Cumartesi: 09:00 - 18:00',
  social: {
    instagram: 'https://instagram.com/alacatihasir',
    facebook: 'https://facebook.com/alacatihasir',
  }
}

// Hero içerikleri
export const heroContent = {
  heading: 'Alaçatı\'nın Doğal Güzelliğini Mekanınıza Taşıyın',
  description: 'Hasır şemsiyeler, bambu pergolalar ve doğal dekorasyon çözümleriyle mekanlarınıza Ege\'nin sıcaklığını katıyoruz. 35 yılı aşkın tecrübemizle hayalinizdeki atmosferi yaratıyoruz.',
  image: '/showcase/project-01.jpg',
  buttons: {
    primary: {
      text: 'Teklif Al',
      url: '#contact'
    },
    secondary: {
      text: 'Galeriyi İncele',
      url: '/galeri'
    }
  },
  reviews: {
    count: 150,
    rating: 4.9,
    avatars: [
      { src: '/showcase/project-01.jpg', alt: 'Müşteri 1' },
      { src: '/showcase/project-02.jpg', alt: 'Müşteri 2' },
      { src: '/showcase/project-03.jpg', alt: 'Müşteri 3' },
      { src: '/showcase/project-04.jpg', alt: 'Müşteri 4' },
    ]
  }
}

// İstatistikler
export const stats = [
  {
    id: 1,
    value: 35,
    suffix: '+',
    label: 'Yıl Deneyim',
  },
  {
    id: 2,
    value: 500,
    suffix: '+',
    label: 'Tamamlanan Proje',
  },
  {
    id: 3,
    value: 200,
    suffix: '+',
    label: 'Mutlu Müşteri',
  },
  {
    id: 4,
    value: 100,
    suffix: '%',
    label: 'Memnuniyet',
  },
]

// Öne çıkan projeler (galeri önizleme)
export const featuredProjects = [
  {
    id: '1',
    title: 'Alaçatı Cafe Şemsiye Projesi',
    location: 'Alaçatı, Çeşme',
    featured_image_url: '/hasir1.jpeg',
    slug: 'alacati-cafe-semsiye',
    category: 'Cafe & Restaurant'
  },
  {
    id: '2',
    title: 'Çeşme Marina Bambu Pergola',
    location: 'Çeşme Marina',
    featured_image_url: '/hasir6.jpeg',
    slug: 'cesme-marina-pergola',
    category: 'Otel & Resort'
  },
  {
    id: '3',
    title: 'Villa Teras Hasır Gölgelik',
    location: 'Urla',
    featured_image_url: '/hasir3.jpeg',
    slug: 'urla-villa-golgelik',
    category: 'Villa & Ev'
  },
  {
    id: '4',
    title: 'Beach Club Hasır Şemsiye',
    location: 'Ilıca Plajı',
    featured_image_url: '/hasir4.jpeg',
    slug: 'ilica-beach-club',
    category: 'Plaj & Beach Club'
  },
  {
    id: '5',
    title: 'Butik Otel Bahçe Düzenlemesi',
    location: 'Alaçatı Merkez',
    featured_image_url: '/hasir5.jpeg',
    slug: 'butik-otel-bahce',
    category: 'Otel & Resort'
  },
  {
    id: '6',
    title: 'Restaurant Teras Kaplaması',
    location: 'Çeşme',
    featured_image_url: '/hasir6.jpeg',
    slug: 'restaurant-teras',
    category: 'Cafe & Restaurant'
  },
]

// Hizmetler
export const services = [
  {
    id: 1,
    title: 'Hasır Şemsiye',
    description: 'Cafe, restaurant ve plaj alanları için el yapımı, dayanıklı hasır şemsiyeler',
    icon: 'umbrella',
  },
  {
    id: 2,
    title: 'Bambu Pergola',
    description: 'Teras ve bahçeler için doğal bambu pergola sistemleri ve gölgelikler',
    icon: 'home',
  },
  {
    id: 3,
    title: 'Çatı Kaplaması',
    description: 'Yazlık yapılar ve gazebolar için hasır çatı kaplama uygulamaları',
    icon: 'layout',
  },
  {
    id: 4,
    title: 'Dekoratif Tasarım',
    description: 'Mekanlarınız için özel hasır ve bambu dekorasyon çözümleri',
    icon: 'armchair',
  },
]

// Çalışma süreci
export const processSteps = [
  {
    id: 1,
    title: 'Ücretsiz Keşif',
    description:
      'Mekanınızı yerinde görüyor, ihtiyaçlarınızı dinliyoruz. Ölçü alıp size en uygun çözümleri belirliyoruz.',
    icon: 'message',
  },
  {
    id: 2,
    title: 'Tasarım & Teklif',
    description:
      'Mekanınıza özel tasarım önerileri ve detaylı fiyat teklifi sunuyoruz. Malzeme seçeneklerini birlikte değerlendiriyoruz.',
    icon: 'lightbulb',
  },
  {
    id: 3,
    title: 'Üretim',
    description:
      'El işçiliğiyle, doğal malzemeler kullanarak ürünlerinizi özenle üretiyoruz.',
    icon: 'hammer',
  },
  {
    id: 4,
    title: 'Montaj & Teslim',
    description:
      'Uzman ekibimiz montajı yerinde gerçekleştiriyor. Bakım ve kullanım bilgilerini sizinle paylaşıyoruz.',
    icon: 'check',
  },
]

// Referanslar / İş ortakları
export const partners = [
  {
    id: 1,
    name: 'Alaçatı Butik Oteller',
    logo: '/hasir1.jpeg',
  },
  {
    id: 2,
    name: 'Çeşme Belediyesi',
    logo: '/hasir6.jpeg',
  },
  {
    id: 3,
    name: 'Ege Resortlar',
    logo: '/hasir3.jpeg',
  },
  {
    id: 4,
    name: 'İzmir Cafeler Birliği',
    logo: '/hasir4.jpeg',
  },
  {
    id: 5,
    name: 'Urla Bağ Evleri',
    logo: '/hasir5.jpeg',
  },
]

// Instagram gönderileri
export const instagramPosts = [
  {
    id: 1,
    image: '/hasir1.jpeg',
    likes: 234,
    link: 'https://instagram.com/p/example1',
  },
  {
    id: 2,
    image: '/hasir6.jpeg',
    likes: 189,
    link: 'https://instagram.com/p/example2',
  },
  {
    id: 3,
    image: '/hasir3.jpeg',
    likes: 312,
    link: 'https://instagram.com/p/example3',
  },
  {
    id: 4,
    image: '/hasir4.jpeg',
    likes: 276,
    link: 'https://instagram.com/p/example4',
  },
  {
    id: 5,
    image: '/hasir5.jpeg',
    likes: 198,
    link: 'https://instagram.com/p/example5',
  },
  {
    id: 6,
    image: '/hasir6.jpeg',
    likes: 245,
    link: 'https://instagram.com/p/example6',
  },
  {
    id: 7,
    image: '/hasir3.jpeg',
    likes: 167,
    link: 'https://instagram.com/p/example7',
  },
  {
    id: 8,
    image: '/hasir4.jpeg',
    likes: 289,
    link: 'https://instagram.com/p/example8',
  },
]

// Galeri kategorileri
export const galleryCategories = [
  { id: 'all', name: 'Tümü', slug: 'all' },
  { id: 'cafe', name: 'Cafe & Restaurant', slug: 'cafe' },
  { id: 'otel', name: 'Otel & Resort', slug: 'otel' },
  { id: 'villa', name: 'Villa & Ev', slug: 'villa' },
  { id: 'plaj', name: 'Plaj & Beach Club', slug: 'plaj' },
]

// Galeri görselleri
export const galleryImages = [
  {
    id: 1,
    src: '/showcase/project-01.jpg',
    alt: 'Alaçatı cafe hasır şemsiye uygulaması',
    category: 'cafe',
    title: 'Cafe Şemsiye Projesi'
  },
  {
    id: 2,
    src: '/showcase/project-02.jpg',
    alt: 'Çeşme marina bambu pergola',
    category: 'otel',
    title: 'Marina Pergola'
  },
  {
    id: 3,
    src: '/showcase/project-03.jpg',
    alt: 'Villa teras hasır gölgelik',
    category: 'villa',
    title: 'Villa Gölgelik'
  },
  {
    id: 4,
    src: '/showcase/project-04.jpg',
    alt: 'Plaj hasır şemsiye',
    category: 'plaj',
    title: 'Beach Club Şemsiye'
  },
  {
    id: 5,
    src: '/showcase/project-01.jpg',
    alt: 'Restaurant teras kaplaması',
    category: 'cafe',
    title: 'Restaurant Teras'
  },
  {
    id: 6,
    src: '/showcase/project-02.jpg',
    alt: 'Butik otel bahçe',
    category: 'otel',
    title: 'Otel Bahçe'
  },
]

// Hakkımızda sayfası içeriği
export const aboutContent = {
  title: 'Alaçatı\'nın Hasır Ustaları',
  subtitle: '35 Yılı Aşkın Deneyim',
  description: `Ege'nin incisi Alaçatı'da, 2009 yılından bu yana hasır ve bambu dekorasyon alanında hizmet veriyoruz. Geleneksel el işçiliğini modern tasarım anlayışıyla birleştirerek, mekanlarınıza doğanın sıcaklığını taşıyoruz.

Cafe, restaurant, otel, villa ve ev projeleriniz için sunduğumuz hasır şemsiyeler, bambu pergolalar ve çatı kaplamaları, yılların tecrübesiyle şekilleniyor. Her projemizde doğal malzemeler kullanıyor, çevreye duyarlı üretim yapıyoruz.

Alaçatı'nın rüzgarına dayanıklı, güneşine dirençli ürünlerimiz, mekanlarınızda yıllarca kullanılmak üzere tasarlanıyor.`,
  values: [
    {
      title: 'Doğal Malzemeler',
      description: 'Tüm ürünlerimizde %100 doğal hasır ve bambu kullanıyoruz.',
      icon: 'leaf'
    },
    {
      title: 'El İşçiliği',
      description: 'Geleneksel teknikleri modern tasarımla birleştiriyoruz.',
      icon: 'hand'
    },
    {
      title: 'Müşteri Memnuniyeti',
      description: 'Proje sonrası destek ve bakım hizmeti sunuyoruz.',
      icon: 'heart'
    }
  ],
  stats: [
    { id: 1, value: 150, suffix: '+', label: 'Tamamlanan Proje' },
    { id: 2, value: 35, suffix: '+', label: 'Yıllık Deneyim' },
    { id: 3, value: 100, suffix: '%', label: 'Müşteri Memnuniyeti' },
    { id: 4, value: 50, suffix: '+', label: 'İş Ortağı' }
  ]
}

// İletişim sayfası içeriği
export const contactInfo = [
  {
    icon: 'phone',
    title: 'Telefon',
    content: '0531 391 68 96',
    link: 'tel:+905313916896',
  },
  {
    icon: 'mail',
    title: 'E-posta',
    content: 'info@alacatihasir.com',
    link: 'mailto:info@alacatihasir.com',
  },
  {
    icon: 'mapPin',
    title: 'Adres',
    content: 'Alaçatı Mahallesi, Çeşme, İzmir',
    link: '#map',
  },
  {
    icon: 'clock',
    title: 'Çalışma Saatleri',
    content: 'Pzt - Cmt: 09:00 - 18:00',
    link: null,
  },
]

// Navigation items
export const navItems = [
  { name: 'Hizmetler', href: '/#services' },
  { name: 'Hakkımızda', href: '/hakkimizda' },
  { name: 'İletişim', href: '/iletisim' },
]

// Footer navigation
export const footerNavigation = {
  main: [
    { name: 'Ana Sayfa', href: '/' },
    { name: 'Hizmetler', href: '/#services' },
    { name: 'Hakkımızda', href: '/hakkimizda' },
    { name: 'İletişim', href: '/iletisim' },
  ],
  social: [
    {
      name: 'Instagram',
      href: 'https://instagram.com/alacatihasir',
      icon: 'instagram',
    },
    {
      name: 'Facebook',
      href: 'https://facebook.com/alacatihasir',
      icon: 'facebook',
    },
  ],
}
