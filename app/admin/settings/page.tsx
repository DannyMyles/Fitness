'use client'

import { useEffect, useState } from 'react'
import { Save, Image as ImageIcon, Upload, X, AlertCircle, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { appSettingsService } from '@/app/api_services/appSettingsService'
import { useDocumentTitle } from '@/app/lib/useDocumentTitle'

export default function SiteSettingsPage() {
  useDocumentTitle('Site Settings')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const [headline, setHeadline] = useState('')
  const [body, setBody] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  useEffect(() => {
    appSettingsService
      .getForAdmin()
      .then((info) => {
        const about = info.settings?.about || {}
        setHeadline(about.headline || '')
        setBody(about.body || '')
        setImageUrl(about.imageUrl || '')
        setImagePreview(about.imageUrl || null)
      })
      .catch((err: any) => setError(err?.message || 'Could not load site settings.'))
      .finally(() => setLoading(false))
  }, [])

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload a valid image file')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image size must be less than 5MB')
      return
    }
    setImageFile(file)
    const reader = new FileReader()
    reader.onload = (ev) => setImagePreview(ev.target?.result as string)
    reader.readAsDataURL(file)
  }

  const removeImage = () => {
    setImageFile(null)
    setImageUrl('')
    setImagePreview(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      let finalImageUrl = imageUrl
      if (imageFile) {
        finalImageUrl = await appSettingsService.uploadImage(imageFile)
      }
      await appSettingsService.updateSettings({
        about: { headline, body, imageUrl: finalImageUrl },
      })
      setImageUrl(finalImageUrl)
      setImageFile(null)
      toast.success('Site settings saved!')
    } catch (err: any) {
      setError(err?.message || 'Failed to save settings')
      toast.error(err?.message || 'Failed to save settings')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <Loader2 className="h-8 w-8 animate-spin text-accent-600" />
      </div>
    )
  }

  return (
    <div className="space-y-6 p-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Site Settings</h1>
          <p className="mt-1 text-gray-600">Edit the content shown on the home page — no developer needed.</p>
        </div>
        <button
          onClick={handleSubmit}
          disabled={saving}
          className="btn-adventure flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saving ? (
            <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <Save className="h-5 w-5" />
          )}
          Save Changes
        </button>
      </div>

      {error && (
        <div className="adventure-card bg-red-50 border-red-200">
          <div className="flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
            <p className="text-red-700">{error}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="adventure-card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">About Section (Home &amp; About Pages)</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Headline</label>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  placeholder="Leave blank to use the default headline"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent"
                  maxLength={160}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Body Text</label>
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Leave blank to use the default copy"
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent resize-none"
                  maxLength={4000}
                />
              </div>
            </div>
          </div>

          <div className="adventure-card">
            <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
              <span className="p-2 bg-purple-50 rounded-lg">
                <ImageIcon className="h-5 w-5 text-purple-600" />
              </span>
              About Photo
            </h3>

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 mb-4">
              {imagePreview ? (
                <div className="relative">
                  <img src={imagePreview} alt="Preview" className="w-full h-64 object-cover rounded-lg" />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                    disabled={saving}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="text-center">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-sm text-gray-600 mb-3">Upload a photo for the home page's About section and the About page</p>
                  <label className="inline-block cursor-pointer">
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" disabled={saving} />
                    <div className="bg-accent-50 text-accent-700 py-2 px-4 rounded-lg hover:bg-accent-100 transition-colors text-center text-sm font-medium">
                      Upload File
                    </div>
                  </label>
                </div>
              )}
            </div>
            <p className="text-xs text-gray-500">Max 5MB. This photo replaces the default image shown on the home page and the About page.</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="adventure-card">
            <h3 className="text-lg font-medium text-gray-900 mb-2">More settings, coming soon</h3>
            <p className="text-sm text-gray-600">
              Photos used on the Services and Shop pages, and in the homepage's hero banner, are already managed
              from the <strong>Services</strong> and <strong>Products</strong> screens.
            </p>
          </div>
        </div>
      </form>
    </div>
  )
}
