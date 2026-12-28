/**
 * Where a country's pin sits on the map: longitude, latitude. Named as mentors' countries
 * are read (lib/backend). New Zealand is left out: its pin would run off the edge.
 */
export const PLACES: Readonly<Record<string, readonly [number, number]>> = {
  Argentina: [-62, -35],
  Australia: [147, -34],
  Austria: [15, 47.5],
  Belgium: [4.5, 50.7],
  Brazil: [-47, -20],
  Canada: [-75, 46],
  China: [112, 33],
  Denmark: [10, 56],
  Egypt: [31, 28],
  Finland: [25, 62],
  France: [2.5, 47],
  Germany: [10.5, 51],
  Hungary: [19, 47],
  India: [78, 22],
  Ireland: [-7, 53],
  Italy: [12, 43],
  Japan: [138, 36],
  Malaysia: [101.7, 3.1],
  Netherlands: [5.3, 52.2],
  Norway: [9, 61],
  Poland: [20, 52],
  Portugal: [-8.5, 39.5],
  'Saudi Arabia': [45, 24],
  Singapore: [103.8, 1.3],
  'South Africa': [25, -29],
  'South Korea': [128, 36.5],
  Spain: [-4, 40],
  Sweden: [16, 60],
  Switzerland: [8, 46.9],
  Türkiye: [35, 39],
  'United Arab Emirates': [54, 24],
  'United Kingdom': [-2, 52.5],
  'United States': [-85, 37],
};

/** Every route on the map starts here. */
export const LAGOS = [3.39, 6.52] as const;
/**
 * Where routes go when there are too few mentors to show. The last four are far from the
 * rest, so some are always clear of the mentors' own pins.
 */
export const DESTINATIONS = [
  [-2.6, 51.4], // Bristol
  [-83.4, 34], // Georgia
  [35.5, 38.7], // Kayseri
  [101.7, 3.1], // Kuala Lumpur
  [-111.9, 40.8], // Utah
  [12.4, 51.3], // Leipzig
  [-73.6, 45.5], // Montreal
  [-8.5, 51.9], // Cork
  [-90.1, 30], // New Orleans
  [18.4, -33.9], // Cape Town
  [139.7, 35.7], // Tokyo
  [145, -37.8], // Melbourne
  [-46.6, -23.5], // São Paulo
] as const;
