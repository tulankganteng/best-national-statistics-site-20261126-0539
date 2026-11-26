// NusaStat data — figures compiled from Badan Pusat Statistik (BPS) releases.
// All values are rounded to the precision BPS publishes; years and sources are
// shown next to every figure on the site. Nothing here is fetched at run time.
export const META = {
  site: 'NusaStat',
  country: 'Indonesia',
  updated: 'November 2026',
  note: 'Angka dibulatkan. Sumber utama: Badan Pusat Statistik (BPS). Situs ini independen dan tidak berafiliasi dengan BPS.',
};

// Population (juta jiwa), BPS mid-year projection / census
export const POPULATION = [
  { year: 2020, total: 270.20, note: 'Sensus Penduduk 2020' },
  { year: 2021, total: 272.68 },
  { year: 2022, total: 275.77 },
  { year: 2023, total: 278.69 },
  { year: 2024, total: 281.60 },
];

// Age structure, 2024 (juta jiwa, BPS projection)
export const AGE_GROUPS = [
  { group: '0–14 tahun', value: 67.9, share: 24.1 },
  { group: '15–64 tahun', value: 193.9, share: 68.9 },
  { group: '65+ tahun', value: 19.8, share: 7.0 },
];

// GDP at current prices (Rp triliun) and real growth (%), BPS
export const GDP = [
  { year: 2020, nominal: 15434, growth: -2.07 },
  { year: 2021, nominal: 16977, growth: 3.70 },
  { year: 2022, nominal: 19588, growth: 5.31 },
  { year: 2023, nominal: 20892, growth: 5.05 },
  { year: 2024, nominal: 22139, growth: 5.03 },
];

// GDP by sector, share of GDP 2024 (%)
export const GDP_SECTORS = [
  { sector: 'Industri pengolahan', share: 18.9 },
  { sector: 'Perdagangan', share: 13.0 },
  { sector: 'Pertanian, kehutanan & perikanan', share: 12.5 },
  { sector: 'Konstruksi', share: 10.1 },
  { sector: 'Pertambangan & penggalian', share: 9.5 },
  { sector: 'Transportasi & pergudangan', share: 5.5 },
  { sector: 'Informasi & komunikasi', share: 4.1 },
  { sector: 'Jasa keuangan', share: 4.1 },
  { sector: 'Lainnya', share: 22.3 },
];

// CPI inflation, year-on-year December (%), BPS
export const INFLATION = [
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Monthly CPI inflation 2024, year-on-year (%), BPS
export const INFLATION_MONTHLY_2024 = [
  { month: 'Jan', value: 2.57 }, { month: 'Feb', value: 2.75 },
  { month: 'Mar', value: 3.05 }, { month: 'Apr', value: 3.00 },
  { month: 'Mei', value: 2.84 }, { month: 'Jun', value: 2.51 },
  { month: 'Jul', value: 2.13 }, { month: 'Agu', value: 2.12 },
  { month: 'Sep', value: 1.84 }, { month: 'Okt', value: 1.71 },
  { month: 'Nov', value: 1.55 }, { month: 'Des', value: 1.57 },
];

// Open unemployment rate (TPT, %), BPS
export const UNEMPLOYMENT = [
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

// Labour market, August 2024 (juta orang), BPS
export const LABOUR_2024 = {
  labourForce: 152.11,
  employed: 144.64,
  unemployed: 7.47,
  formalShare: 40.2,
  informalShare: 59.8,
};

// Poverty rate (%), BPS
export const POVERTY = [
  { year: 2020, value: 10.19 },
  { year: 2021, value: 9.71 },
  { year: 2022, value: 9.57 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 9.03 },
];

// Provinces: population 2024 (juta, BPS projection), area (km2, BPS),
// GRDP share 2024 (% of national GDP, BPS, rounded)
export const PROVINCES = [
  { name: 'Jawa Barat', island: 'Jawa', pop: 50.35, area: 35378, gdpShare: 14.6 },
  { name: 'Jawa Timur', island: 'Jawa', pop: 41.81, area: 47803, gdpShare: 14.3 },
  { name: 'Jawa Tengah', island: 'Jawa', pop: 37.89, area: 32801, gdpShare: 8.6 },
  { name: 'Sumatera Utara', island: 'Sumatera', pop: 15.59, area: 72981, gdpShare: 5.0 },
  { name: 'Banten', island: 'Jawa', pop: 12.43, area: 9663, gdpShare: 3.4 },
  { name: 'DKI Jakarta', island: 'Jawa', pop: 10.56, area: 664, gdpShare: 17.6 },
  { name: 'Sulawesi Selatan', island: 'Sulawesi', pop: 9.46, area: 46717, gdpShare: 3.2 },
  { name: 'Lampung', island: 'Sumatera', pop: 9.40, area: 34624, gdpShare: 1.9 },
  { name: 'Sumatera Selatan', island: 'Sumatera', pop: 9.02, area: 91592, gdpShare: 2.8 },
  { name: 'Riau', island: 'Sumatera', pop: 6.97, area: 87024, gdpShare: 3.4 },
  { name: 'Kalimantan Timur', island: 'Kalimantan', pop: 4.03, area: 127267, gdpShare: 3.8 },
  { name: 'Kalimantan Barat', island: 'Kalimantan', pop: 5.80, area: 147307, gdpShare: 1.3 },
  { name: 'Bali', island: 'Bali & Nusa Tenggara', pop: 4.41, area: 5780, gdpShare: 1.1 },
  { name: 'Papua', island: 'Papua', pop: 1.23, area: 82042, gdpShare: 0.8 },
  { name: 'DI Yogyakarta', island: 'Jawa', pop: 3.76, area: 3133, gdpShare: 0.9 },
];

// Human development and welfare, 2024 (BPS)
export const WELFARE_2024 = {
  hdi: 75.02,
  lifeExpectancy: 73.93,
  gini: 0.379,
  gdpPerCapita: 78.62, // Rp juta
};
