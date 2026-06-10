import type { SiteConfig } from './types';

const CONFIGS: Record<string, () => Promise<{ default: SiteConfig }>> = {
  ruhrpottfix: () => import('./configs/ruhrpottfix'),
  kanalkoenig: () => import('./configs/kanalkoenig'),
  rohrprofis: () => import('./configs/rohrprofis'),
  abflussaktiv: () => import('./configs/abflussaktiv'),
  drainmaster: () => import('./configs/drainmaster'),
  rohrclean: () => import('./configs/rohrclean'),
  pipehero: () => import('./configs/pipehero'),
  abflussnotdienst: () => import('./configs/abflussnotdienst'),
  rohrexpress: () => import('./configs/rohrexpress'),
  kanalservice: () => import('./configs/kanalservice'),
  rohrfix: () => import('./configs/rohrfix'),
  drainpro: () => import('./configs/drainpro'),
  rohrmeister: () => import('./configs/rohrmeister'),
  abflusskoenig: () => import('./configs/abflusskoenig'),
  kanalexpress: () => import('./configs/kanalexpress'),
  drainprofi: () => import('./configs/drainprofi'),
  kanalmeister: () => import('./configs/kanalmeister'),
  rohrspezialist: () => import('./configs/rohrspezialist'),
  abflussprofi: () => import('./configs/abflussprofi'),
  drainhero: () => import('./configs/drainhero'),
  pipeguard: () => import('./configs/pipeguard'),
  flowmaster: () => import('./configs/flowmaster'),
  klempnermeister: () => import('./configs/klempnermeister'),
  rohrwaerter: () => import('./configs/rohrwaerter'),
  wasserretter: () => import('./configs/wasserretter'),
  rohrhammer: () => import('./configs/rohrhammer'),
  abflussprofi24: () => import('./configs/abflussprofi24'),
  kanalraeuber: () => import('./configs/kanalraeuber'),
  rohrfeger: () => import('./configs/rohrfeger'),
  drainhauer: () => import('./configs/drainhauer'),
  gruenrohr: () => import('./configs/gruenrohr'),
  naturrohr: () => import('./configs/naturrohr'),
  oekorohr: () => import('./configs/oekorohr'),
  biokanalservice: () => import('./configs/biokanalservice'),
  gruenekanal: () => import('./configs/gruenekanal'),
  luxrohr: () => import('./configs/luxrohr'),
  edelrohr: () => import('./configs/edelrohr'),
  vipkanal: () => import('./configs/vipkanal'),
  adelsrohr: () => import('./configs/adelsrohr'),
  kavaliersrohr: () => import('./configs/kavaliersrohr'),
  sonnenrohr: () => import('./configs/sonnenrohr'),
  warmwasser: () => import('./configs/warmwasser'),
  heimrohr: () => import('./configs/heimrohr'),
  hausdrain: () => import('./configs/hausdrain'),
  behaglichrohr: () => import('./configs/behaglichrohr'),
  cityrohr: () => import('./configs/cityrohr'),
  prokanal: () => import('./configs/prokanal'),
  businessrohr: () => import('./configs/businessrohr'),
  firmenrohr: () => import('./configs/firmenrohr'),
  gewerberohr: () => import('./configs/gewerberohr'),
};

const DEFAULT_ID = 'ruhrpottfix';

let _cachedConfig: SiteConfig | null = null;

export function getSiteConfig(): SiteConfig {
  if (_cachedConfig) return _cachedConfig;
  const siteId = process.env.NEXT_PUBLIC_SITE_ID || DEFAULT_ID;
  // For build-time, we can't dynamically import, so we use a require-like approach
  // This function should be called at build time
  throw new Error(
    'getSiteConfig() must be called with a static import. Use getSiteConfigSync() instead.'
  );
}

// Synchronous version that uses a module-based approach
// We'll set this via the wrapper module
let activeConfig: SiteConfig | null = null;

export function setActiveConfig(config: SiteConfig) {
  activeConfig = config;
}

export function getActiveConfig(): SiteConfig {
  if (!activeConfig) {
    throw new Error('Active site config not set. Import from @/data/site instead.');
  }
  return activeConfig;
}
