// Snapshot data for "Where is all the money?" (collected 1 December 2026).
// Values in US dollars. Each figure carries its source; update them here.

export const SNAPSHOT_DATE = '1 Dec 2026';

// The big piles. They overlap (a house is in "real estate" and in "wealth"), so never add them up.
// live: the app refreshes this value from the internet when it can.
export const POOLS = [
  { id: 'wealth', name: 'Everything people own', short: 'All wealth', value: 517.7e12, color: '#0f7a3f', icon: 'globe',
    what: 'Net personal wealth of every adult on Earth: homes, land, shares, pensions, savings and cash, minus mortgages and other debts.',
    src: 'UBS Global Wealth Report 2026, end of 2025' },
  { id: 'realestate', name: 'All real estate', short: 'Real estate', value: 393.3e12, color: '#a9d8b8', icon: 'home',
    what: 'Every home, office, shop, factory and farm field on the planet. The biggest store of wealth there is.',
    src: 'Savills World Research, end of 2024' },
  { id: 'debt', name: 'All debt', short: 'Debt', value: 365e12, color: '#e5483a', icon: 'down',
    what: 'Everything owed by governments, companies, banks and households. Every debt is also someone else\'s asset.',
    src: 'Institute of International Finance (IIF) Global Debt Monitor, mid-2026' },
  { id: 'stocks', name: 'All the world\'s stock markets', short: 'Stocks', value: 166e12, color: '#3a7fc4', icon: 'up',
    what: 'The market value of every company listed on a stock exchange.',
    src: 'Bloomberg data as reported in July 2026 (record high)' },
  { id: 'bonds', name: 'All bonds', short: 'Bonds', value: 160.7e12, color: '#7b6fd0', icon: 'doc',
    what: 'IOUs sold by governments and companies to investors (part of the debt above).',
    src: 'SIFMA Capital Markets Fact Book 2026, end of 2025' },
  { id: 'money', name: 'All the actual money', short: 'Money (M2)', value: 150e12, color: '#22a35a', icon: 'note',
    what: '"Broad money": cash plus everything sitting in bank accounts and savings deposits. This is what economists call money.',
    src: 'Global broad money supply, June 2026 (CryptoBriefing / central bank data)' },
  { id: 'gdp', name: 'Everything the world earns in a year', short: 'World GDP', value: 118.35e12, color: '#e9c46a', icon: 'factory', perYear: true,
    what: 'World GDP: the value of all goods and services produced in one year. A yearly flow, not a pile.',
    src: 'World Bank, 2025' },
  { id: 'gold', name: 'All the gold ever mined', short: 'Gold', value: null, color: '#d9a521', icon: 'gold', live: 'gold',
    what: '224,200 tonnes: every ring, bar and coin ever made. It would fit in a cube 22.6 m on each side.',
    src: 'World Gold Council (stock, Q3 2026) × live gold price' },
  { id: 'billionaires', name: 'All billionaires together', short: 'Billionaires', value: 20.12e12, color: '#ef8a3c', icon: 'diamond',
    what: '3,348 people, each worth over a billion dollars.',
    src: 'Forbes Real-Time Billionaires, 30 Nov 2026' },
  { id: 'cash', name: 'All the physical cash', short: 'Cash', value: 9e12, color: '#7fd3a0', icon: 'cash',
    what: 'Every banknote and coin in wallets, tills and vaults. A rough estimate: the BIS counted $8.3 trillion in 2021.',
    src: 'Estimate based on Bank for International Settlements data' },
  { id: 'crypto', name: 'All cryptocurrencies', short: 'Crypto', value: null, color: '#9a7ae0', icon: 'crypto', live: 'crypto',
    what: 'Bitcoin, Ethereum and every other coin and token, at today\'s prices.',
    src: 'CoinGecko, live' },
];

export const GOLD_TONNES = 224200;          // World Gold Council, end of Q3 2026
export const GOLD_PRICE_FALLBACK = 3682;     // $ per troy ounce, late Nov 2026 (gold-api.com)
export const CRYPTO_FALLBACK = 2.2e12;       // total crypto market cap, mid/late Nov 2026

// Who owns the wealth: UBS Global Wealth Report 2026 (end of 2025), adults by wealth band.
export const PYRAMID = [
  { band: 'Over $1 million', adults: 58e6, wealth: 250.6e12 },
  { band: '$100,000 to $1 million', adults: 588e6, wealth: 200.7e12 },
  { band: '$10,000 to $100,000', adults: 1.58e9, wealth: 63.2e12 },
  { band: 'Under $10,000', adults: 1.62e9, wealth: 3.2e12 },
];
export const US_SHARE = 0.357;   // share of the world's personal wealth held in the US (UBS)
export const BILLIONAIRE_COUNT = 3348;

// Global debt by who owes it, end of 2025 (IIF). Total then: $348T; financial sector = remainder.
export const DEBT_SECTORS = [
  { name: 'Governments', value: 106.7e12, color: '#e5483a' },
  { name: 'Companies', value: 100.6e12, color: '#ef8a3c' },
  { name: 'Banks & finance', value: 76.1e12, color: '#9a7ae0' },
  { name: 'Households', value: 64.6e12, color: '#e9c46a' },
];
export const DEBT_GROWTH_PER_YEAR = 20e12;   // IIF: +$10T+ in the first half of 2026

// Richest people: Forbes Real-Time Billionaires, 30 Nov 2026 (via billionairetracker.us). [name, net worth $bn, source, ISO2]
export const PEOPLE = [
  ['Elon Musk', 884.2, 'Tesla, SpaceX', 'US'],
  ['Jeff Bezos', 376.3, 'Amazon', 'US'],
  ['Larry Page', 242.3, 'Google', 'US'],
  ['Sergey Brin', 223, 'Google', 'US'],
  ['Mark Zuckerberg', 217.7, 'Facebook', 'US'],
  ['Michael Dell', 201.3, 'Dell Technologies', 'US'],
  ['Warren Buffett', 158, 'Berkshire Hathaway', 'US'],
  ['Steve Ballmer', 153.9, 'Microsoft', 'US'],
  ['Rob Walton & family', 152, 'Walmart', 'US'],
  ['Larry Ellison', 150.1, 'Oracle', 'US'],
  ['Jim Walton & family', 148.8, 'Walmart', 'US'],
  ['Amancio Ortega', 146.1, 'Zara', 'ES'],
  ['Alice Walton', 138.1, 'Walmart', 'US'],
  ['Jensen Huang', 132.4, 'Nvidia', 'US'],
  ['Carlos Slim Helú & family', 123.5, 'Telecom', 'MX'],
  ['Bill Gates', 120.5, 'Microsoft', 'US'],
  ['Bernard Arnault & family', 117.4, 'LVMH', 'FR'],
  ['Changpeng Zhao', 114.6, 'Binance', 'CA'],
  ['Françoise Bettencourt Meyers & family', 102.7, "L'Oréal", 'FR'],
  ['Mukesh Ambani', 96.37, 'Reliance', 'IN'],
  ['Michael Bloomberg', 94.92, 'Bloomberg LP', 'US'],
  ['Thomas Peterffy', 92.59, 'Interactive Brokers', 'US'],
  ['Giancarlo Devasini', 89.3, 'Tether', 'IT'],
  ['Julia Koch & family', 84.63, 'Koch Inc.', 'US'],
  ['Zhang Yiming', 84, 'TikTok', 'CN'],
  ['Gautam Adani', 81.61, 'Adani Group', 'IN'],
  ['Jeff Yass', 77.79, 'Susquehanna', 'US'],
  ['Charles Koch & family', 76.94, 'Koch Inc.', 'US'],
  ['Tadashi Yanai & family', 71.74, 'Uniqlo', 'JP'],
  ['Zhong Shanshan', 66.21, 'Nongfu Spring', 'CN'],
];
export const PEOPLE_SRC = 'Forbes Real-Time Billionaires, 30 Nov 2026';

// Most valuable companies: CompaniesMarketCap, end of Nov 2026. [name, market cap $bn, ISO2]
export const COMPANIES = [
  ['Apple', 5210, 'US'], ['Microsoft', 3660, 'US'], ['Nvidia', 3633, 'US'], ['Alphabet (Google)', 3349, 'US'],
  ['Amazon', 2747, 'US'], ['TSMC', 1832, 'TW'], ['SpaceX', 1814, 'US'], ['Saudi Aramco', 1718, 'SA'],
  ['Meta (Facebook)', 1607, 'US'], ['Tesla', 1581, 'US'], ['Broadcom', 1490, 'US'], ['Eli Lilly', 1240, 'US'],
  ['Berkshire Hathaway', 1233, 'US'], ['Anthropic', 1228, 'US'], ['Walmart', 1056, 'US'], ['Samsung', 940, 'KR'],
  ['JPMorgan Chase', 857.65, 'US'], ['Visa', 801.47, 'US'], ['Micron', 734.24, 'US'], ['AMD', 702.64, 'US'],
  ['Johnson & Johnson', 663.23, 'US'], ['SK Hynix', 656.84, 'KR'], ['Exxon Mobil', 653.4, 'US'], ['Mastercard', 581.03, 'US'],
  ['AbbVie', 515.93, 'US'], ['ASML', 510.99, 'NL'], ['Costco', 486.47, 'US'], ['China Construction Bank', 485.7, 'CN'],
  ['CXMT', 424.61, 'CN'], ['Coca-Cola', 419, 'US'], ['Palantir', 414.84, 'US'], ['Chevron', 414.54, 'US'],
  ['Tencent', 409.1, 'CN'], ['Agricultural Bank of China', 405.27, 'CN'], ['Procter & Gamble', 400.65, 'US'], ['Roche', 394.3, 'CH'],
  ['Cisco', 382.57, 'US'], ['Home Depot', 361.37, 'US'], ['Bank of China', 353.7, 'CN'], ['ICBC', 350.03, 'CN'],
];
export const COMPANIES_SRC = 'CompaniesMarketCap, end of November 2026';

// Wealth per adult, UBS Global Wealth Report 2026 (end of 2025), top 30 markets. [ISO3, USD]
export const WEALTH_AVG = [
  ['CHE', 910382], ['USA', 696277], ['LUX', 654732], ['HKG', 648267], ['AUS', 616306], ['SGP', 527217], ['DNK', 523344],
  ['NZL', 449852], ['NOR', 425391], ['NLD', 415287], ['BEL', 407920], ['SWE', 406406], ['CAN', 399886], ['DEU', 346613],
  ['FRA', 341359], ['TWN', 332533], ['IRL', 314167], ['ISR', 312108], ['KOR', 311260], ['ESP', 306412], ['GBR', 292808],
  ['AUT', 279989], ['ITA', 279439], ['JPN', 211846], ['FIN', 209135], ['PRT', 195761], ['QAT', 188505], ['MLT', 163655],
  ['ARE', 157612], ['GRC', 143343],
];
export const WEALTH_MEDIAN = [
  ['LUX', 394005], ['BEL', 277166], ['AUS', 210783], ['NZL', 206617], ['DNK', 203771], ['HKG', 187968], ['CAN', 147811],
  ['CHE', 145555], ['NOR', 140003], ['JPN', 135745], ['ITA', 131001], ['NLD', 127407], ['GBR', 125335], ['FRA', 121898],
  ['MLT', 114033], ['TWN', 113137], ['ESP', 111575], ['KOR', 101739], ['IRL', 98413], ['SGP', 96434], ['QAT', 95499],
  ['FIN', 89695], ['SWE', 84039], ['ISR', 83843], ['SVN', 81366], ['PRT', 76978], ['AUT', 71378], ['USA', 68998],
  ['GRC', 59162], ['DEU', 53485],
];

export const SOURCES = [
  ['World Bank, World Development Indicators: GDP and population (2025), via DataHub', 'https://datahub.io/core/gdp'],
  ['IMF World Economic Outlook (April 2026): government debt, % of GDP (2025)', 'https://www.imf.org/en/Publications/WEO'],
  ['UBS Global Wealth Report 2026', 'https://www.ubs.com/global/en/wealth-management/insights/global-wealth-report.html'],
  ['Forbes Real-Time Billionaires', 'https://www.forbes.com/real-time-billionaires/'],
  ['CompaniesMarketCap', 'https://companiesmarketcap.com/'],
  ['IIF Global Debt Monitor', 'https://www.iif.com/Products/Global-Debt-Monitor'],
  ['Savills: global real estate value', 'https://www.savills.com/impacts/market-trends/how-much-is-global-real-estate-worth.html'],
  ['World Gold Council: above-ground stocks', 'https://www.gold.org/goldhub/data/how-much-gold'],
  ['SIFMA Capital Markets Fact Book 2026', 'https://www.sifma.org/resources/research/fact-book/'],
  ['You tab, wealth: UBS Global Wealth Databook 2023 (per-country distribution, end-2022)', 'https://en.wikipedia.org/wiki/List_of_countries_by_wealth_per_adult'],
  ['You tab, income: Eurostat Structure of Earnings Survey 2022 + labour cost index', 'https://ec.europa.eu/eurostat/web/labour-market/database'],
  ['You tab, income: US Bureau of Labor Statistics, usual weekly earnings Q3 2026', 'https://www.bls.gov/news.release/wkyeng.t05.htm'],
  ['You tab, income: Swiss Federal Statistical Office, Swiss wage index', 'https://www.bfs.admin.ch/bfs/en/home/statistics/work-income/wages-income-employment-labour-costs/trend-wages.html'],
  ['Live: gold price (gold-api.com), crypto (CoinGecko), exchange rates (Frankfurter / ECB)', 'https://frankfurter.dev/'],
];
