import ruhrpottfix from '@/sites/configs/ruhrpottfix';
import kanalkoenig from '@/sites/configs/kanalkoenig';
import rohrprofis from '@/sites/configs/rohrprofis';
import abflussaktiv from '@/sites/configs/abflussaktiv';
import drainmaster from '@/sites/configs/drainmaster';
import rohrclean from '@/sites/configs/rohrclean';
import pipehero from '@/sites/configs/pipehero';
import abflussnotdienst from '@/sites/configs/abflussnotdienst';
import rohrexpress from '@/sites/configs/rohrexpress';
import kanalservice from '@/sites/configs/kanalservice';
import rohrfix from '@/sites/configs/rohrfix';
import drainpro from '@/sites/configs/drainpro';
import rohrmeister from '@/sites/configs/rohrmeister';
import abflusskoenig from '@/sites/configs/abflusskoenig';
import kanalexpress from '@/sites/configs/kanalexpress';
import drainprofi from '@/sites/configs/drainprofi';
import kanalmeister from '@/sites/configs/kanalmeister';
import rohrspezialist from '@/sites/configs/rohrspezialist';
import abflussprofi from '@/sites/configs/abflussprofi';
import drainhero from '@/sites/configs/drainhero';
import pipeguard from '@/sites/configs/pipeguard';
import flowmaster from '@/sites/configs/flowmaster';
import klempnermeister from '@/sites/configs/klempnermeister';
import rohrwaerter from '@/sites/configs/rohrwaerter';
import wasserretter from '@/sites/configs/wasserretter';
import rohrhammer from '@/sites/configs/rohrhammer';
import abflussprofi24 from '@/sites/configs/abflussprofi24';
import kanalraeuber from '@/sites/configs/kanalraeuber';
import rohrfeger from '@/sites/configs/rohrfeger';
import drainhauer from '@/sites/configs/drainhauer';
import gruenrohr from '@/sites/configs/gruenrohr';
import naturrohr from '@/sites/configs/naturrohr';
import oekorohr from '@/sites/configs/oekorohr';
import biokanalservice from '@/sites/configs/biokanalservice';
import gruenekanal from '@/sites/configs/gruenekanal';
import luxrohr from '@/sites/configs/luxrohr';
import edelrohr from '@/sites/configs/edelrohr';
import vipkanal from '@/sites/configs/vipkanal';
import adelsrohr from '@/sites/configs/adelsrohr';
import kavaliersrohr from '@/sites/configs/kavaliersrohr';
import sonnenrohr from '@/sites/configs/sonnenrohr';
import warmwasser from '@/sites/configs/warmwasser';
import heimrohr from '@/sites/configs/heimrohr';
import hausdrain from '@/sites/configs/hausdrain';
import behaglichrohr from '@/sites/configs/behaglichrohr';
import cityrohr from '@/sites/configs/cityrohr';
import prokanal from '@/sites/configs/prokanal';
import businessrohr from '@/sites/configs/businessrohr';
import firmenrohr from '@/sites/configs/firmenrohr';
import gewerberohr from '@/sites/configs/gewerberohr';
import type { SiteConfig } from '@/sites/types';

const CONFIGS: Record<string, SiteConfig> = {
  ruhrpottfix,
  kanalkoenig,
  rohrprofis,
  abflussaktiv,
  drainmaster,
  rohrclean,
  pipehero,
  abflussnotdienst,
  rohrexpress,
  kanalservice,
  rohrfix,
  drainpro,
  rohrmeister,
  abflusskoenig,
  kanalexpress,
  drainprofi,
  kanalmeister,
  rohrspezialist,
  abflussprofi,
  drainhero,
  pipeguard,
  flowmaster,
  klempnermeister,
  rohrwaerter,
  wasserretter,
  rohrhammer,
  abflussprofi24,
  kanalraeuber,
  rohrfeger,
  drainhauer,
  gruenrohr,
  naturrohr,
  oekorohr,
  biokanalservice,
  gruenekanal,
  luxrohr,
  edelrohr,
  vipkanal,
  adelsrohr,
  kavaliersrohr,
  sonnenrohr,
  warmwasser,
  heimrohr,
  hausdrain,
  behaglichrohr,
  cityrohr,
  prokanal,
  businessrohr,
  firmenrohr,
  gewerberohr,
};

function getSiteId(): string {
  return (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_SITE_ID) || 'ruhrpottfix';
}

const _config = CONFIGS[getSiteId()] || CONFIGS.ruhrpottfix;

export const SITE_NAME = _config.name;
export const SITE_URL = `https://${_config.domain}`;
export const PRICE_RANGE = _config.priceRange;
export const OPENING_HOURS = _config.openingHours;
export const BUSINESS_LEGAL = _config.businessLegal;
export const SERVICES = _config.services;
export const REVIEWS = _config.reviews;
export const FAQS = _config.faqs;
export const TRUST_BADGES = _config.trustBadges;

export function getSiteConfig(): SiteConfig {
  return _config;
}
