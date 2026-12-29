import {DREAM_SYMBOLS} from '../data/symbols';
import type {
  BilingualText,
  DreamEntry,
  DreamSymbol,
  Lang,
  MindfulPractice,
  SymbolicSynthesis,
} from '../types';

/**
 * 100% Offline Deep Multi-Aspect Dream Reflection Engine.
 * Grounded purely in behavioral science, Jungian symbolic psychology, and modern mindfulness.
 * Zero superstition, zero omens, zero fortune-telling, zero lucky numbers.
 */

export const REFLECTION_DISCLAIMER: BilingualText = {
  vi: 'Lưu ý: Nội dung luận giải dựa trên tâm lý học biểu tượng (Jung), khoa học hành vi và thực hành chánh niệm hiện đại nhằm hỗ trợ tự chiêm nghiệm cá nhân — không thay thế chẩn đoán hay trị liệu y khoa, tâm lý chuyên nghiệp và không mang tính bói toán hay dự đoán tương lai.',
  en: 'Disclaimer: These reflections draw from Jungian symbolic psychology, behavioral science, and modern mindfulness solely for personal self-reflection. They are not fortune-telling or predictive omens and do not replace professional medical or psychological care.',
};

/**
 * High-precision trigger phrases for all 58 dream symbols so natural Vietnamese
 * and English sentences match accurately without noisy false positives.
 */
const SYMBOL_TRIGGERS: Record<string, string[]> = {
  water: ['nước', 'biển', 'đại dương', 'sóng', 'bơi', 'hồ nước', 'water', 'sea', 'ocean', 'wave', 'waves', 'swim', 'swimming'],
  flying: ['bay', 'bay lượn', 'lơ lửng', 'cất cánh', 'flying', 'fly', 'flew', 'soar', 'soaring', 'float', 'floating', 'hover'],
  'old-house': ['ngôi nhà cũ', 'nhà cũ', 'căn nhà cũ', 'nhà xưa', 'ngôi nhà', 'căn phòng', 'old house', 'childhood home', 'old home', 'house', 'attic', 'basement'],
  forest: ['rừng', 'khu rừng', 'rừng cây', 'cánh rừng', 'lạc trong rừng', 'forest', 'woods', 'woodland', 'jungle', 'trees'],
  moonlight: ['ánh trăng', 'mặt trăng', 'trăng', 'dưới trăng', 'trăng sáng', 'moonlight', 'moon', 'moonbeam', 'lunar'],
  path: ['con đường', 'lối đi', 'ngã rẽ', 'đường mòn', 'đại lộ', 'road', 'path', 'pathway', 'trail', 'crossroads'],
  falling: ['rơi', 'rơi tự do', 'ngã', 'trượt chân', 'hụt hẫng', 'tụt xuống', 'falling', 'fall', 'fell', 'drop', 'dropping', 'plummet'],
  fire: ['lửa', 'ngọn lửa', 'cháy', 'đống lửa', 'bếp lửa', 'tro tàn', 'fire', 'flame', 'flames', 'burning', 'bonfire', 'blaze'],
  doorway: ['cánh cửa', 'cửa ra vào', 'ngưỡng cửa', 'cổng', 'cửa đóng', 'cửa mở', 'doorway', 'door', 'doors', 'gate', 'threshold'],
  'starry-sky': ['bầu trời sao', 'ngôi sao', 'dải ngân hà', 'đầy sao', 'bầu trời đêm', 'vũ trụ', 'starry sky', 'stars', 'star', 'cosmos', 'milky way', 'constellation'],
  rain: ['mưa', 'cơn mưa', 'mưa lớn', 'mưa rào', 'mưa phùn', 'giọt mưa', 'ướt mưa', 'rain', 'raining', 'rainstorm', 'shower', 'drizzle', 'downpour'],
  'ancient-tree': ['cây cổ thụ', 'cây lớn', 'gốc cây', 'tán cây', 'rễ cây', 'ancient tree', 'old tree', 'oak', 'banyan', 'roots'],
  river: ['dòng sông', 'con sông', 'bờ sông', 'suối', 'dòng nước', 'river', 'stream', 'creek', 'brook', 'current'],
  mountain: ['ngọn núi', 'núi', 'đỉnh núi', 'leo núi', 'sườn núi', 'dốc núi', 'mountain', 'mountains', 'peak', 'summit', 'cliff', 'ridge'],
  mirror: ['chiếc gương', 'gương', 'soi gương', 'phản chiếu', 'mirror', 'reflection', 'looking glass'],
  darkness: ['bóng tối', 'tối tăm', 'đêm tối', 'bóng râm', 'hầm tối', 'màn đêm', 'darkness', 'dark', 'shadow', 'shadows', 'pitch black'],
  light: ['ánh sáng', 'tia nắng', 'tia sáng', 'bừng sáng', 'sáng rực', 'light', 'sunbeam', 'sunlight', 'beam of light', 'glow'],
  key: ['chìa khóa', 'ổ khóa', 'mở khóa', 'khóa cửa', 'key', 'keys', 'unlock', 'padlock'],
  staircase: ['cầu thang', 'bậc thang', 'leo thang', 'đi lên tầng', 'staircase', 'stairs', 'stairway', 'steps'],
  garden: ['khu vườn', 'vườn', 'mảnh vườn', 'sân vườn', 'vườn hoa', 'garden', 'courtyard', 'orchard', 'greenhouse'],
  bell: ['tiếng chuông', 'chuông', 'ngân vang', 'chuông chùa', 'chuông gió', 'bell', 'bells', 'chime', 'chimes', 'ringing'],
  birds: ['cánh chim', 'con chim', 'đàn chim', 'chim', 'tiếng chim', 'chim hót', 'bird', 'birds', 'wings', 'wing', 'sparrow', 'dove'],
  flower: ['hoa nở', 'bông hoa', 'hoa', 'nụ hoa', 'cánh hoa', 'đóa hoa', 'flower', 'flowers', 'bloom', 'blooming', 'blossom', 'petals'],
  clock: ['đồng hồ', 'kim đồng hồ', 'thời gian', 'trễ giờ', 'muộn giờ', 'clock', 'watch', 'hourglass', 'timepiece', 'late'],
  mist: ['làn sương', 'sương mù', 'sương sớm', 'màn sương', 'sương', 'mờ ảo', 'mist', 'fog', 'foggy', 'haze', 'hazy', 'misty'],
  sym_034: ['cây cầu', 'cầu', 'qua cầu', 'bắc qua', 'bridge', 'bridges', 'crossing', 'overpass'],
  sym_035: ['cơn bão', 'bão', 'bão tố', 'giông bão', 'sấm', 'sấm sét', 'storm', 'thunder', 'lightning', 'tempest', 'hurricane', 'gale'],
  sym_036: ['đôi giày', 'giày', 'dép', 'lạc giày', 'chân trần', 'shoes', 'shoe', 'boots', 'sneakers', 'barefoot', 'footwear'],
  sym_037: ['thư viện', 'hiệu sách', 'kệ sách', 'sách', 'đọc sách', 'library', 'books', 'book', 'bookshelf', 'bookstore'],
  sym_038: ['đám mây', 'mây', 'mây trắng', 'trên mây', 'bầu trời mây', 'clouds', 'cloud', 'cloudy', 'overcast'],
  sym_039: ['con thuyền', 'thuyền', 'chèo thuyền', 'tàu thủy', 'ca nô', 'boat', 'boats', 'canoe', 'sailboat', 'vessel', 'rowing'],
  sym_040: ['hành lang', 'lối hành lang', 'dãy phòng', 'corridor', 'hallway', 'hall', 'passage', 'passageway'],
  sym_041: ['bức thư', 'lá thư', 'thư tay', 'phong bì', 'lời nhắn', 'tin nhắn', 'letter', 'letters', 'envelope', 'note', 'postcard'],
  sym_042: ['chuyến tàu', 'tàu hỏa', 'xe lửa', 'nhà ga', 'đường ray', 'toa tàu', 'train', 'trains', 'railway', 'railroad', 'station', 'subway'],
  sym_043: ['bình minh', 'rạng đông', 'mặt trời mọc', 'hừng đông', 'bầu trời sáng', 'dawn', 'sunrise', 'daybreak', 'first light'],
  sym_044: ['mùa tuyết', 'tuyết rơi', 'tuyết', 'bông tuyết', 'trời tuyết', 'snow', 'snowing', 'snowfall', 'snowflake', 'winter snow'],
  sym_045: ['mặt nạ', 'chiếc mặt nạ', 'đeo mặt nạ', 'tháo mặt nạ', 'mask', 'masks', 'disguise', 'persona'],
  sym_046: ['đàn cá', 'con cá', 'cá bơi', 'hồ cá', 'cá vàng', 'cá', 'fish', 'fishes', 'koi', 'aquarium', 'school of fish'],
  sym_047: ['la bàn', 'chiếc la bàn', 'phương hướng', 'tìm hướng', 'compass', 'north', 'directions'],
  sym_048: ['hòn đảo', 'đảo', 'ốc đảo', 'giữa biển', 'đảo hoang', 'island', 'islands', 'isle', 'shoreline'],
  sym_049: ['cửa sổ', 'cánh cửa sổ', 'khung cửa sổ', 'bên cửa sổ', 'mở cửa sổ', 'window', 'windows', 'windowsill', 'curtain'],
  sym_050: ['tiếng hát', 'ca hát', 'hát', 'âm nhạc', 'bài hát', 'giai điệu', 'đàn piano', 'singing', 'song', 'music', 'melody', 'humming', 'piano', 'guitar'],
  sym_051: ['chiếc ô', 'cái ô', 'cây dù', 'che dù', 'che ô', 'umbrella', 'parasol'],
  sym_052: ['đồi cỏ', 'bãi cỏ', 'đồng cỏ', 'thảm cỏ', 'ngọn đồi', 'meadow', 'hill', 'hills', 'grass', 'grassland', 'field'],
  sym_053: ['dấu chân', 'vết chân', 'bước chân', 'footprints', 'footprint', 'footsteps', 'tracks'],
  sym_054: ['ngọn đèn', 'đèn lồng', 'đèn dầu', 'cây đèn', 'chiếc đèn', 'nến', 'ngọn nến', 'lantern', 'lamp', 'candle', 'candlelight'],
  sym_055: ['cánh bướm', 'con bướm', 'đàn bướm', 'bướm', 'butterfly', 'butterflies', 'chrysalis', 'moth'],
  sym_056: ['tiếng gió', 'cơn gió', 'gió thổi', 'gió lạnh', 'gió mát', 'làn gió', 'wind', 'breeze', 'windy', 'gust'],
  sym_057: ['ba lô', 'chiếc ba lô', 'hành lý', 'túi xách', 'vali', 'backpack', 'bag', 'luggage', 'suitcase', 'rucksack'],
  sym_058: ['bãi cát', 'bờ cát', 'cát trắng', 'bãi biển', 'cát', 'beach', 'sand', 'sandy', 'dunes', 'shore'],
  // 8 core psychological dream symbols
  sym_059: [
    'rụng răng', 'răng lung lay', 'răng rụng', 'gãy răng', 'mất răng', 'sâu răng', 'nhổ răng', 'vỡ răng', 'răng',
    'losing teeth', 'lost tooth', 'loose tooth', 'falling teeth', 'teeth falling out', 'broken tooth', 'tooth', 'teeth',
  ],
  sym_060: [
    'bị rượt đuổi', 'rượt đuổi', 'bị đuổi', 'đuổi theo', 'đuổi bắt', 'chạy trốn', 'trốn chạy', 'chạy thoát', 'truy đuổi', 'chạy mãi',
    'being chased', 'chased', 'chasing', 'running away', 'run away', 'flee', 'fleeing', 'pursued', 'escape', 'escaped',
  ],
  sym_061: [
    'con rắn', 'loài rắn', 'rắn', 'rắn cắn', 'rắn bò', 'rắn lột xác', 'mãng xà', 'rắn hổ mang',
    'snake', 'snakes', 'serpent', 'cobra', 'viper', 'python', 'shedding skin',
  ],
  sym_062: [
    'người thân', 'người cũ', 'bạn cũ', 'người yêu cũ', 'ny cũ', 'cha mẹ', 'bố mẹ', 'mẹ', 'bố', 'ba', 'ông bà', 'gia đình', 'gặp lại', 'người đã mất', 'người thương',
    'loved one', 'loved ones', 'ex', 'former partner', 'past figure', 'mother', 'mom', 'father', 'dad', 'parents', 'grandma', 'grandpa', 'family', 'reunion', 'old friend',
  ],
  sym_063: [
    'thi cử', 'quên bài', 'đi thi', 'phòng thi', 'bài thi', 'kiểm tra', 'thi trượt', 'trễ giờ thi', 'không làm được bài', 'trường học', 'lớp học', 'học sinh',
    'exam', 'exams', 'test', 'tests', 'quiz', 'unprepared', 'forgot answers', 'classroom', 'school', 'late for exam', 'failing exam',
  ],
  sym_064: [
    'nước dâng', 'lũ lụt', 'ngập lụt', 'nước lũ', 'ngập nước', 'nước ngập', 'sóng thần', 'tràn bờ', 'vỡ đê', 'lụt',
    'flood', 'flooding', 'flooded', 'rising water', 'tsunami', 'tidal wave', 'overflow', 'submerged', 'high tide',
  ],
  sym_065: [
    'tiền bạc', 'tiền', 'mất tiền', 'mất ví', 'đánh mất', 'mất đồ', 'rơi ví', 'mất điện thoại', 'mất chìa khóa', 'ví tiền', 'tài sản',
    'money', 'cash', 'wallet', 'lost wallet', 'losing valuables', 'lost keys', 'lost phone', 'lost bag', 'stolen', 'valuables', 'coins',
  ],
  sym_066: [
    'trẻ em', 'em bé', 'đứa trẻ', 'đứa bé', 'con nít', 'trẻ nhỏ', 'bé sơ sinh', 'ẵm bé', 'bế em bé', 'tiếng khóc trẻ',
    'child', 'children', 'baby', 'infant', 'newborn', 'toddler', 'kid', 'inner child',
  ],
};

const STRESS_SYMBOL_IDS = new Set([
  'falling',
  'sym_035', // Storm
  'sym_059', // Losing Teeth
  'sym_060', // Being Chased
  'sym_063', // Exams & Unpreparedness
  'sym_064', // Rising Water / Flood
]);

const LOSS_OR_REUNION_IDS = new Set([
  'sym_062', // Loved Ones / Past Figures
  'sym_065', // Money & Losing Valuables
]);

const MINDFUL_PRACTICES: Record<MindfulPractice['id'], MindfulPractice> = {
  breath_478: {
    id: 'breath_478',
    tone: 'calming',
    durationSeconds: 120,
    durationLabel: {vi: '2 phút', en: '2 min'},
    title: {
      vi: 'Thở 4-7-8 hạ nhịp căng thẳng',
      en: '4-7-8 Calming Breath',
    },
    subtitle: {
      vi: 'Phù hợp khi giấc mơ mang dư âm gấp gáp, lo âu hoặc căng thẳng cơ thể.',
      en: 'Tailored when a dream carries urgency, tension, or waking unease.',
    },
    steps: [
      {
        vi: 'Ngồi thả lỏng lưng, đặt hai bàn chân phẳng trên sàn và hé nhẹ môi thả lỏng cơ hàm.',
        en: 'Sit supported with both feet flat on the floor and soften your jaw slightly.',
      },
      {
        vi: 'Hít vào êm bằng mũi đếm chậm 1–2–3–4.',
        en: 'Inhale quietly through your nose for a slow count of 4.',
      },
      {
        vi: 'Giữ hơi nhẹ nhàng không gồng ngực trong 7 nhịp đếm.',
        en: 'Hold gently without straining your chest for a count of 7.',
      },
      {
        vi: 'Thở ra chậm và dài bằng miệng đếm 8 nhịp. Lặp lại 4–6 vòng theo nhịp thoải mái.',
        en: 'Exhale slowly through your mouth for a count of 8. Repeat 4–6 comfortable cycles.',
      },
    ],
  },
  grounding_hand: {
    id: 'grounding_hand',
    tone: 'grounding',
    durationSeconds: 120,
    durationLabel: {vi: '2 phút', en: '2 min'},
    title: {
      vi: 'Tiếp đất & Viết buông xả dịu dàng',
      en: 'Heart-Hold Grounding & Release',
    },
    subtitle: {
      vi: 'Dành cho giấc mơ nặng lòng, gợi lại ký ức hoặc cảm giác đánh mất.',
      en: 'Designed for heavy dreams echoing memory, attachment, or loss.',
    },
    steps: [
      {
        vi: 'Đặt một bàn tay ấm lên giữa ngực, cảm nhận nhịp phập phồng tự nhiên của lồng ngực.',
        en: 'Rest one warm palm at the center of your chest and notice its gentle rise and fall.',
      },
      {
        vi: 'Thầm gọi tên 1 cảm xúc thật lúc này (vd: “đang nhớ”, “đang mệt”) mà không cố sửa ngay.',
        en: 'Silently name one honest feeling (“missing”, “tired”) without forcing it to vanish.',
      },
      {
        vi: 'Mở mắt nhìn quanh và gọi tên 3 đồ vật an toàn có thật ngay trong căn phòng hiện tại.',
        en: 'Look around softly and name 3 real, steady objects right in front of you.',
      },
      {
        vi: 'Thở ra 3 nhịp dài, nhắc nhẹ: “Hôm nay mình được phép đi chậm và chăm sóc bản thân.”',
        en: 'Take 3 long exhales and remind yourself: “I am allowed to move gently today.”',
      },
    ],
  },
  box_breath: {
    id: 'box_breath',
    tone: 'clarity',
    durationSeconds: 120,
    durationLabel: {vi: '2 phút', en: '2 min'},
    title: {
      vi: 'Thở vuông 4-4-4-4 cân bằng tâm trí',
      en: '4-4-4-4 Box Breathing Reset',
    },
    subtitle: {
      vi: 'Giúp ổn định sự tập trung và làm rõ suy nghĩ khi tâm trí ở trạng thái trung tính hoặc chuyển giao.',
      en: 'Steadies attention and mental clarity during calm, reflective, or transitional dreams.',
    },
    steps: [
      {
        vi: 'Giữ cột sống thẳng tự nhiên, đặt nhẹ hai tay lên đùi.',
        en: 'Rest your spine tall and easy, palms open or settled comfortably on your lap.',
      },
      {
        vi: 'Hít vào đều 4 giây → giữ hơi nhẹ 4 giây.',
        en: 'Inhale smoothly for 4 seconds, then pause softly for 4 seconds.',
      },
      {
        vi: 'Thở ra chậm 4 giây → nghỉ nhẹ 4 giây ở cuối hơi thở.',
        en: 'Exhale calmly for 4 seconds, then rest quietly for 4 seconds.',
      },
      {
        vi: 'Tiếp tục 6–7 vòng đều đặn, quan sát tâm trí lắng xuống giống mặt nước tĩnh.',
        en: 'Repeat 6–7 steady rounds, letting attention settle like still water.',
      },
    ],
  },
  gratitude_three: {
    id: 'gratitude_three',
    tone: 'gratitude',
    durationSeconds: 120,
    durationLabel: {vi: '2 phút', en: '2 min'},
    title: {
      vi: 'Ghi nhận 3 điều biết ơn giản dị',
      en: 'Three Quiet Gratitudes',
    },
    subtitle: {
      vi: 'Nuôi dưỡng và kéo dài nguồn năng lượng bình yên, tươi sáng sau giấc mơ đẹp.',
      en: 'Anchors and extends peaceful, restorative tone after a calm or uplifting dream.',
    },
    steps: [
      {
        vi: 'Hít sâu 2 nhịp chậm để cơ thể thưởng thức cảm giác nhẹ nhàng sau khi thức giấc.',
        en: 'Take 2 slow breaths, savoring the quiet lightness left from your sleep.',
      },
      {
        vi: 'Nhớ lại 1 điều nhỏ từ chính cơ thể hoặc nỗ lực của bạn khiến bạn biết ơn sáng nay.',
        en: 'Name one small thing about your body or steady effort that you appreciate today.',
      },
      {
        vi: 'Nghĩ về 1 không gian, mùi hương hoặc con người mang lại cảm giác ấm áp gần đây.',
        en: 'Recall one person, place, or warm scent that recently brought comfort.',
      },
      {
        vi: 'Chọn 1 ý định giản dị cho hôm nay (vd: uống trà chậm, nhắn lời hỏi thăm) và mỉm cười nhẹ.',
        en: 'Pick one gentle intention for today — like sipping tea slowly — with a soft smile.',
      },
    ],
  },
};

function selectMindfulPractice(
  mood: 1 | 2 | 3 | 4 | 5,
  matchedIds: string[]
): MindfulPractice {
  const hasStress = matchedIds.some((id) => STRESS_SYMBOL_IDS.has(id));
  const hasLossOrReunion = matchedIds.some((id) => LOSS_OR_REUNION_IDS.has(id));

  if (mood <= 1 && hasLossOrReunion) {
    return MINDFUL_PRACTICES.grounding_hand;
  }
  if (mood <= 2 || hasStress) {
    return MINDFUL_PRACTICES.breath_478;
  }
  if (mood >= 4 && !hasLossOrReunion) {
    return MINDFUL_PRACTICES.gratitude_three;
  }
  if (mood === 3 && hasLossOrReunion) {
    return MINDFUL_PRACTICES.grounding_hand;
  }
  return MINDFUL_PRACTICES.box_breath;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasWholePhrase(haystack: string, phrase: string): boolean {
  const escaped = escapeRegExp(phrase.toLowerCase().trim());
  if (!escaped) return false;
  const regex = new RegExp(`(?:^|[^\\p{L}\\p{N}])${escaped}(?:$|[^\\p{L}\\p{N}])`, 'iu');
  return regex.test(haystack);
}

/**
 * Scan dream title & content across all 58 symbols in DREAM_SYMBOLS.
 * Returns matched symbol IDs in order of first appearance.
 */
export function detectSymbolsFromText(title: string, content: string): string[] {
  const combined = `${title} ${content}`.toLowerCase();
  if (!combined.trim()) return [];

  const matched: Array<{id: string; pos: number}> = [];

  for (const sym of DREAM_SYMBOLS) {
    const candidates = new Set<string>();

    const triggers = SYMBOL_TRIGGERS[sym.id] ?? [];
    for (const t of triggers) candidates.add(t.toLowerCase());

    for (const lang of ['vi', 'en'] as const) {
      for (const part of sym.name[lang].split('/')) {
        const clean = part.trim().toLowerCase();
        if (clean.length >= 2) candidates.add(clean);
      }
    }

    let firstHit = -1;
    for (const phrase of candidates) {
      if (hasWholePhrase(combined, phrase)) {
        const pos = combined.indexOf(phrase);
        if (firstHit === -1 || (pos !== -1 && pos < firstHit)) {
          firstHit = pos;
        }
      }
    }

    if (firstHit !== -1) {
      matched.push({id: sym.id, pos: firstHit});
    }
  }

  return matched.sort((a, b) => a.pos - b.pos).map((m) => m.id);
}

const MOOD_REFLECTIONS: Record<1 | 2 | 3 | 4 | 5, BilingualText> = {
  1: {
    vi: 'Cảm giác nặng nề khi thức giấc cho thấy tâm trí bạn vừa làm việc khá vất vả trong lúc nghỉ ngơi. Hãy cho phép cơ thể được chậm lại, uống một ngụm nước ấm và thả lỏng vai trong vài nhịp thở sâu.',
    en: 'Waking with a heavy feeling suggests your mind has been carrying real weight overnight. Allow yourself a slower opening to the day, a glass of warm water, and three unhurried breaths.',
  },
  2: {
    vi: 'Một chút bất an dư âm là tín hiệu tự nhiên của hệ thần kinh khi đang xử lý những điều chưa rõ ràng. Bạn không cần giải quyết mọi việc ngay lập tức; chỉ cần gọi tên cảm xúc đó một cách nhẹ nhàng là đủ.',
    en: 'Lingering unease is a natural nervous-system cue while your mind sorts through uncertainty. You do not need immediate answers — simply naming the feeling kindly helps it soften.',
  },
  3: {
    vi: 'Tâm thế bình lặng khi thức giấc là khoảng đệm rất quý để bạn quan sát giấc mơ mà không bị cuốn đi. Hãy giữ sự trung tính dịu dàng ấy như một điểm tựa suốt ngày hôm nay.',
    en: 'Waking in calm neutrality gives you steady ground to observe your dream without urgency. Carry that quiet composure as an anchor through today.',
  },
  4: {
    vi: 'Cảm giác nhẹ nhàng là dấu hiệu tâm trí đang tự sắp xếp và tái tạo năng lượng khá hài hòa. Bạn có thể tận dụng sự thư thái này để nuôi dưỡng một thói quen nhỏ mình yêu thích.',
    en: 'A peaceful waking tone reflects healthy emotional restoration and gentle alignment. Let that ease support one simple habit that nourishes you today.',
  },
  5: {
    vi: 'Nguồn năng lượng rạng rỡ buổi sớm giống như một khoảng trời sáng sau giấc ngủ sâu. Hãy trân trọng cảm giác tươi mới ấy và chia sẻ sự dịu dàng với chính mình cũng như người xung quanh.',
    en: 'A radiant morning feeling mirrors clear sky after restorative rest. Savor that vitality and let it move gently into your day.',
  },
};

const PHASE_RHYTHM_NOTES: Record<number, BilingualText> = {
  0: {
    vi: 'Đặt trong nhịp Trăng Non (khởi đầu chu kỳ), đây là thời điểm lý tưởng để buông kỳ vọng cũ và gieo một ý định nhỏ giản dị.',
    en: 'Set beneath the New Moon, this phase favors softening old expectations and planting one small, realistic intention.',
  },
  1: {
    vi: 'Trong pha Trăng Lưỡi Liềm Đầu Tháng, mọi tín hiệu còn khá tinh tế — hãy ghi nhận những điều vừa hé mở mà chưa cần vội kết luận.',
    en: 'During the Waxing Crescent, impressions remain delicate — honor emerging clarity without rushing to conclude.',
  },
  2: {
    vi: 'Dưới ánh Thượng Huyền cân bằng giữa sáng và tối, bạn có thể nhìn nhận song song cả điều đang mong muốn lẫn trở ngại cần kiên nhẫn.',
    en: 'At the balanced First Quarter, hold both aspiration and friction side by side with patient curiosity.',
  },
  3: {
    vi: 'Nhịp Trăng Khuyết Đầu Tháng khuyến khích sự tinh chỉnh nhẹ nhàng — giữ lại điều quan trọng và giản lược bớt những lo nghĩ phụ.',
    en: 'The Waxing Gibbous invites gentle refinement — keep what genuinely matters and let minor noise settle.',
  },
  4: {
    vi: 'Trong độ sáng Trăng Tròn (Rằm), cảm xúc và ký ức dễ hiện lên rõ nét hơn thường lệ; hãy ưu tiên sự nghỉ ngơi và tự trắc ẩn.',
    en: 'Beneath the Full Moon’s brightness, feelings and imagery often surface vividly — lean into rest and self-compassion.',
  },
  5: {
    vi: 'Pha Trăng Khuyết Cuối Tháng mang nhịp điệu chiêm nghiệm, phù hợp để chắt lọc bài học dịu dàng và biết ơn quãng đường đã đi.',
    en: 'The Waning Gibbous favors reflective digestion — notice what you have learned and offer quiet gratitude.',
  },
  6: {
    vi: 'Dưới nhịp Hạ Huyền, việc buông bớt những áp lực lặp lại sẽ giúp hệ thần kinh của bạn có thêm không gian thở.',
    en: 'At the Last Quarter, gently releasing recurring pressure restores real breathing room for your mind.',
  },
  7: {
    vi: 'Cuối chu kỳ Trăng Lưỡi Liềm, nhịp sinh học tự nhiên thiên về sự tĩnh tại; hãy chăm sóc giấc ngủ và những khoảng lặng sâu.',
    en: 'In the Waning Crescent, natural rhythm turns quiet — favor deep rest, soft lighting, and unhurried evenings.',
  },
};

export interface AnalyzeDreamInput {
  title: string;
  content: string;
  mood: 1 | 2 | 3 | 4 | 5;
  manualSymbolIds: string[];
  moonPhaseIndex: number;
  moonPhaseName: BilingualText;
  solarTerm: BilingualText;
}

/**
 * Run full offline deep multi-aspect analysis returning merged symbols + Parts A/B/C.
 */
export function analyzeDream(input: AnalyzeDreamInput): SymbolicSynthesis {
  const autoMatchedIds = detectSymbolsFromText(input.title, input.content);
  const mergedIds = Array.from(new Set([...input.manualSymbolIds, ...autoMatchedIds]));
  const matchedSymbols: DreamSymbol[] = mergedIds
    .map((id) => DREAM_SYMBOLS.find((s) => s.id === id))
    .filter((s): s is DreamSymbol => Boolean(s));

  const moodNote = MOOD_REFLECTIONS[input.mood];
  const phaseNote = PHASE_RHYTHM_NOTES[((input.moonPhaseIndex % 8) + 8) % 8];

  let summaryNote: BilingualText;
  if (matchedSymbols.length >= 2) {
    const namesVi = matchedSymbols.map((s) => s.name.vi).join(', ');
    const namesEn = matchedSymbols.map((s) => s.name.en).join(', ');
    summaryNote = {
      vi: `Giấc mơ của bạn kết nối ${matchedSymbols.length} hình tượng (${namesVi}), tạo nên một bức tranh tâm lý đa tầng. ${moodNote.vi} ${phaseNote.vi} Giữa tiết ${input.solarTerm.vi}, hãy xem sự xuất hiện đồng thời của các biểu tượng này như lời mời lắng nghe nhịp chuyển động cảm xúc bên trong.`,
      en: `Your dream weaves together ${matchedSymbols.length} motifs (${namesEn}), reflecting layered inner processing. ${moodNote.en} ${phaseNote.en} Within the ${input.solarTerm.en} solar term, treat this pairing as a gentle invitation to notice how your emotional landscape is shifting.`,
    };
  } else if (matchedSymbols.length === 1) {
    const sym = matchedSymbols[0];
    summaryNote = {
      vi: `Hình tượng trung tâm là “${sym.name.vi}”. ${moodNote.vi} ${phaseNote.vi} Gắn cùng nhịp tiết ${input.solarTerm.vi}, đây là khoảnh khắc thuận lợi để chiêm nghiệm sâu bốn khía cạnh xoay quanh chủ đề này bằng thái độ điềm tĩnh và không phán xét.`,
      en: `The central motif here is “${sym.name.en}”. ${moodNote.en} ${phaseNote.en} Paired with the ${input.solarTerm.en} solar term, this is a calm moment to explore all four psychological facets of this theme without judgment.`,
    };
  } else {
    summaryNote = {
      vi: `Nội dung chưa trùng khớp trực tiếp với từ khóa có sẵn trong 58 biểu tượng — điều này hoàn toàn tự nhiên vì mỗi giấc mơ đều mang dấu ấn cá nhân riêng. ${moodNote.vi} ${phaseNote.vi} Trong tiết ${input.solarTerm.vi}, bạn vẫn có thể lưu lại câu chuyện và tự chiêm nghiệm cùng bài tập tĩnh tâm gợi ý bên dưới.`,
      en: `No direct keyword matched our 58-symbol dictionary yet — completely natural since every dream carries personal texture. ${moodNote.en} ${phaseNote.en} During ${input.solarTerm.en}, you can still save your story and unwind with the suggested gentle practice below.`,
    };
  }

  const reflectionQuestions: BilingualText[] =
    matchedSymbols.length > 0
      ? matchedSymbols.slice(0, 4).map((s) => s.prompt)
      : [
          {
            vi: 'Chi tiết nhỏ nào trong giấc mơ đọng lại lâu nhất khi bạn vừa mở mắt?',
            en: 'Which small detail stayed with you longest right after waking?',
          },
          {
            vi: 'Nếu đặt tên cho bầu không khí cảm xúc của giấc mơ bằng một từ giản dị, bạn sẽ chọn từ nào?',
            en: 'If you described the dream’s emotional atmosphere in one simple word, which would fit best?',
          },
          {
            vi: 'Một thói quen chăm sóc nhẹ nhàng nào sẽ giúp bạn cân bằng năng lượng trong nhịp hôm nay?',
            en: 'What simple act of care would help balance your energy through today’s rhythm?',
          },
        ];

  return {
    detectedSymbolIds: mergedIds,
    autoMatchedIds,
    summaryNote,
    reflectionQuestions,
    mindfulPractice: selectMindfulPractice(input.mood, mergedIds),
    disclaimer: REFLECTION_DISCLAIMER,
  };
}

/**
 * Retrieve saved synthesis or compute full deep report (including Parts A/B/C) for legacy entries.
 */
export function getOrComputeSynthesis(entry: DreamEntry): SymbolicSynthesis {
  if (
    entry.synthesis &&
    entry.synthesis.summaryNote &&
    entry.synthesis.disclaimer &&
    entry.synthesis.mindfulPractice
  ) {
    return entry.synthesis;
  }
  return analyzeDream({
    title: entry.title,
    content: entry.content,
    mood: entry.mood,
    manualSymbolIds: entry.synthesis?.detectedSymbolIds ?? entry.symbolIds,
    moonPhaseIndex: entry.lunarSnapshot.moonPhaseIndex,
    moonPhaseName: entry.lunarSnapshot.moonPhaseName,
    solarTerm: entry.lunarSnapshot.solarTerm,
  });
}

/**
 * Generate a concise suggested dream title based on top detected symbols or date.
 */
export function suggestDreamTitle(
  detectedSymbolIds: string[],
  solarIso: string,
  lang: Lang
): string {
  const parts = solarIso.split('-');
  const shortDate = parts.length === 3 ? `${Number(parts[2])}/${Number(parts[1])}` : solarIso;

  const symbols = detectedSymbolIds
    .slice(0, 2)
    .map((id) => DREAM_SYMBOLS.find((s) => s.id === id))
    .filter((s): s is DreamSymbol => Boolean(s));

  if (symbols.length === 0) {
    return lang === 'vi' ? `Giấc mơ đêm ${shortDate}` : `Dream · ${shortDate}`;
  }

  const label = (sym: DreamSymbol) => sym.name[lang].split('/')[0].trim();
  if (symbols.length === 1) {
    return lang === 'vi' ? `Giấc mơ về ${label(symbols[0])}` : `Dream of ${label(symbols[0])}`;
  }
  return lang === 'vi'
    ? `Giấc mơ ${label(symbols[0])} & ${label(symbols[1])}`
    : `${label(symbols[0])} & ${label(symbols[1])}`;
}
