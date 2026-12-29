import { useEffect, useState } from 'react';
import { appSettingsService, PageBannerSettings } from '@/app/api_services/appSettingsService';

/**
 * Loads the admin-editable banner overrides (eyebrow/title/subtitle/image)
 * for one page's PageHero, keyed by settings.pages[pageKey]. Falls back to
 * an empty object (so pages keep their hardcoded defaults) until it loads
 * and whenever a field hasn't been set by the admin.
 */
export function usePageBanner(pageKey: string): PageBannerSettings {
  const [banner, setBanner] = useState<PageBannerSettings>({});

  useEffect(() => {
    let cancelled = false;
    appSettingsService
      .getPublic()
      .then((info) => {
        if (!cancelled) setBanner(info.settings?.pages?.[pageKey] || {});
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [pageKey]);

  return banner;
}
