import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const CONFIGS_DIR = join(__dirname, '..', 'src', 'sites', 'configs');
const SITES_INDEX = join(__dirname, '..', 'src', 'sites', 'index.ts');
const SITE_DATA = join(__dirname, '..', 'src', 'data', 'site.ts');
const DEPLOY_SCRIPT = join(__dirname, '..', 'bin', 'deploy-all.sh');

const PHONE = '0152 12411558';
const EMAIL = 'office.zitek@gmx.de';
const BUSINESS_LEGAL = 'Haustechnik Zitek';

const iconRohrreinigung = 'M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z';
const iconAbfluss = 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z';
const iconKanal = 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z';
const iconGeruch = 'M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z';
const iconKamera = 'M17 4h3v16h-3V4zM5 14l3.5-4.5 2.5 3.01L14.5 8l4.5 6H5z';
const iconSpuelung = 'M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z';

const IMAGES = {
  rohrreinigung: 'service-rohrreinigung.jpg',
  abflussreinigung: 'service-abflussreinigung.jpg',
  kanalreinigung: 'service-kanalreinigung.jpg',
  geruchsbeseitigung: 'service-geruchsbeseitigung.jpg',
  kamerainspektion: 'service-kamerainspektion.jpg',
  rohrspuelung: 'service-rohrspuelung.jpg',
};

const SITES = [
  // Premium theme (5 sites)
  { id: 'drainprofi', name: 'DrainProfi', theme: 'premium', brand: { 50: '#f0f4f8', 100: '#d9e2ec', 200: '#bcccdc', 300: '#9fb3c8', 400: '#829ab1', 500: '#627d98', 600: '#486581', 700: '#334e68', 800: '#243b53', 900: '#1a3a5c' }, accent: { 50: '#fef9e7', 100: '#fdf0cf', 200: '#fce0a7', 300: '#fad07e', 400: '#f7c056', 500: '#d4a844', 600: '#b38f38', 700: '#92762c', 800: '#715e20', 900: '#504514' } },
  { id: 'kanalmeister', name: 'KanalMeister', theme: 'premium', brand: { 50: '#f5f3ff', 100: '#ede9fe', 200: '#ddd6fe', 300: '#c4b5fd', 400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed', 700: '#6d28d9', 800: '#5b21b6', 900: '#4c1d95' }, accent: { 50: '#fff7ed', 100: '#ffedd5', 200: '#fed7aa', 300: '#fdba74', 400: '#fb923c', 500: '#f97316', 600: '#ea580c', 700: '#c2410c', 800: '#9a3412', 900: '#7c2d12' } },
  { id: 'rohrspezialist', name: 'RohrSpezialist', theme: 'premium', brand: { 50: '#f0fdf4', 100: '#dcfce7', 200: '#bbf7d0', 300: '#86efac', 400: '#4ade80', 500: '#22c55e', 600: '#16a34a', 700: '#15803d', 800: '#166534', 900: '#14532d' }, accent: { 50: '#fef2f2', 100: '#fee2e2', 200: '#fecaca', 300: '#fca5a5', 400: '#f87171', 500: '#ef4444', 600: '#dc2626', 700: '#b91c1c', 800: '#991b1b', 900: '#7f1d1d' } },
  { id: 'abflussprofi', name: 'AbflussProfi', theme: 'premium', brand: { 50: '#fef2f2', 100: '#fee2e2', 200: '#fecaca', 300: '#fca5a5', 400: '#f87171', 500: '#ef4444', 600: '#dc2626', 700: '#b91c1c', 800: '#991b1b', 900: '#7f1d1d' }, accent: { 50: '#f0fdf4', 100: '#dcfce7', 200: '#bbf7d0', 300: '#86efac', 400: '#4ade80', 500: '#22c55e', 600: '#16a34a', 700: '#15803d', 800: '#166534', 900: '#14532d' } },
  { id: 'drainhero', name: 'DrainHero', theme: 'premium', brand: { 50: '#faf5ff', 100: '#f3e8ff', 200: '#e9d5ff', 300: '#d8b4fe', 400: '#c084fc', 500: '#a855f7', 600: '#9333ea', 700: '#7e22ce', 800: '#6b21a8', 900: '#581c87' }, accent: { 50: '#fefce8', 100: '#fef9c3', 200: '#fef08a', 300: '#fde047', 400: '#facc15', 500: '#eab308', 600: '#ca8a04', 700: '#a16207', 800: '#854d0e', 900: '#713f12' } },
  // Modern theme (5 sites)
  { id: 'pipeguard', name: 'PipeGuard', theme: 'modern', brand: { 50: '#eff6ff', 100: '#dbeafe', 200: '#bfdbfe', 300: '#93c5fd', 400: '#60a5fa', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8', 800: '#1e40af', 900: '#1e3a8a' }, accent: { 50: '#f0f9ff', 100: '#e0f2fe', 200: '#bae6fd', 300: '#7dd3fc', 400: '#38bdf8', 500: '#0ea5e9', 600: '#0284c7', 700: '#0369a1', 800: '#075985', 900: '#0c4a6e' } },
  { id: 'flowmaster', name: 'FlowMaster', theme: 'modern', brand: { 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8', 500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a' }, accent: { 50: '#f0fdfa', 100: '#ccfbf1', 200: '#99f6e4', 300: '#5eead4', 400: '#2dd4bf', 500: '#14b8a6', 600: '#0d9488', 700: '#0f766e', 800: '#115e59', 900: '#134e4a' } },
  { id: 'klempnermeister', name: 'KlempnerMeister', theme: 'modern', brand: { 50: '#f0f9ff', 100: '#e0f2fe', 200: '#bae6fd', 300: '#7dd3fc', 400: '#38bdf8', 500: '#0ea5e9', 600: '#0284c7', 700: '#0369a1', 800: '#075985', 900: '#0c4a6e' }, accent: { 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8', 500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a' } },
  { id: 'rohrwaerter', name: 'Rohrwärter', theme: 'modern', brand: { 50: '#f0fdf4', 100: '#dcfce7', 200: '#bbf7d0', 300: '#86efac', 400: '#4ade80', 500: '#22c55e', 600: '#16a34a', 700: '#15803d', 800: '#166534', 900: '#14532d' }, accent: { 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8', 500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a' } },
  { id: 'wasserretter', name: 'WasserRetter', theme: 'modern', brand: { 50: '#faf5ff', 100: '#f3e8ff', 200: '#e9d5ff', 300: '#d8b4fe', 400: '#c084fc', 500: '#a855f7', 600: '#9333ea', 700: '#7e22ce', 800: '#6b21a8', 900: '#581c87' }, accent: { 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8', 500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a' } },
  // Bold theme (5 sites)
  { id: 'rohrhammer', name: 'RohrHammer', theme: 'bold', brand: { 50: '#fef2f2', 100: '#fee2e2', 200: '#fecaca', 300: '#fca5a5', 400: '#f87171', 500: '#ef4444', 600: '#dc2626', 700: '#b91c1c', 800: '#991b1b', 900: '#7f1d1d' }, accent: { 50: '#fff7ed', 100: '#ffedd5', 200: '#fed7aa', 300: '#fdba74', 400: '#fb923c', 500: '#f97316', 600: '#ea580c', 700: '#c2410c', 800: '#9a3412', 900: '#7c2d12' } },
  { id: 'abflussprofi24', name: 'AbflussProfi24', theme: 'bold', brand: { 50: '#f5f5f5', 100: '#e5e5e5', 200: '#d4d4d4', 300: '#a3a3a3', 400: '#737373', 500: '#525252', 600: '#404040', 700: '#262626', 800: '#171717', 900: '#0a0a0a' }, accent: { 50: '#fef2f2', 100: '#fee2e2', 200: '#fecaca', 300: '#fca5a5', 400: '#f87171', 500: '#ef4444', 600: '#dc2626', 700: '#b91c1c', 800: '#991b1b', 900: '#7f1d1d' } },
  { id: 'kanalraeuber', name: 'KanalRäuber', theme: 'bold', brand: { 50: '#faf5f5', 100: '#f0e8e8', 200: '#e0d0d0', 300: '#c0a0a0', 400: '#a08080', 500: '#806060', 600: '#604040', 700: '#403030', 800: '#302020', 900: '#201010' }, accent: { 50: '#fff7ed', 100: '#ffedd5', 200: '#fed7aa', 300: '#fdba74', 400: '#fb923c', 500: '#f97316', 600: '#ea580c', 700: '#c2410c', 800: '#9a3412', 900: '#7c2d12' } },
  { id: 'rohrfeger', name: 'RohrFeger', theme: 'bold', brand: { 50: '#f0fdf4', 100: '#dcfce7', 200: '#bbf7d0', 300: '#86efac', 400: '#4ade80', 500: '#22c55e', 600: '#16a34a', 700: '#15803d', 800: '#166534', 900: '#14532d' }, accent: { 50: '#fef2f2', 100: '#fee2e2', 200: '#fecaca', 300: '#fca5a5', 400: '#f87171', 500: '#ef4444', 600: '#dc2626', 700: '#b91c1c', 800: '#991b1b', 900: '#7f1d1d' } },
  { id: 'drainhauer', name: 'DrainHauer', theme: 'bold', brand: { 50: '#fefce8', 100: '#fef9c3', 200: '#fef08a', 300: '#fde047', 400: '#facc15', 500: '#eab308', 600: '#ca8a04', 700: '#a16207', 800: '#854d0e', 900: '#713f12' }, accent: { 50: '#f5f5f5', 100: '#e5e5e5', 200: '#d4d4d4', 300: '#a3a3a3', 400: '#737373', 500: '#525252', 600: '#404040', 700: '#262626', 800: '#171717', 900: '#0a0a0a' } },
  // Natural theme (5 sites)
  { id: 'gruenrohr', name: 'GrünRohr', theme: 'natural', brand: { 50: '#f0fdf4', 100: '#dcfce7', 200: '#bbf7d0', 300: '#86efac', 400: '#4ade80', 500: '#22c55e', 600: '#16a34a', 700: '#15803d', 800: '#166534', 900: '#14532d' }, accent: { 50: '#f0fdfa', 100: '#ccfbf1', 200: '#99f6e4', 300: '#5eead4', 400: '#2dd4bf', 500: '#14b8a6', 600: '#0d9488', 700: '#0f766e', 800: '#115e59', 900: '#134e4a' } },
  { id: 'naturrohr', name: 'NaturRohr', theme: 'natural', brand: { 50: '#f0fdfa', 100: '#ccfbf1', 200: '#99f6e4', 300: '#5eead4', 400: '#2dd4bf', 500: '#14b8a6', 600: '#0d9488', 700: '#0f766e', 800: '#115e59', 900: '#134e4a' }, accent: { 50: '#f0fdf4', 100: '#dcfce7', 200: '#bbf7d0', 300: '#86efac', 400: '#4ade80', 500: '#22c55e', 600: '#16a34a', 700: '#15803d', 800: '#166534', 900: '#14532d' } },
  { id: 'oekorohr', name: 'ÖkoRohr', theme: 'natural', brand: { 50: '#fefce8', 100: '#fef9c3', 200: '#fef08a', 300: '#fde047', 400: '#facc15', 500: '#eab308', 600: '#ca8a04', 700: '#a16207', 800: '#854d0e', 900: '#713f12' }, accent: { 50: '#f0fdf4', 100: '#dcfce7', 200: '#bbf7d0', 300: '#86efac', 400: '#4ade80', 500: '#22c55e', 600: '#16a34a', 700: '#15803d', 800: '#166534', 900: '#14532d' } },
  { id: 'biokanalservice', name: 'BioKanalService', theme: 'natural', brand: { 50: '#f5f3ff', 100: '#ede9fe', 200: '#ddd6fe', 300: '#c4b5fd', 400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed', 700: '#6d28d9', 800: '#5b21b6', 900: '#4c1d95' }, accent: { 50: '#f0fdf4', 100: '#dcfce7', 200: '#bbf7d0', 300: '#86efac', 400: '#4ade80', 500: '#22c55e', 600: '#16a34a', 700: '#15803d', 800: '#166534', 900: '#14532d' } },
  { id: 'gruenekanal', name: 'GrüneKanal', theme: 'natural', brand: { 50: '#f0f9ff', 100: '#e0f2fe', 200: '#bae6fd', 300: '#7dd3fc', 400: '#38bdf8', 500: '#0ea5e9', 600: '#0284c7', 700: '#0369a1', 800: '#075985', 900: '#0c4a6e' }, accent: { 50: '#f0fdf4', 100: '#dcfce7', 200: '#bbf7d0', 300: '#86efac', 400: '#4ade80', 500: '#22c55e', 600: '#16a34a', 700: '#15803d', 800: '#166534', 900: '#14532d' } },
  // Elegant theme (5 sites)
  { id: 'luxrohr', name: 'LuxRohr', theme: 'elegant', brand: { 50: '#f5f3ff', 100: '#ede9fe', 200: '#ddd6fe', 300: '#c4b5fd', 400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed', 700: '#6d28d9', 800: '#5b21b6', 900: '#4c1d95' }, accent: { 50: '#fefce8', 100: '#fef9c3', 200: '#fef08a', 300: '#fde047', 400: '#facc15', 500: '#eab308', 600: '#ca8a04', 700: '#a16207', 800: '#854d0e', 900: '#713f12' } },
  { id: 'edelrohr', name: 'EdelRohr', theme: 'elegant', brand: { 50: '#faf5ff', 100: '#f3e8ff', 200: '#e9d5ff', 300: '#d8b4fe', 400: '#c084fc', 500: '#a855f7', 600: '#9333ea', 700: '#7e22ce', 800: '#6b21a8', 900: '#581c87' }, accent: { 50: '#fffbeb', 100: '#fef3c7', 200: '#fde68a', 300: '#fcd34d', 400: '#fbbf24', 500: '#f59e0b', 600: '#d97706', 700: '#b45309', 800: '#92400e', 900: '#78350f' } },
  { id: 'vipkanal', name: 'VIPKanal', theme: 'elegant', brand: { 50: '#f0f4f8', 100: '#d9e2ec', 200: '#bcccdc', 300: '#9fb3c8', 400: '#829ab1', 500: '#627d98', 600: '#486581', 700: '#334e68', 800: '#243b53', 900: '#1a3a5c' }, accent: { 50: '#f5f3ff', 100: '#ede9fe', 200: '#ddd6fe', 300: '#c4b5fd', 400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed', 700: '#6d28d9', 800: '#5b21b6', 900: '#4c1d95' } },
  { id: 'adelsrohr', name: 'AdelsRohr', theme: 'elegant', brand: { 50: '#fef2f2', 100: '#fee2e2', 200: '#fecaca', 300: '#fca5a5', 400: '#f87171', 500: '#ef4444', 600: '#dc2626', 700: '#b91c1c', 800: '#991b1b', 900: '#7f1d1d' }, accent: { 50: '#f0f4f8', 100: '#d9e2ec', 200: '#bcccdc', 300: '#9fb3c8', 400: '#829ab1', 500: '#627d98', 600: '#486581', 700: '#334e68', 800: '#243b53', 900: '#1a3a5c' } },
  { id: 'kavaliersrohr', name: 'KavaliersRohr', theme: 'elegant', brand: { 50: '#f0fdf4', 100: '#dcfce7', 200: '#bbf7d0', 300: '#86efac', 400: '#4ade80', 500: '#22c55e', 600: '#16a34a', 700: '#15803d', 800: '#166534', 900: '#14532d' }, accent: { 50: '#f5f3ff', 100: '#ede9fe', 200: '#ddd6fe', 300: '#c4b5fd', 400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed', 700: '#6d28d9', 800: '#5b21b6', 900: '#4c1d95' } },
  // Warm theme (5 sites)
  { id: 'sonnenrohr', name: 'SonnenRohr', theme: 'warm', brand: { 50: '#fff7ed', 100: '#ffedd5', 200: '#fed7aa', 300: '#fdba74', 400: '#fb923c', 500: '#f97316', 600: '#ea580c', 700: '#c2410c', 800: '#9a3412', 900: '#7c2d12' }, accent: { 50: '#fefce8', 100: '#fef9c3', 200: '#fef08a', 300: '#fde047', 400: '#facc15', 500: '#eab308', 600: '#ca8a04', 700: '#a16207', 800: '#854d0e', 900: '#713f12' } },
  { id: 'warmwasser', name: 'WarmWasser', theme: 'warm', brand: { 50: '#fffbeb', 100: '#fef3c7', 200: '#fde68a', 300: '#fcd34d', 400: '#fbbf24', 500: '#f59e0b', 600: '#d97706', 700: '#b45309', 800: '#92400e', 900: '#78350f' }, accent: { 50: '#fff7ed', 100: '#ffedd5', 200: '#fed7aa', 300: '#fdba74', 400: '#fb923c', 500: '#f97316', 600: '#ea580c', 700: '#c2410c', 800: '#9a3412', 900: '#7c2d12' } },
  { id: 'heimrohr', name: 'HeimRohr', theme: 'warm', brand: { 50: '#fef2f2', 100: '#fee2e2', 200: '#fecaca', 300: '#fca5a5', 400: '#f87171', 500: '#ef4444', 600: '#dc2626', 700: '#b91c1c', 800: '#991b1b', 900: '#7f1d1d' }, accent: { 50: '#fff7ed', 100: '#ffedd5', 200: '#fed7aa', 300: '#fdba74', 400: '#fb923c', 500: '#f97316', 600: '#ea580c', 700: '#c2410c', 800: '#9a3412', 900: '#7c2d12' } },
  { id: 'hausdrain', name: 'HausDrain', theme: 'warm', brand: { 50: '#faf5ff', 100: '#f3e8ff', 200: '#e9d5ff', 300: '#d8b4fe', 400: '#c084fc', 500: '#a855f7', 600: '#9333ea', 700: '#7e22ce', 800: '#6b21a8', 900: '#581c87' }, accent: { 50: '#fff7ed', 100: '#ffedd5', 200: '#fed7aa', 300: '#fdba74', 400: '#fb923c', 500: '#f97316', 600: '#ea580c', 700: '#c2410c', 800: '#9a3412', 900: '#7c2d12' } },
  { id: 'behaglichrohr', name: 'BehaglichRohr', theme: 'warm', brand: { 50: '#f0f9ff', 100: '#e0f2fe', 200: '#bae6fd', 300: '#7dd3fc', 400: '#38bdf8', 500: '#0ea5e9', 600: '#0284c7', 700: '#0369a1', 800: '#075985', 900: '#0c4a6e' }, accent: { 50: '#fff7ed', 100: '#ffedd5', 200: '#fed7aa', 300: '#fdba74', 400: '#fb923c', 500: '#f97316', 600: '#ea580c', 700: '#c2410c', 800: '#9a3412', 900: '#7c2d12' } },
  // Corporate theme (5 sites)
  { id: 'cityrohr', name: 'CityRohr', theme: 'corporate', brand: { 50: '#eff6ff', 100: '#dbeafe', 200: '#bfdbfe', 300: '#93c5fd', 400: '#60a5fa', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8', 800: '#1e40af', 900: '#1e3a8a' }, accent: { 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8', 500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a' } },
  { id: 'prokanal', name: 'ProKanal', theme: 'corporate', brand: { 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8', 500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a' }, accent: { 50: '#eff6ff', 100: '#dbeafe', 200: '#bfdbfe', 300: '#93c5fd', 400: '#60a5fa', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8', 800: '#1e40af', 900: '#1e3a8a' } },
  { id: 'businessrohr', name: 'BusinessRohr', theme: 'corporate', brand: { 50: '#f0fdf4', 100: '#dcfce7', 200: '#bbf7d0', 300: '#86efac', 400: '#4ade80', 500: '#22c55e', 600: '#16a34a', 700: '#15803d', 800: '#166534', 900: '#14532d' }, accent: { 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8', 500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a' } },
  { id: 'firmenrohr', name: 'FirmenRohr', theme: 'corporate', brand: { 50: '#fef2f2', 100: '#fee2e2', 200: '#fecaca', 300: '#fca5a5', 400: '#f87171', 500: '#ef4444', 600: '#dc2626', 700: '#b91c1c', 800: '#991b1b', 900: '#7f1d1d' }, accent: { 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8', 500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a' } },
  { id: 'gewerberohr', name: 'GewerbeRohr', theme: 'corporate', brand: { 50: '#f5f3ff', 100: '#ede9fe', 200: '#ddd6fe', 300: '#c4b5fd', 400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed', 700: '#6d28d9', 800: '#5b21b6', 900: '#4c1d95' }, accent: { 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8', 500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a' } },
];

const SERVICE_TEMPLATES = {
  rohrreinigung: [
    'Professionelle Rohrreinigung mit modernster Hochdrucktechnik. Wir beseitigen selbst hartnäckigste Verstopfungen in Ihren Abwasserleitungen – schnell, gründlich und nachhaltig.',
    'Hartnäckige Verstopfungen im Rohr? Unser Team kommt mit leistungsstarker Spültechnik und befreit Ihre Leitungen zuverlässig von Ablagerungen und Fremdkörpern.',
    'Rohrverstopfung? Kein Problem! Mit unserer Hochdruckspülung und Frästechnik entfernen wir Fett, Kalk und Wurzeleinwüchse aus Ihren Rohren.',
  ],
  abflussreinigung: [
    'Schnelle und gründliche Abflussreinigung bei verstopften Waschbecken, Duschen oder Spülen. Wir bringen Ihren Abfluss im Handumdrehen wieder zum Laufen.',
    'Der Abfluss läuft nicht mehr? Wir reinigen Ihre Abflüsse professionell und beseitigen Verstopfungen aller Art – von der Küche bis zum Bad.',
    'Verstopfte Abflüsse sind ärgerlich – wir lösen das Problem! Mit gezielter Reinigung befreien wir Ihre Abflüsse von Haaren, Fett und Seifenresten.',
  ],
  kanalreinigung: [
    'Gründliche Kanalreinigung für Wohn- und Gewerbegebäude. Wir entfernen Ablagerungen und sorgen für freien Durchfluss in Ihrem gesamten Kanalsystem.',
    'Ihr Kanal ist zu? Wir reinigen Hausanschlussleitungen und Hauptkanäle mit modernster Fräs- und Spültechnik – für dauerhaft freie Leitungen.',
    'Regelmäßige Kanalreinigung beugt Verstopfungen vor. Unser Service umfasst Inspektion, Reinigung und Nachkontrolle Ihres Kanalsystems.',
  ],
  geruchsbeseitigung: [
    'Unangenehme Gerüche aus Abflüssen und Kanälen werden von uns professionell beseitigt. Wir finden die Ursache und sorgen für frische Luft in Ihren Räumen.',
    'Geruchsbelästigung im Bad oder Keller? Wir lokalisieren die Geruchsquelle in Ihren Abwasserleitungen und beseitigen sie nachhaltig.',
    'Muffiger Geruch aus dem Abfluss? Mit unserer Spezialtechnik reinigen wir die Leitungen gründlich und beseitigen geruchsbildende Ablagerungen.',
  ],
  kamerainspektion: [
    'Präzise Diagnose per Kamerainspektion. Wir finden die genaue Ursache Ihrer Verstopfung oder Schadens – ohne Aufgraben und ohne Rätselraten.',
    'Modernste Kameratechnik für Ihre Rohre. Wir untersuchen Ihre Leitungen millimetergenau und dokumentieren den Zustand für Sie.',
    'Mit unserer HD-Kamerainspektion sehen wir genau, was in Ihren Rohren los ist. Schäden, Verstopfungen und Ablagerungen werden sofort sichtbar.',
  ],
  rohrspuelung: [
    'Hochdruckspülung für Rohre und Kanäle. Mit bis zu 500 bar spülen wir Ablagerungen, Fett und Verschmutzungen zuverlässig aus Ihren Leitungen.',
    'Die Rohrspülung mit Hochdruck ist die effektivste Methode zur Reinigung Ihrer Abwasserleitungen. Wir spülen gründlich und nachhaltig.',
    'Mit unserer leistungsstarken Spültechnik reinigen wir Rohre aller Durchmesser. Ideal für die regelmäßige Wartung und nachhaltige Verstopfungsbeseitigung.',
  ],
};

const FAQ_TEMPLATES = [
  { q: 'Wie schnell seid ihr vor Ort?', a: 'In der Regel sind wir innerhalb von 30 bis 60 Minuten bei Ihnen. Bei Notfällen priorisieren wir Ihren Einsatz und kommen so schnell wie möglich.' },
  { q: 'Arbeitet ihr auch am Wochenende?', a: 'Ja, unser Notdienst ist 24/7 erreichbar, auch an Wochenenden und Feiertagen. Es fallen keine Aufschläge für Wochenenddienste an.' },
  { q: 'Bekomme ich einen Festpreis?', a: 'Ja, wir arbeiten mit transparenten Festpreisen. Vor Beginn der Arbeiten erhalten Sie einen genauen Kostenvoranschlag – keine versteckten Kosten.' },
  { q: 'Welche Zahlungsmethoden akzeptiert ihr?', a: 'Wir akzeptieren Barzahlung, Überweisung und Kartenzahlung vor Ort. Auf Wunsch stellen wir auch eine Rechnung per E-Mail aus.' },
  { q: 'Seid ihr versichert?', a: 'Ja, wir sind vollständig haftpflichtversichert. Alle Arbeiten werden fachgerecht und nach den geltenden Normen ausgeführt.' },
  { q: 'Was kostet eine Rohrreinigung?', a: 'Die Kosten hängen vom Aufwand ab. Wir erstellen Ihnen gerne ein unverbindliches Angebot. Die Besichtigung und Diagnose ist bei uns kostenlos.' },
  { q: 'Könnt ihr auch vorbeugende Maßnahmen empfehlen?', a: 'Ja, wir beraten Sie gerne zu vorbeugenden Maßnahmen wie regelmäßiger Rohrspülung und Inspektion, um Verstopfungen vorzubeugen.' },
  { q: 'Arbeitet ihr auch für Unternehmen?', a: 'Selbstverständlich! Wir betreuen sowohl Privathaushalte als auch Gewerbe- und Industriekunden. Sprechen Sie uns an für individuelle Wartungsverträge.' },
];

const REVIEW_NAMES = [
  'Anna Weber', 'Bernd Fischer', 'Clara Schmidt', 'Dieter Müller', 'Eva Klein',
  'Frank Wagner', 'Gabi Hoffmann', 'Hans Becker', 'Ingrid Schulz', 'Jens Richter',
  'Katrin Wolf', 'Lars Peters', 'Monika Koch', 'Nils Braun', 'Olaf Zimmermann',
  'Petra Jung', 'Quirin Adler', 'Renate Kuhn', 'Stefan Berger', 'Ute Graf',
  'Volker Hahn', 'Walter Engel', 'Xenia Vogt', 'Yannik Krüger',
];

const REVIEW_TEXTS = [
  'Super schneller Service! Der Monteur war innerhalb von 30 Minuten da und hat alles professionell erledigt. Klare Empfehlung!',
  'Top Dienstleistung. Die Kamerainspektion hat genau gezeigt wo das Problem lag. Sehr professionell und freundlich.',
  'Festpreis wie vereinbart, keine versteckten Kosten. Die Rohrreinigung hat einwandfrei funktioniert. Gerne wieder!',
  'Guter Service, etwas länger als angegeben aber am Ende alles top. Die Verstopfung wurde gründlich beseitigt.',
  'Sonntag um 22 Uhr – der Notdienst war in einer Stunde da. Unglaublich! Verstopfung wurde professionell beseitigt.',
  'Sehr gründlich gearbeitet, alles sauber hinterlassen. Der Monteur war freundlich und hat alles erklärt.',
  'Hervorragender Kundenservice! Bereits am Telefon wurde mir genau gesagt, was mich erwartet. Preis war fair.',
  'Termin wurde eingehalten, schnelle und saubere Arbeit. Gerne wieder wenn mal wieder was sein sollte.',
  'Professionell, schnell und transparent. So stelle ich mir einen guten Handwerksservice vor. Absolute Empfehlung!',
  'War sehr zufrieden mit der Leistung. Der Monteur hat sogar noch Tipps gegeben, wie ich Verstopfungen vorbeugen kann.',
  'Nachdem ich stundenlang versucht habe, die Verstopfung selbst zu lösen, kam der Profi und hatte es in 15 Minuten erledigt.',
  'Preis-Leistung stimmt hier absolut. Vorher wurde alles genau besprochen und der genannte Preis wurde eingehalten.',
  'Freundliches Team, moderne Ausrüstung und saubere Arbeit. Die Rohre wurden mit der Kamera inspiziert – sehr beruhigend!',
  'Wurde von einer Freundin empfohlen und wurde nicht enttäuscht. Schnell, zuverlässig und fair. Danke!',
  'Der Abfluss in der Küche war komplett dicht. Nach der Reinigung läuft alles wieder perfekt. Vielen Dank!',
];

function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateServiceDescriptions() {
  const slugs = ['rohrreinigung', 'abflussreinigung', 'kanalreinigung', 'geruchsbeseitigung', 'kamerainspektion', 'rohrspuelung'];
  const serviceIcons = { rohrreinigung: iconRohrreinigung, abflussreinigung: iconAbfluss, kanalreinigung: iconKanal, geruchsbeseitigung: iconGeruch, kamerainspektion: iconKamera, rohrspuelung: iconSpuelung };
  const serviceTitles = {
    rohrreinigung: ['Rohrreinigung', 'Professionelle Rohrreinigung', 'Rohrreinigung & Entstopfung'],
    abflussreinigung: ['Abflussreinigung', 'Schnelle Abflussreinigung', 'Abfluss-Entstopfung'],
    kanalreinigung: ['Kanalreinigung', 'Gründliche Kanalreinigung', 'Kanalservice'],
    geruchsbeseitigung: ['Geruchsbeseitigung', 'Geruchsneutralisation', 'Geruch aus Leitungen'],
    kamerainspektion: ['Kamerainspektion', 'Rohr-Kamerainspektion', 'HD-Kameradiagnose'],
    rohrspuelung: ['Rohr- & Kanalspülung', 'Hochdruckspülung', 'Rohrspülung'],
  };
  const usedIndices = { rohrreinigung: 0, abflussreinigung: 0, kanalreinigung: 0, geruchsbeseitigung: 0, kamerainspektion: 0, rohrspuelung: 0 };

  return slugs.map((slug, i) => {
    const idx = usedIndices[slug] % 3;
    usedIndices[slug]++;
    return {
      slug,
      title: serviceTitles[slug][Math.floor(Math.random() * serviceTitles[slug].length)],
      shortTitle: slug === 'rohr-und-kanalspuelung' ? 'Rohrspülung' : serviceTitles[slug][0],
      description: SERVICE_TEMPLATES[slug][idx],
      icon: serviceIcons[slug],
      featured: i < 3,
      image: `/images/${IMAGES[slug]}`,
    };
  });
}

function generateReviews() {
  const reviews = [];
  const usedNames = new Set();
  const usedTexts = new Set();
  for (let i = 0; i < 6; i++) {
    let name, text;
    do { name = random(REVIEW_NAMES); } while (usedNames.has(name));
    do { text = random(REVIEW_TEXTS); } while (usedTexts.has(text));
    usedNames.add(name);
    usedTexts.add(text);
    const rating = Math.random() < 0.7 ? 5 : (Math.random() < 0.5 ? 4 : 3);
    const days = Math.floor(Math.random() * 500) + 30;
    const d = new Date(Date.now() - days * 86400000);
    const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    reviews.push({ name, date, rating, text, verified: Math.random() < 0.8, reply: Math.random() < 0.3 ? 'Vielen Dank für Ihre positive Bewertung!' : undefined });
  }
  return reviews;
}

function generateFAQs() {
  return FAQ_TEMPLATES.map(f => ({
    question: f.q,
    answer: f.a,
  }));
}

function generateWhyChooseUs(id, brand, accent, theme) {
  const reasons = [
    { number: '01', icon: iconRohrreinigung, title: 'Langjährige Erfahrung', text: `Über 15 Jahre Erfahrung in der Rohrreinigung und Kanalwartung – mit tausenden zufriedenen Kunden im gesamten Bundesgebiet.` },
    { number: '02', icon: iconAbfluss, title: 'Transparente Preise', text: `Sie zahlen genau das, was wir vorher besprechen – keine versteckten Kosten, keine Überraschungen. Festpreise garantiert.` },
    { number: '03', icon: iconKamera, title: 'Lokal vor Ort', text: `Wir sind in Ihrer Nähe und schnell bei Ihnen. Kurze Anfahrtswege bedeuten schnelle Hilfe im Notfall.` },
    { number: '04', icon: iconSpuelung, title: 'Kundenorientiert', text: `Ihre Zufriedenheit steht für uns an erster Stelle. Wir arbeiten sauber, schnell und zuverlässig.` },
  ];
  return {
    title: `Warum ${id === 'ruhrpottfix' ? 'RuhrPottFix' : id.charAt(0).toUpperCase() + id.slice(1)}?`,
    subtitle: 'Wir sind für Sie da, wenn\'s brennt.',
    reasons,
    stats: [
      { stat: '500+', label: 'Einsätze pro Jahr' },
      { stat: '24/7', label: 'Erreichbarkeit' },
      { stat: '30-60', label: 'Minuten Reaktionszeit' },
      { stat: '100%', label: 'Kundenzufriedenheit' },
    ],
    rating: { score: '4.9', count: '500+', label: 'Google Bewertungen' },
  };
}

function generateAbout(name, id) {
  return {
    title: `Über ${name}`,
    subtitle: `Spezialisten für Rohrreinigung und Kanalservice`,
    paragraphs: [
      `${name} ist Ihr zuverlässiger Partner für Rohrreinigung, Abflussreinigung und Kanalservice. Mit über 15 Jahren Erfahrung im Handwerk bieten wir professionelle Lösungen für private und gewerbliche Kunden in ganz Deutschland.`,
      `Unser Team besteht aus erfahrenen Facharbeitern, die mit modernster Technik arbeiten – von der Kamerainspektion bis zur Hochdruckspülung. Wir legen größten Wert auf saubere Arbeit, transparente Preise und pünktliche Termine.`,
      `Ob verstopfter Abfluss, defekte Leitung oder regelmäßige Kanalwartung – ${name} ist für Sie da. Rufen Sie uns an – wir sind 24/7 für Sie erreichbar!`,
    ],
  };
}

function generateMeta(name) {
  return {
    defaultTitle: `${name} – Klempner Notdienst & Rohrreinigung 24/7`,
    defaultDescription: `${name}: Professionelle Rohrreinigung, Abflussreinigung & Kanalservice ✓ 24/7 Notdienst ✓ Festpreise ✓ Jetzt anrufen!`,
    titleTemplate: `%s – ${name}`,
  };
}

function pad(num) {
  return String(num).padStart(2, '0');
}

mkdirSync(CONFIGS_DIR, { recursive: true });

const EXISTING_SITES = [
  'ruhrpottfix', 'kanalkoenig', 'rohrprofis', 'abflussaktiv', 'drainmaster',
  'rohrclean', 'pipehero', 'abflussnotdienst', 'rohrexpress', 'kanalservice',
  'rohrfix', 'drainpro', 'rohrmeister', 'abflusskoenig', 'kanalexpress',
];

const allSiteIds = [...EXISTING_SITES];

SITES.forEach((site, idx) => {
  const name = site.name;
  const id = site.id;
  const theme = site.theme;
  const brand = site.brand;
  const accent = site.accent;

  allSiteIds.push(id);

  const services = generateServiceDescriptions();
  const reviews = generateReviews();
  const faqs = generateFAQs();
  const whyChooseUs = generateWhyChooseUs(id, brand, accent, theme);
  const about = generateAbout(name, id);
  const meta = generateMeta(name);

  const isSubdomain = idx !== 0; // first one could be main domain
  const domain = `${id}.ruhrpottfix.de`;

  const headerLogo = `${name.charAt(0)}${name.charAt(name.length - 1)}`;

  const configContent = `import type { SiteConfig } from '../types';

const config: SiteConfig = {
  id: '${id}',
  name: '${name}',
  domain: '${domain}',
  phone: '${PHONE}',
  email: '${EMAIL}',
  businessLegal: '${BUSINESS_LEGAL}',
  priceRange: '€€',
  openingHours: '24/7',
  theme: '${theme}',

  brand: {
    50: '${brand[50]}',
    100: '${brand[100]}',
    200: '${brand[200]}',
    300: '${brand[300]}',
    400: '${brand[400]}',
    500: '${brand[500]}',
    600: '${brand[600]}',
    700: '${brand[700]}',
    800: '${brand[800]}',
    900: '${brand[900]}',
  },
  accent: {
    50: '${accent[50]}',
    100: '${accent[100]}',
    200: '${accent[200]}',
    300: '${accent[300]}',
    400: '${accent[400]}',
    500: '${accent[500]}',
    600: '${accent[600]}',
    700: '${accent[700]}',
    800: '${accent[800]}',
    900: '${accent[900]}',
  },

  header: {
    logo: '${headerLogo}',
    subtitle: 'Ihr Notdienst in ganz Deutschland',
  },

  hero: {
    badge: 'Notdienst 24/7',
    h1: 'Verstopfter Abfluss?',
    h1Span: '${name} hilft sofort',
    subtitle: 'Wir sind spezialisiert auf Rohrreinigung und Verstopfungsbeseitigung. Ob Abfluss, Kanal oder Toilette – unser Team kommt sofort.',
    features: [
      { icon: '${iconRohrreinigung}', label: '30-60 Min Reaktionszeit', sub: 'Schnell vor Ort' },
      { icon: '${iconAbfluss}', label: 'Garantie 100% Zufrieden', sub: 'Qualität garantiert' },
      { icon: '${iconKanal}', label: 'Festpreise Transparent', sub: 'Keine versteckten Kosten' },
      { icon: '${iconSpuelung}', label: '24/7 Hotline Immer da', sub: 'Rund um die Uhr erreichbar' },
    ],
  },

  services: ${JSON.stringify(services, null, 2)},

  reviews: ${JSON.stringify(reviews, null, 2)},

  faqs: ${JSON.stringify(faqs, null, 2)},

  trustBadges: [
    { name: 'TÜV Geprüft', src: '/images/tuv-badge.png' },
    { name: 'IHK Mitglied', src: '/images/ihk-badge.png' },
    { name: 'Proven Expert', src: '/images/proven-expert-badge.png' },
    { name: 'Verbraucherschutz', src: '/images/verbraucherschutz-badge.png' },
    { name: 'Handwerkskammer', src: '/images/hwk-badge.png' },
  ],

  whyChooseUs: ${JSON.stringify(whyChooseUs, null, 2)},

  about: ${JSON.stringify(about, null, 2)},

  footer: {
    description: '${name} – Ihr Spezialist für Rohrreinigung, Abflussreinigung und Kanalservice. 24/7 Notdienst in ganz Deutschland. Transparente Festpreise und schnelle Hilfe.',
    copyright: '© ${new Date().getFullYear()} ${name}. Alle Rechte vorbehalten.',
  },

  meta: ${JSON.stringify(meta, null, 2)},

  cityDetailList: [
    'Rohrreinigung',
    'Verstopfungsbeseitigung',
    'Abflussreinigung',
    '24/7 Notdienst',
    'Transparente Festpreise',
  ],
};

export default config;
`;

  writeFileSync(join(CONFIGS_DIR, `${id}.ts`), configContent);
  console.log(`✓ Created config: ${id}.ts (${theme} theme)`);
});

// Update sites/index.ts
const imports = allSiteIds.map(id => `  ${id}: () => import('./configs/${id}'),`).join('\n');
const indexContent = `import type { SiteConfig } from './types';

const CONFIGS: Record<string, () => Promise<{ default: SiteConfig }>> = {
${imports}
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
`;
writeFileSync(SITES_INDEX, indexContent);
console.log('✓ Updated sites/index.ts');

// Update data/site.ts
const staticImports = allSiteIds.map(id => `import ${id} from '@/sites/configs/${id}';`).join('\n');
const configRecord = allSiteIds.map(id => `  ${id},`).join('\n');
const siteDataContent = `${staticImports}
import type { SiteConfig } from '@/sites/types';

const CONFIGS: Record<string, SiteConfig> = {
${configRecord}
};

function getSiteId(): string {
  return (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_SITE_ID) || 'ruhrpottfix';
}

const _config = CONFIGS[getSiteId()] || CONFIGS.ruhrpottfix;

export const SITE_NAME = _config.name;
export const SITE_URL = \`https://\${_config.domain}\`;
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
`;
writeFileSync(SITE_DATA, siteDataContent);
console.log('✓ Updated data/site.ts');

// Update deploy-all.sh
const NEW_SITES = SITES.filter(s => !EXISTING_SITES.includes(s.id));
const allDeploySites = [
  ...SITES.map(s => `  "${s.id}:${s.id}.ruhrpottfix.de"`),
];
const deployContent = `#!/bin/bash
# Vercel deployment script for all 50 sites
# Prerequisites: vercel CLI installed (npm i -g vercel) and logged in
#
# Usage:
#   ./bin/deploy-all.sh              # Deploy all 50 sites
#   ./bin/deploy-all.sh <site-id>    # Deploy a single site

set -e

SITES=(
${allDeploySites.join('\n')}
)

deploy_site() {
  local id="$1"
  local domain="$2"
  local project="klempner-\${id}"

  echo "=== Deploying \$id → \$domain ==="

  # Create or update the Vercel project
  vercel project add "\$project" --scope=personal 2>/dev/null || true

  # Link the project to this repo
  vercel link --project "\$project" --yes 2>/dev/null || true

  # Set the environment variable
  echo "Setting NEXT_PUBLIC_SITE_ID=\$id"
  echo "\$id" | vercel env add NEXT_PUBLIC_SITE_ID production --yes --project "\$project" 2>/dev/null || \\
    vercel env add NEXT_PUBLIC_SITE_ID production --yes 2>/dev/null || true

  # Deploy
  NEXT_PUBLIC_SITE_ID="\$id" vercel deploy --prod --yes

  echo "=== \$id deployed at https://\$domain ==="
  echo ""
}

if [ -n "\$1" ]; then
  for site in "\${SITES[@]}"; do
    id="\${site%%:*}"
    if [ "\$id" = "\$1" ]; then
      domain="\${site#*:}"
      deploy_site "\$id" "\$domain"
      exit 0
    fi
  done
  echo "Unknown site: \$1"
  exit 1
fi

for site in "\${SITES[@]}"; do
  id="\${site%%:*}"
  domain="\${site#*:}"
  deploy_site "\$id" "\$domain"
done

echo ""
echo "=== All sites deployed! ==="
`;
writeFileSync(DEPLOY_SCRIPT, deployContent);
console.log('✓ Updated bin/deploy-all.sh');
console.log('');
console.log(`Done! Created ${SITES.length} new config files. Total sites: ${allSiteIds.length}`);
