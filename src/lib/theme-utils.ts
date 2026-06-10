import { getSiteConfig } from '@/data/site';
import { getCityBySlug } from '@/data/cities';
import { CITY_PROFILES } from '@/data/city-profiles';
import { THEMES, type ThemeConfig } from '@/lib/themes';

export function getEffectiveTheme(citySlug?: string | null): ThemeConfig {
  const config = getSiteConfig();
  if (!citySlug) return THEMES[config.theme];

  const city = getCityBySlug(citySlug);
  if (!city) return THEMES[config.theme];

  const profile = CITY_PROFILES.find(p => p.id === city.profileId);
  if (!profile) return THEMES[config.theme];

  return THEMES[profile.theme];
}
