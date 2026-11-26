// Indonesia in Numbers — verified national statistics.
// Every dataset carries its source and reference year so views can print
// "Source: X, YYYY" under each chart and KPI card. Values are rounded for
// display (population to 0.1 million); province populations are the BPS
// mid-2024 estimates as published in one consistent provincial table.

export const HEADLINE_STATS = [
  { id: "population", label: "Population", value: "283.5 million", note: "Fourth-largest population in the world", source: "World Bank, World Development Indicators", year: 2024 },
  { id: "gdp", label: "GDP (current US$)", value: "$1.40 trillion", note: "Largest economy in Southeast Asia", source: "World Bank, World Development Indicators", year: 2024 },
  { id: "growth", label: "Real GDP growth", value: "5.03%", note: "Year on year, constant prices", source: "BPS-Statistics Indonesia", year: 2024 },
  { id: "life", label: "Life expectancy at birth", value: "71.3 years", note: "Total population", source: "World Bank, World Development Indicators", year: 2024 },
];

export const POPULATION_SERIES = {
  label: "Population",
  unit: "million people",
  source: "World Bank, World Development Indicators",
  year: 2024,
  points: [
    { x: 2015, y: 261.8 }, { x: 2016, y: 264.6 }, { x: 2017, y: 267.3 },
    { x: 2018, y: 270.0 }, { x: 2019, y: 272.5 }, { x: 2020, y: 274.8 },
    { x: 2021, y: 276.8 }, { x: 2022, y: 278.8 }, { x: 2023, y: 281.2 },
    { x: 2024, y: 283.5 },
  ],
};

export const GDP_SERIES = {
  label: "GDP (current US$)",
  unit: "US$ billion",
  source: "World Bank, World Development Indicators",
  year: 2024,
  points: [
    { x: 2019, y: 1119.1 }, { x: 2020, y: 1059.1 }, { x: 2021, y: 1186.5 },
    { x: 2022, y: 1319.1 }, { x: 2023, y: 1371.2 }, { x: 2024, y: 1396.3 },
  ],
};

export const GDP_PER_CAPITA_SERIES = {
  label: "GDP per capita (current US$)",
  unit: "US$ per person",
  source: "World Bank, World Development Indicators",
  year: 2024,
  points: [
    { x: 2019, y: 4135 }, { x: 2020, y: 3872 }, { x: 2021, y: 4293 },
    { x: 2022, y: 4726 }, { x: 2023, y: 4860 }, { x: 2024, y: 4925 },
  ],
};

export const GROWTH_SERIES = {
  label: "Real GDP growth",
  unit: "% year on year",
  source: "BPS-Statistics Indonesia",
  year: 2024,
  points: [
    { x: 2019, y: 5.02 }, { x: 2020, y: -2.07 }, { x: 2021, y: 3.70 },
    { x: 2022, y: 5.31 }, { x: 2023, y: 5.05 }, { x: 2024, y: 5.03 },
  ],
};

export const INFLATION_SERIES = {
  label: "Inflation, December year on year",
  unit: "%",
  source: "BPS-Statistics Indonesia (Consumer Price Index)",
  year: 2024,
  points: [
    { x: 2022, y: 5.51 }, { x: 2023, y: 2.61 }, { x: 2024, y: 1.57 },
  ],
};

export const LABOUR_SERIES = {
  label: "Open unemployment rate, August",
  unit: "% of labour force",
  source: "BPS-Statistics Indonesia (National Labour Force Survey)",
  year: 2024,
  points: [
    { x: 2020, y: 7.07 }, { x: 2021, y: 6.49 }, { x: 2022, y: 5.86 },
    { x: 2023, y: 5.32 }, { x: 2024, y: 4.91 },
  ],
};

export const POVERTY_SERIES = {
  label: "Poverty rate, March",
  unit: "% of population below the national poverty line",
  source: "BPS-Statistics Indonesia (National Socio-Economic Survey)",
  year: 2024,
  points: [
    { x: 2020, y: 9.78 }, { x: 2021, y: 10.14 }, { x: 2022, y: 9.54 },
    { x: 2023, y: 9.36 }, { x: 2024, y: 9.03 },
  ],
};

export const PEOPLE_STATS = [
  { id: "growth-rate", label: "Population growth", value: "0.8%", note: "Annual growth rate", source: "World Bank, World Development Indicators", year: 2024 },
  { id: "fertility", label: "Total fertility rate", value: "2.13", note: "Births per woman", source: "United Nations via World Bank", year: 2023 },
  { id: "life", label: "Life expectancy at birth", value: "71.3 years", note: "Total population", source: "World Bank, World Development Indicators", year: 2024 },
  { id: "internet", label: "Internet users", value: "221.6 million", note: "79.5% of the population", source: "APJII Internet Penetration Survey", year: 2024 },
];

export const AGE_GROUPS = {
  source: "United Nations World Population Prospects via World Bank",
  year: 2024,
  parts: [
    { label: "Aged 0–14", value: 24.6 },
    { label: "Aged 15–64", value: 68.1 },
    { label: "Aged 65 and over", value: 7.3 },
  ],
};

export const URBAN_SPLIT = {
  source: "World Bank, World Development Indicators",
  year: 2024,
  parts: [
    { label: "Urban", value: 58.8 },
    { label: "Rural (remainder)", value: 41.2 },
  ],
};

export const SECTORS = {
  source: "BPS-Statistics Indonesia national accounts via World Bank",
  year: 2024,
  parts: [
    { label: "Services", value: 43.8 },
    { label: "Industry", value: 39.3 },
    { label: "Agriculture", value: 12.6 },
    { label: "Other (net taxes on products, remainder)", value: 4.3 },
  ],
};

export const SECTOR_DETAIL = {
  source: "BPS-Statistics Indonesia, GDP by industry at current prices",
  year: 2024,
  items: [
    { label: "Manufacturing", value: 19.0 },
    { label: "Wholesale & retail trade, vehicle repair", value: 13.1 },
    { label: "Agriculture, forestry & fishing", value: 12.6 },
    { label: "Construction", value: 10.1 },
    { label: "Mining & quarrying", value: 9.2 },
    { label: "Transportation & warehousing", value: 6.1 },
    { label: "Information & communication", value: 4.3 },
    { label: "Financial services & insurance", value: 4.2 },
    { label: "Public administration & defence", value: 3.0 },
    { label: "Education services", value: 2.8 },
    { label: "Accommodation & food services", value: 2.6 },
    { label: "Real estate", value: 2.4 },
    { label: "Other services", value: 2.1 },
    { label: "Business services", value: 1.9 },
    { label: "Health & social services", value: 1.3 },
    { label: "Electricity & gas supply", value: 1.0 },
    { label: "Water supply & waste management", value: 0.1 },
  ],
};

export const ECONOMY_STATS = [
  { id: "inflation", label: "Inflation, Dec 2024", value: "1.57%", note: "Year on year", source: "BPS-Statistics Indonesia", year: 2024 },
  { id: "unemployment", label: "Unemployment, Aug 2024", value: "4.91%", note: "Open unemployment rate", source: "BPS-Statistics Indonesia", year: 2024 },
  { id: "poverty", label: "Poverty rate, Sep 2024", value: "8.57%", note: "24.06 million people", source: "BPS-Statistics Indonesia", year: 2024 },
  { id: "gdp-pc", label: "GDP per capita", value: "$4,925", note: "Current US$ per person", source: "World Bank, World Development Indicators", year: 2024 },
];

// BPS mid-2024 provincial population estimates (one consistent table).
// population is in people; island groups the tiles on the Regions page.
export const PROVINCES_META = {
  source: "BPS-Statistics Indonesia, mid-2024 provincial population estimates",
  year: 2024,
};

export const PROVINCES = [
  { name: "Aceh", capital: "Banda Aceh", island: "Sumatra", population: 5554800 },
  { name: "North Sumatra", capital: "Medan", island: "Sumatra", population: 15588500 },
  { name: "West Sumatra", capital: "Padang", island: "Sumatra", population: 5836200 },
  { name: "Riau", capital: "Pekanbaru", island: "Sumatra", population: 6728100 },
  { name: "Jambi", capital: "Jambi", island: "Sumatra", population: 3724300 },
  { name: "South Sumatra", capital: "Palembang", island: "Sumatra", population: 8837300 },
  { name: "Bengkulu", capital: "Bengkulu", island: "Sumatra", population: 2112200 },
  { name: "Lampung", capital: "Bandar Lampung", island: "Sumatra", population: 9419600 },
  { name: "Bangka Belitung Islands", capital: "Pangkal Pinang", island: "Sumatra", population: 1531500 },
  { name: "Riau Islands", capital: "Tanjung Pinang", island: "Sumatra", population: 2183300 },
  { name: "Jakarta", capital: "Jakarta", island: "Java", population: 10684900 },
  { name: "West Java", capital: "Bandung", island: "Java", population: 50345200 },
  { name: "Central Java", capital: "Semarang", island: "Java", population: 37892300 },
  { name: "Yogyakarta", capital: "Yogyakarta", island: "Java", population: 3759500 },
  { name: "East Java", capital: "Surabaya", island: "Java", population: 41814500 },
  { name: "Banten", capital: "Serang", island: "Java", population: 12431400 },
  { name: "Bali", capital: "Denpasar", island: "Bali & Nusa Tenggara", population: 4433300 },
  { name: "West Nusa Tenggara", capital: "Mataram", island: "Bali & Nusa Tenggara", population: 5646000 },
  { name: "East Nusa Tenggara", capital: "Kupang", island: "Bali & Nusa Tenggara", population: 5656000 },
  { name: "West Kalimantan", capital: "Pontianak", island: "Kalimantan", population: 5695500 },
  { name: "Central Kalimantan", capital: "Palangka Raya", island: "Kalimantan", population: 2809700 },
  { name: "South Kalimantan", capital: "Banjarbaru", island: "Kalimantan", population: 4273400 },
  { name: "East Kalimantan", capital: "Samarinda", island: "Kalimantan", population: 4045900 },
  { name: "North Kalimantan", capital: "Tanjung Selor", island: "Kalimantan", population: 739800 },
  { name: "North Sulawesi", capital: "Manado", island: "Sulawesi", population: 2701800 },
  { name: "Central Sulawesi", capital: "Palu", island: "Sulawesi", population: 3121800 },
  { name: "South Sulawesi", capital: "Makassar", island: "Sulawesi", population: 9463400 },
  { name: "Southeast Sulawesi", capital: "Kendari", island: "Sulawesi", population: 2793100 },
  { name: "Gorontalo", capital: "Gorontalo", island: "Sulawesi", population: 1227800 },
  { name: "West Sulawesi", capital: "Mamuju", island: "Sulawesi", population: 1503200 },
  { name: "Maluku", capital: "Ambon", island: "Maluku", population: 1945600 },
  { name: "North Maluku", capital: "Sofifi", island: "Maluku", population: 1355600 },
  { name: "Papua", capital: "Jayapura", island: "Papua", population: 1060600 },
  { name: "West Papua", capital: "Manokwari", island: "Papua", population: 578700 },
  { name: "South Papua", capital: "Salor", island: "Papua", population: 542100 },
  { name: "Central Papua", capital: "Wanggar", island: "Papua", population: 1472900 },
  { name: "Highland Papua", capital: "Jayawijaya", island: "Papua", population: 1467000 },
  { name: "Southwest Papua", capital: "Sorong", island: "Papua", population: 627100 },
];

export const SOURCE_LIST = [
  { name: "BPS-Statistics Indonesia", detail: "National accounts (GDP growth, GDP by industry), Consumer Price Index, National Labour Force Survey, National Socio-Economic Survey, mid-2024 provincial population estimates", year: 2024 },
  { name: "World Bank, World Development Indicators", detail: "Population, GDP and GDP per capita in current US$, life expectancy, urban population share, population growth", year: 2024 },
  { name: "United Nations, World Population Prospects", detail: "Age-group shares and total fertility rate, via World Bank series", year: 2024 },
  { name: "APJII (Indonesian Internet Service Providers Association)", detail: "Internet Penetration Survey: 221.6 million users, 79.5% penetration", year: 2024 },
];
