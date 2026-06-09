import { usePathname } from 'next/navigation';
import { CITIES, getCityBySlug } from '@/data/cities';

export function useCityFromPath(): string | undefined {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 0) return undefined; // root page
  const first = segments[0];
  if (first && getCityBySlug(first)) return first;
  return undefined;
}

export function useCityData() {
  const citySlug = useCityFromPath();
  const city = citySlug ? getCityBySlug(citySlug) : undefined;
  return { city, citySlug };
}
