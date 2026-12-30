import type {BilingualText, LunarDateInfo} from '../types';

export interface HolidayItem {
  label: BilingualText;
  kind: 'solar' | 'lunar' | 'cycle';
  major: boolean;
}

export interface TrucInfo {
  index: number;
  name: BilingualText;
  favorable: BilingualText[];
  avoid: BilingualText[];
}

export interface DayEnergyInfo {
  isHoangDao: boolean;
  starName: BilingualText;
  truc: TrucInfo;
  statusTitle: BilingualText;
  favorable: BilingualText[];
  avoid: BilingualText[];
}

const SOLAR_HOLIDAYS: Record<string, BilingualText> = {
  '1-1': {vi: 'Tết Dương lịch', en: 'New Year’s Day'},
  '14-2': {vi: 'Lễ Tình nhân', en: 'Valentine’s Day'},
  '8-3': {vi: 'Ngày Quốc tế Phụ nữ', en: 'International Women’s Day'},
  '30-4': {vi: 'Ngày Giải phóng miền Nam', en: 'Reunification Day'},
  '1-5': {vi: 'Ngày Quốc tế Lao động', en: 'International Workers’ Day'},
  '1-6': {vi: 'Ngày Quốc tế Thiếu nhi', en: 'International Children’s Day'},
  '2-9': {vi: 'Ngày Quốc khánh Việt Nam', en: 'Vietnam National Day'},
  '20-10': {vi: 'Ngày Phụ nữ Việt Nam', en: 'Vietnamese Women’s Day'},
  '20-11': {vi: 'Ngày Nhà giáo Việt Nam', en: 'Vietnamese Teachers’ Day'},
  '24-12': {vi: 'Đêm Giáng Sinh', en: 'Christmas Eve'},
  '25-12': {vi: 'Lễ Giáng Sinh', en: 'Christmas Day'},
};

const LUNAR_HOLIDAYS: Record<string, BilingualText> = {
  '1-1': {vi: 'Tết Nguyên Đán (Mùng 1)', en: 'Lunar New Year (Day 1)'},
  '2-1': {vi: 'Tết Nguyên Đán (Mùng 2)', en: 'Lunar New Year (Day 2)'},
  '3-1': {vi: 'Tết Nguyên Đán (Mùng 3)', en: 'Lunar New Year (Day 3)'},
  '15-1': {vi: 'Tết Nguyên Tiêu (Rằm tháng Giêng)', en: 'Lantern Festival'},
  '10-3': {vi: 'Giỗ Tổ Hùng Vương', en: 'Hung Kings’ Commemoration Day'},
  '15-4': {vi: 'Lễ Phật Đản', en: 'Vesak (Buddha’s Birthday)'},
  '5-5': {vi: 'Tết Đoan Ngọ', en: 'Dragon Boat Festival'},
  '15-7': {vi: 'Lễ Vu Lan', en: 'Vu Lan (Filial Piety) Festival'},
  '15-8': {vi: 'Tết Trung Thu', en: 'Mid-Autumn Festival'},
  '23-12': {vi: 'Tiễn Ông Công Ông Táo', en: 'Kitchen Gods Day'},
};

/**
 * Detect Solar, Lunar, and monthly Moon Cycle special days (100% offline, VI/EN).
 */
export function getDayHolidays(lunar: LunarDateInfo): HolidayItem[] {
  const items: HolidayItem[] = [];

  const solarKey = `${lunar.solarDay}-${lunar.solarMonth}`;
  if (SOLAR_HOLIDAYS[solarKey]) {
    items.push({label: SOLAR_HOLIDAYS[solarKey], kind: 'solar', major: true});
  }

  if (!lunar.isLeapMonth) {
    const lunarKey = `${lunar.lunarDay}-${lunar.lunarMonth}`;
    if (LUNAR_HOLIDAYS[lunarKey]) {
      items.push({label: LUNAR_HOLIDAYS[lunarKey], kind: 'lunar', major: true});
    }
  }

  if (lunar.lunarDay === 1 && !(lunar.lunarMonth === 1 && !lunar.isLeapMonth)) {
    items.push({
      label: {vi: 'Ngày Mùng 1 Âm lịch', en: 'Monthly New Moon Day'},
      kind: 'cycle',
      major: false,
    });
  } else if (
    lunar.lunarDay === 15 &&
    !(!lunar.isLeapMonth && [1, 4, 7, 8].includes(lunar.lunarMonth))
  ) {
    items.push({
      label: {vi: 'Ngày Rằm (15 ÂL)', en: 'Monthly Full Moon Day'},
      kind: 'cycle',
      major: false,
    });
  }

  return items;
}

export function hasMajorHoliday(lunar: LunarDateInfo): boolean {
  return getDayHolidays(lunar).some((h) => h.major);
}

interface StarMeta {
  name: BilingualText;
  isHoangDao: boolean;
}

/**
 * Traditional 12-star Hoang Dao / Hac Dao table (Thập Nhị Thần Sát).
 */
const STAR_TABLE: StarMeta[] = [
  {name: {vi: 'Thanh Long', en: 'Azure Dragon'}, isHoangDao: true},
  {name: {vi: 'Minh Đường', en: 'Bright Hall'}, isHoangDao: true},
  {name: {vi: 'Thiên Hình', en: 'Heavenly Form'}, isHoangDao: false},
  {name: {vi: 'Chu Tước', en: 'Vermilion Bird'}, isHoangDao: false},
  {name: {vi: 'Kim Quỹ', en: 'Golden Treasury'}, isHoangDao: true},
  {name: {vi: 'Thiên Đức', en: 'Celestial Virtue'}, isHoangDao: true},
  {name: {vi: 'Bạch Hổ', en: 'White Tiger'}, isHoangDao: false},
  {name: {vi: 'Ngọc Đường', en: 'Jade Hall'}, isHoangDao: true},
  {name: {vi: 'Thiên Lao', en: 'Heavenly Vault'}, isHoangDao: false},
  {name: {vi: 'Nguyên Vũ', en: 'Black Tortoise'}, isHoangDao: false},
  {name: {vi: 'Tư Mệnh', en: 'Life Steward'}, isHoangDao: true},
  {name: {vi: 'Câu Trận', en: 'Hooked Array'}, isHoangDao: false},
];

/**
 * Traditional 12 Truc (Thập Nhị Kiến Trừ) table ordered from index 0 (Kiến) to 11 (Bế).
 * Each entry provides exact Vietnamese Almanac favorable & avoid activities paired with
 * accurate traditional English almanac terminology.
 */
export const TRUC_TABLE: TrucInfo[] = [
  {
    index: 0,
    name: {vi: 'Trực Kiến', en: 'Establish (Trực Kiến)'},
    favorable: [
      {vi: 'Xuất hành', en: 'Travel & departure'},
      {vi: 'Nhậm chức', en: 'Assuming office'},
      {vi: 'Khởi sự công việc', en: 'Starting new work'},
      {vi: 'Giao dịch', en: 'Business transactions'},
    ],
    avoid: [
      {vi: 'Động thổ', en: 'Groundbreaking'},
      {vi: 'Đào giếng', en: 'Digging wells'},
      {vi: 'Lợp nhà', en: 'Roofing'},
    ],
  },
  {
    index: 1,
    name: {vi: 'Trực Trừ', en: 'Remove (Trực Trừ)'},
    favorable: [
      {vi: 'Cầu phúc', en: 'Praying for blessings'},
      {vi: 'Chữa bệnh', en: 'Medical treatment'},
      {vi: 'Dọn dẹp nhà cửa', en: 'House cleaning'},
      {vi: 'Giải trừ điều cũ', en: 'Clearing out the old'},
    ],
    avoid: [
      {vi: 'Cưới hỏi', en: 'Weddings'},
      {vi: 'Ký kết hợp đồng lớn', en: 'Signing major contracts'},
      {vi: 'Xuất tiền bạc', en: 'Large expenditures'},
    ],
  },
  {
    index: 2,
    name: {vi: 'Trực Mãn', en: 'Full (Trực Mãn)'},
    favorable: [
      {vi: 'Cưới hỏi', en: 'Weddings'},
      {vi: 'Khai trương', en: 'Grand openings'},
      {vi: 'Mở kho', en: 'Opening storehouses'},
      {vi: 'Nhập học', en: 'Beginning studies'},
      {vi: 'Tế tự', en: 'Ancestral rites'},
    ],
    avoid: [
      {vi: 'Động thổ', en: 'Groundbreaking'},
      {vi: 'Chôn cất', en: 'Burial'},
      {vi: 'Tranh chấp kiện tụng', en: 'Disputes & litigation'},
    ],
  },
  {
    index: 3,
    name: {vi: 'Trực Bình', en: 'Balance (Trực Bình)'},
    favorable: [
      {vi: 'Sửa chữa nhà cửa', en: 'Home repairs'},
      {vi: 'San nền', en: 'Leveling ground'},
      {vi: 'Đắp đê', en: 'Building dikes'},
      {vi: 'Giao dịch thông thường', en: 'Routine transactions'},
    ],
    avoid: [
      {vi: 'Đào kênh', en: 'Digging canals'},
      {vi: 'Khởi công dự án mạo hiểm', en: 'Launching high-risk ventures'},
    ],
  },
  {
    index: 4,
    name: {vi: 'Trực Định', en: 'Stable (Trực Định)'},
    favorable: [
      {vi: 'Cưới hỏi', en: 'Weddings'},
      {vi: 'Ký kết hợp đồng', en: 'Signing contracts'},
      {vi: 'Nhập học', en: 'Beginning studies'},
      {vi: 'Giao dịch', en: 'Transactions'},
      {vi: 'Mua bán', en: 'Buying & selling'},
    ],
    avoid: [
      {vi: 'Kiện tụng', en: 'Litigation'},
      {vi: 'Xuất hành đi xa', en: 'Long-distance travel'},
      {vi: 'Chữa bệnh', en: 'Medical treatment'},
    ],
  },
  {
    index: 5,
    name: {vi: 'Trực Chấp', en: 'Hold (Trực Chấp)'},
    favorable: [
      {vi: 'Xây dựng', en: 'Construction'},
      {vi: 'Tu sửa', en: 'Renovations'},
      {vi: 'Lập khế ước', en: 'Drafting agreements'},
      {vi: 'Gieo trồng', en: 'Planting'},
    ],
    avoid: [
      {vi: 'Xuất hành', en: 'Travel & departure'},
      {vi: 'Mở kho', en: 'Opening storehouses'},
      {vi: 'Xuất tiền lớn', en: 'Major spending'},
      {vi: 'Dọn về nhà mới', en: 'Moving into a new home'},
    ],
  },
  {
    index: 6,
    name: {vi: 'Trực Phá', en: 'Break (Trực Phá)'},
    favorable: [
      {vi: 'Phá dỡ nhà cũ', en: 'Demolishing old structures'},
      {vi: 'Chữa bệnh', en: 'Medical treatment'},
      {vi: 'Dọn dẹp bỏ đồ cũ', en: 'Clearing & discarding old items'},
    ],
    avoid: [
      {vi: 'Cưới hỏi', en: 'Weddings'},
      {vi: 'Khai trương', en: 'Grand openings'},
      {vi: 'Động thổ', en: 'Groundbreaking'},
      {vi: 'Ký kết', en: 'Signing contracts'},
      {vi: 'Xuất hành', en: 'Travel & departure'},
    ],
  },
  {
    index: 7,
    name: {vi: 'Trực Nguy', en: 'Danger (Trực Nguy)'},
    favorable: [
      {vi: 'Cầu phúc', en: 'Praying for blessings'},
      {vi: 'An vị', en: 'Enshrinement & placement'},
      {vi: 'Việc nhỏ trong nhà', en: 'Small household tasks'},
    ],
    avoid: [
      {vi: 'Động thổ', en: 'Groundbreaking'},
      {vi: 'Cưới hỏi', en: 'Weddings'},
      {vi: 'Xuất hành đi xa', en: 'Long-distance travel'},
      {vi: 'Leo cao', en: 'Climbing heights'},
      {vi: 'Sông nước', en: 'Water crossings'},
    ],
  },
  {
    index: 8,
    name: {vi: 'Trực Thành', en: 'Success (Trực Thành)'},
    favorable: [
      {vi: 'Khai trương', en: 'Grand openings'},
      {vi: 'Cưới hỏi', en: 'Weddings'},
      {vi: 'Động thổ', en: 'Groundbreaking'},
      {vi: 'Nhập trạch', en: 'Moving in (housewarming)'},
      {vi: 'Ký kết', en: 'Signing contracts'},
      {vi: 'Xuất hành', en: 'Travel & departure'},
    ],
    avoid: [
      {vi: 'Kiện tụng', en: 'Litigation'},
      {vi: 'Tranh chấp', en: 'Disputes'},
    ],
  },
  {
    index: 9,
    name: {vi: 'Trực Thu', en: 'Receive (Trực Thu)'},
    favorable: [
      {vi: 'Thu hoạch', en: 'Harvesting'},
      {vi: 'Cất giữ tài sản', en: 'Storing assets'},
      {vi: 'Sửa chữa kho bãi', en: 'Warehouse repairs'},
      {vi: 'Nhận chức', en: 'Assuming office'},
    ],
    avoid: [
      {vi: 'Động thổ', en: 'Groundbreaking'},
      {vi: 'Xuất hành', en: 'Travel & departure'},
      {vi: 'An táng', en: 'Burial rites'},
    ],
  },
  {
    index: 10,
    name: {vi: 'Trực Khai', en: 'Open (Trực Khai)'},
    favorable: [
      {vi: 'Khai trương', en: 'Grand openings'},
      {vi: 'Động thổ', en: 'Groundbreaking'},
      {vi: 'Cưới hỏi', en: 'Weddings'},
      {vi: 'Xuất hành', en: 'Travel & departure'},
      {vi: 'Nhập trạch', en: 'Moving in (housewarming)'},
      {vi: 'Giao dịch', en: 'Transactions'},
    ],
    avoid: [
      {vi: 'An táng', en: 'Burial rites'},
      {vi: 'Động chạm đất đai nơi hung', en: 'Disturbing inauspicious ground'},
    ],
  },
  {
    index: 11,
    name: {vi: 'Trực Bế', en: 'Close (Trực Bế)'},
    favorable: [
      {vi: 'Đắp đê', en: 'Building dikes'},
      {vi: 'Xây tường', en: 'Masonry & walls'},
      {vi: 'Lấp hố', en: 'Filling pits'},
      {vi: 'Tu bổ', en: 'Restorative repairs'},
    ],
    avoid: [
      {vi: 'Khai trương', en: 'Grand openings'},
      {vi: 'Cưới hỏi', en: 'Weddings'},
      {vi: 'Xuất hành', en: 'Travel & departure'},
      {vi: 'Chữa bệnh', en: 'Medical treatment'},
    ],
  },
];

/**
 * Calculate the traditional 12 Truc (Thập Nhị Kiến Trừ) index [0..11]
 * by counting forward from the Lunar Month's Earthly Branch (Month 1 = Dần)
 * to the Day's Earthly Branch.
 */
export function getDayTruc(lunar: LunarDateInfo): TrucInfo {
  const dayChiIdx = (lunar.jd + 1) % 12; // 0=Tý .. 11=Hợi
  const monthChiIdx = (lunar.lunarMonth + 1) % 12; // Month 1 -> Dần(2), Month 2 -> Mão(3), ...
  const trucIdx = (dayChiIdx - monthChiIdx + 12) % 12;
  return TRUC_TABLE[trucIdx];
}

/**
 * Compute traditional Vietnamese Hoang Dao / Hac Dao day status combined with
 * the exact 12 Truc (Kiến, Trừ, Mãn, Bình, Định, Chấp, Phá, Nguy, Thành, Thu, Khai, Bế).
 */
export function getDayEnergy(lunar: LunarDateInfo): DayEnergyInfo {
  const dayChiIdx = (lunar.jd + 1) % 12; // 0=Tý .. 11=Hợi
  const startChi = ((lunar.lunarMonth - 1) % 6) * 2; // Month 1,7 -> Tý(0); 2,8 -> Dần(2); ...
  const starOffset = (dayChiIdx - startChi + 12) % 12;
  const star = STAR_TABLE[starOffset];
  const truc = getDayTruc(lunar);

  return {
    isHoangDao: star.isHoangDao,
    starName: star.name,
    truc,
    statusTitle: {
      vi: `${star.isHoangDao ? 'Ngày Hoàng Đạo' : 'Ngày Hắc Đạo'} • ${truc.name.vi}`,
      en: `${star.isHoangDao ? 'Hoang Dao Day' : 'Hac Dao Day'} • ${truc.name.en}`,
    },
    favorable: truc.favorable,
    avoid: truc.avoid,
  };
}

export interface ZodiacItem {
  chiIndex: number;
  label: BilingualText;
  relation?: 'lucHop' | 'tamHop' | 'lucXung' | 'tuHanhXung';
}

export interface ZodiacCompatibility {
  dayChi: BilingualText;
  harmonious: ZodiacItem[];
  conflicting: ZodiacItem[];
  neutral: ZodiacItem[];
}

const ZODIAC_CHI: BilingualText[] = [
  {vi: 'Tý', en: 'Rat (Tý)'},
  {vi: 'Sửu', en: 'Ox (Sửu)'},
  {vi: 'Dần', en: 'Tiger (Dần)'},
  {vi: 'Mão', en: 'Cat (Mão)'},
  {vi: 'Thìn', en: 'Dragon (Thìn)'},
  {vi: 'Tỵ', en: 'Snake (Tỵ)'},
  {vi: 'Ngọ', en: 'Horse (Ngọ)'},
  {vi: 'Mùi', en: 'Goat (Mùi)'},
  {vi: 'Thân', en: 'Monkey (Thân)'},
  {vi: 'Dậu', en: 'Rooster (Dậu)'},
  {vi: 'Tuất', en: 'Dog (Tuất)'},
  {vi: 'Hợi', en: 'Pig (Hợi)'},
];

// Luc Hop (Six Harmonies) pairs: dayChi -> partnerChi
const LUC_HOP: number[] = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2];

// Tam Hop (Three Harmonies) triads: dayChi -> [otherTwo]
const TAM_HOP: Record<number, [number, number]> = {
  0: [8, 4],   // Tý -> Thân, Thìn
  1: [5, 9],   // Sửu -> Tỵ, Dậu
  2: [6, 10],  // Dần -> Ngọ, Tuất
  3: [11, 7],  // Mão -> Hợi, Mùi
  4: [8, 0],   // Thìn -> Thân, Tý
  5: [9, 1],   // Tỵ -> Dậu, Sửu
  6: [2, 10],  // Ngọ -> Dần, Tuất
  7: [11, 3],  // Mùi -> Hợi, Mão
  8: [0, 4],   // Thân -> Tý, Thìn
  9: [5, 1],   // Dậu -> Tỵ, Sửu
  10: [2, 6],  // Tuất -> Dần, Ngọ
  11: [3, 7],  // Hợi -> Mão, Mùi
};

// Tu Hanh Xung (Four Clashes): [lucXung (direct clash), other1, other2]
const XUNG_MAP: Record<number, [number, number, number]> = {
  0: [6, 3, 9],   // Tý -> Ngọ (xung chính), Mão, Dậu
  1: [7, 4, 10],  // Sửu -> Mùi (xung chính), Thìn, Tuất
  2: [8, 5, 11],  // Dần -> Thân (xung chính), Tỵ, Hợi
  3: [9, 0, 6],   // Mão -> Dậu (xung chính), Tý, Ngọ
  4: [10, 1, 7],  // Thìn -> Tuất (xung chính), Sửu, Mùi
  5: [11, 2, 8],  // Tỵ -> Hợi (xung chính), Dần, Thân
  6: [0, 3, 9],   // Ngọ -> Tý (xung chính), Mão, Dậu
  7: [1, 4, 10],  // Mùi -> Sửu (xung chính), Thìn, Tuất
  8: [2, 5, 11],  // Thân -> Dần (xung chính), Tỵ, Hợi
  9: [3, 0, 6],   // Dậu -> Mão (xung chính), Tý, Ngọ
  10: [4, 1, 7],  // Tuất -> Thìn (xung chính), Sửu, Mùi
  11: [5, 2, 8],  // Hợi -> Tỵ (xung chính), Dần, Thân
};

/**
 * Compute traditional 12 Zodiac compatibility relative to the Day's Earthly Branch:
 * - Harmonious (3 signs): Luc Hop + Tam Hop
 * - Conflicting (3 signs): Luc Xung (direct clash) + remaining Tu Hanh Xung
 * - Neutral (6 signs): all remaining signs
 */
export function getZodiacCompatibility(lunar: LunarDateInfo): ZodiacCompatibility {
  const dayChiIdx = (lunar.jd + 1) % 12;

  const lucHopIdx = LUC_HOP[dayChiIdx];
  const [tam1, tam2] = TAM_HOP[dayChiIdx];
  const harmonious: ZodiacItem[] = [
    {chiIndex: lucHopIdx, label: ZODIAC_CHI[lucHopIdx], relation: 'lucHop'},
    {chiIndex: tam1, label: ZODIAC_CHI[tam1], relation: 'tamHop'},
    {chiIndex: tam2, label: ZODIAC_CHI[tam2], relation: 'tamHop'},
  ];

  const [lucXungIdx, xung1, xung2] = XUNG_MAP[dayChiIdx];
  const conflicting: ZodiacItem[] = [
    {chiIndex: lucXungIdx, label: ZODIAC_CHI[lucXungIdx], relation: 'lucXung'},
    {chiIndex: xung1, label: ZODIAC_CHI[xung1], relation: 'tuHanhXung'},
    {chiIndex: xung2, label: ZODIAC_CHI[xung2], relation: 'tuHanhXung'},
  ];

  const used = new Set([lucHopIdx, tam1, tam2, lucXungIdx, xung1, xung2]);
  const neutral: ZodiacItem[] = [];
  for (let i = 0; i < 12; i++) {
    if (!used.has(i)) {
      neutral.push({chiIndex: i, label: ZODIAC_CHI[i]});
    }
  }

  return {
    dayChi: ZODIAC_CHI[dayChiIdx],
    harmonious,
    conflicting,
    neutral,
  };
}
