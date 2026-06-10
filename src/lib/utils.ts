import { SITE_NAME, SITE_URL } from '@/data/site';
import { CITIES, getCityBySlug, getCityAdjective } from '@/data/cities';

export function formatPhone(phone: string) {
  return phone.replace(/\s/g, '');
}

export function getBusinessName(citySlug?: string) {
  const city = citySlug ? getCityBySlug(citySlug) : CITIES[0];
  return city ? `${SITE_NAME} – ${city.name}` : SITE_NAME;
}

export function getBusinessPhone(citySlug?: string) {
  const city = citySlug ? getCityBySlug(citySlug) : CITIES[0];
  return city?.phone || '';
}

export function getBusinessEmail(citySlug?: string) {
  const city = citySlug ? getCityBySlug(citySlug) : CITIES[0];
  return city?.email || '';
}

export function getLocalBusinessSchema(citySlug?: string) {
  const city = citySlug ? getCityBySlug(citySlug) : CITIES[0];
  if (!city) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: getBusinessName(citySlug),
    telephone: city.phone,
    email: city.email,
    url: `${SITE_URL}/${city.slug}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: city.address.street,
      addressLocality: city.name,
      postalCode: city.address.zip,
      addressCountry: 'DE',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: city.geo.latitude,
      longitude: city.geo.longitude,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '24:00',
    },
    priceRange: '€€',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '520',
      bestRating: '5',
    },
  };
}

export function getServiceSchema(service: { title: string; description: string }, citySlug?: string) {
  const city = getCityBySlug(citySlug || '');
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${service.title} in ${city?.name || ''}`,
    description: service.description,
    provider: {
      '@type': 'LocalBusiness',
      name: getBusinessName(citySlug),
      telephone: getBusinessPhone(citySlug),
    },
    areaServed: {
      '@type': 'City',
      name: city?.name || '',
    },
  };
}

export function getMetaTitle(title: string, citySlug?: string) {
  const businessName = getBusinessName(citySlug);
  return `${title} – ${businessName}`;
}

export function getMetaDescription(service: string, citySlug?: string) {
  const city = getCityBySlug(citySlug || '');
  const phone = getBusinessPhone(citySlug);
  if (city) {
    return `${service} in ${city.name}. 24/7 Notdienst, schnelle Hilfe, faire Preise. Jetzt anrufen: ${phone}`;
  }
  return `${service} – ${SITE_NAME} 24/7 Notdienst, schnelle Hilfe, faire Preise.`;
}

export function getServiceDescription(service: string, citySlug: string): string {
  const city = getCityBySlug(citySlug);
  const adj = getCityAdjective(citySlug);
  if (!city) return '';
  return `Sie benötigen ${service.toLowerCase()} in ${city.name}? Unser ${adj} Team ist für Sie da – schnell, zuverlässig und zu transparenten Festpreisen. Als lokaler Klempnerbetrieb sind wir in ganz ${city.name} und Umgebung für Sie unterwegs.`;
}
