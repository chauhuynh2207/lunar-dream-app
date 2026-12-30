import type {Lang, SymbolCategory} from '../types';

export const UI_COPY = {
  appName: {
    vi: 'Lịch và Sổ tay giấc mơ',
    en: 'Lunar Calendar & Dream Journal',
  },
  appFullName: {
    vi: 'Lịch và Sổ tay giấc mơ',
    en: 'Lunar Calendar & Dream Journal',
  },
  tabs: {
    today: {vi: 'Giấc mơ', en: 'Dreams'},
    symbols: {vi: 'Từ điển', en: 'Symbols'},
    calendar: {vi: 'Lịch Âm', en: 'Calendar'},
  },
  today: {
    lunarLabel: {vi: 'Âm lịch', en: 'Lunar Date'},
    yearLabel: {vi: 'Năm', en: 'Year'},
    monthLabel: {vi: 'Tháng', en: 'Month'},
    dayLabel: {vi: 'Ngày', en: 'Day'},
    canChiDayShort: {vi: 'Can Chi ngày', en: 'Day Cycle'},
    solarTermLabel: {vi: 'Tiết khí', en: 'Solar Term'},
    illuminationLabel: {vi: 'Độ sáng', en: 'Luminance'},
    lunarAgeLabel: {vi: 'Tuổi trăng', en: 'Moon Age'},
    daysUnit: {vi: 'ngày', en: 'days'},
    ctaRecord: {vi: 'Ghi lại giấc mơ và luận giải', en: 'Record & Reflect on Dream'},
    latestDreamLabel: {vi: 'Giấc mơ gần nhất', en: 'Latest Dream'},
    viewAllBtn: {vi: 'Xem tất cả', en: 'View all'},
    journalBackupBtn: {vi: 'Nhật ký & Sao lưu', en: 'Journal & Backup'},
    quickEntryTitle: {vi: 'Kể lại giấc mơ', en: 'Tell Your Dream'},
    editingDatePrefix: {vi: 'Ngày ghi', en: 'Entry date'},
    resetToToday: {vi: 'Về hôm nay', en: 'Back to today'},
    titlePlaceholder: {
      vi: 'Tên giấc mơ',
      en: 'Dream title',
    },
    contentPlaceholder: {
      vi: 'Hãy kể lại tự nhiên những gì bạn vừa mơ thấy...',
      en: 'Describe your dream naturally...',
    },
    moodLabel: {vi: 'Cảm xúc khi thức dậy', en: 'Waking Feeling'},
    reflectBtn: {vi: 'Luận giải giấc mơ', en: 'Reflect on Dream'},
    symbolsLabel: {vi: 'Biểu tượng xuất hiện', en: 'Symbols Present'},
    symbolsToggleShow: {vi: 'Chọn thêm', en: 'Show all'},
    symbolsToggleHide: {vi: 'Thu gọn', en: 'Collapse'},
    autoDetectedPrefix: {vi: 'Tự nhận diện', en: 'Auto-detected'},
    manualSelectedTag: {vi: 'Tự chọn', en: 'Selected'},
    synthesisHeading: {
      vi: 'Chiêm nghiệm tổng thể giấc mơ',
      en: 'Holistic Dream Reflection',
    },
    holisticPartLabel: {
      vi: 'Phần 2 · Chiêm nghiệm tổng thể giấc mơ',
      en: 'Part 2 · Holistic Dream Reflection',
    },
    bigPictureLabel: {
      vi: 'Bức tranh toàn cảnh',
      en: 'The Big Picture',
    },
    coreMessageLabel: {
      vi: 'Thông điệp cốt lõi từ tiềm thức',
      en: 'Core Subconscious Message',
    },
    actionableAdviceLabel: {
      vi: 'Lời khuyên tổng hợp',
      en: 'Actionable Advice',
    },
    symbolBreakdownLabel: {
      vi: 'Phần 1 · Phân tích chi tiết từng hình tượng',
      en: 'Part 1 · Symbol Breakdown',
    },
    symbolExpandHint: {
      vi: 'Phân tích chuyên sâu 4 khía cạnh tâm lý cho từng hình tượng nhận diện được',
      en: 'Four deep psychological aspects for every recognized dream symbol',
    },
    openInDictionaryBtn: {
      vi: 'Xem trong Từ điển',
      en: 'Open in Dictionary',
    },
    rhythmAndInquiryLabel: {
      vi: 'Phần 3 · Bối cảnh nhịp tự nhiên & Câu hỏi tự chiêm nghiệm',
      en: 'Part 3 · Natural Rhythm & Self-Inquiry',
    },
    selfInquirySubLabel: {
      vi: '2 câu hỏi tự vấn trọng tâm',
      en: '2 Core Self-Inquiry Questions',
    },
    partATitle: {
      vi: 'Phần A · Tổng quan Bối cảnh & Nhịp tự nhiên',
      en: 'Part A · Context & Natural Rhythm Overview',
    },
    partBTitle: {
      vi: 'Phần B · Phân tích Chuyên sâu Từng Hình tượng',
      en: 'Part B · Deep Multi-Aspect Symbol Analysis',
    },
    partCTitle: {
      vi: 'Phần C · Bài tập Tĩnh tâm 2 phút gợi ý ngay lúc này',
      en: 'Part C · Suggested 2-Minute Practice',
    },
    modifierHeading: {
      vi: 'Phân tích ngữ cảnh & sắc thái',
      en: 'Context & Modifier Tone',
    },
    interactionHeading: {
      vi: 'Sự giao thoa biểu tượng',
      en: 'Symbolic Synthesis',
    },
    gestaltHeading: {
      vi: 'Đối thoại với giấc mơ (Gestalt Dialogue)',
      en: 'Gestalt Dialogue',
    },
    gestaltSubtitle: {
      vi: '3 câu hỏi tự vấn sắc bén giúp bạn tự bóc tách nút thắt đằng sau giấc mơ:',
      en: 'Three targeted self-inquiry prompts to unpack the core conflict directly:',
    },
    aspectEmotional: {
      vi: 'Trạng thái Cảm xúc & Tiềm thức',
      en: 'Emotional & Subconscious State',
    },
    aspectWork: {
      vi: 'Công việc, Áp lực & Định hướng',
      en: 'Work, Pressure & Direction',
    },
    aspectRelationships: {
      vi: 'Mối quan hệ & Giao tiếp Nội tâm',
      en: 'Relationships & Inner Connection',
    },
    aspectAdvice: {
      vi: 'Lời khuyên',
      en: 'Advice',
    },
    saveToJournalBtn: {
      vi: 'Lưu vào Nhật ký',
      en: 'Save to Journal',
    },
    nameDreamTitle: {
      vi: 'Đặt tên cho giấc mơ này',
      en: 'Name this dream',
    },
    nameDreamHint: {
      vi: 'Bạn có thể dùng gợi ý bên dưới hoặc đổi thành tên ngắn dễ nhớ.',
      en: 'Keep the suggested title below or type your own memorable name.',
    },
    confirmSaveBtn: {
      vi: 'Xác nhận lưu',
      en: 'Confirm & Save',
    },
    savedNoticeBadge: {
      vi: 'Đã lưu an toàn trên thiết bị',
      en: 'Saved locally on this device',
    },
    timerStart: {vi: 'Bắt đầu 2:00', en: 'Start 2:00'},
    timerPause: {vi: 'Tạm dừng', en: 'Pause'},
    timerResume: {vi: 'Tiếp tục', en: 'Resume'},
    timerReset: {vi: 'Đặt lại', en: 'Reset'},
    timerDone: {vi: 'Hoàn thành tĩnh tâm', en: 'Practice complete'},
    part1Title: {
      vi: '1. Các hình tượng nhận diện được',
      en: '1. Recognized Imagery',
    },
    part2Title: {
      vi: '2. Thông điệp kết nối & Nhịp tự nhiên',
      en: '2. Integrative Reflection & Natural Rhythm',
    },
    part3Title: {
      vi: '3. Câu hỏi tự chiêm nghiệm',
      en: '3. Reflection Prompts',
    },
    noMatchedSymbolsNote: {
      vi: 'Nội dung chưa khớp trực tiếp với từ khóa có sẵn trong từ điển. Bạn vẫn có thể lưu giữ giấc mơ cùng gợi ý tự chiêm nghiệm bên dưới.',
      en: 'No direct dictionary keyword matched this wording yet. You can still save the dream alongside the gentle prompts below.',
    },
    saveBtn: {vi: 'Lưu & Luận giải', en: 'Save & Reflect'},
    updateBtn: {vi: 'Luận giải lại', en: 'Re-reflect'},
    cancelEditBtn: {vi: 'Hủy', en: 'Cancel'},
    savedToast: {vi: 'Đã lưu giấc mơ vào nhật ký.', en: 'Dream saved to your journal.'},
    deletedToast: {vi: 'Đã xóa bản ghi.', en: 'Entry removed.'},
    importedToast: {vi: 'Đã nhập dữ liệu nhật ký.', en: 'Journal backup imported.'},
    validationError: {
      vi: 'Hãy kể lại ít nhất một vài từ về giấc mơ của bạn.',
      en: 'Please share at least a few words about your dream.',
    },
    recentTitle: {vi: 'Nhật ký giấc mơ', en: 'Saved Dream Journal'},
    emptyTitle: {vi: 'Chưa có giấc mơ nào', en: 'No dreams yet'},
    emptyDesc: {
      vi: 'Chạm nút phía trên để bắt đầu lưu giữ và chiêm nghiệm riêng tư.',
      en: 'Tap above to record and reflect privately on this device.',
    },
    exportJsonBtn: {vi: 'Xuất JSON', en: 'Export JSON'},
    importJsonBtn: {vi: 'Nhập JSON', en: 'Import JSON'},
    downloadHtmlBtn: {vi: 'HTML Offline', en: 'Offline HTML'},
    backupHeading: {vi: 'Sao lưu & ngoại tuyến', en: 'Backup & Offline Copy'},
    deleteBtn: {vi: 'Xóa', en: 'Delete'},
    confirmDeleteBtn: {vi: 'Xác nhận xóa', en: 'Confirm delete'},
    cancelBtn: {vi: 'Hủy', en: 'Cancel'},
    editBtn: {vi: 'Sửa', en: 'Edit'},
    closeBtn: {vi: 'Đóng', en: 'Close'},
    entriesCount: {vi: 'bản ghi', en: 'entries'},
    entrySingle: {vi: 'bản ghi', en: 'entry'},
  },
  symbols: {
    heading: {vi: 'Từ điển Biểu tượng Tâm lý', en: 'Mindful Symbol Dictionary'},
    subtitle: {
      vi: '233 hình ảnh phổ biến được phân tích chuyên sâu theo 4 khía cạnh tâm lý học chiều sâu.',
      en: '233 common dream motifs analyzed across 4 depth-psychology aspects.',
    },
    searchPlaceholder: {
      vi: 'Tìm biểu tượng (vd: rụng răng, rắn, rượt đuổi, thi cử…)',
      en: 'Search symbols (e.g., teeth, snake, chased, exam…)',
    },
    allCategories: {vi: 'Tất cả', en: 'All'},
    insightLabel: {vi: 'Góc nhìn tâm lý', en: 'Psychological Insight'},
    promptLabel: {vi: 'Câu hỏi tự chiêm nghiệm', en: 'Reflection Prompt'},
    journalWithSymbolBtn: {
      vi: 'Ghi giấc mơ với biểu tượng này',
      en: 'Log a dream with this symbol',
    },
    noResults: {
      vi: 'Không tìm thấy biểu tượng phù hợp. Thử từ khóa ngắn hơn.',
      en: 'No matching symbols found. Try a shorter keyword.',
    },
  },
  calendar: {
    heading: {vi: 'Lịch Âm Dương & Giấc Mơ', en: 'Lunar & Dream Calendar'},
    todayBtn: {vi: 'Hôm nay', en: 'Today'},
    weekdays: {
      vi: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
      en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
    legendDream: {vi: 'Có giấc mơ', en: 'Dream logged'},
    legendHoliday: {vi: 'Lễ lớn', en: 'Holiday'},
    legendLunarFirst: {vi: 'Mùng 1 ÂL', en: 'New Moon'},
    legendFullMoon: {vi: 'Rằm (15 ÂL)', en: 'Full Moon'},
    specialDaysLabel: {vi: 'Ngày lễ & Dấu ấn', en: 'Holidays & Observances'},
    energySectionLabel: {vi: 'Lịch Vạn Niên · 12 Trực', en: 'Almanac · 12 Day Officers'},
    starPrefix: {vi: 'Sao ngày', en: 'Day Star'},
    favorableLabel: {vi: 'Việc nên làm', en: 'Auspicious Activities'},
    avoidLabel: {vi: 'Việc kiêng kỵ / Không nên làm', en: 'Activities to Avoid'},
    energyGentleNote: {
      vi: 'Tham khảo theo Lịch Vạn Niên truyền thống (12 Trực & Hoàng Đạo / Hắc Đạo).',
      en: 'Calculated offline from the traditional 12 Day Officers (Trực) & Hoàng Đạo / Hắc Đạo cycle.',
    },
    zodiacSectionLabel: {
      vi: 'Mức độ phù hợp với 12 Con Giáp',
      en: '12 Zodiac Compatibility',
    },
    zodiacHarmonious: {vi: 'Tuổi Hợp', en: 'Harmonious'},
    zodiacLucHopTag: {vi: 'Lục hợp', en: 'Six Harmony'},
    zodiacConflicting: {vi: 'Tuổi Xung / Thận trọng', en: 'Conflicting / Mindful'},
    zodiacMainConflict: {vi: 'xung chính', en: 'direct clash'},
    zodiacNeutral: {vi: 'Tuổi Bình Hòa', en: 'Neutral'},
    zodiacNote: {
      vi: 'Người thuộc tuổi Hợp dễ gặp thuận lợi khi giao dịch, ký kết; tuổi Xung nên giữ bình tĩnh, tránh tranh cãi hoặc quyết định vội vàng.',
      en: 'Harmonious signs enjoy smoother interactions today; conflicting signs should stay mindful and avoid hasty decisions.',
    },
    selectedDayDreams: {vi: 'Giấc mơ trong ngày', en: 'Dreams on this date'},
    noDreamsDay: {
      vi: 'Chưa có giấc mơ nào trong ngày này.',
      en: 'No dream entries logged for this date.',
    },
    addDreamDayBtn: {vi: 'Ghi giấc mơ cho ngày này', en: 'Write dream for this date'},
    prevMonth: {vi: 'Tháng trước', en: 'Previous month'},
    nextMonth: {vi: 'Tháng sau', en: 'Next month'},
    monthEntriesSuffix: {vi: 'giấc mơ tháng này', en: 'dreams this month'},
  },
  install: {
    button: {vi: 'Cài ứng dụng', en: 'Install App'},
    iosButton: {vi: 'Cài trên iOS', en: 'Install on iOS'},
    iosTitle: {vi: 'Cài đặt trên iPhone / iPad', en: 'Install on iPhone / iPad'},
    iosStep1: {
      vi: '1. Nhấn nút Chia sẻ (biểu tượng mũi tên lên) trên thanh Safari.',
      en: '1. Tap the Share button in Safari’s toolbar.',
    },
    iosStep2: {
      vi: '2. Cuộn xuống và chọn “Thêm vào Màn hình chính”.',
      en: '2. Scroll down and tap “Add to Home Screen”.',
    },
  },
  offline: {
    banner: {
      vi: 'Chế độ ngoại tuyến — Dữ liệu vẫn được lưu đầy đủ trên máy.',
      en: 'Offline mode — All data remains saved locally on this device.',
    },
  },
};

export const MOODS: Array<{value: 1 | 2 | 3 | 4 | 5; vi: string; en: string}> = [
  {value: 1, vi: 'Nặng nề', en: 'Heavy'},
  {value: 2, vi: 'Bất an', en: 'Uneasy'},
  {value: 3, vi: 'Bình lặng', en: 'Calm'},
  {value: 4, vi: 'Nhẹ nhàng', en: 'Peaceful'},
  {value: 5, vi: 'Rạng rỡ', en: 'Radiant'},
];

export const CATEGORY_LABELS: Record<SymbolCategory, {vi: string; en: string}> = {
  nature: {vi: 'Thiên nhiên', en: 'Nature'},
  elements: {vi: 'Nguyên tố', en: 'Elements'},
  celestial: {vi: 'Bầu trời', en: 'Celestial'},
  architecture: {vi: 'Không gian', en: 'Spaces'},
  objects: {vi: 'Vật phẩm', en: 'Objects'},
  sensations: {vi: 'Cảm giác', en: 'Sensations'},
  people: {vi: 'Con người & Xã hội', en: 'People & Social'},
  wildlife: {vi: 'Động vật & Hiện tượng', en: 'Animals & Phenomena'},
  spaces: {vi: 'Phương tiện & Đời sống', en: 'Vehicles & Daily Spaces'},
  relationships: {vi: 'Tình cảm & Gia đình', en: 'Love & Family'},
  work: {vi: 'Công việc & Tài chính', en: 'Work & Finance'},
  eastern: {vi: 'Thiên nhiên & Á Đông', en: 'Nature & Eastern'},
  surreal: {vi: 'Cơ thể & Siêu thực', en: 'Body & Surreal'},
};

const SOLAR_MONTHS_EN = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const WEEKDAYS_LONG_VI = [
  'Chủ nhật',
  'Thứ hai',
  'Thứ ba',
  'Thứ tư',
  'Thứ năm',
  'Thứ sáu',
  'Thứ bảy',
];

const WEEKDAYS_LONG_EN = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export function formatSolarHeaderDate(year: number, month: number, day: number, lang: Lang): string {
  const dt = new Date(year, month - 1, day);
  const wd = dt.getDay();
  if (lang === 'vi') {
    return `${WEEKDAYS_LONG_VI[wd]}, ${day} tháng ${month}, ${year}`;
  }
  return `${WEEKDAYS_LONG_EN[wd]}, ${SOLAR_MONTHS_EN[month - 1]} ${day}, ${year}`;
}

export function formatMonthTitle(year: number, month: number, lang: Lang): string {
  if (lang === 'vi') {
    return `Tháng ${month}, ${year}`;
  }
  return `${SOLAR_MONTHS_EN[month - 1]} ${year}`;
}

/**
 * Strip Vietnamese diacritics for forgiving client-side keyword search.
 */
export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}
