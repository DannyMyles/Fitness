import type { Metadata } from 'next'
import SettingsView from '@/components/admin-kit/SettingsView'

export const metadata: Metadata = { title: 'Settings' }

const PAGES = [
  { key: 'about', label: 'About', image: true },
  { key: 'services', label: 'Services', image: true },
  { key: 'events', label: 'Events', image: true },
  { key: 'gallery', label: 'Gallery', image: true },
  { key: 'blog', label: 'Blog', image: true },
  { key: 'contact', label: 'Contact', image: true },
]

export default function SettingsPage() {
  return <SettingsView showCorporate pages={PAGES} />
}
