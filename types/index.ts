// Alaçatı Hasır - Frontend Types

export interface Project {
  id: string
  title: string
  location: string | null
  featured_image_url: string | null
  slug: string
  category: string
}

export interface Service {
  id: number
  title: string
  description: string
  icon: string
}

export interface Stat {
  id: number
  value: number
  suffix: string
  label: string
}

export interface ProcessStep {
  id: number
  title: string
  description: string
  icon: string
}

export interface Partner {
  id: number
  name: string
  logo: string
}

export interface InstagramPost {
  id: number
  image: string
  likes: number
  link: string
}

export interface GalleryImage {
  id: number
  src: string
  alt: string
  category: string
  title: string
}

export interface GalleryCategory {
  id: string
  name: string
  slug: string
}

export interface NavItem {
  name: string
  href: string
}

export interface ContactInfo {
  icon: string
  title: string
  content: string
  link: string | null
}

export interface CompanyInfo {
  name: string
  slogan: string
  description: string
  phone: string
  whatsapp: string
  email: string
  address: string
  workingHours: string
  social: {
    instagram: string
    facebook: string
  }
}
