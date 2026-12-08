export const PLANT_CATEGORIES = [
  { key: 'jabuka', label: 'Jabuka' },
  { key: 'sljiva', label: 'Šljiva' },
  { key: 'lesnik', label: 'Lešnik' },
  { key: 'visnja', label: 'Višnja' },
  { key: 'dunja', label: 'Dunja' },
  { key: 'tresnja', label: 'Trešnja' },
  { key: 'kruska', label: 'Kruška' },
  { key: 'orah', label: 'Orah' },
  { key: 'breskva', label: 'Breskva' },
  { key: 'kajsija', label: 'Kajsija' },
  { key: 'musmula', label: 'Mušmula' },
  { key: 'nektarina', label: 'Nektarina' },
  { key: 'badem', label: 'Badem' },
  { key: 'stubasta-jabuka', label: 'Stubasta jabuka' },
  { key: 'bobicasto-voce', label: 'Bobičasto voće' },
  { key: 'jagodicasto-voce', label: 'Jagodičasto voće' },
  { key: 'tropsko-voce', label: 'Tropsko voće' },
  { key: 'stone-bele-sorte', label: 'Loza - stone bele sorte' },
  { key: 'stone-crne-sorte', label: 'Loza - stone crne sorte' },
  { key: 'vinske-bele-sorte', label: 'Loza - vinske bele sorte' },
  { key: 'vinske-crne-sorte', label: 'Loza - vinske crne sorte' },
  { key: 'cajevke', label: 'Ruže - čajevke' },
  { key: 'polijante', label: 'Ruže - polijante' },
  { key: 'puzavice', label: 'Ruže - puzavice' },
  { key: 'stablasice', label: 'Ruže - stablašice' },
  { key: 'mini-ruze', label: 'Ruže - mini ruže' },
] as const;

export type PlantCategoryKey = (typeof PLANT_CATEGORIES)[number]['key'];

export const PLANT_GROUPS = [
  {
    key: 'vocne-sadnice',
    label: 'Voćne sadnice',
    description: 'Jabuke, šljive, trešnje, orasi i druge voćke za vaš voćnjak.',
    slugs: ['jabuka', 'sljiva', 'lesnik', 'visnja', 'dunja', 'tresnja', 'kruska', 'orah', 'breskva', 'kajsija', 'musmula', 'nektarina', 'badem', 'stubasta-jabuka'],
  },
  {
    key: 'sadnice-ruza',
    label: 'Sadnice ruža',
    description: 'Čajevke, puzavice, stablašice i mini ruže za cvetne bašte.',
    slugs: ['cajevke', 'polijante', 'puzavice', 'stablasice', 'mini-ruze'],
  },
  {
    key: 'lozni-kalem',
    label: 'Lozni kalem',
    description: 'Stonske i vinske sorte vinove loze za vinograd i dvorište.',
    slugs: ['stone-bele-sorte', 'stone-crne-sorte', 'vinske-bele-sorte', 'vinske-crne-sorte'],
  },
  {
    key: 'bobicasto-i-tropsko',
    label: 'Bobičasto i tropsko voće',
    description: 'Maline, borovnice, aronija i egzotične sadnice za raznovrstan zasad.',
    slugs: ['bobicasto-voce','jagodicasto-voce','tropsko-voce'],
  },
] as const;

export type PlantGroupKey = (typeof PLANT_GROUPS)[number]['key'];

export const LIGHT_REQUIREMENTS = [
  { key: 'sunce', label: 'Sunce' },
  { key: 'polusenka', label: 'Polusenka' },
  { key: 'hlad', label: 'Hlad' },
] as const;

export type LightRequirement = (typeof LIGHT_REQUIREMENTS)[number]['key'];

export const SERVICE_TYPES = [
  { key: 'projektovanje-3d', label: 'Projektovanje i 3D plan dvorišta' },
  { key: 'sadnja', label: 'Sadnja i formiranje zelenih površina' },
  { key: 'travnjaci', label: 'Postavljanje tepih i sejanih travnjaka' },
  { key: 'navodnjavanje', label: 'Automatski sistemi za navodnjavanje' },
  { key: 'konsultacije', label: 'Konsultacije / izlazak na teren' },
] as const;

export type ServiceType = (typeof SERVICE_TYPES)[number]['key'];