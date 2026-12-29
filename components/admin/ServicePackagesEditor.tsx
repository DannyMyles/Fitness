'use client'

import { Plus, X, Package as PackageIcon } from 'lucide-react'
import type { ServicePackage } from '@/app/api_services/trainingService'

// A package being edited in the admin may not have an id yet — the backend
// assigns one on create and matches by id on update.
type PackageDraft = Omit<ServicePackage, 'id'> & { id?: number }

interface ServicePackagesEditorProps {
  packages: PackageDraft[]
  onChange: (packages: PackageDraft[]) => void
}

const emptyPackage = (): PackageDraft => ({
  name: '',
  priceAmount: null,
  pricingType: 'fixed',
  features: [''],
  popular: false,
  active: true,
})

export default function ServicePackagesEditor({ packages, onChange }: ServicePackagesEditorProps) {
  const update = (index: number, patch: Partial<ServicePackage>) => {
    onChange(packages.map((p, i) => (i === index ? { ...p, ...patch } : p)))
  }

  const addPackage = () => onChange([...packages, emptyPackage()])
  const removePackage = (index: number) => onChange(packages.filter((_, i) => i !== index))

  const updateFeature = (pkgIndex: number, featureIndex: number, value: string) => {
    const next = [...packages[pkgIndex].features]
    next[featureIndex] = value
    update(pkgIndex, { features: next })
  }
  const addFeature = (pkgIndex: number) => update(pkgIndex, { features: [...packages[pkgIndex].features, ''] })
  const removeFeature = (pkgIndex: number, featureIndex: number) =>
    update(pkgIndex, { features: packages[pkgIndex].features.filter((_, i) => i !== featureIndex) })

  return (
    <div className="adventure-card">
      <h3 className="text-lg font-medium text-gray-900 mb-1 flex items-center gap-2">
        <span className="p-2 bg-green-50 rounded-lg">
          <PackageIcon className="h-5 w-5 text-green-600" />
        </span>
        Pricing Packages
      </h3>
      <p className="text-sm text-gray-500 mb-4">
        Optional priced tiers for this service (e.g. Starter / Boost / Elite / Pro). Shown as pricing cards on the Services page.
      </p>

      <div className="space-y-4">
        {packages.map((pkg, pkgIndex) => (
          <div key={pkgIndex} className="border border-gray-200 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-700">Package {pkgIndex + 1}</span>
              <button
                type="button"
                onClick={() => removePackage(pkgIndex)}
                className="p-1.5 hover:bg-red-50 rounded-lg transition-colors text-red-600"
                aria-label="Remove package"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Name *</label>
                <input
                  type="text"
                  value={pkg.name}
                  onChange={(e) => update(pkgIndex, { name: e.target.value })}
                  placeholder="Starter Pack"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Price (KES)</label>
                <input
                  type="number"
                  min={0}
                  value={pkg.priceAmount ?? ''}
                  onChange={(e) => update(pkgIndex, { priceAmount: e.target.value === '' ? null : Number(e.target.value) })}
                  placeholder="14000"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Features</label>
              <div className="space-y-2">
                {pkg.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={feature}
                      onChange={(e) => updateFeature(pkgIndex, featureIndex, e.target.value)}
                      placeholder="2 sessions per week"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent-500"
                    />
                    {pkg.features.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeFeature(pkgIndex, featureIndex)}
                        className="p-1.5 hover:bg-red-50 rounded-lg transition-colors text-red-600"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addFeature(pkgIndex)}
                  className="flex items-center gap-1.5 text-xs text-accent-600 hover:text-accent-700 font-medium"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add feature
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={!!pkg.popular}
                onChange={(e) => update(pkgIndex, { popular: e.target.checked })}
                className="rounded border-gray-300 text-accent-600 focus:ring-accent-500"
              />
              <span className="text-sm text-gray-600">Highlight as most popular</span>
            </label>
          </div>
        ))}

        <button
          type="button"
          onClick={addPackage}
          className="flex items-center gap-2 text-sm text-accent-600 hover:text-accent-700 font-medium"
        >
          <Plus className="h-4 w-4" />
          Add pricing package
        </button>
      </div>
    </div>
  )
}
