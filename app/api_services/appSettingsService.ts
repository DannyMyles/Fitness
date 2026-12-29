import { api } from "../lib/api"

export interface AboutSettings {
  headline?: string
  body?: string
  imageUrl?: string
}

export interface HeroSettings {
  eyebrow?: string
  title?: string
  highlight?: string
  subtitle?: string
  imageUrl?: string
  images?: string[]
  primaryCtaLabel?: string
  primaryCtaUrl?: string
  secondaryCtaLabel?: string
  secondaryCtaUrl?: string
  perks?: string[]
}

export interface PageBannerSettings {
  eyebrow?: string
  title?: string
  highlight?: string
  subtitle?: string
  imageUrl?: string
}

export interface TeamMember {
  name?: string
  role?: string
  bio?: string
  imageUrl?: string
  expertise?: string[]
}

export interface SiteSettings {
  about?: AboutSettings
  hero?: HeroSettings
  pages?: Record<string, PageBannerSettings>
  team?: TeamMember[]
  [key: string]: unknown
}

// Keys used for each page's banner under settings.pages — must match the
// ^[a-z0-9-]{1,40}$ pattern the backend enforces.
export const PAGE_BANNER_KEYS = {
  about: 'about',
  services: 'services',
  contact: 'contact',
  events: 'events',
  gallery: 'gallery',
  blog: 'blog',
} as const

export interface AppInfo {
  key: string
  name: string
  tagline?: string | null
  whatsappNumber?: string | null
  contactEmail?: string | null
  contactPhone?: string | null
  location?: string | null
  settings: SiteSettings
}

export const appSettingsService = {
  // Public site content (no auth required)
  getPublic: async (): Promise<AppInfo> => {
    return (await api.public.app.get()) as AppInfo
  },

  // Everything the admin Settings screen edits (admin only)
  getForAdmin: async (): Promise<AppInfo> => {
    return (await api.admin.app.get()) as AppInfo
  },

  // Sections are merged server-side, so only the changed section needs sending.
  updateSettings: async (settings: SiteSettings): Promise<AppInfo> => {
    return (await api.admin.app.update({ settings })) as AppInfo
  },

  // Uploads an image for a settings slot and returns its URL, ready to save
  // into e.g. { about: { imageUrl } } via updateSettings.
  uploadImage: async (file: File): Promise<string> => {
    const res = (await api.admin.app.uploadImage(file)) as { url: string }
    return res.url
  },
}
