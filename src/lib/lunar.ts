import type {BilingualText, LunarDateInfo, MoonPhaseInfo, SolarTermInfo} from '../types';

/**
 * Vietnamese Lunar Calendar & Astronomical Moon Phase engine (UTC+7).
 * Based on Hồ Ngọc Đức's adaptation of Jean Meeus' Astronomical Algorithms.
 * Runs 100% offline with zero external dependencies (accurate 1900–2100).
 */

export const VIETNAM_TZ = 7.0;
const PI = Math.PI;
const SYNODIC_MONTH = 29.530588853;

function INT(d: number): number {
  return Math.floor(d);
}

/**
 * Compute Julian Day Number from Gregorian date (dd/mm/yyyy).
 */
export function jdFromDate(dd: number, mm: number, yy: number): number {
  const a = INT((14 - mm) / 12);
  const y = yy + 4800 - a;
  const m = mm + 12 * a - 3;
  let jd =
    dd +
    INT((153 * m + 2) / 5) +
    365 * y +
    INT(y / 4) -
    INT(y / 100) +
    INT(y / 400) -
    32045;
  if (jd < 2299161) {
    jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
  }
  return jd;
}

/**
 * Convert Julian Day Number to Gregorian date [day, month, year].
 */
export function jdToDate(jd: number): [number, number, number] {
  let a: number;
  let b: number;
  let c: number;
  if (jd > 2299160) {
    a = jd + 32044;
    b = INT((4 * a + 3) / 146097);
    c = a - INT((b * 146097) / 4);
  } else {
    b = 0;
    c = jd + 32082;
  }
  const d = INT((4 * c + 3) / 1461);
  const e = c - INT((1461 * d) / 4);
  const m = INT((5 * e + 2) / 153);
  const day = e - INT((153 * m + 2) / 5) + 1;
  const month = m + 3 - 12 * INT(m / 10);
  const year = b * 100 + d - 4800 + INT(m / 10);
  return [day, month, year];
}

/**
 * Compute Julian Day of the k-th New Moon after 1900-01-01 13:51 GMT.
 */
export function newMoon(k: number): number {
  const T = k / 1236.85;
  const T2 = T * T;
  const T3 = T2 * T;
  const dr = PI / 180;
  let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
  Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
  const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
  const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
  let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
  C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
  C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
  C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
  C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
  C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
  C1 = C1 + 0.001 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
  let deltat: number;
  if (T < -11) {
    deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
  } else {
    deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
  }
  return Jd1 + C1 - deltat;
}

/**
 * Local day number of the k-th New Moon in given timezone.
 */
function getNewMoonDay(k: number, timeZone: number): number {
  return INT(newMoon(k) + 0.5 + timeZone / 24);
}

/**
 * Compute Sun's ecliptic longitude in degrees [0, 360) at Julian Day jdn.
 */
export function sunLongitudeDeg(jdn: number): number {
  const T = (jdn - 2451545.0) / 36525;
  const T2 = T * T;
  const dr = PI / 180;
  const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
  const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
  let DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
  DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.00029 * Math.sin(dr * 3 * M);
  let L = L0 + DL;
  L = L - 360 * INT(L / 360);
  if (L < 0) L += 360;
  return L;
}

/**
 * Sector (0..11) of Sun longitude at 00:00 local time of dayNumber.
 */
function getSunLongitudeSector(dayNumber: number, timeZone: number): number {
  return INT(sunLongitudeDeg(dayNumber - 0.5 - timeZone / 24) / 30);
}

/**
 * Find the start day of the 11th lunar month (containing Winter Solstice) in given Gregorian year.
 */
function getLunarMonth11(yy: number, timeZone: number): number {
  const off = jdFromDate(31, 12, yy) - 2415021;
  const k = INT(off / 29.530588853);
  let nm = getNewMoonDay(k, timeZone);
  const sunLong = getSunLongitudeSector(nm, timeZone);
  if (sunLong >= 9) {
    nm = getNewMoonDay(k - 1, timeZone);
  }
  return nm;
}

/**
 * Determine index offset of the leap month starting from lunar month 11.
 */
function getLeapMonthOffset(a11: number, timeZone: number): number {
  const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
  let last = 0;
  let i = 1;
  let arc = getSunLongitudeSector(getNewMoonDay(k + i, timeZone), timeZone);
  do {
    last = arc;
    i++;
    arc = getSunLongitudeSector(getNewMoonDay(k + i, timeZone), timeZone);
  } while (arc !== last && i < 14);
  return i - 1;
}

/**
 * Convert Gregorian date to Vietnamese Lunar date [day, month, year, isLeap].
 */
export function convertSolar2Lunar(
  dd: number,
  mm: number,
  yy: number,
  timeZone: number = VIETNAM_TZ
): [number, number, number, number] {
  const dayNumber = jdFromDate(dd, mm, yy);
  const k = INT((dayNumber - 2415021.076998695) / 29.530588853);
  let monthStart = getNewMoonDay(k + 1, timeZone);
  if (monthStart > dayNumber) {
    monthStart = getNewMoonDay(k, timeZone);
  }
  let a11 = getLunarMonth11(yy, timeZone);
  let b11 = a11;
  let lunarYear: number;
  if (a11 >= monthStart) {
    lunarYear = yy;
    a11 = getLunarMonth11(yy - 1, timeZone);
  } else {
    lunarYear = yy + 1;
    b11 = getLunarMonth11(yy + 1, timeZone);
  }
  const lunarDay = dayNumber - monthStart + 1;
  const diff = INT((monthStart - a11) / 29);
  let lunarLeap = 0;
  let lunarMonth = diff + 11;
  if (b11 - a11 > 365) {
    const leapMonthDiff = getLeapMonthOffset(a11, timeZone);
    if (diff >= leapMonthDiff) {
      lunarMonth = diff + 10;
      if (diff === leapMonthDiff) {
        lunarLeap = 1;
      }
    }
  }
  if (lunarMonth > 12) {
    lunarMonth = lunarMonth - 12;
  }
  if (lunarMonth >= 11 && diff < 4) {
    lunarYear -= 1;
  }
  return [lunarDay, lunarMonth, lunarYear, lunarLeap];
}

// Heavenly Stems (Thiên Can)
const CAN_VI = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
const CAN_EN = ['Wood+', 'Wood−', 'Fire+', 'Fire−', 'Earth+', 'Earth−', 'Metal+', 'Metal−', 'Water+', 'Water−'];
const CAN_ROM = ['Giap', 'At', 'Binh', 'Dinh', 'Mau', 'Ky', 'Canh', 'Tan', 'Nham', 'Quy'];

// Earthly Branches (Địa Chi — Vietnamese zodiac uses Cat for Mão)
const CHI_VI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
const CHI_EN = [
  'Rat',
  'Ox',
  'Tiger',
  'Cat',
  'Dragon',
  'Snake',
  'Horse',
  'Goat',
  'Monkey',
  'Rooster',
  'Dog',
  'Pig',
];

// 24 Solar Terms (Tiết khí) starting from 0° ecliptic longitude (Vernal Equinox)
export const SOLAR_TERMS: BilingualText[] = [
  {vi: 'Xuân phân', en: 'Spring Equinox'},
  {vi: 'Thanh minh', en: 'Pure Brightness'},
  {vi: 'Cốc vũ', en: 'Grain Rain'},
  {vi: 'Lập hạ', en: 'Start of Summer'},
  {vi: 'Tiểu mãn', en: 'Grain Full'},
  {vi: 'Mang chủng', en: 'Grain in Ear'},
  {vi: 'Hạ chí', en: 'Summer Solstice'},
  {vi: 'Tiểu thử', en: 'Minor Heat'},
  {vi: 'Đại thử', en: 'Major Heat'},
  {vi: 'Lập thu', en: 'Start of Autumn'},
  {vi: 'Xử thử', en: 'End of Heat'},
  {vi: 'Bạch lộ', en: 'White Dew'},
  {vi: 'Thu phân', en: 'Autumn Equinox'},
  {vi: 'Hàn lộ', en: 'Cold Dew'},
  {vi: 'Sương giáng', en: 'Frost’s Descent'},
  {vi: 'Lập đông', en: 'Start of Winter'},
  {vi: 'Tiểu tuyết', en: 'Minor Snow'},
  {vi: 'Đại tuyết', en: 'Major Snow'},
  {vi: 'Đông chí', en: 'Winter Solstice'},
  {vi: 'Tiểu hàn', en: 'Minor Cold'},
  {vi: 'Đại hàn', en: 'Major Cold'},
  {vi: 'Lập xuân', en: 'Start of Spring'},
  {vi: 'Vũ thủy', en: 'Rain Water'},
  {vi: 'Kinh trập', en: 'Awakening of Insects'},
];

export const MOON_PHASES_META: Array<{name: BilingualText; guidance: BilingualText}> = [
  {
    name: {vi: 'Trăng Non', en: 'New Moon'},
    guidance: {
      vi: 'Khoảng lặng để gieo ý định mới và lắng nghe những hạt mầm trong tâm trí.',
      en: 'A quiet pause to set gentle intentions and notice new seeds of thought.',
    },
  },
  {
    name: {vi: 'Trăng Lưỡi Liềm Đầu Tháng', en: 'Waxing Crescent'},
    guidance: {
      vi: 'Năng lượng dần hé mở; hãy ghi nhận những hình ảnh thoáng qua khi vừa thức giấc.',
      en: 'Subtle energy begins to gather; capture fleeting images right after waking.',
    },
  },
  {
    name: {vi: 'Thượng Huyền', en: 'First Quarter'},
    guidance: {
      vi: 'Điểm cân bằng giữa sáng và tối; phù hợp để nhìn lại điều đang thử thách bạn.',
      en: 'A moment of equilibrium between light and shadow; notice emerging tensions.',
    },
  },
  {
    name: {vi: 'Trăng Khuyết Đầu Tháng', en: 'Waxing Gibbous'},
    guidance: {
      vi: 'Tâm trí đang tinh chỉnh và kết nối các mảnh ký ức thành câu chuyện rõ nét.',
      en: 'Your mind refines details and weaves scattered impressions into clearer themes.',
    },
  },
  {
    name: {vi: 'Trăng Tròn (Rằm)', en: 'Full Moon'},
    guidance: {
      vi: 'Ánh sáng rạng tỏ; cảm xúc và giấc mơ thường sống động, sâu sắc hơn bình thường.',
      en: 'Peak luminance; emotions and dream imagery often surface with greater clarity.',
    },
  },
  {
    name: {vi: 'Trăng Khuyết Cuối Tháng', en: 'Waning Gibbous'},
    guidance: {
      vi: 'Thời điểm chiêm nghiệm, chắt lọc bài học và chia sẻ sự biết ơn nhẹ nhàng.',
      en: 'A window to digest insights, reflect gently, and acknowledge what you learned.',
    },
  },
  {
    name: {vi: 'Hạ Huyền', en: 'Last Quarter'},
    guidance: {
      vi: 'Hãy buông bớt những lo âu lặp lại để nhường chỗ cho sự nghỉ ngơi sâu.',
      en: 'Soften recurring worries and release mental weight to invite deeper rest.',
    },
  },
  {
    name: {vi: 'Trăng Lưỡi Liềm Cuối Tháng', en: 'Waning Crescent'},
    guidance: {
      vi: 'Nhịp chậm trước chu kỳ mới; ưu tiên tĩnh lặng, hơi thở chậm và chăm sóc bản thân.',
      en: 'Slow cadence before the cycle resets; favor stillness, calm breath, and recovery.',
    },
  },
];

/**
 * Compute precise Can Chi labels for Year, Month, and Day.
 */
export function getCanChiYear(lunarYear: number): BilingualText {
  const canIdx = (lunarYear + 6) % 10;
  const chiIdx = (lunarYear + 8) % 12;
  return {
    vi: `${CAN_VI[canIdx]} ${CHI_VI[chiIdx]}`,
    en: `${CAN_ROM[canIdx]} ${CHI_EN[chiIdx]} (${CAN_EN[canIdx]})`,
  };
}

export function getCanChiMonth(lunarMonth: number, lunarYear: number): BilingualText {
  const canIdx = (lunarYear * 12 + lunarMonth + 3) % 10;
  const chiIdx = (lunarMonth + 1) % 12;
  return {
    vi: `${CAN_VI[canIdx]} ${CHI_VI[chiIdx]}`,
    en: `${CAN_ROM[canIdx]} ${CHI_EN[chiIdx]}`,
  };
}

export function getCanChiDay(jd: number): BilingualText {
  const canIdx = (jd + 9) % 10;
  const chiIdx = (jd + 1) % 12;
  return {
    vi: `${CAN_VI[canIdx]} ${CHI_VI[chiIdx]}`,
    en: `${CAN_ROM[canIdx]} ${CHI_EN[chiIdx]}`,
  };
}

/**
 * Compute Solar Term (Tiết khí) for a given Julian Day at noon UTC+7.
 */
export function getSolarTerm(jd: number, timeZone: number = VIETNAM_TZ): SolarTermInfo {
  const lon = sunLongitudeDeg(jd - 0.5 - timeZone / 24 + 0.5);
  const index = Math.floor(lon / 15) % 24;
  return {
    index,
    name: SOLAR_TERMS[index],
    longitude: lon,
  };
}

/**
 * Compute accurate Moon Phase & illumination for a given Julian Day (noon local time UTC+7).
 */
export function getMoonPhase(jd: number, timeZone: number = VIETNAM_TZ): MoonPhaseInfo {
  // Julian Day at 12:00 UTC+7 (local noon)
  const jdNoon = jd - timeZone / 24;
  let k = Math.floor((jdNoon - 2415020.75933) / SYNODIC_MONTH);

  // Locate exact consecutive new moons bracketing jdNoon
  while (newMoon(k) > jdNoon) {
    k--;
  }
  while (newMoon(k + 1) <= jdNoon) {
    k++;
  }
  const nmPrev = newMoon(k);
  const nmNext = newMoon(k + 1);

  const lunation = nmNext - nmPrev;
  const rawAge = Math.max(0, jdNoon - nmPrev);
  const phase = (rawAge / lunation) % 1;
  const illumination = Math.round(((1 - Math.cos(2 * PI * phase)) / 2) * 100);

  // Map continuous phase [0, 1) to 8 standard phases centered on exact quarters
  const index = Math.floor((phase + 1 / 16) * 8) % 8;
  const meta = MOON_PHASES_META[index];
  const age = index === 0 && rawAge > lunation - 0.7 ? 0 : rawAge;

  return {
    index,
    name: meta.name,
    guidance: meta.guidance,
    age,
    phase,
    illumination,
  };
}

/**
 * Format YYYY-MM-DD from local year/month/day numbers (avoiding UTC shift bugs).
 */
export function toSolarIso(year: number, month: number, day: number): string {
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function parseSolarIso(iso: string): [number, number, number] {
  const [y, m, d] = iso.split('-').map(Number);
  return [y, m, d];
}

export function getTodayIso(): string {
  const now = new Date();
  return toSolarIso(now.getFullYear(), now.getMonth() + 1, now.getDate());
}

/**
 * Full lunar + astronomical snapshot for any Gregorian date.
 */
export function getLunarDateInfo(day: number, month: number, year: number): LunarDateInfo {
  const jd = jdFromDate(day, month, year);
  const [lunarDay, lunarMonth, lunarYear, leapFlag] = convertSolar2Lunar(day, month, year, VIETNAM_TZ);

  return {
    solarDay: day,
    solarMonth: month,
    solarYear: year,
    solarIso: toSolarIso(year, month, day),
    jd,
    lunarDay,
    lunarMonth,
    lunarYear,
    isLeapMonth: leapFlag === 1,
    canChiYear: getCanChiYear(lunarYear),
    canChiMonth: getCanChiMonth(lunarMonth, lunarYear),
    canChiDay: getCanChiDay(jd),
    solarTerm: getSolarTerm(jd, VIETNAM_TZ),
    moonPhase: getMoonPhase(jd, VIETNAM_TZ),
  };
}

export function getLunarDateInfoFromIso(iso: string): LunarDateInfo {
  const [y, m, d] = parseSolarIso(iso);
  return getLunarDateInfo(d, m, y);
}

/**
 * Format lunar date nicely in Vietnamese or English.
 */
export function formatLunarShort(
  day: number,
  month: number,
  isLeap: boolean,
  lang: 'vi' | 'en'
): string {
  if (lang === 'vi') {
    return `${day}/${month}${isLeap ? ' nhuận' : ''} ÂL`;
  }
  return `Lunar ${month}/${day}${isLeap ? ' (leap)' : ''}`;
}
