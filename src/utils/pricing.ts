import type { Phone } from '../types/phone';

export const USD_TO_RUB = 82;
export const CURRENT_YEAR = 2026;

// Historical US Consumer Price Index (CPI-U annual averages, BLS)
const US_CPI_BY_YEAR: Record<number, number> = {
  1983: 99.6,
  1984: 103.9,
  1985: 107.6,
  1986: 109.6,
  1987: 113.6,
  1988: 118.3,
  1989: 124.0,
  1990: 130.7,
  1991: 136.2,
  1992: 140.3,
  1993: 144.5,
  1994: 148.2,
  1995: 152.4,
  1996: 156.9,
  1997: 160.5,
  1998: 163.0,
  1999: 166.6,
  2000: 172.2,
  2001: 177.1,
  2002: 179.9,
  2003: 184.0,
  2004: 188.9,
  2005: 195.3,
  2006: 201.6,
  2007: 207.3,
  2008: 215.3,
  2009: 214.5,
  2010: 218.1,
  2011: 224.9,
  2012: 229.6,
  2013: 233.0,
  2014: 236.7,
  2015: 237.0,
  2016: 240.0,
  2017: 245.1,
  2018: 251.1,
  2019: 255.7,
  2020: 258.8,
  2021: 271.0,
  2022: 292.7,
  2023: 304.7,
  2024: 313.7,
  2025: 320.4,
  2026: 324.5,
};

// Unsubsidized retail launch prices in USD at original release year
export const LAUNCH_PRICES_USD: Record<string, number> = {
  // Original 26
  'nokia-3310': 160,
  'motorola-razr-v3': 600,
  'se-k750i': 390,
  'nokia-n95': 750,
  'nokia-8800': 950,
  'se-w810i': 420,
  'siemens-m65': 300,
  'samsung-d500': 480,
  'nokia-1100': 100,
  'se-k800i': 500,
  'nokia-6310i': 340,
  'nokia-5310': 290,
  'siemens-c65': 170,
  'nokia-8110': 900,
  'siemens-m55': 210,
  'nokia-e71': 500,
  'lg-kg800': 450,
  'se-t610': 400,
  'motorola-startac': 1000,
  'nokia-n73': 550,
  'siemens-sl45': 650,
  'se-w800i': 480,
  'samsung-d600': 500,
  'blackberry-8520': 260,
  'nokia-3210': 190,
  'ericsson-t28': 600,

  // Nokia expanded
  'nokia-6300': 300,
  'nokia-6600': 600,
  'nokia-7610': 550,
  'nokia-ngage': 299,
  'nokia-6230': 380,
  'nokia-6233': 390,
  'nokia-6700-classic': 340,
  'nokia-6500-classic': 420,
  'nokia-6500-slide': 460,
  'nokia-5110': 220,
  'nokia-6110': 450,
  'nokia-6210': 360,
  'nokia-8210': 450,
  'nokia-8310': 420,
  'nokia-8850': 750,
  'nokia-8910': 850,
  'nokia-9000-communicator': 1000,
  'nokia-9500-communicator': 850,
  'nokia-e90-communicator': 1050,
  'nokia-e51': 420,
  'nokia-e52': 380,
  'nokia-e61': 520,
  'nokia-e63': 280,
  'nokia-e65': 470,
  'nokia-e72': 500,
  'nokia-n76': 520,
  'nokia-n78': 480,
  'nokia-n79': 490,
  'nokia-n80': 650,
  'nokia-n81': 520,
  'nokia-n82': 650,
  'nokia-n85': 620,
  'nokia-n86': 550,
  'nokia-n90': 800,
  'nokia-n91': 780,
  'nokia-n93': 850,
  'nokia-n96': 820,
  'nokia-3250': 420,
  'nokia-5700': 440,
  'nokia-5610': 390,
  'nokia-3220': 210,
  'nokia-3650': 450,
  'nokia-6630': 580,
  'nokia-6680': 620,
  'nokia-7210': 400,
  'nokia-3100': 180,
  'nokia-5210': 260,
  'nokia-5140': 290,
  'nokia-1110': 80,
  'nokia-1200': 50,
  'nokia-1280': 35,
  'nokia-6100': 350,
  'nokia-6101': 260,
  'nokia-c3-00': 130,
  'nokia-c5-00': 210,
  'nokia-x2-00': 115,
  'nokia-1011': 1800,
  'nokia-2110': 1100,
  'nokia-3110-classic': 180,
  'nokia-6280': 450,

  // Sony Ericsson expanded
  'se-t68i': 480,
  'se-k700i': 370,
  'se-k300i': 160,
  'se-k550i': 270,
  'se-k610i': 320,
  'se-k770i': 360,
  'se-k810i': 460,
  'se-k850i': 580,
  'se-c905': 620,
  'se-w200i': 160,
  'se-w300i': 240,
  'se-w600i': 340,
  'se-w880i': 520,
  'se-w890i': 490,
  'se-w900i': 650,
  'se-w910i': 470,
  'se-w995': 540,
  'se-p800': 750,
  'se-p900': 820,
  'se-p990': 800,

  // Motorola expanded
  'motorola-dynatac': 3995,
  'motorola-microtac': 2995,
  'motorola-v60': 500,
  'motorola-v70': 550,
  'motorola-t720': 320,
  'motorola-rokr-e1': 350,
  'motorola-slvr': 330,
  'motorola-krzr': 420,
  'motorola-q': 450,
  'motorola-fone-f3': 60,
  'motorola-aura': 2000,

  // Siemens expanded
  'siemens-s45': 360,
  'siemens-s55': 380,
  'siemens-s65': 430,
  'siemens-sl55': 460,
  'siemens-sx1': 650,
  'siemens-a50': 110,
  'siemens-c75': 165,
  'siemens-cx75': 260,

  // Samsung expanded
  'samsung-t100': 480,
  'samsung-e900': 420,
  'samsung-d900': 520,
  'samsung-u600': 480,
  'samsung-u700': 510,
  'samsung-g600': 470,
  'samsung-g800': 620,
  'samsung-x200': 155,
  'samsung-x820': 430,
  'samsung-i600': 520,

  // BlackBerry, LG, Ericsson, Palm, HTC
  'blackberry-pearl': 350,
  'blackberry-bold-9700': 550,
  'blackberry-torch-9800': 580,
  'blackberry-q10': 600,
  'blackberry-passport': 599,
  'blackberry-classic': 449,
  'lg-shine': 430,
  'lg-secret': 540,
  'lg-env': 380,
  'lg-vx8300': 270,
  'ericsson-t39': 520,
  'ericsson-r380': 780,
  'palm-treo-650': 600,
  'palm-centro': 300,
  'htc-s710': 460,
};

export interface PhonePricing {
  launchPriceUsd: number;
  inflationMultiplier: number;
  inflationPercent: number;
  todayPriceUsd: number;
  todayPriceRub: number;
}

export function getInflationMultiplier(year: number): number {
  const baseCpi = US_CPI_BY_YEAR[year] ?? US_CPI_BY_YEAR[2005];
  return US_CPI_BY_YEAR[CURRENT_YEAR] / baseCpi;
}

export function getPhonePricing(phone: Phone): PhonePricing {
  const launchPriceUsd = phone.launchPriceUsd ?? LAUNCH_PRICES_USD[phone.id] ?? 220;
  const inflationMultiplier = getInflationMultiplier(phone.year);
  const todayPriceUsd = Math.round(launchPriceUsd * inflationMultiplier);
  const rawRub = launchPriceUsd * inflationMultiplier * USD_TO_RUB;
  const todayPriceRub =
    rawRub >= 10000 ? Math.round(rawRub / 100) * 100 : Math.round(rawRub / 50) * 50;

  return {
    launchPriceUsd,
    inflationMultiplier,
    inflationPercent: Math.round((inflationMultiplier - 1) * 100),
    todayPriceUsd,
    todayPriceRub,
  };
}

export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString('ru-RU')}`;
}

export function formatRub(amount: number): string {
  return `${amount.toLocaleString('ru-RU')} ₽`;
}
