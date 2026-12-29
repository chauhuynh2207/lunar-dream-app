import type {Lang, SymbolCategory} from '../types';

export const UI_COPY = {
  appName: {
    vi: 'Sổ Tay Giấc Mơ',
    en: 'Lunar Dream',
  },
  appFullName: {
    vi: 'Sổ Tay Giấc Mơ & Nhịp Âm Lịch',
    en: 'Lunar Dream & Mindful Journal',
  },
  tabs: {
    today: {vi: 'Sảnh', en: 'Today'},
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
    quickEntryTitle: {vi: 'Ghi chép & Luận giải', en: 'Dream Entry & Reflection'},
    editingDatePrefix: {vi: 'Ngày ghi', en: 'Entry date'},
    resetToToday: {vi: 'Về hôm nay', en: 'Back to today'},
    titlePlaceholder: {
      vi: 'Tên giấc mơ (vd: Bay qua khu rừng gặp cơn mưa lớn)',
      en: 'Dream title (e.g., Flying over a forest in heavy rain)',
    },
    contentPlaceholder: {
      vi: 'Ghi lại hình ảnh, âm thanh, cảm xúc… hệ thống sẽ tự nhận diện biểu tượng khi lưu.',
      en: 'Describe images, sounds, and feelings… symbols are detected automatically on save.',
    },
    moodLabel: {vi: 'Cảm xúc khi thức giấc', en: 'Waking Feeling'},
    symbolsLabel: {vi: 'Biểu tượng xuất hiện', en: 'Symbols Present'},
    symbolsToggleShow: {vi: 'Chọn thêm', en: 'Show all'},
    symbolsToggleHide: {vi: 'Thu gọn', en: 'Collapse'},
    autoDetectedPrefix: {vi: 'Tự nhận diện', en: 'Auto-detected'},
    manualSelectedTag: {vi: 'Tự chọn', en: 'Selected'},
    synthesisHeading: {
      vi: 'Bản Luận Giải Chuyên Sâu & Chánh Niệm',
      en: 'Deep Multi-Aspect Dream Reflection',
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
      en: 'Part C · Suggested 2-Minute Mindful Practice',
    },
    aspectEmotional: {
      vi: 'Cảm xúc & Tiềm thức',
      en: 'Emotional & Subconscious',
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
      vi: 'Lời khuyên Thực hành Chánh niệm',
      en: 'Mindful Actionable Advice',
    },
    saveToJournalBtn: {
      vi: 'Lưu vào Nhật ký',
      en: 'Save to Journal',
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
      vi: 'Chưa nhận diện từ khóa trực tiếp. Bạn có thể bấm Sửa để chọn thêm biểu tượng gần nhất với giấc mơ.',
      en: 'No direct keyword matched yet. Tap Edit below to tag symbols closest to your dream.',
    },
    saveBtn: {vi: 'Lưu & Luận giải', en: 'Save & Reflect'},
    updateBtn: {vi: 'Cập nhật & Luận giải', en: 'Update & Reflect'},
    cancelEditBtn: {vi: 'Hủy', en: 'Cancel'},
    savedToast: {vi: 'Đã lưu & tạo bản luận giải.', en: 'Saved with symbolic reflection.'},
    deletedToast: {vi: 'Đã xóa bản ghi.', en: 'Entry removed.'},
    importedToast: {vi: 'Đã nhập dữ liệu nhật ký.', en: 'Journal backup imported.'},
    validationError: {
      vi: 'Vui lòng nhập tiêu đề hoặc nội dung giấc mơ.',
      en: 'Please enter a dream title or description.',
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
      vi: '58 hình ảnh phổ biến được phân tích chuyên sâu theo 4 khía cạnh tâm lý học và chánh niệm.',
      en: '58 common dream motifs analyzed across 4 psychological and mindfulness aspects.',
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
    legendDream: {vi: 'Có giấc mơ đã ghi', en: 'Has dream entry'},
    legendLunarFirst: {vi: 'Mùng 1 ÂL', en: 'New Moon day'},
    legendFullMoon: {vi: 'Rằm (15 ÂL)', en: 'Full Moon (15th)'},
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
