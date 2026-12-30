import {DREAM_SYMBOLS} from '../data/symbols';
import type {
  BilingualText,
  DreamEntry,
  DreamSymbol,
  HolisticConclusion,
  Lang,
  MindfulPractice,
  ModifierAnalysis,
  ModifierTone,
  SymbolicInteraction,
  SymbolicSynthesis,
} from '../types';

/**
 * 100% Offline Jungian & Gestalt Deep Dream Reflection Engine.
 * Includes Context & Modifier Analysis, Symbolic Interaction Synthesis,
 * and sharp 3-question Gestalt Dialogue.
 * Zero superstition, zero omens, zero fortune-telling, zero lucky numbers.
 */

export const REFLECTION_DISCLAIMER: BilingualText = {
  vi: 'Lưu ý: Nội dung luận giải dựa trên tâm lý học chiều sâu (Carl Jung), trị liệu Gestalt, khoa học hành vi và chánh niệm hiện đại nhằm hỗ trợ tự chiêm nghiệm cá nhân — không thay thế chẩn đoán hay trị liệu y khoa, tâm lý chuyên nghiệp và không mang tính bói toán hay dự đoán tương lai.',
  en: 'Disclaimer: Reflections draw from Carl Jung’s depth psychology, Gestalt therapy, behavioral science, and modern mindfulness strictly for personal self-inquiry. They are not fortune-telling or predictive omens and do not replace professional medical or psychological care.',
};

/**
 * High-precision trigger phrases for all 233 dream symbols.
 */
const SYMBOL_TRIGGERS: Record<string, string[]> = {
  water: ['nước', 'biển', 'đại dương', 'sóng', 'bơi', 'hồ nước', 'nước đục', 'water', 'sea', 'ocean', 'wave', 'waves', 'swim', 'swimming'],
  flying: ['bay', 'bay lượn', 'bay cao', 'lơ lửng', 'cất cánh', 'flying', 'fly', 'flew', 'soar', 'soaring', 'float', 'floating', 'hover'],
  'old-house': ['ngôi nhà cũ', 'nhà cũ', 'căn nhà cũ', 'nhà xưa', 'ngôi nhà', 'căn nhà', 'nhà', 'căn phòng', 'old house', 'childhood home', 'old home', 'house', 'home', 'attic', 'basement'],
  forest: ['rừng', 'khu rừng', 'rừng cây', 'cánh rừng', 'lạc trong rừng', 'forest', 'woods', 'woodland', 'jungle', 'trees'],
  moonlight: ['ánh trăng', 'mặt trăng', 'trăng', 'dưới trăng', 'trăng sáng', 'moonlight', 'moon', 'moonbeam', 'lunar'],
  path: ['con đường', 'lối đi', 'ngã rẽ', 'đường mòn', 'đại lộ', 'road', 'path', 'pathway', 'trail', 'crossroads'],
  falling: ['rơi', 'rơi tự do', 'ngã', 'trượt chân', 'hụt hẫng', 'tụt xuống', 'falling', 'fall', 'fell', 'drop', 'dropping', 'plummet'],
  fire: ['lửa', 'ngọn lửa', 'cháy lớn', 'đám cháy', 'cháy', 'đống lửa', 'bếp lửa', 'tro tàn', 'fire', 'flame', 'flames', 'burning', 'blazing', 'bonfire', 'blaze'],
  doorway: ['cánh cửa', 'cửa ra vào', 'ngưỡng cửa', 'cổng', 'cửa đóng', 'cửa mở', 'mở cửa', 'doorway', 'door', 'doors', 'gate', 'threshold'],
  'starry-sky': ['bầu trời sao', 'ngôi sao', 'dải ngân hà', 'đầy sao', 'bầu trời đêm', 'vũ trụ', 'starry sky', 'stars', 'star', 'cosmos', 'milky way', 'constellation'],
  rain: ['mưa', 'cơn mưa', 'mưa lớn', 'mưa rào', 'mưa phùn', 'giọt mưa', 'ướt mưa', 'rain', 'raining', 'rainstorm', 'shower', 'drizzle', 'downpour'],
  'ancient-tree': ['cây cổ thụ', 'cây lớn', 'gốc cây', 'tán cây', 'rễ cây', 'ancient tree', 'old tree', 'oak', 'banyan', 'roots'],
  river: ['dòng sông', 'con sông', 'bờ sông', 'bơi xuôi', 'suối', 'dòng nước', 'river', 'stream', 'creek', 'brook', 'current', 'downstream'],
  mountain: ['ngọn núi', 'núi', 'đỉnh núi', 'leo núi', 'sườn núi', 'dốc núi', 'mountain', 'mountains', 'peak', 'summit', 'cliff', 'ridge'],
  mirror: ['chiếc gương', 'gương', 'soi gương', 'phản chiếu', 'vỡ gương', 'mirror', 'reflection', 'looking glass'],
  darkness: ['bóng tối', 'tối tăm', 'đêm tối', 'bóng râm', 'hầm tối', 'màn đêm', 'darkness', 'dark', 'shadow', 'shadows', 'pitch black'],
  light: ['ánh sáng', 'tia nắng', 'tia sáng', 'bừng sáng', 'sáng rực', 'light', 'sunbeam', 'sunlight', 'beam of light', 'glow'],
  key: ['chìa khóa', 'ổ khóa', 'mở khóa', 'khóa cửa', 'mất chìa khóa', 'key', 'keys', 'unlock', 'padlock'],
  staircase: ['cầu thang', 'bậc thang', 'leo thang', 'đi lên tầng', 'staircase', 'stairs', 'stairway', 'steps'],
  garden: ['khu vườn', 'vườn', 'mảnh vườn', 'sân vườn', 'vườn hoa', 'garden', 'courtyard', 'orchard', 'greenhouse'],
  bell: ['tiếng chuông', 'chuông', 'ngân vang', 'chuông chùa', 'chuông gió', 'bell', 'bells', 'chime', 'chimes', 'ringing'],
  birds: ['cánh chim', 'con chim', 'đàn chim', 'chim', 'tiếng chim', 'chim hót', 'lồng chim', 'bird', 'birds', 'wings', 'wing', 'sparrow', 'dove'],
  flower: ['hoa nở', 'bông hoa', 'nở hoa', 'hoa', 'nụ hoa', 'cánh hoa', 'đóa hoa', 'hoa héo', 'flower', 'flowers', 'bloom', 'blooming', 'blossom', 'petals'],
  clock: ['đồng hồ', 'kim đồng hồ', 'thời gian', 'trễ giờ', 'muộn giờ', 'muộn', 'clock', 'watch', 'hourglass', 'timepiece', 'late'],
  mist: ['làn sương', 'sương mù', 'sương sớm', 'màn sương', 'sương', 'mờ ảo', 'mist', 'fog', 'foggy', 'haze', 'hazy', 'misty'],
  sym_034: ['cây cầu', 'cầu', 'qua cầu', 'bắc qua', 'sập cầu', 'bridge', 'bridges', 'crossing', 'overpass'],
  sym_035: ['cơn bão', 'bão', 'bão tố', 'giông bão', 'sấm', 'sấm sét', 'storm', 'thunder', 'lightning', 'tempest', 'hurricane', 'gale'],
  sym_036: ['đôi giày', 'giày', 'dép', 'lạc giày', 'chân trần', 'shoes', 'shoe', 'boots', 'sneakers', 'barefoot', 'footwear'],
  sym_037: ['thư viện', 'hiệu sách', 'kệ sách', 'sách', 'đọc sách', 'library', 'books', 'book', 'bookshelf', 'bookstore'],
  sym_038: ['đám mây', 'mây', 'mây trắng', 'mây đen', 'trên mây', 'bầu trời mây', 'clouds', 'cloud', 'cloudy', 'overcast'],
  sym_039: ['con thuyền', 'thuyền', 'chèo thuyền', 'lật thuyền', 'tàu thủy', 'ca nô', 'boat', 'boats', 'canoe', 'sailboat', 'vessel', 'rowing', 'capsize'],
  sym_040: ['hành lang', 'lối hành lang', 'dãy phòng', 'corridor', 'hallway', 'hall', 'passage', 'passageway'],
  sym_041: ['bức thư', 'lá thư', 'thư tay', 'phong bì', 'lời nhắn', 'tin nhắn', 'letter', 'letters', 'envelope', 'note', 'postcard'],
  sym_042: ['chuyến tàu', 'tàu hỏa', 'xe lửa', 'nhà ga', 'đường ray', 'toa tàu', 'lỡ tàu', 'train', 'trains', 'railway', 'railroad', 'station', 'subway'],
  sym_043: ['bình minh', 'rạng đông', 'mặt trời mọc', 'hừng đông', 'bầu trời sáng', 'dawn', 'sunrise', 'daybreak', 'first light'],
  sym_044: ['mùa tuyết', 'tuyết rơi', 'tuyết', 'bông tuyết', 'trời tuyết', 'đóng băng', 'snow', 'snowing', 'snowfall', 'snowflake', 'winter snow'],
  sym_045: ['mặt nạ', 'chiếc mặt nạ', 'đeo mặt nạ', 'tháo mặt nạ', 'mask', 'masks', 'disguise', 'persona'],
  sym_046: ['đàn cá', 'con cá', 'cá bơi', 'hồ cá', 'cá vàng', 'cá', 'fish', 'fishes', 'koi', 'aquarium', 'school of fish'],
  sym_047: ['la bàn', 'chiếc la bàn', 'phương hướng', 'tìm hướng', 'compass', 'north', 'directions'],
  sym_048: ['hòn đảo', 'đảo', 'đảo hoang', 'ốc đảo', 'giữa biển', 'island', 'islands', 'isle', 'shoreline'],
  sym_049: ['cửa sổ', 'cánh cửa sổ', 'khung cửa sổ', 'bên cửa sổ', 'mở cửa sổ', 'window', 'windows', 'windowsill', 'curtain'],
  sym_050: ['tiếng hát', 'ca hát', 'hát', 'âm nhạc', 'bài hát', 'giai điệu', 'đàn piano', 'mất tiếng', 'singing', 'song', 'music', 'melody', 'humming', 'piano', 'guitar'],
  sym_051: ['chiếc ô', 'cái ô', 'cây dù', 'che dù', 'che ô', 'umbrella', 'parasol'],
  sym_052: ['đồi cỏ', 'bãi cỏ', 'đồng cỏ', 'thảm cỏ', 'ngọn đồi', 'meadow', 'hill', 'hills', 'grass', 'grassland', 'field'],
  sym_053: ['dấu chân', 'vết chân', 'bước chân', 'footprints', 'footprint', 'footsteps', 'tracks'],
  sym_054: ['ngọn đèn', 'đèn lồng', 'đèn dầu', 'cây đèn', 'chiếc đèn', 'nến', 'ngọn nến', 'tắt đèn', 'lantern', 'lamp', 'candle', 'candlelight'],
  sym_055: ['cánh bướm', 'con bướm', 'đàn bướm', 'bướm', 'kén', 'butterfly', 'butterflies', 'chrysalis', 'moth'],
  sym_056: ['tiếng gió', 'cơn gió', 'gió thổi', 'gió lạnh', 'gió mát', 'làn gió', 'wind', 'breeze', 'windy', 'gust'],
  sym_057: ['ba lô', 'chiếc ba lô', 'hành lý', 'túi xách', 'vali', 'backpack', 'bag', 'luggage', 'suitcase', 'rucksack'],
  sym_058: ['bãi cát', 'bờ cát', 'cát trắng', 'bãi biển', 'cát lún', 'cát', 'beach', 'sand', 'sandy', 'dunes', 'shore', 'quicksand'],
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
    'nước dâng', 'lũ lụt', 'ngập lụt', 'nước lũ', 'ngập nước', 'nước ngập', 'ngập', 'sóng thần', 'tràn bờ', 'vỡ đê', 'lụt',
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
  sym_067: [
    'khóc lóc', 'khóc', 'nước mắt', 'bật khóc', 'khóc nức nở', 'òa khóc', 'rơi lệ', 'khóc thầm', 'rưng rưng', 'nghẹn ngào',
    'crying', 'cry', 'cried', 'tears', 'weeping', 'sobbing', 'sob', 'shedding tears', 'burst into tears',
  ],
  sym_068: [
    'cười lớn', 'cười đùa', 'cười vang', 'vui vẻ', 'niềm vui', 'phá lên cười', 'mỉm cười', 'tiếng cười', 'cười sảng khoái', 'hạnh phúc',
    'laughing', 'laughter', 'laugh', 'laughed', 'joy', 'joyful', 'giggling', 'delighted', 'smiling',
  ],
  sym_069: [
    'la hét không ra tiếng', 'hét không ra tiếng', 'không ra tiếng', 'mất tiếng', 'la hét', 'hét không được', 'kêu cứu không ra tiếng', 'nghẹn giọng', 'ú ớ', 'không nói được',
    'screaming without sound', 'muted scream', 'cannot scream', 'voiceless', 'no voice', 'trying to scream', 'unable to scream', 'lost voice',
  ],
  sym_070: [
    'đám cưới', 'kết hôn', 'lễ cưới', 'hôn lễ', 'cô dâu', 'chú rể', 'lấy chồng', 'lấy vợ', 'nhẫn cưới', 'váy cưới',
    'wedding', 'marriage', 'getting married', 'marry', 'bride', 'groom', 'wedding ring', 'wedding dress', 'ceremony',
  ],
  sym_071: [
    'mang thai', 'có bầu', 'bầu bí', 'có thai', 'sinh nở', 'sinh con', 'đẻ con', 'chuyển dạ', 'thai nhi', 'cái thai',
    'pregnancy', 'pregnant', 'giving birth', 'give birth', 'childbirth', 'in labor', 'expecting a baby', 'baby bump',
  ],
  sym_072: [
    'chia tay', 'ly biệt', 'ly hôn', 'bị chia tay', 'kết thúc mối quan hệ', 'đoạn tuyệt', 'tiễn biệt', 'tạm biệt', 'rời xa',
    'breakup', 'break up', 'broke up', 'separation', 'divorce', 'parting ways', 'farewell', 'ending relationship',
  ],
  sym_073: [
    'đám đông', 'nơi công cộng', 'chỗ đông người', 'chen lấn', 'phố đông', 'chợ búa', 'trung tâm thương mại', 'quảng trường', 'người đông',
    'crowd', 'crowds', 'crowded', 'public place', 'busy street', 'surrounded by people', 'plaza', 'marketplace',
  ],
  sym_074: [
    'khỏa thân', 'trần truồng', 'không mặc quần áo', 'quên mặc đồ', 'thiếu vải', 'lộ hàng', 'hở hang', 'lộ khuyết điểm', 'xấu hổ trước đám đông',
    'naked in public', 'naked', 'nude', 'no clothes', 'undressed', 'without clothes', 'exposed in public', 'unclothed',
  ],
  sym_075: [
    'cắt tóc', 'tóc rụng', 'rụng tóc', 'cạo đầu', 'hói đầu', 'cắt phăng tóc', 'mất tóc', 'tóc bạc', 'đổi kiểu tóc',
    'cutting hair', 'cut my hair', 'cutting my hair', 'haircut', 'hair loss', 'falling hair', 'hair was falling', 'hair falling', 'losing hair', 'losing my hair', 'hair falling out', 'shaving head', 'bald',
  ],
  sym_076: [
    'bàn tay bị thương', 'tay bị thương', 'đứt tay', 'gãy tay', 'đau tay', 'bỏng tay', 'mất tay', 'đôi tay', 'bàn tay', 'run tay', 'vết thương ở tay',
    'injured hand', 'broken hand', 'cut hand', 'hurt hand', 'bleeding hand', 'losing hand', 'shaking hands', 'hands',
  ],
  sym_077: [
    'mất thị lực', 'mù lòa', 'không nhìn thấy', 'mắt mờ', 'đau mắt', 'mù mắt', 'đôi mắt', 'mù', 'mù loà', 'nhắm mắt',
    'blindness', 'blind', 'blurred vision', 'cannot see', 'losing sight', 'eye injury', 'eyes',
  ],
  sym_078: [
    'bị trói', 'trói buộc', 'tê liệt', 'không cử động được', 'bóng đè', 'cứng đờ', 'bất động', 'bị giam giữ', 'không nhúc nhích được',
    'tied up', 'bound', 'paralyzed', 'sleep paralysis', 'cannot move', 'immobilized', 'unable to move', 'restrained',
  ],
  sym_079: [
    'đánh nhau', 'xung đột', 'cãi nhau', 'ẩu đả', 'xô xát', 'tranh cãi', 'đánh đấm', 'gây gổ', 'đấu tranh', 'đối đầu',
    'fighting', 'fight', 'conflict', 'argument', 'arguing', 'brawl', 'confrontation', 'clash', 'punch',
  ],
  sym_080: [
    'ôm ấp', 'được ôm', 'ôm chặt', 'vòng tay', 'che chở', 'vỗ về', 'an ủi', 'dựa vào vai', 'được bảo vệ', 'ôm',
    'hugging', 'hug', 'embrace', 'embraced', 'being hugged', 'held', 'comforted', 'sheltered', 'warm arms',
  ],
  sym_081: [
    'người lạ mặt', 'người lạ', 'bóng người', 'bóng đen', 'kẻ lạ mặt', 'không rõ mặt', 'người vô diện', 'nhân vật lạ',
    'stranger', 'strangers', 'shadow figure', 'dark figure', 'faceless person', 'unknown person', 'silhouette',
  ],
  sym_082: [
    'thầy cô', 'giáo viên', 'cô giáo', 'thầy giáo', 'người hướng dẫn', 'sư phụ', 'cố vấn', 'giảng viên', 'mentor',
    'teacher', 'teachers', 'mentor', 'coach', 'professor', 'instructor', 'tutor', 'wise guide',
  ],
  sym_083: [
    'sếp', 'cấp trên', 'giám đốc', 'quản lý', 'lãnh đạo', 'người có quyền lực', 'ông chủ', 'bà chủ', 'bị sếp mắng',
    'boss', 'manager', 'authority figure', 'supervisor', 'director', 'ceo', 'employer', 'leader',
  ],
  sym_084: [
    'bạn cũ', 'bạn thời thơ ấu', 'bạn hồi nhỏ', 'bạn cấp 1', 'bạn cấp 2', 'bạn cấp 3', 'bạn đại học', 'gặp lại bạn cũ', 'tri kỷ cũ',
    'old friend', 'childhood friend', 'former friend', 'school friend', 'classmate', 'best friend from past', 'childhood peer',
  ],
  sym_085: [
    'người thân đã khuất', 'người đã khuất', 'người đã mất', 'ông bà đã mất', 'cha mẹ đã mất', 'bố đã mất', 'mẹ đã mất', 'người quá cố', 'hương linh',
    'deceased loved one', 'passed away', 'late grandmother', 'late grandfather', 'late parent', 'lost loved one', 'departed', 'dead relative',
  ],
  sym_086: [
    'bị lạc giữa thành phố', 'thành phố lạ', 'khu phố lạ', 'đi lạc', 'lạc đường', 'bị lạc', 'lạc lối', 'lạc giữa phố', 'mê cung đường phố',
    'lost in a city', 'getting lost', 'unfamiliar city', 'wandering lost', 'lost direction', 'city maze', 'lost in town',
  ],
  sym_087: [
    'quên đường về nhà', 'không tìm thấy đường về nhà', 'lạc đường về nhà', 'không nhớ nhà ở đâu', 'tìm nhà mãi không thấy', 'mất đường về',
    'forgetting the way home', 'forgot the way home', 'forgot way home', 'cannot find home', 'lost way home', 'searching for home', 'way back home', 'no way home',
  ],
  sym_088: [
    'bị bỏ rơi', 'cô đơn', 'bị bỏ lại', 'một mình', 'bị lãng quên', 'mọi người bỏ đi', 'lủi thủi', 'trơ trọi', 'lẻ loi', 'cô độc',
    'left behind', 'abandoned', 'abandonment', 'loneliness', 'lonely', 'forgotten', 'left out', 'isolated', 'deserted',
  ],
  sym_089: [
    'cứu người', 'được giải cứu', 'giải cứu', 'được cứu', 'cứu sống', 'thoát nạn', 'giúp người gặp nạn', 'kéo lên khỏi nguy hiểm',
    'rescuing someone', 'being saved', 'rescue', 'rescued', 'saved', 'saving a life', 'pulled to safety',
  ],
  sym_090: [
    'nói chuyện trước đám đông', 'diễn thuyết', 'thuyết trình', 'phát biểu', 'lên sân khấu', 'cầm micro', 'đứng trước lớp', 'quên lời khi phát biểu', 'nói lắp',
    'public speaking', 'speech', 'presentation', 'on stage', 'microphone', 'addressing crowd', 'stage fright', 'forgetting lines',
  ],
  sym_091: [
    'ăn uống', 'bữa tiệc', 'tiệc tùng', 'ăn ngon', 'bàn tiệc', 'ăn cơm cùng nhau', 'cỗ bàn', 'no nê', 'đói khát', 'ăn một mình',
    'eating', 'feast', 'feasting', 'banquet', 'party', 'meal', 'dinner table', 'sharing food', 'dining',
  ],
  sym_092: [
    'con chó', 'chó đuổi', 'chó quấn quýt', 'chó sủa', 'chó cắn', 'cún con', 'chú chó', 'chó trung thành', 'đàn chó', 'chó',
    'dog', 'dogs', 'puppy', 'barking dog', 'chased by dog', 'dog bite', 'loyal dog', 'barking',
  ],
  sym_093: [
    'con mèo', 'mèo con', 'mèo đen', 'mèo trắng', 'mèo kêu', 'mèo cào', 'đàn mèo', 'mèo',
    'cat', 'cats', 'kitten', 'black cat', 'white cat', 'purring cat', 'cat scratch',
  ],
  sym_094: [
    'con hổ', 'cọp', 'sư tử', 'thú dữ', 'dã thú', 'hổ đuổi', 'hổ gầm', 'mãnh thú', 'thú rừng', 'hổ', 'báo dữ', 'gấu dữ',
    'tiger', 'lion', 'wild beast', 'wild animal', 'panther', 'bear', 'predator', 'roaring tiger',
  ],
  sym_095: [
    'con voi', 'đàn voi', 'voi trắng', 'ngà voi', 'cưỡi voi', 'voi to lớn', 'voi',
    'elephant', 'elephants', 'herd of elephants', 'white elephant', 'ivory',
  ],
  sym_096: [
    'con ngựa', 'cưỡi ngựa', 'ngựa chạy', 'ngựa trắng', 'ngựa đen', 'đàn ngựa', 'phi nước đại', 'ngựa hoang', 'ngựa',
    'horse', 'horses', 'riding a horse', 'galloping', 'white horse', 'black horse', 'wild horse',
  ],
  sym_097: [
    'con trâu', 'con bò', 'đàn trâu', 'đàn bò', 'trâu cày', 'bò húc', 'trâu vàng', 'trâu', 'bò',
    'buffalo', 'water buffalo', 'ox', 'cow', 'bull', 'herd of cattle', 'plowing',
  ],
  sym_098: [
    'con nhện', 'mạng nhện', 'tơ nhện', 'giăng tơ', 'nhện bò', 'dính mạng nhện', 'nhện lớn', 'nhện',
    'spider', 'spiders', 'spiderweb', 'cobweb', 'web', 'tangled in web', 'weaving web',
  ],
  sym_099: [
    'con kiến', 'đàn kiến', 'con ong', 'đàn ong', 'tổ ong', 'ong đốt', 'bầy kiến', 'kiến', 'ong',
    'ant', 'ants', 'bee', 'bees', 'beehive', 'swarm', 'honeybee', 'bee sting',
  ],
  sym_100: [
    'con chuột', 'chuột cống', 'chuột nhắt', 'đàn chuột', 'chuột cắn', 'chuột chạy', 'bẫy chuột', 'chuột',
    'mouse', 'mice', 'rat', 'rats', 'rodent', 'mouse bite', 'rats running',
  ],
  sym_101: [
    'con rùa', 'rùa biển', 'ba ba', 'mai rùa', 'rùa bò', 'rùa lớn', 'rùa',
    'turtle', 'tortoise', 'sea turtle', 'turtle shell',
  ],
  sym_102: [
    'con rồng', 'phượng hoàng', 'chim phượng', 'rồng bay', 'rồng phun lửa', 'linh vật', 'rồng',
    'dragon', 'phoenix', 'mythical bird', 'flying dragon', 'rising from ashes',
  ],
  sym_103: [
    'con dơi', 'con cú', 'cú mèo', 'cú đêm', 'chim cú', 'đàn dơi', 'dơi',
    'bat', 'bats', 'owl', 'owls', 'night vision', 'nocturnal bird',
  ],
  sym_104: [
    'giếng nước sâu', 'giếng nước', 'cái giếng', 'múc nước', 'giếng cạn', 'rơi xuống giếng', 'đáy giếng', 'giếng trong',
    'deep well', 'water well', 'well', 'drawing water', 'dry well', 'falling down a well',
  ],
  sym_105: [
    'thác nước đổ', 'thác nước', 'dòng thác', 'đứng dưới thác', 'thác lớn', 'thác dữ', 'suối thác',
    'waterfall', 'cascade', 'falling water', 'under a waterfall', 'rushing stream',
  ],
  sym_106: [
    'bùn lầy', 'đầm lầy', 'lún bùn', 'sình lầy', 'lầy lội', 'chân dính bùn', 'vũng bùn', 'sa lầy', 'mắc kẹt bùn',
    'mud', 'swamp', 'quicksand', 'bog', 'muddy', 'stuck in mud', 'sinking in swamp', 'marsh',
  ],
  sym_107: [
    'động đất', 'mặt đất rung chuyển', 'rung lắc', 'nhà rung', 'nứt đất', 'dư chấn', 'chấn động',
    'earthquake', 'quake', 'ground shaking', 'tremor', 'earth trembling', 'seismic',
  ],
  sym_108: [
    'sấm sét', 'bão tố', 'giông bão', 'tia chớp', 'sét đánh', 'mưa bão', 'sấm chớp', 'bão lớn', 'giông lốc',
    'thunderstorm', 'lightning', 'thunder', 'heavy storm', 'tempest', 'raging storm', 'storm',
  ],
  sym_109: [
    'cầu vồng', 'bảy sắc', 'cầu vồng đôi', 'ánh cầu vồng', 'vòm cầu vồng',
    'rainbow', 'rainbows', 'double rainbow', 'after the rain',
  ],
  sym_110: [
    'nhật thực', 'nguyệt thực', 'mặt trời bị che', 'mặt trăng bị che', 'trăng máu', 'vòng tròn lửa',
    'eclipse', 'solar eclipse', 'lunar eclipse', 'blood moon', 'darkened sun',
  ],
  sym_111: [
    'sa mạc khô cằn', 'sa mạc', 'cát nóng', 'hoang mạc', 'nắng gắt', 'ốc đảo', 'cồn cát', 'đi giữa sa mạc',
    'desert', 'arid wasteland', 'sand dunes', 'oasis', 'barren land', 'scorching desert',
  ],
  sym_112: [
    'hang động tối', 'hang động', 'hang tối', 'động sâu', 'hang đá', 'vào hang', 'mắc kẹt trong hang', 'hang núi', 'lối ra hang',
    'dark cave', 'cave', 'cavern', 'underground tunnel', 'entering a cave', 'trapped in cave',
  ],
  sym_113: [
    'hòn đảo cô lập', 'hòn đảo', 'đảo hoang', 'đảo cô lập', 'mắc kẹt trên đảo', 'một mình trên đảo', 'đảo nhỏ', 'đảo',
    'island', 'deserted island', 'isolated island', 'stranded on island', 'lone island',
  ],
  sym_114: [
    'bầu trời đêm đầy mây đen', 'mây đen', 'mây mù', 'trời tối sầm', 'trời âm u', 'mây vần vũ', 'bầu trời giông', 'mây phủ kín',
    'overcast sky', 'dark clouds', 'stormy sky', 'night clouds', 'heavy clouds', 'gloomy sky', 'brooding sky',
  ],
  sym_115: [
    'cánh đồng lúa', 'đồng lúa', 'ruộng lúa', 'mùa màng', 'gặt lúa', 'lúa chín', 'đồng xanh', 'bội thu', 'nông trại',
    'rice field', 'harvest', 'crop', 'golden field', 'paddy field', 'reaping', 'farmland',
  ],
  sym_116: [
    'ngọn gió lớn', 'gió lớn', 'lốc xoáy', 'bão gió', 'gió cuốn', 'cơn lốc', 'vòi rồng', 'gió mạnh', 'gió thổi bay',
    'strong wind', 'tornado', 'whirlwind', 'cyclone', 'gale', 'windstorm', 'swept away', 'fierce wind',
  ],
  sym_117: [
    'lái xe ô tô', 'lái ô tô', 'xe hơi', 'mất phanh xe', 'mất phanh', 'đứt thắng', 'không thắng được', 'xe lao dốc', 'xe mất lái', 'tai nạn xe', 'ô tô',
    'driving a car', 'driving', 'car', 'failing brakes', 'no brakes', 'runaway car', 'losing control', 'steering wheel', 'car crash',
  ],
  sym_118: [
    'đi xe máy', 'chạy xe máy', 'xe máy', 'đi xe đạp', 'xe đạp', 'đạp xe', 'xe tay ga', 'đứt xích xe', 'xe đạp hỏng',
    'riding a motorbike', 'motorbike', 'motorcycle', 'bicycle', 'bike', 'cycling', 'flat tire', 'broken chain',
  ],
  sym_119: [
    'thang máy rơi', 'thang máy đi lên', 'thang máy', 'kẹt thang máy', 'thang máy hỏng', 'thang máy trôi', 'thang máy kẹt',
    'elevator falling', 'rising elevator', 'stuck in elevator', 'elevator', 'lift', 'elevator crash', 'plummeting lift',
  ],
  sym_120: [
    'máy bay cất cánh', 'máy bay rơi', 'máy bay hạ cánh', 'máy bay', 'đi máy bay', 'trễ chuyến bay', 'chuyến bay', 'tai nạn máy bay',
    'airplane takeoff', 'plane crash', 'airplane', 'plane', 'missed flight', 'flying on plane', 'flight', 'plane landing',
  ],
  sym_121: [
    'con thuyền', 'chiếc thuyền', 'chèo thuyền', 'lênh đênh trên biển', 'lênh đênh', 'thuyền buồm', 'tàu thủy', 'chìm thuyền', 'thuyền',
    'boat', 'sailing', 'drifting at sea', 'rowing boat', 'sailboat', 'sinking boat', 'ship', 'ocean voyage',
  ],
  sym_122: [
    'điện thoại hỏng', 'không gọi được', 'mất sóng', 'vỡ màn hình', 'bấm sai số', 'hết pin', 'không liên lạc được', 'điện thoại bị hỏng',
    'broken phone', 'cannot dial', 'no signal', 'cracked screen', 'dead battery', 'unable to call', 'phone not working',
  ],
  sym_123: [
    'chiếc nhẫn', 'nhẫn cưới', 'trang sức', 'dây chuyền', 'vòng tay', 'mất nhẫn', 'tìm thấy nhẫn', 'đeo nhẫn', 'nhẫn',
    'ring', 'wedding ring', 'jewelry', 'necklace', 'bracelet', 'lost ring', 'wearing ring', 'heirloom',
  ],
  sym_124: [
    'quần áo mới', 'quần áo rách', 'đồ cũ', 'thay đồ', 'thử đồ', 'áo bẩn', 'mặc đồ rách', 'áo mới', 'váy đẹp', 'trang phục',
    'new clothes', 'torn clothes', 'changing clothes', 'ragged clothes', 'outfit', 'wardrobe', 'stained clothes',
  ],
  sym_125: [
    'đôi giày', 'mất giày', 'giày mới', 'giày rách', 'đi chân đất', 'mang giày chật', 'lạc giày', 'dép đứt quai', 'giày',
    'shoes', 'losing shoes', 'lost shoes', 'new shoes', 'barefoot', 'tight shoes', 'broken shoe', 'footwear',
  ],
  sym_126: [
    'chiếc giường', 'phòng ngủ', 'cái giường', 'giường ngủ', 'chăn gối', 'nằm ngủ', 'giường bừa bộn', 'phòng riêng',
    'bed', 'bedroom', 'mattress', 'pillow', 'blanket', 'messy bed', 'cozy bedroom',
  ],
  sym_127: [
    'nhà bếp', 'nấu ăn', 'căn bếp', 'bếp lửa', 'nấu cơm', 'bếp bừa bộn', 'nồi chảo', 'chuẩn bị món ăn',
    'kitchen', 'cooking', 'stove', 'preparing food', 'messy kitchen', 'baking', 'pot', 'pan',
  ],
  sym_128: [
    'bàn thờ', 'ngôi chùa', 'chùa chiền', 'nhà thờ', 'đền miếu', 'thắp hương', 'linh thiêng', 'cầu nguyện', 'ngôi đền', 'chùa',
    'temple', 'sanctuary', 'church', 'altar', 'sacred space', 'praying', 'shrine', 'monastery',
  ],
  sym_129: [
    'nghĩa trang', 'nghĩa địa', 'quan tài', 'ngôi mộ', 'mộ phần', 'đám ma', 'chôn cất', 'phần mộ', 'bia mộ', 'tang lễ',
    'cemetery', 'graveyard', 'coffin', 'grave', 'funeral', 'tomb', 'burial',
  ],
  sym_130: [
    'bệnh viện', 'bác sĩ', 'phòng khám', 'cấp cứu', 'y tá', 'chữa bệnh', 'thuốc men', 'giường bệnh', 'khám bệnh',
    'hospital', 'doctor', 'clinic', 'nurse', 'medical treatment', 'emergency room', 'patient', 'recovery',
  ],
  sym_131: [
    'trường học', 'lớp học cũ', 'trường cũ', 'bàn học', 'bảng đen', 'hành lang trường', 'giờ học', 'đồng phục', 'lớp học',
    'school', 'old classroom', 'classroom', 'desk', 'chalkboard', 'school hallway', 'student', 'campus',
  ],
  sym_132: [
    'văn phòng', 'nơi làm việc', 'công ty', 'bàn làm việc', 'phòng họp', 'đồng nghiệp', 'tăng ca', 'văn phòng cũ', 'chỗ làm',
    'office', 'workplace', 'company', 'meeting room', 'coworkers', 'overtime', 'work desk', 'work stress',
  ],
  sym_133: [
    'sân bay', 'bến xe', 'nhà ga', 'ga tàu', 'phòng chờ', 'cửa lên máy bay', 'chờ xe', 'khởi hành', 'nhà chờ',
    'airport', 'bus terminal', 'train station', 'departure gate', 'waiting room', 'transit', 'missed bus',
  ],
  sym_134: [
    'chiếc vali', 'vali', 'hành lý nặng', 'hành lý', 'kéo vali', 'mất hành lý', 'đóng vali', 'túi xách nặng', 'gánh nặng hành trang',
    'suitcase', 'heavy luggage', 'luggage', 'baggage', 'packing suitcase', 'lost luggage', 'carrying bags',
  ],
  sym_135: [
    'bức thư', 'lá thư', 'tin nhắn bí mật', 'phong bì', 'mở thư', 'đọc thư', 'mật thư', 'lời nhắn bí ẩn', 'nhận thư',
    'letter', 'secret message', 'envelope', 'reading a letter', 'hidden note', 'mystery message',
  ],
  sym_136: [
    'bức ảnh cũ', 'ảnh cũ', 'album ảnh', 'tấm hình cũ', 'hình kỷ niệm', 'ảnh gia đình', 'xem lại ảnh cũ', 'bức hình cũ',
    'old photograph', 'old photo', 'photo album', 'vintage picture', 'old photos', 'looking at old photos',
  ],
  sym_137: [
    'món quà', 'hộp bí mật', 'nhận quà', 'tặng quà', 'mở quà', 'gói quà', 'hộp đóng kín', 'quà bất ngờ', 'hộp khóa',
    'gift', 'present', 'mystery box', 'opening a gift', 'wrapped box', 'surprise gift', 'locked box',
  ],
  sym_138: [
    'con dao', 'cái kéo', 'dao kéo', 'cắt đứt', 'lưỡi dao', 'mũi kéo', 'cắt dây', 'gọt tỉa', 'cầm dao', 'kéo',
    'knife', 'scissors', 'blade', 'sharp knife', 'cutting ties', 'shears',
  ],
  sym_139: [
    'dây xích', 'xiềng xích', 'bức tường cao', 'bức tường', 'tường rào', 'bị trói xích', 'tường chắn', 'vượt tường', 'phá tường', 'rào cản',
    'chains', 'high wall', 'barrier wall', 'fence', 'shackles', 'chained', 'trapped behind wall', 'wall',
  ],
  sym_140: [
    'ngọn đèn tắt', 'mất điện', 'cúp điện', 'đèn tắt', 'bóng đèn cháy', 'tối om', 'bật đèn không sáng', 'tối mù', 'mất nguồn sáng',
    'power outage', 'blackout', 'lights out', 'broken lamp', 'no electricity', 'dead light bulb',
  ],
  sym_141: [
    'bể bơi', 'hồ bơi', 'lặn dưới nước', 'bơi lặn', 'nín thở dưới nước', 'nước hồ trong', 'hồ sâu', 'nhảy xuống nước', 'lặn',
    'swimming pool', 'pool', 'diving underwater', 'holding breath underwater', 'deep pool', 'diving',
  ],
  sym_142: [
    'người yêu cũ', 'ny cũ', 'tình cũ', 'gặp lại người yêu cũ', 'nhắn tin với người yêu cũ', 'nối lại tình xưa', 'bạn trai cũ', 'bạn gái cũ', 'chồng cũ', 'vợ cũ',
    'ex-partner', 'ex boyfriend', 'ex-boyfriend', 'ex girlfriend', 'ex-girlfriend', 'my ex', 'ex returning', 'former lover', 'old flame', 'getting back together with ex',
  ],
  sym_143: [
    'ngoại tình', 'bị phản bội', 'người yêu ngoại tình', 'chồng ngoại tình', 'vợ ngoại tình', 'cắm sừng', 'lừa dối tình cảm', 'bắt quả tang ngoại tình', 'phản bội trong mơ',
    'infidelity', 'cheating', 'cheated on me', 'cheated on', 'unfaithful partner', 'affair', 'having an affair', 'betrayed by my partner', 'betrayal',
  ],
  sym_144: [
    'cãi vã với cha mẹ', 'cãi nhau với bố mẹ', 'cãi mẹ', 'cãi bố', 'cãi cha mẹ', 'cãi nhau với mẹ', 'cãi nhau với bố', 'bất đồng với ba mẹ', 'mâu thuẫn gia đình', 'giận bố mẹ', 'cãi nhau với ba mẹ',
    'arguing with parents', 'argued with my parents', 'argued with parents', 'fight with mom', 'fought with mom', 'fight with dad', 'fought with dad', 'yelling at parents', 'family argument', 'conflict with parents',
  ],
  sym_145: [
    'bế em bé', 'ẵm em bé', 'cho con bú', 'chăm bé', 'ru con', 'bé sơ sinh', 'ôm em bé', 'bồng con', 'bế đứa trẻ', 'nuôi dưỡng trẻ nhỏ',
    'holding a baby', 'held a baby', 'nursing baby', 'nursing a baby', 'breastfeeding', 'cradling newborn', 'cradling a baby', 'caring for infant', 'caring for a baby',
  ],
  sym_146: [
    'gặp người nổi tiếng', 'người nổi tiếng', 'thần tượng', 'chụp ảnh với idol', 'nói chuyện với người nổi tiếng', 'gặp idol', 'gặp ca sĩ', 'gặp diễn viên', 'ngôi sao nổi tiếng',
    'meeting a celebrity', 'met a celebrity', 'celebrity', 'movie star', 'famous person', 'famous singer', 'my idol', 'met an idol',
  ],
  sym_147: [
    'hôn nhân với người lạ', 'cưới người lạ', 'kết hôn với người lạ', 'kết hôn với người không quen', 'lấy người lạ', 'làm lễ cưới với người xa lạ', 'cưới người xa lạ',
    'marrying a stranger', 'married a stranger', 'wedding to a stranger', 'wedding to stranger', 'unknown spouse', 'arranged wedding', 'marrying someone i do not know',
  ],
  sym_148: [
    'đám tang', 'đưa tiễn', 'tang lễ', 'viếng đám ma', 'đám ma', 'khóc trong đám tang', 'tiễn biệt', 'áo tang', 'dự đám tang',
    'funeral', 'attending a funeral', 'mourning', 'funeral procession', 'wake', 'saying farewell at funeral', 'grieving at a funeral',
  ],
  sym_149: [
    'bị người thân phớt lờ', 'người thân phớt lờ', 'không ai nghe thấy mình nói', 'nói không ai nghe', 'bị làm ngơ', 'gia đình không quan tâm', 'bị phớt lờ', 'như người vô hình', 'không ai lắng nghe',
    'ignored by family', 'family ignored me', 'ignored me', 'nobody listening', 'no one could hear me', 'nobody heard me', 'invisible to family', 'feeling unseen', 'brushed off by family',
  ],
  sym_150: [
    'mối tình đầu', 'tình đầu', 'gặp lại tình đầu', 'gặp lại mối tình đầu', 'người thương đầu tiên', 'tình học trò', 'rung động đầu đời',
    'first love', 'met my first love', 'meeting first love', 'high school sweetheart', 'young love', 'early romance',
  ],
  sym_151: [
    'chăm sóc người bệnh', 'chăm người ốm', 'nuôi bệnh', 'chăm cha mẹ ốm', 'chăm mẹ ốm', 'chăm bố ốm', 'lo cho người thân bệnh', 'túc trực bệnh viện', 'chăm người bệnh',
    'caring for someone sick', 'caring for a sick', 'took care of a sick', 'nursing a loved one', 'sick family member', 'caregiving', 'tending a patient',
  ],
  sym_152: [
    'nhận được lời xin lỗi', 'nhận lời xin lỗi', 'nghe lời xin lỗi', 'được xin lỗi', 'tha thứ', 'làm lành', 'giảng hòa', 'hòa giải', 'xin lỗi tôi',
    'receiving an apology', 'received an apology', 'apologized to me', 'apology', 'forgiveness', 'forgiving', 'forgave me', 'making amends', 'reconciliation',
  ],
  sym_153: [
    'bị bạn thân phản bội', 'bạn thân phản bội', 'bạn chơi xấu', 'bị nói xấu sau lưng', 'đâm sau lưng', 'mất niềm tin bạn bè', 'bạn phản bội',
    'betrayed by a close friend', 'betrayed by close friend', 'betrayed by my best friend', 'best friend betrayed me', 'close friend betrayal', 'backstabbed', 'broken friendship',
  ],
  sym_154: [
    'bữa cơm gia đình', 'quây quần', 'ăn cơm nhà', 'mâm cơm gia đình', 'sum họp gia đình', 'họp mặt cả nhà', 'cả nhà đông đủ', 'đoàn tụ gia đình',
    'family dinner', 'family gathering', 'dinner with family', 'meal together with family', 'family reunion dinner', 'eating dinner with my family',
  ],
  sym_155: [
    'mất liên lạc với người thân', 'mất liên lạc', 'mất dấu người thân', 'không tìm thấy người thân', 'thất lạc gia đình', 'lạc mất người thân', 'không liên lạc được',
    'losing contact with loved ones', 'lost contact with family', 'lost contact', 'separated from family', 'unable to reach family', 'cannot reach loved ones', 'missing family',
  ],
  sym_156: [
    'bảo vệ người yếu thế', 'bảo vệ trẻ nhỏ', 'che chở người yếu thế', 'che chở đứa trẻ', 'đứng ra bảo vệ', 'cứu đứa bé', 'bênh vực người khác', 'bảo vệ người thân',
    'protecting the vulnerable', 'protecting a child', 'protected a child', 'shielding a child', 'defending someone', 'standing up for the weak', 'safeguarding',
  ],
  sym_157: [
    'khiêu vũ', 'nhảy cùng ai đó', 'nhảy cùng người yêu', 'nhảy đôi', 'vũ điệu xoay vòng', 'khiêu vũ vui vẻ', 'cùng nhau khiêu vũ',
    'dancing with someone', 'danced with someone', 'slow dance', 'dancing together', 'waltz', 'partner dance',
  ],
  sym_158: [
    'nắm tay đi dạo', 'nắm tay nhau', 'cầm tay nhau', 'dắt tay nhau', 'tay trong tay', 'nắm tay đi bộ', 'cùng nhau đi dạo',
    'holding hands', 'held hands', 'walking hand in hand', 'hand in hand', 'strolling together', 'peaceful walk together',
  ],
  sym_159: [
    'đứng nhìn người khác hạnh phúc', 'nhìn người khác hạnh phúc', 'đứng từ xa nhìn', 'đứng ngoài cuộc', 'nhìn người ta vui', 'cô đơn nhìn từ xa', 'người yêu với người khác',
    'watching others from afar', 'watching others be happy', 'watched from afar', 'outsider looking in', 'feeling left out', 'standing on the sidelines',
  ],
  sym_160: [
    'tranh chấp tài sản', 'chia tài sản', 'phân chia đồ đạc', 'giành giật tài sản', 'cãi nhau chia nhà', 'tranh chấp tiền bạc', 'chia gia tài', 'chia đồ đạc',
    'dividing belongings', 'property dispute', 'splitting possessions', 'inheritance fight', 'asset conflict', 'unfair share', 'arguing over belongings',
  ],
  sym_161: [
    'bị hiểu lầm', 'hiểu lầm', 'thanh minh không được', 'giải thích không ai tin', 'bị đổ oan', 'oan ức', 'nói không ai tin', 'không ai tin mình',
    'being misunderstood', 'misunderstood', 'wrongly blamed', 'cannot explain myself', 'nobody believes me', 'no one believed me', 'unfair accusation',
  ],
  sym_162: [
    'phiên bản trẻ hơn', 'chính mình hồi nhỏ', 'gặp lại mình lúc nhỏ', 'gặp lại tuổi thơ', 'nhìn thấy mình lúc nhỏ', 'đứa trẻ là mình', 'bản thân quá khứ', 'phiên bản quá khứ',
    'younger self', 'meeting my younger self', 'met my younger self', 'younger version of myself', 'inner child', 'seeing myself as a child', 'past self',
  ],
  sym_163: [
    'bị ép buộc', 'ép buộc', 'bị bắt làm', 'bắt phải làm', 'không muốn làm', 'bị áp đặt', 'cưỡng ép', 'miễn cưỡng phải làm', 'bị ép làm',
    'being forced', 'forced me to', 'forced into something', 'coerced', 'pressured into something', 'against my will', 'pushed unwillingly',
  ],
  sym_164: [
    'tặng quà', 'cho quà', 'biếu quà', 'tặng đồ cho người khác', 'trao quà', 'gửi tặng quà', 'tặng món quà',
    'giving a gift', 'gave a gift', 'offered a gift', 'offering a present', 'giving a present', 'gave a present', 'gift giving',
  ],
  sym_165: [
    'trò chuyện xuyên đêm', 'ngồi trò chuyện xuyên đêm', 'tâm sự cả đêm', 'nói chuyện khuya', 'tâm sự xuyên đêm', 'ngồi tâm sự sâu', 'nói chuyện xuyên đêm', 'tâm sự suốt đêm',
    'late-night conversation', 'late night conversation', 'deep talk all night', 'talked all night', 'talking all night', 'heart to heart at night', 'midnight chat',
  ],
  sym_166: [
    'chia tay ở sân ga', 'chia tay sân ga', 'sân ga', 'tiễn nhau ở ga tàu', 'chia tay bến xe', 'chia tay bến tàu', 'vẫy tay tạm biệt sân ga', 'tàu rời bến', 'tiễn người đi',
    'goodbye at a station', 'goodbye at station', 'said goodbye at the station', 'train platform farewell', 'parting at terminal', 'boat dock farewell', 'waving goodbye at the platform',
  ],
  sym_167: [
    'bị đuổi việc', 'đuổi việc', 'mất việc', 'sa thải', 'bị sa thải', 'bị cho thôi việc', 'cắt giảm nhân sự', 'thất nghiệp', 'bị đuổi khỏi công ty',
    'getting fired', 'got fired', 'fired from my job', 'job loss', 'laid off', 'losing my job', 'lost my job', 'dismissed', 'terminated',
  ],
  sym_168: [
    'thăng chức', 'được thăng chức', 'nhận giải thưởng', 'nhận giải', 'lên chức', 'trao cúp', 'được khen thưởng', 'vinh danh', 'đạt giải thưởng',
    'promotion', 'got promoted', 'promoted', 'winning an award', 'won an award', 'received a trophy', 'award ceremony', 'recognized at work',
  ],
  sym_169: [
    'nợ nần', 'bị đòi nợ', 'đòi nợ', 'mắc nợ', 'vay nợ', 'áp lực tiền bạc', 'chủ nợ', 'trả nợ', 'túng thiếu', 'nợ tiền',
    'debt', 'in debt', 'debt collector', 'chased for debt', 'owing money', 'financial pressure', 'money stress', 'unpaid bills',
  ],
  sym_170: [
    'nhặt được tiền', 'nhặt được vàng', 'nhặt vàng', 'tiền rơi', 'vàng bạc', 'châu báu', 'nhặt được cọc tiền', 'tìm thấy tiền',
    'finding money', 'found money', 'finding gold', 'found gold', 'gold coins', 'unexpected cash', 'cash on the ground',
  ],
  sym_171: [
    'mất ví tiền', 'mất ví', 'mất bóp', 'rơi ví', 'bị trộm ví', 'mất giấy tờ tùy thân', 'mất giấy tờ', 'mất căn cước', 'mất hộ chiếu', 'mất cmnd',
    'losing wallet', 'lost my wallet', 'lost wallet', 'stolen wallet', 'lost id', 'lost my id', 'missing passport', 'lost passport',
  ],
  sym_172: [
    'xây nhà mới', 'xây nhà', 'sửa nhà', 'sửa sang nhà cửa', 'sửa sang nhà', 'cất nhà', 'nâng cấp nhà cửa', 'đập đi xây lại', 'đang xây nhà',
    'building a house', 'building a new house', 'built a house', 'renovating a house', 'renovating house', 'home renovation', 'remodeling the house',
  ],
  sym_173: [
    'nhà sập', 'nhà bị sập', 'sập nhà', 'tường đổ nát', 'tường đổ', 'tường sập', 'ngôi nhà sụp đổ', 'sập trần', 'đổ nát', 'mái nhà sập',
    'collapsing house', 'house collapsed', 'house falling down', 'crumbling walls', 'walls crumbling', 'ceiling falling', 'structural collapse',
  ],
  sym_174: [
    'chuyển nhà', 'dọn nhà', 'dọn đến nơi ở mới', 'đến nơi ở mới', 'dọn trọ', 'chuyển chỗ ở', 'đóng thùng chuyển nhà', 'về nhà mới',
    'moving house', 'moving to a new home', 'moved to a new home', 'new apartment', 'packing boxes to move', 'relocating',
  ],
  sym_175: [
    'phỏng vấn xin việc', 'phỏng vấn', 'đi phỏng vấn', 'thuyết trình dự án', 'thuyết trình', 'trình bày ý tưởng', 'ứng tuyển', 'thuyết trình trước đám đông',
    'job interview', 'interview', 'pitching a project', 'pitching', 'giving a presentation', 'presentation', 'public speaking pitch',
  ],
  sym_176: [
    'máy tính hỏng', 'máy tính bị hỏng', 'laptop hỏng', 'hư máy tính', 'mất dữ liệu', 'chưa lưu file', 'xóa nhầm file', 'sập nguồn máy tính', 'màn hình đen',
    'broken computer', 'computer crashed', 'laptop crashed', 'computer crash', 'lost data', 'deleted files', 'unsaved work', 'lost important files',
  ],
  sym_177: [
    'lạc mất hành lý', 'mất hành lý', 'trễ chuyến bay', 'lỡ chuyến bay', 'mất vali', 'trễ máy bay', 'trễ tàu xe', 'bỏ lỡ chuyến bay', 'ra sân bay muộn',
    'missing a flight', 'missed my flight', 'missed flight', 'lost luggage', 'lost my luggage', 'lost suitcase', 'late for the airport',
  ],
  sym_178: [
    'ký hợp đồng', 'hợp đồng', 'giấy tờ pháp lý', 'ký tên đóng dấu', 'thỏa thuận pháp lý', 'ký giấy tờ', 'đặt bút ký', 'ký kết',
    'signing a contract', 'signed a contract', 'legal document', 'signing paperwork', 'formal agreement', 'sign a contract',
  ],
  sym_179: [
    'trồng cây', 'gieo hạt', 'làm vườn', 'tưới cây', 'ươm mầm', 'vun trồng', 'chăm cây', 'gieo hạt giống',
    'planting seeds', 'planted seeds', 'gardening', 'planting a tree', 'sowing seeds', 'watering plants', 'tending a garden',
  ],
  sym_180: [
    'thu hoạch trái ngọt', 'thu hoạch', 'hái trái cây', 'hái quả', 'mùa màng bội thu', 'trái chín', 'gặt hái', 'vườn quả chín',
    'harvesting ripe fruit', 'harvesting fruit', 'harvest', 'picking ripe fruit', 'picking fruit', 'reaping rewards', 'full crop',
  ],
  sym_181: [
    'leo thang dây', 'leo vách đá', 'vách đá cheo leo', 'bám dây leo', 'núi đá dựng đứng', 'leo dốc cao', 'leo vách núi',
    'climbing a steep cliff', 'climbing a cliff', 'climbed a cliff', 'rope ladder', 'rock climbing', 'steep cliff', 'precarious climb',
  ],
  sym_182: [
    'vượt qua kỳ thi khó', 'vượt qua kỳ thi', 'thi đậu', 'đỗ kỳ thi', 'qua môn', 'làm bài tốt', 'đạt điểm cao', 'thi đỗ', 'tốt nghiệp',
    'passing a difficult exam', 'passed a difficult exam', 'passing an exam', 'passed my exam', 'passed the test', 'aced the test', 'graduating',
  ],
  sym_183: [
    'trượt chân xuống hố sâu', 'trượt chân xuống hố', 'rơi xuống hố', 'hố sâu', 'sụp hố', 'mắc kẹt dưới hố', 'rơi xuống vực sâu',
    'slipping into a deep pit', 'slipped into a pit', 'deep pit', 'fell into a pit', 'falling in a hole', 'trapped in a pit',
  ],
  sym_184: [
    'cầm chiếc cân', 'chiếc cân', 'cái cân', 'cân đo đong đếm', 'cân đo', 'đo lường', 'cán cân', 'đặt lên bàn cân',
    'holding a scale', 'balance scale', 'measuring', 'weighing options', 'weighing choices', 'scale of justice',
  ],
  sym_185: [
    'ngã tư đông đúc', 'đứng trước ngã tư', 'ngã tư đường', 'không biết rẽ hướng nào', 'ngã tư', 'giao lộ đông đúc', 'chọn lối rẽ',
    'busy intersection', 'crowded intersection', 'crossroads', 'confused at intersection', 'which way to turn', 'traffic junction',
  ],
  sym_186: [
    'mở cửa hàng', 'mở một cửa hàng', 'mở quán nhỏ', 'mở quán', 'mở tiệm', 'dựng cửa tiệm', 'mở shop', 'kinh doanh riêng',
    'opening a small shop', 'opened a small shop', 'opening a shop', 'opening a cafe', 'starting a small business', 'my own shop',
  ],
  sym_187: [
    'đếm tiền', 'kiểm tiền', 'phân loại đồ vật', 'phân loại đồ', 'sắp xếp đồ đạc', 'phân loại hồ sơ', 'kiểm kê', 'ngồi đếm tiền',
    'counting money', 'counted money', 'sorting items', 'sorting things', 'organizing inventory', 'tallying cash',
  ],
  sym_188: [
    'kẹt thang máy', 'bị kẹt trong thang máy', 'bị kẹt thang máy', 'thang máy chật hẹp', 'thang máy dừng đột ngột', 'mắc kẹt thang máy', 'mắc kẹt trong thang máy',
    'stuck in a cramped elevator', 'stuck in an elevator', 'stuck in elevator', 'trapped in an elevator', 'trapped in elevator', 'cramped elevator', 'stalled elevator',
  ],
  sym_189: [
    'lái xe trong đêm tối', 'lái xe không có đèn', 'không có đèn pha', 'mất đèn pha', 'lái xe ban đêm tối', 'xe mất đèn', 'đêm tối không có đèn',
    'driving in the dark without headlights', 'driving in the dark', 'without headlights', 'no headlights', 'headlights went out', 'driving blind',
  ],
  sym_190: [
    'tìm thấy kho báu', 'kho báu', 'căn hầm bí mật', 'tầng hầm bí mật', 'phòng bí mật', 'mở rương báu', 'rương kho báu', 'khám phá hầm ngầm',
    'hidden treasure', 'found treasure', 'finding treasure', 'secret basement', 'treasure chest', 'secret room', 'hidden vault',
  ],
  sym_191: [
    'dọn dẹp rác', 'dọn rác', 'đống đồ bừa bộn', 'dọn đồ bừa bộn', 'vứt rác', 'dọn dẹp đống đồ', 'quét dọn rác', 'dọn bừa bộn',
    'cleaning up clutter', 'cleaning clutter', 'cleaning up mess', 'throwing out trash', 'decluttering', 'tidying a messy room', 'garbage mess',
  ],
  sym_192: [
    'hoa sen nở', 'hoa sen', 'sen nở', 'đầm sen', 'hồ sen', 'sen trắng', 'sen hồng', 'búp sen', 'đóa sen',
    'lotus blooming', 'lotus flower', 'lotus pond', 'sacred lotus', 'pink lotus', 'white lotus', 'lotus',
  ],
  sym_193: [
    'đèn lồng đỏ', 'đèn lồng', 'đèn hoa đăng', 'hoa đăng', 'thả hoa đăng', 'phố đèn lồng', 'lễ hội hoa đăng', 'đèn giấy đỏ',
    'red lanterns', 'red lantern', 'floating lights', 'floating lanterns', 'lantern festival', 'paper lanterns', 'river lanterns',
  ],
  sym_194: [
    'mưa sao băng', 'sao băng', 'sao rơi', 'ngắm sao băng', 'dải sao băng', 'ước dưới sao băng',
    'meteor shower', 'shooting stars', 'shooting star', 'falling stars', 'celestial shower',
  ],
  sym_195: [
    'suối nước nóng', 'tắm suối', 'tắm suối nước nóng', 'ngâm mình nước nóng', 'suối khoáng', 'hồ nước nóng',
    'hot spring', 'hot springs', 'onsen', 'thermal bath', 'bathing in nature', 'warm spring',
  ],
  sym_196: [
    'bãi cát trắng', 'sa mạc có ốc đảo', 'ốc đảo', 'sa mạc', 'ốc đảo xanh', 'bãi biển cát trắng',
    'sandy beach', 'desert oasis', 'oasis', 'palm oasis', 'white sand beach', 'sanctuary in desert',
  ],
  sym_197: [
    'núi lửa phun trào', 'núi lửa', 'dung nham', 'nham thạch', 'phun trào núi lửa',
    'volcanic eruption', 'volcano erupting', 'volcano', 'lava', 'magma eruption',
  ],
  sym_198: [
    'sóng thần khổng lồ', 'sóng thần', 'đợt sóng thần', 'cơn sóng thần', 'nước biển dâng cao dữ dội',
    'giant tsunami', 'tsunami', 'tidal wave', 'massive tidal wave', 'wall of water',
  ],
  sym_199: [
    'rừng tre xào xạc', 'rừng tre', 'lũy tre', 'bụi tre', 'tre xanh', 'tiếng tre xào xạc', 'đường rừng tre',
    'rustling bamboo forest', 'bamboo forest', 'bamboo grove', 'rustling bamboo', 'green bamboo',
  ],
  sym_200: [
    'cây đa cổ thụ', 'cây đa', 'bến nước sân đình', 'sân đình', 'mái đình', 'gốc đa', 'cây đa đầu làng',
    'banyan tree', 'ancient banyan', 'village courtyard', 'ancestral shade tree',
  ],
  sym_201: [
    'hương trầm', 'khói nhang', 'trầm hương', 'nén nhang', 'thắp nhang', 'mùi trầm', 'khói hương',
    'incense smoke', 'incense', 'sandalwood incense', 'burning incense', 'fragrant incense',
  ],
  sym_202: [
    'tách trà nóng', 'thưởng trà', 'uống trà', 'chén trà', 'ấm trà', 'trà đạo', 'nhâm nhi trà',
    'hot cup of tea', 'cup of tea', 'drinking tea', 'tea ceremony', 'warm tea', 'sipping tea',
  ],
  sym_203: [
    'đàn cá chép bơi ngược dòng', 'cá chép bơi ngược dòng', 'cá chép vượt vũ môn', 'cá chép koi', 'cá chép', 'bơi ngược dòng',
    'koi fish swimming upstream', 'koi swimming upstream', 'koi fish', 'carp swimming upstream', 'swimming upstream',
  ],
  sym_204: [
    'chim hạc', 'hạc trắng', 'đàn hạc', 'chim phượng', 'chim thần', 'cánh hạc', 'hạc bay',
    'white crane', 'crane bird', 'soaring crane', 'crane', 'mythical bird', 'celestial bird',
  ],
  sym_205: [
    'bướm đậu trên tay', 'con bướm đậu', 'đậu trên tay', 'con bướm', 'cánh bướm', 'hồ điệp', 'hóa bướm',
    'butterfly landing on hand', 'butterfly on my hand', 'butterfly on hand', 'delicate butterfly', 'butterfly',
  ],
  sym_206: [
    'tổ ong đầy mật', 'tổ ong', 'mật ong', 'sáp ong', 'giọt mật vàng', 'ong mật',
    'honeycomb full of honey', 'honeycomb', 'dripping honey', 'golden honey', 'beehive full of honey',
  ],
  sym_207: [
    'bầu trời bình minh rực rỡ', 'bầu trời bình minh', 'bình minh rực rỡ', 'bình minh', 'ánh bình minh', 'rạng đông', 'hừng đông',
    'vibrant dawn sky', 'dawn sky', 'golden sunrise', 'morning dawn', 'vibrant dawn',
  ],
  sym_208: [
    'hoàng hôn tím', 'hoàng hôn', 'ráng chiều', 'chiều tà', 'trời tím', 'ánh hoàng hôn',
    'purple sunset', 'violet sunset', 'violet dusk', 'twilight sunset', 'sunset',
  ],
  sym_209: [
    'cơn gió mùa thu', 'gió mùa thu', 'lá vàng rơi', 'lá rụng', 'trời thu', 'mùa thu lá rơi', 'lá vàng',
    'autumn wind', 'falling leaves', 'yellow leaves falling', 'autumn breeze', 'shedding leaves',
  ],
  sym_210: [
    'băng tan', 'mùa xuân về', 'tuyết tan', 'dòng nước tan băng', 'xuân sang', 'cây đâm chồi',
    'melting ice', 'ice thawing', 'spring arrival', 'winter ending', 'fresh thaw',
  ],
  sym_211: [
    'giếng ngọc', 'nước suối trong vắt', 'suối trong vắt', 'suối trong', 'nước trong veo', 'nhìn thấy đáy', 'mạch nước ngầm',
    'crystal clear spring water', 'crystal clear spring', 'clear spring water', 'jade well', 'pure spring water',
  ],
  sym_212: [
    'cây cầu gỗ bắc qua suối', 'cầu gỗ bắc qua suối', 'cầu gỗ qua suối', 'cây cầu gỗ', 'cầu gỗ',
    'wooden bridge over a stream', 'wooden bridge', 'footbridge over stream', 'bridge over a stream', 'rustic bridge',
  ],
  sym_213: [
    'đỉnh núi phủ mây mù', 'đỉnh núi phủ mây', 'núi phủ mây mù', 'biển mây', 'đỉnh non mờ sương', 'đỉnh núi mây mù',
    'cloud-covered mountain peak', 'cloud covered peak', 'misty mountain peak', 'mountain above clouds', 'foggy summit',
  ],
  sym_214: [
    'hang đá có ánh sáng lọt vào', 'ánh sáng lọt vào hang', 'hang đá sáng', 'tia sáng cuối hang', 'cửa hang sáng', 'hang động có ánh nắng',
    'cave with ray of light', 'cave with a ray of light', 'ray of light in cave', 'light entering a cave', 'light entering the cave', 'sunlight in cave', 'light inside a cave', 'illuminated cave',
  ],
  sym_215: [
    'cánh đồng hoa hướng dương', 'hoa hướng dương', 'đồi hướng dương', 'đồng hoa vàng',
    'field of sunflowers', 'sunflower field', 'sunflowers',
  ],
  sym_216: [
    'mặt trăng máu', 'trăng máu', 'trăng đỏ', 'trăng khuyết đầu tháng', 'trăng khuyết', 'trăng lưỡi liềm',
    'blood moon', 'red moon', 'crescent moon', 'new crescent moon', 'lunar eclipse moon',
  ],
  sym_217: [
    'mọc cánh', 'biến hình thành chim', 'hóa thành chim', 'đôi cánh mọc', 'hóa chim', 'sải cánh bay',
    'growing wings', 'grew wings', 'transforming into a bird', 'turned into a bird', 'sprouting wings',
  ],
  sym_218: [
    'đi xuyên qua tường', 'đi xuyên tường', 'xuyên qua bức tường', 'bước qua tường', 'xuyên tường',
    'walking through walls', 'walked through a wall', 'passing through walls', 'phase through wall',
  ],
  sym_219: [
    'thở được dưới đáy nước', 'thở dưới nước', 'thở được dưới nước', 'hít thở dưới nước', 'không bị ngạt dưới nước',
    'breathing underwater', 'breathed underwater', 'breathe underwater', 'calm underwater',
  ],
  sym_220: [
    'nhìn thấy chính mình đang ngủ', 'thấy mình đang ngủ', 'nhìn mình ngủ', 'tự quan sát mình ngủ',
    'seeing yourself sleeping', 'saw myself sleeping', 'watching myself sleep', 'observing my sleeping body',
  ],
  sym_221: [
    'chạy mãi nhưng chân nặng như chì', 'chân nặng như chì', 'chân nặng không chạy nổi', 'bước chân nặng trĩu', 'chạy chậm ì ạch',
    'running with heavy legs', 'heavy legs', 'running in slow motion', 'unable to run fast', 'sluggish legs',
  ],
  sym_222: [
    'mất giọng', 'không thể mở miệng', 'mở miệng không ra tiếng', 'á khẩu', 'nghẹn lời', 'tắt tiếng',
    'losing voice', 'lost my voice', 'unable to speak', 'no voice coming out', 'cannot talk',
  ],
  sym_223: [
    'chảy máu cam', 'vết thương lành nhanh', 'chảy máu mũi', 'máu mũi', 'vết thương tự lành', 'liền sẹo nhanh',
    'nosebleed', 'fast-healing wound', 'wound healing quickly', 'wound healed fast', 'bleeding nose',
  ],
  sym_224: [
    'cắt móng tay', 'thay da đổi thịt', 'lột da', 'thay da', 'giũa móng', 'rũ bỏ lớp vỏ cũ',
    'trimming nails', 'cutting nails', 'shedding skin', 'shed my skin', 'molting', 'peeling skin',
  ],
  sym_225: [
    'nghe thấy tiếng nhạc du dương', 'tiếng nhạc du dương', 'nhạc không rõ nguồn', 'giai điệu bí ẩn', 'nghe thấy tiếng nhạc',
    'hearing mysterious music', 'mysterious music', 'heard music', 'phantom melody', 'music from nowhere',
  ],
  sym_226: [
    'ngửi thấy mùi hương quen thuộc', 'mùi hương quen thuộc', 'hương thơm cũ', 'mùi kỷ niệm', 'ngửi thấy mùi hương',
    'smelling a familiar scent', 'familiar scent', 'nostalgic smell', 'scent of home', 'phantom scent',
  ],
  sym_227: [
    'nhìn thấy màu sắc rực rỡ lạ thường', 'màu sắc rực rỡ lạ thường', 'màu sắc rực rỡ', 'màu sắc kỳ ảo', 'ánh màu lạ',
    'seeing vivid unusual colors', 'vivid unusual colors', 'vivid colors', 'surreal colors', 'glowing hues',
  ],
  sym_228: [
    'căn phòng thu nhỏ', 'căn phòng phóng to', 'phòng bé dần', 'phòng rộng ra', 'bức tường ép lại', 'không gian co giãn',
    'shrinking room', 'expanding room', 'walls closing in', 'room growing larger', 'distorted room',
  ],
  sym_229: [
    'thời gian ngừng trôi', 'đồng hồ quay ngược', 'thời gian dừng lại', 'quay ngược thời gian', 'đồng hồ chạy ngược',
    'time standing still', 'time stopped', 'clock running backwards', 'reverse clock', 'time frozen',
  ],
  sym_230: [
    'bước vào một bức tranh', 'bước vào bức tranh', 'thế giới trong gương', 'đi xuyên qua gương', 'bước vào gương', 'lạc vào tranh',
    'stepping into a painting', 'stepped into a painting', 'mirror world', 'walking through a mirror', 'entering a painting',
  ],
  sym_231: [
    'bị lạc trong mê cung', 'lạc trong mê cung', 'mê cung', 'không tìm thấy lối ra', 'đi mãi quay lại chỗ cũ',
    'lost in a labyrinth', 'lost in a maze', 'labyrinth', 'trapped in a maze', 'wandering a maze',
  ],
  sym_232: [
    'đứng trên bờ vực thẳm', 'bờ vực thẳm', 'nhìn xuống vực sâu', 'mép vực', 'sát vực thẳm', 'vực sâu hun hút',
    'edge of an abyss', 'standing on the edge of an abyss', 'looking down into an abyss', 'abyss', 'precipice',
  ],
  sym_233: [
    'cầm ngọn đuốc đi trong đêm', 'cầm ngọn đuốc', 'ngọn đuốc đi trong đêm', 'ngọn đuốc', 'đuốc sáng soi đường', 'ánh đuốc',
    'carrying a torch in the dark', 'carrying a torch', 'carried a torch', 'torch in the dark', 'flaming torch',
  ],
  sym_234: [
    'mở chiếc rương cũ kỹ', 'mở chiếc rương cũ', 'rương cũ kỹ', 'chiếc rương cũ', 'rương cổ', 'hòm gỗ cũ',
    'opening an antique chest', 'opened an antique chest', 'antique chest', 'old wooden chest', 'old trunk',
  ],
  sym_235: [
    'viết thư nhưng mực biến mất', 'mực biến mất', 'viết thư mực phai', 'chữ biến mất', 'viết không ra mực', 'mực phai',
    'writing a letter with vanishing ink', 'vanishing ink', 'disappearing ink', 'fading words', 'pen ran out of ink',
  ],
  sym_236: [
    'đeo mặt nạ', 'tháo bỏ mặt nạ', 'tháo mặt nạ', 'cởi mặt nạ', 'lột mặt nạ', 'mặt nạ',
    'wearing a mask', 'removing a mask', 'taking off a mask', 'removed a mask', 'unmasking', 'mask',
  ],
  sym_237: [
    'đôi chân trần bước trên cỏ ướt', 'chân trần bước trên cỏ ướt', 'chân trần trên cỏ', 'đi chân đất', 'cỏ ướt sương mai',
    'walking barefoot on wet grass', 'barefoot on wet grass', 'walked barefoot', 'morning dew grass', 'barefoot',
  ],
  sym_238: [
    'bơi ngược dòng nước xiết', 'ngược dòng nước xiết', 'bơi ngược dòng', 'nước xiết', 'chống lại dòng nước',
    'swimming against a strong current', 'swimming against the current', 'strong current', 'fighting the current',
  ],
  sym_239: [
    'ngồi thiền trên đỉnh đồi cao', 'ngồi thiền trên đỉnh đồi', 'ngồi thiền đỉnh đồi', 'tĩnh tọa trên núi', 'ngồi thiền',
    'meditating on a high hill', 'meditating on a hill', 'meditated on a hilltop', 'hilltop meditation', 'meditating',
  ],
  sym_240: [
    'nhìn thấy cầu vồng đôi sau bão', 'cầu vồng đôi sau bão', 'cầu vồng đôi', 'hai cầu vồng', 'cầu vồng sau bão',
    'double rainbow after a storm', 'double rainbow', 'two rainbows', 'rainbow after the storm',
  ],
  sym_241: [
    'thức giấc ngay trong giấc mơ', 'thức giấc trong mơ', 'biết mình đang mơ', 'giấc mơ tỉnh thức', 'nhận ra mình đang mơ', 'tỉnh lại giữa giấc mơ',
    'lucid awakening inside a dream', 'lucid awakening', 'lucid dream', 'realizing i am dreaming', 'realized i was dreaming', 'waking up inside a dream',
  ],
};

/**
 * Context & Modifier Dictionaries (adjectives & verbs shifting tone).
 */
const TURBULENT_MODIFIERS: Array<{phrase: string; label: string}> = [
  {phrase: 'đục', label: 'đục'},
  {phrase: 'dữ dội', label: 'dữ dội'},
  {phrase: 'rượt đuổi', label: 'rượt đuổi'},
  {phrase: 'vỡ', label: 'vỡ'},
  {phrase: 'nứt', label: 'nứt'},
  {phrase: 'lạc', label: 'lạc'},
  {phrase: 'tối', label: 'tối'},
  {phrase: 'sợ', label: 'sợ'},
  {phrase: 'hoảng', label: 'hoảng'},
  {phrase: 'ngã', label: 'ngã'},
  {phrase: 'kẹt', label: 'kẹt'},
  {phrase: 'mất', label: 'mất'},
  {phrase: 'cháy lớn', label: 'cháy lớn'},
  {phrase: 'ngập', label: 'ngập'},
  {phrase: 'máu', label: 'máu'},
  {phrase: 'khóc', label: 'khóc'},
  {phrase: 'muộn', label: 'muộn'},
  {phrase: 'trễ', label: 'trễ'},
  {phrase: 'đổ sập', label: 'đổ sập'},
  {phrase: 'chìm', label: 'chìm'},
  {phrase: 'murky', label: 'murky'},
  {phrase: 'muddy', label: 'muddy'},
  {phrase: 'fierce', label: 'fierce'},
  {phrase: 'violent', label: 'violent'},
  {phrase: 'chased', label: 'chased'},
  {phrase: 'broken', label: 'broken'},
  {phrase: 'shattered', label: 'shattered'},
  {phrase: 'cracked', label: 'cracked'},
  {phrase: 'lost', label: 'lost'},
  {phrase: 'dark', label: 'dark'},
  {phrase: 'afraid', label: 'afraid'},
  {phrase: 'scared', label: 'scared'},
  {phrase: 'terrified', label: 'terrified'},
  {phrase: 'panic', label: 'panic'},
  {phrase: 'falling', label: 'falling'},
  {phrase: 'stuck', label: 'stuck'},
  {phrase: 'trapped', label: 'trapped'},
  {phrase: 'missing', label: 'missing'},
  {phrase: 'blazing', label: 'blazing'},
  {phrase: 'flooded', label: 'flooded'},
  {phrase: 'blood', label: 'blood'},
  {phrase: 'crying', label: 'crying'},
  {phrase: 'late', label: 'late'},
  {phrase: 'drowning', label: 'drowning'},
];

const SERENE_MODIFIERS: Array<{phrase: string; label: string}> = [
  {phrase: 'nước trong', label: 'nước trong'},
  {phrase: 'trong vắt', label: 'trong vắt'},
  {phrase: 'trong xanh', label: 'trong xanh'},
  {phrase: 'trong trẻo', label: 'trong trẻo'},
  {phrase: 'phẳng lặng', label: 'phẳng lặng'},
  {phrase: 'sáng', label: 'sáng'},
  {phrase: 'bay cao', label: 'bay cao'},
  {phrase: 'mở cửa', label: 'mở cửa'},
  {phrase: 'nở hoa', label: 'nở hoa'},
  {phrase: 'tìm thấy', label: 'tìm thấy'},
  {phrase: 'bình yên', label: 'bình yên'},
  {phrase: 'ấm áp', label: 'ấm áp'},
  {phrase: 'vượt qua', label: 'vượt qua'},
  {phrase: 'bơi xuôi', label: 'bơi xuôi'},
  {phrase: 'dịu', label: 'dịu'},
  {phrase: 'nhẹ nhõm', label: 'nhẹ nhõm'},
  {phrase: 'clear', label: 'clear'},
  {phrase: 'still', label: 'still'},
  {phrase: 'calm', label: 'calm'},
  {phrase: 'bright', label: 'bright'},
  {phrase: 'soaring', label: 'soaring'},
  {phrase: 'open door', label: 'open door'},
  {phrase: 'blooming', label: 'blooming'},
  {phrase: 'found', label: 'found'},
  {phrase: 'peaceful', label: 'peaceful'},
  {phrase: 'warm', label: 'warm'},
  {phrase: 'overcome', label: 'overcome'},
  {phrase: 'relieved', label: 'relieved'},
  {phrase: 'gentle', label: 'gentle'},
  {phrase: 'floating downstream', label: 'downstream'},
];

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
 * Analyze accompanying adjectives and verbs (modifiers) in the dream narrative.
 */
export function analyzeModifiers(
  title: string,
  content: string,
  matchedSymbolIds: string[] = []
): ModifierAnalysis {
  const combined = `${title} ${content}`.toLowerCase();
  const turbulentHits: string[] = [];
  const sereneHits: string[] = [];

  for (const mod of TURBULENT_MODIFIERS) {
    if (hasWholePhrase(combined, mod.phrase) && !turbulentHits.includes(mod.label)) {
      turbulentHits.push(mod.label);
    }
  }
  for (const mod of SERENE_MODIFIERS) {
    if (hasWholePhrase(combined, mod.phrase) && !sereneHits.includes(mod.label)) {
      sereneHits.push(mod.label);
    }
  }

  const hasStressSymbol = matchedSymbolIds.some((id) => STRESS_SYMBOL_IDS.has(id));
  let tone: ModifierTone = 'neutral';
  if ((turbulentHits.length > 0 || hasStressSymbol) && sereneHits.length > 0) {
    tone = 'mixed';
  } else if (turbulentHits.length > 0) {
    tone = 'turbulent';
  } else if (sereneHits.length > 0) {
    tone = 'serene';
  }

  if (tone === 'turbulent') {
    const words = turbulentHits.slice(0, 6).join(', ');
    return {
      tone,
      toneLabel: {vi: 'Hỗn loạn / Áp lực cao', en: 'Turbulent / High Pressure'},
      turbulentHits,
      sereneHits,
      note: {
        vi: `Các tính từ/động từ đi kèm (“${words}”) đẩy toàn bộ biểu tượng sang sắc thái báo động và dồn nén. Trong tâm lý học chiều sâu, đây không phải điềm xấu mà là bằng chứng cơ chế phòng vệ ban ngày đang căng cứng đến mức phải bung ra trong giấc ngủ REM.`,
        en: `Accompanying modifiers (“${words}”) push these images into heightened pressure. In depth psychology, this is never a bad omen — it proves daytime defenses are taut enough that unresolved stress breaks open during REM sleep.`,
      },
    };
  }

  if (tone === 'serene') {
    const words = sereneHits.slice(0, 6).join(', ');
    return {
      tone,
      toneLabel: {vi: 'Tĩnh tại / Chuyển hóa', en: 'Serene / Transformative'},
      turbulentHits,
      sereneHits,
      note: {
        vi: `Các từ khóa bối cảnh (“${words}”) mang sắc thái thông thoáng và tích hợp. Ngay cả khi biểu tượng trung tâm vốn mạnh mẽ, cách nó diễn ra êm ả cho thấy cái tôi của bạn đang tiêu hóa thay đổi một cách chín chắn mà không rơi vào phản xạ chống cự hoảng loạn.`,
        en: `Contextual modifiers (“${words}”) tint this dream with clearing and integration. Even intense motifs unfolding gently indicate your psyche is metabolizing change cleanly without collapsing into panic.`,
      },
    };
  }

  if (tone === 'mixed') {
    const tLabel =
      turbulentHits.length > 0
        ? `“${turbulentHits.slice(0, 4).join(', ')}”`
        : 'hình tượng áp lực';
    const sWords = sereneHits.slice(0, 4).join(', ');
    return {
      tone,
      toneLabel: {vi: 'Chuyển pha / Đối lập song hành', en: 'Transitional / Polarized'},
      turbulentHits,
      sereneHits,
      note: {
        vi: `Giấc mơ đan xen đồng thời áp lực (${tLabel}) và điểm sáng tĩnh tại (“${sWords}”). Theo Carl Jung, cấu trúc tương phản này là dấu hiệu điển hình của giai đoạn chuyển hóa thật sự: phần cũ đang vỡ ra nhường chỗ cho sự ổn định mới đang kịp hình thành.`,
        en: `Pressure motifs intertwine directly with calm markers (“${sWords}”). Jung read such contrast as genuine transformation — outdated patterns cracking open while sturdier footing forms beside them.`,
      },
    };
  }

  return {
    tone,
    toneLabel: {vi: 'Trung tính / Quan sát khách quan', en: 'Neutral / Observational'},
    turbulentHits,
    sereneHits,
    note: {
      vi: 'Văn bản kể lại mang tông trung tính, không nghiêng hẳn về hoảng loạn hay hân hoan. Điều này cho phép bạn quan sát biểu tượng như một bản chụp X-quang khách quan về mối bận tâm hiện tại thay vì bị cuốn theo cảm xúc kịch tính.',
      en: 'Your narrative reads calmly and factually without extreme panic or euphoria — acting like a clean psychological X-ray of present priorities rather than dramatized distress.',
    },
  };
}

/**
 * Curated high-precision pairwise Jungian & Gestalt interactions.
 */
const PAIRWISE_INTERACTIONS: Record<
  string,
  {headline: BilingualText; analysis: BilingualText}
> = {
  'old-house+sym_064': {
    headline: {
      vi: 'Ngôi nhà & Nước ngập: Ranh giới nội tâm bị cảm xúc xâm lấn',
      en: 'House & Flooding: Private Identity Overrun by Emotion',
    },
    analysis: {
      vi: 'Ngôi nhà là không gian riêng tư của cái tôi, còn nước lũ là cảm xúc vượt ngoài đê kiểm soát. Khi hai hình ảnh này đi cùng nhau, tiềm thức chỉ thẳng rằng bạn không còn tách nổi đời sống bình an bên trong khỏi áp lực hoặc kỳ vọng dồn dập bên ngoài — mọi mệt mỏi nơi công sở hay chuyện người khác đang tràn thẳng vào “phòng ngủ tinh thần” của bạn.',
      en: 'The house guards private selfhood; floodwater marks overwhelmed emotion. Together, they reveal dissolved insulation: outside expectations and fatigue are spilling straight into your inner sanctuary.',
    },
  },
  'old-house+water': {
    headline: {
      vi: 'Ngôi nhà & Nước: Ký ức cũ chạm vào dòng cảm xúc hiện tại',
      en: 'House & Water: Old Structure Meets Present Feeling',
    },
    analysis: {
      vi: 'Sự kết hợp giữa ngôi nhà cũ và nước cho thấy một trải nghiệm hiện tại đang đánh thức tầng ký ức gắn bó sâu hơn. Nếu nước trong, bạn đang chữa lành dịu dàng nền tảng xưa; nếu nước đục hay dâng cao, cảm xúc cũ chưa giải quyết vẫn âm ỉ rò rỉ vào cách bạn phản ứng hôm nay.',
      en: 'An old house meeting water links a current feeling back to an older foundation. Clear water heals old ground; murky rising water flags unclosed memory leaking into today’s reflexes.',
    },
  },
  'mist+path': {
    headline: {
      vi: 'Con đường & Sương mù: Ép bản thân quyết định khi chưa đủ dữ kiện',
      en: 'Road & Fog: Forcing a Call Without Visibility',
    },
    analysis: {
      vi: 'Bạn đang mang áp lực phải chốt hướng đi dài hạn ngay giữa giai đoạn thực tế còn thiếu thông tin rõ ràng. Nỗi sốt ruột muốn thoát khỏi sự khó chịu của trạng thái “chưa biết” dễ xúi bạn chọn bừa thay vì kiên nhẫn chờ tầm nhìn mở lại từng bước.',
      en: 'You are pressuring yourself to lock in direction while key evidence remains obscured. Impatience with ambiguity tempts premature turns rather than testing one clear pace ahead.',
    },
  },
  'sym_059+sym_063': {
    headline: {
      vi: 'Rụng răng & Thi cử: Áp lực hoàn hảo hóa làm rạn nứt sự tự tin',
      en: 'Losing Teeth & Exams: Perfectionism Cracks Composure',
    },
    analysis: {
      vi: 'Cặp biểu tượng này tạo nên bức tranh kinh điển của nỗi sợ bị đánh giá gắt gao: bạn tự đặt mình trước một “hội đồng chấm điểm” vô hình và hoảng sợ nếu lộ bất kỳ sơ hở nào sẽ mất hết uy tín. Căng thẳng không đến từ thiếu năng lực mà từ tiêu chuẩn không cho phép bản thân được làm người bình thường.',
      en: 'This textbook pairing captures dread of harsh judgment: performing before an invisible tribunal where any flaw feels fatal. The strain stems from inhuman standards, not missing ability.',
    },
  },
  'doorway+sym_060': {
    headline: {
      vi: 'Bị rượt đuổi & Cánh cửa: Trốn chạy một quyết định chuyển giao',
      en: 'Being Chased & Doorway: Running From an Overdue Threshold',
    },
    analysis: {
      vi: 'Kẻ truy đuổi ép bạn lao về phía ngưỡng cửa nhưng cánh cửa lại đóng hoặc hẹp — bóc trần sự giằng xé: bạn biết rõ mình cần đóng một chương cũ hoặc bước qua ranh giới mới, nhưng càng trì hoãn đối diện thì áp lực thúc sau lưng càng trở nên ngột ngạt.',
      en: 'Pursuit toward a narrow or locked door exposes knowing a shift is overdue while stalling right at the threshold — intensifying the very pressure chasing your heels.',
    },
  },
  'mirror+sym_045': {
    headline: {
      vi: 'Chiếc gương & Mặt nạ: Khủng hoảng giữa vai diễn và con người thật',
      en: 'Mirror & Mask: Friction Between Persona and Real Self',
    },
    analysis: {
      vi: 'Khi gương đi cùng mặt nạ, tâm thức đang từ chối duy trì vở diễn cũ thêm nữa. Bạn đã tiêu hao quá nhiều sức lực để tỏ ra dễ mến, vững chãi hoặc đúng khuôn mẫu, đến mức chính mình cũng bắt đầu cảm thấy xa lạ khi nhìn lại những gì mình thực sự cần.',
      en: 'A mirror paired with a mask announces persona fatigue — spending so much effort holding an agreeable facade that looking straight at your real needs feels startling.',
    },
  },
  'old-house+sym_061': {
    headline: {
      vi: 'Ngôi nhà cũ & Loài rắn: Bản năng phòng vệ thức tỉnh ở vùng an toàn',
      en: 'Old House & Snake: Deep Instinct Enters Familiar Ground',
    },
    analysis: {
      vi: 'Sự xuất hiện của loài rắn trong không gian quen thuộc báo hiệu một thói quen hoặc niềm tin cốt lõi cũ đang buộc phải “lột xác”. Một sự bất an hoặc trực giác sắc lạnh đang gõ cửa ngay tại nơi bạn tưởng là an toàn tuyệt đối.',
      en: 'A serpent moving inside familiar rooms signals an inherited habit or core assumption ready to shed — keen instinct interrupting what you thought stayed permanently safe.',
    },
  },
  'sym_062+sym_066': {
    headline: {
      vi: 'Người cũ/Người thân & Em bé: Ký ức gắn bó đánh thức đứa trẻ bên trong',
      en: 'Past Figure & Child: Attachment Memory Wakes the Inner Child',
    },
    analysis: {
      vi: 'Cặp biểu tượng cực kỳ sâu sắc: hình ảnh quá khứ xuất hiện không nhằm kéo bạn quay lại chuyện cũ, mà để phơi bày nhu cầu được yêu thương, vỗ về hoặc lắng nghe từ phần non nớt bên trong bạn đang bị bỏ rơi giữa nhịp sống người lớn quá khắc nghiệt.',
      en: 'Rather than beckoning backward, this pairing reveals old attachment memories waking unmet needs for gentle reassurance inside your present vulnerable self.',
    },
  },
  'falling+flying': {
    headline: {
      vi: 'Bay lượn & Rơi tự do: Giao động giữa khát vọng cao và nỗi sợ mất kiểm soát',
      en: 'Flying & Falling: Swing Between Ambition and Loss of Control',
    },
    analysis: {
      vi: 'Tâm trí bạn đang dao động cực mạnh giữa mong muốn bứt phá vươn lên và nỗi hoảng sợ ngã đau nếu trượt chân. Đẩy mình bay cao quá nhanh trong khi chưa kịp xây điểm tựa an toàn phía dưới dễ tạo cảm giác chênh vênh kiệt lực.',
      en: 'You swing between soaring ambition and steep fear of failure — leaping upward faster than solid grounding beneath can steady your confidence.',
    },
  },
  'fire+water': {
    headline: {
      vi: 'Lửa & Nước: Xung đột gay gắt giữa cơn giận bộc phát và sự kìm nén lạnh',
      en: 'Fire & Water: Collision Between Anger and Suppressed Feeling',
    },
    analysis: {
      vi: 'Trong tâm lý học Jung, hai nguyên tố đối nghịch cùng xuất hiện biểu thị mâu thuẫn nội tâm nóng – lạnh dữ dội: một phần muốn bùng lên khẳng định ranh giới và phản đối mạnh mẽ, trong khi phần còn lại liên tục dội nước dập tắt để giữ hòa khí an toàn.',
      en: 'Opposing elements signal intense inner tug-of-war: fierce impulse demanding boundaries colliding immediately with fear dousing the flame to preserve calm.',
    },
  },
  'clock+sym_063': {
    headline: {
      vi: 'Đồng hồ & Thi cử: Nỗi ám ảnh “không kịp” bóp nghẹt sự tập trung',
      en: 'Clock & Exams: Scarcity Panic Choking Clear Recall',
    },
    analysis: {
      vi: 'Sự kết hợp giữa đếm ngược thời gian và kiểm tra đánh giá cho thấy áp lực hiệu suất đang ở ngưỡng đỏ: nỗi sợ trễ hạn và sợ làm chưa hoàn hảo cùng lúc khóa chặt bộ nhớ làm việc khiến bạn càng vội càng dễ rối.',
      en: 'Countdown urgency paired with evaluation dread freezes working memory — the harder you sprint against an imagined buzzer, the murkier simple thinking turns.',
    },
  },
  'sym_060+sym_065': {
    headline: {
      vi: 'Bị rượt đuổi & Mất đồ/Tiền: Sợ hãi cạn kiệt nguồn lực và vị thế',
      en: 'Chased & Lost Valuables: Dread of Depletion and Lost Ground',
    },
    analysis: {
      vi: 'Bạn vừa gồng mình né tránh một tình huống khó vừa lo mất đi thứ tạo cảm giác an toàn (thời gian, tài chính, uy tín hay sự công nhận). Khi đối chiếu với thực tế rõ ràng, nỗi sợ mất mát này thường bớt đáng sợ hơn nhiều so với kịch bản chạy trốn trong đầu.',
      en: 'Avoidance fuses with scarcity dread — fearing depletion of standing, money, or safety. Grounding in plain real-world numbers rapidly shrinks the imagined chase.',
    },
  },
  'forest+light': {
    headline: {
      vi: 'Rừng cây & Ánh sáng: Hướng mở đầu tiên giữa vùng chưa chắc chắn',
      en: 'Forest & Light: First Clear Opening Amid Uncertainty',
    },
    analysis: {
      vi: 'Dù bối cảnh còn rậm rạp chưa thấy hết bản đồ, tia sáng rọi xuyên tán lá là dấu hiệu nội lực đã bắt đầu tách được việc cốt lõi khỏi nhiễu loạn xung quanh. Chỉ cần đi đúng theo khoảng sáng nhỏ đó thay vì đòi hỏi toàn bộ khu rừng phải biến mất ngay.',
      en: 'Though thick woods surround you, penetrating light signals emerging discernment. Follow that modest lit patch rather than demanding the entire forest vanish.',
    },
  },
  'sym_034+sym_035': {
    headline: {
      vi: 'Cây cầu & Cơn bão: Bước chuyển tiếp giữa thời điểm nhiễu động',
      en: 'Bridge & Storm: Crossing Between Chapters Under Pressure',
    },
    analysis: {
      vi: 'Bạn buộc phải thực hiện một bước chuyển giao quan trọng ngay khi hoàn cảnh bên ngoài không hề êm đềm. Chờ cơn bão hoàn toàn tan có thể khiến bạn bỏ lỡ cơ hội; điều cần nhất lúc này là đi chậm, bám chắc lan can những giá trị ổn định của bản thân.',
      en: 'Transition arrives mid-storm rather than on sunny days. Waiting for zero turbulence stalls growth — grip steady core habits and cross thoughtfully.',
    },
  },
  'key+sym_037': {
    headline: {
      vi: 'Chìa khóa & Thư viện: Đã đủ hiểu biết, chỉ còn thiếu hành động thật',
      en: 'Key & Library: Plenty of Insight, Ready for Real Action',
    },
    analysis: {
      vi: 'Sự kết hợp này khẳng định bạn đã tích lũy đủ nền tảng lý thuyết để bước qua khúc mắc hiện tại. Rào cản duy nhất không còn nằm ở việc thiếu thông tin mới, mà là dũng khí tra chìa khóa vào thực tế dù kết quả đầu tiên có thể chưa hoàn mỹ.',
      en: 'You already hold the insight needed to open this lock. Further reading stalls growth; turning the key in real life creates the real breakthrough.',
    },
  },
  'sym_057+mountain': {
    headline: {
      vi: 'Ba lô nặng & Ngọn núi: Tham vọng cao bị ghìm bởi trách nhiệm thừa',
      en: 'Heavy Backpack & Mountain: Climbing Loaded With Extra Weight',
    },
    analysis: {
      vi: 'Bạn đang cố chinh phục một mục tiêu rất dốc trong khi vẫn tự nguyện đeo sau lưng hàng loạt kỳ vọng phụ và trách nhiệm của người khác. Trước khi tăng tốc bước tiếp, việc cấp bách nhất là tháo bớt nửa chiếc ba lô không thực sự thuộc về bạn.',
      en: 'You are scaling a steep aim while voluntarily carrying others’ leftover expectations. Unpacking unnecessary cargo beats pushing harder uphill.',
    },
  },
  'sym_117+sym_122': {
    headline: {
      vi: 'Lái xe mất phanh & Điện thoại hỏng: Quá tải tốc độ đi kèm mất kết nối',
      en: 'Failing Brakes & Broken Phone: Speeding Ahead Out of Reach',
    },
    analysis: {
      vi: 'Hai hình ảnh này ghép thành một bức tranh rất rõ: nhịp công việc hoặc cảm xúc đang lao nhanh hơn tầm kiểm soát, trong khi bạn lại cảm thấy không ai nghe hoặc không tìm được sự trợ giúp kịp thời. Hãy chủ động giảm tốc và chuyển từ tự gồng sang lên tiếng rõ ràng.',
      en: 'Momentum is outpacing your comfort zone while support feels unreachable. Slow down deliberately and ask for direct, real-world clarity instead of navigating solo.',
    },
  },
  'sym_120+sym_133': {
    headline: {
      vi: 'Máy bay & Sân bay: Tâm thế chuyển giao giữa hai chương lớn',
      en: 'Airplane & Airport: Standing Between Two Major Chapters',
    },
    analysis: {
      vi: 'Giấc mơ khắc họa rõ trạng thái chờ khởi hành trước một bước ngoặt. Thay vì dằn vặt nỗi lo trễ chuyến, hãy kiểm tra gọn những việc chuẩn bị thiết thực nhất hôm nay và giữ lòng cởi mở đón chặng mới.',
      en: 'Clearly marks a threshold between chapters. Focus on packing practical essentials rather than spiraling over boarding anxiety.',
    },
  },
  'sym_133+sym_134': {
    headline: {
      vi: 'Sân bay & Vali nặng: Muốn đi xa nhưng còn mang theo quá nhiều chuyện cũ',
      en: 'Airport & Heavy Luggage: Ready to Depart, Weighted by Past Cargo',
    },
    analysis: {
      vi: 'Bạn đang sẵn sàng cho một bước chuyển mới nhưng hành trang cảm xúc vẫn nặng trĩu những nuối tiếc hay trách nhiệm quá hạn. Chỉ khi mạnh dạn mở vali và bỏ lại bớt thứ không còn dùng, hành trình tiếp theo mới nhẹ nhàng.',
      en: 'New horizons beckon, yet lingering regrets and excess obligation weigh down takeoff. Repack intentionally before boarding.',
    },
  },
  'sym_129+sym_124': {
    headline: {
      vi: 'Nghĩa trang & Quần áo mới: Khép lại quá khứ để khoác vai trò mới',
      en: 'Cemetery & New Clothes: Honoring an Ending While Stepping Into Renewal',
    },
    analysis: {
      vi: 'Một tổ hợp chuyển hóa sâu sắc: tâm trí bạn đang chính thức đặt xuống một hình ảnh cũ đã hoàn thành sứ mệnh để sẵn sàng khoác lên sự tự tin và vai trò tươi mới hơn.',
      en: 'Deeply restorative pairing: an outdated identity quietly rests so fresher confidence and new roles can step forward cleanly.',
    },
  },
  'sym_138+sym_139': {
    headline: {
      vi: 'Dao kéo & Dây xích: Tinh thần sẵn sàng cắt đứt rào cản kìm hãm',
      en: 'Knife/Scissors & Chains: Decisive Readiness to Cut Old Limits',
    },
    analysis: {
      vi: 'Cặp biểu tượng này khẳng định bạn đã không còn muốn cam chịu những ràng buộc gò bó nữa. Một ranh giới điềm tĩnh, dứt khoát ngay tuần này sẽ mở khóa không gian thở đáng giá.',
      en: 'Signals genuine readiness to sever outdated restrictions. One calm, firm boundary creates immediate breathing room.',
    },
  },
  'sym_131+sym_136': {
    headline: {
      vi: 'Trường học cũ & Bức ảnh cũ: Đối chiếu con người hôm nay với ký ức nền tảng',
      en: 'Old Classroom & Photos: Reconciling Past Standards With Present Growth',
    },
    analysis: {
      vi: 'Tiềm thức kéo bạn về điểm xuất phát để soi lại xem bạn đã tiến xa đến đâu — đồng thời nhắc rằng mình không còn cần phải sống theo “phiếu điểm” cũ của tuổi trẻ nữa.',
      en: 'Looks back to highlight how far you have grown — freeing you from outdated rules or report cards from youth.',
    },
  },
  'sym_126+sym_132': {
    headline: {
      vi: 'Phòng ngủ & Văn phòng: Ranh giới nghỉ ngơi bị công việc xâm lấn',
      en: 'Bedroom & Office: Work Spillover Crowding Out True Recovery',
    },
    analysis: {
      vi: 'Hai không gian vốn phải tách bạch đang đè chồng lên nhau trong mơ — tín hiệu thẳng thắn rằng não bộ không thực sự “tan ca” khi tối xuống. Thiết lập lại giờ tắt máy rõ ràng sẽ cải thiện chất lượng giấc ngủ tức thì.',
      en: 'Two opposite spaces collapsing into one reveal thin boundaries keeping your mind clocked in overnight. Rebuilding a firm shutdown ritual restores deep rest fast.',
    },
  },
  'sym_128+sym_140': {
    headline: {
      vi: 'Không gian linh thiêng & Mất điện: Tìm ánh sáng tĩnh lặng khi bên ngoài tạm tối',
      en: 'Sacred Space & Blackout: Finding Quiet Inner Light Amid Uncertainty',
    },
    analysis: {
      vi: 'Khi dữ kiện bên ngoài chưa sáng rõ, giấc mơ dẫn bạn vào khoảng lặng của lương tâm và giá trị lõi. Chính sự điềm tĩnh này mới là ngọn đèn bền nhất đưa bạn qua giai đoạn mờ sương.',
      en: 'When outward answers go dim, turning quietly inward to core ethics and stillness steadies the entire path.',
    },
  },
  'sym_142+sym_150': {
    headline: {
      vi: 'Người yêu cũ & Mối tình đầu: Nỗi nhớ về phiên bản hồn nhiên trước những vết xước',
      en: 'Ex-Partner & First Love: Longing for Unguarded Warmth Before Old Scars',
    },
    analysis: {
      vi: 'Hai hình bóng quá khứ cùng xuất hiện cho thấy tâm trí không hẳn muốn quay lại với một con người cụ thể, mà đang nhớ cảm giác yêu tin trọn vẹn, ít phòng bị. Hãy đem sự dịu dàng ấy quay về làm mới đời sống hiện tại thay vì sống ngược về kỷ niệm.',
      en: 'Two past faces converging usually points toward missing open-hearted simplicity rather than any literal person. Carry that tenderness gently forward into today.',
    },
  },
  'sym_144+sym_149': {
    headline: {
      vi: 'Cãi vã với cha mẹ & Bị phớt lờ: Nhu cầu vừa tự chủ vừa thực sự được lắng nghe',
      en: 'Arguing with Parents & Feeling Unheard: Autonomy Meeting a Need to Be Seen',
    },
    analysis: {
      vi: 'Cặp biểu tượng này làm nổi bật cảm giác vừa muốn khẳng định lựa chọn riêng, vừa khao khát được người thân thấu hiểu thật lòng. Sự bình tĩnh và nói thẳng 1 nhu cầu rõ ràng sẽ hiệu quả hơn cả tranh luận gay gắt lẫn im lặng chịu đựng.',
      en: 'Tension beside invisibility reveals a dual longing: to own adult choices while still being genuinely witnessed by family. Steady, plain honesty bridges both better than shouting or shutting down.',
    },
  },
  'sym_148+sym_166': {
    headline: {
      vi: 'Đám tang & Chia tay sân ga: Nghi thức trưởng thành để tiễn đưa một chặng đường cũ',
      en: 'Funeral & Station Farewell: A Dignified Closing Before the Next Route',
    },
    analysis: {
      vi: 'Hoàn toàn không mang điềm xui rủi — cả hai hình ảnh đều làm nhiệm vụ tâm lý tuyệt đẹp: công nhận nỗi tiếc nuối chân thật để bạn chính thức khép lại chương cũ và bước lên chuyến tàu kế tiếp với lòng nhẹ nhõm hơn.',
      en: 'Far from any omen, both images perform healthy closure — honoring genuine grief so you can board the next stretch of life lighter and clearer.',
    },
  },
  'sym_145+sym_162': {
    headline: {
      vi: 'Bế em bé & Gặp lại chính mình lúc nhỏ: Năng lượng tự chữa lành sâu sắc nhất',
      en: 'Holding a Baby & Meeting Your Younger Self: Deep Self-Parenting & Renewal',
    },
    analysis: {
      vi: 'Đây là tổ hợp chữa lành đặc biệt đẹp trong tâm lý học chiều sâu: bạn đã đủ trưởng thành, vững chãi để tự ôm lấy và chở che cho phần mềm yếu non nớt nhất của chính mình. Hãy giữ gìn sự dịu dàng kiên nhẫn ấy cho hành trình sắp tới.',
      en: 'A deeply restorative motif: your steadier adult self is finally stepping in to cherish and protect the tenderest younger corner within.',
    },
  },
  'sym_143+sym_153': {
    headline: {
      vi: 'Phản bội tình cảm & Bạn thân quay lưng: Nỗi lo rạn nứt lòng tin cần được kiểm chứng bằng thực tế',
      en: 'Infidelity & Friend Betrayal: Heightened Trust Alarm Seeking Calm Reality Checks',
    },
    analysis: {
      vi: 'Khi hai nỗi sợ bị phản bội chồng lên nhau, hệ thần kinh xã hội đang bật báo động quá mức — thường sau giai đoạn mệt mỏi hoặc nhạy cảm về giá trị bản thân. Tách rõ cảm xúc mơ và bằng chứng đời thật trước khi kết luận về bất kỳ ai.',
      en: 'Double betrayal imagery signals an overworked social threat alarm rather than automatic waking deceit. Separate raw dream dread from steady real-world facts before acting.',
    },
  },
  'sym_154+sym_165': {
    headline: {
      vi: 'Bữa cơm gia đình & Trò chuyện xuyên đêm: Nhu cầu kết nối chân thật, không mặt nạ',
      en: 'Family Dinner & Late-Night Talk: Hunger for Genuine, Unguarded Belonging',
    },
    analysis: {
      vi: 'Sự giao thoa giữa mâm cơm ấm áp và cuộc tâm sự thâu đêm chỉ rõ điều tâm trí bạn trân quý nhất lúc này: không phải thành tích phô trương, mà là những khoảng thời gian ngồi cạnh nhau thật sự hiện diện và thấu hiểu.',
      en: 'Warmth at the table beside honest midnight candor reminds you what matters most now: rare, unhurried presence with people who truly know you.',
    },
  },
  'sym_167+sym_169': {
    headline: {
      vi: 'Mất việc & Nợ nần: Nỗi lo an toàn tài chính đang phóng đại dưới áp lực dài ngày',
      en: 'Job Loss & Debt: Security Alarm Amplified by Prolonged Pressure',
    },
    analysis: {
      vi: 'Hai biểu tượng căng thẳng nghề nghiệp – tiền bạc đi cùng nhau cho thấy hệ thần kinh đang gồng quá mức để bảo vệ cảm giác an toàn. Hãy tách nỗi lo mơ hồ khỏi con số thật trên giấy và lập ngay 1 bước củng cố dự phòng nhỏ nhất.',
      en: 'Both motifs converging reveal nervous-system overload around safety, not impending ruin. Put exact numbers on paper today to shrink vague panic into one calm action.',
    },
  },
  'sym_172+sym_173': {
    headline: {
      vi: 'Nhà sập & Xây nhà mới: Tháo dỡ cấu trúc cũ để kiến thiết nền móng bền vững hơn',
      en: 'Collapsing Walls & Building Anew: Clearing Outgrown Frames for Stronger Ground',
    },
    analysis: {
      vi: 'Đây là tổ hợp chuyển hóa cực kỳ rõ nét: một cách làm việc hay niềm tin cũ đã nứt vỡ hết công năng, nhường chỗ trực tiếp cho phiên bản vững chãi mà bạn đang tự tay xây dựng lại.',
      en: 'A striking transition pair: brittle old routines finally fall away so your steadier adult blueprint can rise on honest foundation.',
    },
  },
  'sym_179+sym_180': {
    headline: {
      vi: 'Gieo hạt & Thu hoạch trái ngọt: Niềm tin lành mạnh vào quy luật tích lũy bền bỉ',
      en: 'Planting Seeds & Harvesting Fruit: Rewarding Rhythm of Patient Compounding',
    },
    analysis: {
      vi: 'Sự xuất hiện đồng thời của mùa gieo và mùa gặt khẳng định bạn đang đi đúng hướng đường dài: vừa biết trân trọng thành quả đã chín, vừa không quên gieo mầm cho chặng kế tiếp.',
      en: 'Holding sowing beside harvest confirms mature rhythm — savoring earned progress while steadily planting tomorrow’s next season.',
    },
  },
  'sym_175+sym_182': {
    headline: {
      vi: 'Phỏng vấn / Thuyết trình & Vượt qua kỳ thi khó: Tự tin bứt phá sau giai đoạn bị đánh giá',
      en: 'Interview & Passing a Tough Exam: Proved Competence Quieting Impostor Doubt',
    },
    analysis: {
      vi: 'Cặp biểu tượng này cho thấy tâm trí bạn vừa đi qua hồi hộp và bắt đầu công nhận thực lực thật sự của chính mình. Đừng quên ghi nhận cột mốc này thay vì lao ngay vào lo âu mới.',
      en: 'Tension shifting into earned relief proves your preparation holds up under real eyes. Claim the win cleanly before chasing the next bar.',
    },
  },
  'sym_185+sym_189': {
    headline: {
      vi: 'Ngã tư đông đúc & Lái xe không đèn: Tạm giảm tốc để lấy lại tầm nhìn rõ trước khi rẽ',
      en: 'Busy Intersection & Driving Blind: Slow Down Until Facts Light the Turn',
    },
    analysis: {
      vi: 'Khi vừa có quá nhiều lựa chọn vừa thiếu dữ kiện rõ ràng, trực giác nhắc bạn không được đạp ga theo áp lực đám đông. Tắt nhiễu bên ngoài và kiểm chứng sự thật trước khi quyết định.',
      en: 'Crowded choices paired with dim visibility call for easing off the gas immediately — filter outside noise and gather clear facts first.',
    },
  },
  'sym_190+sym_191': {
    headline: {
      vi: 'Dọn dẹp rác bừa bộn & Tìm thấy kho báu: Giá trị thật lộ diện sau khi thanh lọc điều thừa',
      en: 'Clearing Clutter & Hidden Treasure: Fresh Value Revealed After Letting Go',
    },
    analysis: {
      vi: 'Một thông điệp thực tiễn tuyệt đẹp: ý tưởng quý giá và năng lượng mới chỉ thực sự xuất hiện khi bạn dứt khoát dọn bỏ đống đầu việc vặt và mối lo cũ đang chiếm chỗ.',
      en: 'A crisp practical insight: your sharpest energy and ideas sit right beneath the messy clutter waiting to be cleared out.',
    },
  },
  'sym_192+sym_211': {
    headline: {
      vi: 'Hoa sen nở & Nước suối trong vắt: Sự minh mẫn thanh khiết sau khi gạn lọc ồn ào',
      en: 'Lotus & Clear Spring Water: Lucid Stillness After Settling the Mud',
    },
    analysis: {
      vi: 'Cặp biểu tượng này phản ánh trạng thái nội tâm rất hiếm và đẹp: bạn đang nhìn thấy bản chất vấn đề rõ tận đáy mà vẫn giữ được sự bình an, không nhiễm cay đắng từ hoàn cảnh xung quanh.',
      en: 'A rare, lucid pairing: seeing straight to the clear bottom while keeping poise unstained by surrounding noise.',
    },
  },
  'sym_197+sym_198': {
    headline: {
      vi: 'Núi lửa phun trào & Sóng thần: Hai luồng cảm xúc nén chặt chạm ngưỡng tràn bờ',
      en: 'Volcano & Tsunami: Stacked Tension Breaking Both Fire and Water',
    },
    analysis: {
      vi: 'Khi cả lửa giận lẫn nỗi choáng ngợp xuất hiện cùng lúc, cơ thể đang báo động đỏ rằng bạn đã chịu đựng im lặng quá lâu. Ưu tiên xả áp an toàn ngay lập tức và lùi về khoảng nghỉ trước khi đối thoại lớn.',
      en: 'Fire meeting flood signals acute emotional saturation — discharge heat safely and climb to calm recovery before making big moves.',
    },
  },
  'sym_201+sym_202': {
    headline: {
      vi: 'Hương trầm & Tách trà nóng: Nghi thức sống chậm đưa tâm trí quay về hiện tại',
      en: 'Incense & Hot Tea: A Quiet Ritual Calling You Back to Presence',
    },
    analysis: {
      vi: 'Giấc mơ mang nét đẹp Á Đông sâu lắng: tiềm thức không cần thêm chiến thuật phức tạp nào nữa mà chỉ khao khát một khoảng nghỉ thật sự tĩnh tại, ấm áp và không vội vã.',
      en: 'Pure contemplative ease: your mind asks for less strategy and one honest, warm sanctuary free from hurry.',
    },
  },
  'sym_203+sym_212': {
    headline: {
      vi: 'Cá chép ngược dòng & Cây cầu gỗ: Kiên trì bền bỉ nối liền sang chặng trưởng thành mới',
      en: 'Koi Upstream & Wooden Bridge: Steady Grit Crossing into New Ground',
    },
    analysis: {
      vi: 'Sự giao thoa giữa nghị lực ngược dòng và nhịp cầu mộc khẳng định bạn đang tự tay xây lối vượt khó bền vững. Giữ nhịp đều đặn từng bước, không nóng vội mà cũng không bỏ dở giữa chừng.',
      en: 'Resilience meets calm crossing — steady daily rhythm carries you safely past choppy current into calmer ground.',
    },
  },
  'sym_209+sym_210': {
    headline: {
      vi: 'Lá vàng rơi & Băng tan mùa xuân: Quy luật buông điều cũ để đón sinh khí mới',
      en: 'Falling Leaves & Melting Ice: Natural Turning from Release to Renewal',
    },
    analysis: {
      vi: 'Hai mùa tưởng đối lập lại hoàn thiện nhau: chính sự can đảm thả rơi những thói quen hay nỗi buồn cũ giúp lớp băng trì trệ bên trong bắt đầu tan chảy để đón nhựa sống mới.',
      en: 'Release unlocks thaw: letting expired leaves drop creates warmth for frozen energy to move smoothly again.',
    },
  },
  'sym_213+sym_214': {
    headline: {
      vi: 'Đỉnh núi phủ mây & Hang đá có tia sáng: Hy vọng mở lối ngay cả khi tầm xa còn mờ sương',
      en: 'Misty Peak & Lit Cave: Clear Breakthrough Guiding Steps Through Uncertainty',
    },
    analysis: {
      vi: 'Bạn chưa cần thấy rõ toàn bộ đỉnh núi phía xa; chỉ cần đi theo đúng tia sáng khả thi đang lọt vào ngay trước mặt, từng lớp sương mờ sẽ tự động lùi lại sau mỗi bước chân.',
      en: 'You need not see the entire summit through cloud — follow the single bright opening already lit right in front of you.',
    },
  },
  'sym_217+sym_218': {
    headline: {
      vi: 'Mọc cánh & Đi xuyên qua tường: Phá vỡ giới hạn cũ bằng tư duy tự do hoàn toàn mới',
      en: 'Growing Wings & Walking Through Walls: Outgrowing Perceived Limits',
    },
    analysis: {
      vi: 'Tổ hợp siêu thực đầy phóng khoáng này xác nhận nhiều rào cản trước mặt chỉ là thói quen cũ trong suy nghĩ. Khi bạn đổi góc nhìn lên cao hơn, những bức tường từng tưởng kín bỗng tự động mở lối.',
      en: 'This liberating pair signals old mental ceilings giving way — shifting altitude turns rigid habits into passable space.',
    },
  },
  'sym_220+sym_241': {
    headline: {
      vi: 'Nhìn thấy mình ngủ & Thức giấc trong mơ: Tầng tự nhận thức sáng suốt hiếm có',
      en: 'Seeing Yourself Sleeping & Lucid Awakening: Peak Conscious Self-Observation',
    },
    analysis: {
      vi: 'Bạn đang đạt khả năng tách nhẹ khỏi kịch bản căng thẳng để quan sát chính mình bằng con mắt điềm tĩnh, bao dung. Đây là thời điểm lý tưởng để viết lại một thói quen tự động không còn phục vụ bạn.',
      en: 'A rare metacognitive turning point: stepping awake inside automatic scripts gives you calm power to rewrite tired habits.',
    },
  },
  'sym_221+sym_222': {
    headline: {
      vi: 'Chân nặng như chì & Mất giọng: Cơ thể kiệt sức đi kèm nhu cầu bày tỏ bị kìm nén',
      en: 'Heavy Legs & Lost Voice: Fatigue Meeting Unspoken Words',
    },
    analysis: {
      vi: 'Cả di chuyển lẫn lời nói đều tạm khựng lại cho thấy bạn đang chịu tải quá nhiều một mình mà chưa dám nói thẳng. Ngủ bù sớm và chia sẻ một câu thật ngắn gọn sẽ giải phóng áp lực ngay.',
      en: 'Stalled steps beside silence flag quiet exhaustion from carrying unspoken needs solo. Rest early and share one plain sentence.',
    },
  },
  'sym_231+sym_233': {
    headline: {
      vi: 'Lạc trong mê cung & Cầm ngọn đuốc: Đủ ánh sáng tự chủ để tự phá vòng lặp suy nghĩ',
      en: 'Labyrinth & Torchlight: Steady Inner Clarity Lighting the Way Out',
    },
    analysis: {
      vi: 'Bạn không bị kẹt hoàn toàn trong bóng tối — ngọn đuốc tỉnh táo ngay trên tay nhắc bạn ngừng xoay vòng đoán mò, chỉ cần soi rõ và bước đúng một ngã rẽ thực tế trước mặt.',
      en: 'You already carry the clarity needed to escape rumination loops — focus strictly on the next lit turn right beside your feet.',
    },
  },
  'sym_236+sym_235': {
    headline: {
      vi: 'Tháo bỏ mặt nạ & Mực viết biến mất: Khao khát sống thật đi kèm nỗi sợ chưa được thấu hiểu',
      en: 'Mask & Vanishing Ink: Longing for Authenticity Meets Fear of Going Unheard',
    },
    analysis: {
      vi: 'Cặp biểu tượng chạm đúng vào vết xước tinh tế nhất của giao tiếp: bạn muốn thôi diễn vai nhưng lại ngại bày tỏ xong chẳng ai đón nhận. Hãy bắt đầu sống thật ở không gian nhỏ an toàn nhất trước.',
      en: 'Reveals delicate honesty meeting doubt over being received — start dropping performance gently inside your safest trusted space first.',
    },
  },
  'sym_239+sym_240': {
    headline: {
      vi: 'Ngồi thiền trên đồi & Cầu vồng đôi sau bão: Sự bình an trưởng thành sau giông gió',
      en: 'Hilltop Meditation & Double Rainbow: Grounded Peace Following Hard Weather',
    },
    analysis: {
      vi: 'Đây là tổ hợp khép lại trọn vẹn nhất: giữ được tâm tĩnh lặng trên cao sau khi đã đi qua mưa bão giúp bạn nhìn thấy rõ vẻ đẹp gấp đôi đang nở ra trước mắt.',
      en: 'A serene synthesis: quiet poise earned through tough rain opens clear gratitude for doubled calm ahead.',
    },
  },
};

type PsychAxis = 'structure' | 'emotion' | 'direction' | 'pressure' | 'insight' | 'bond' | 'vitality';

const SYMBOL_AXIS: Record<string, PsychAxis> = {
  water: 'emotion',
  flying: 'direction',
  'old-house': 'structure',
  forest: 'direction',
  moonlight: 'insight',
  path: 'direction',
  falling: 'pressure',
  fire: 'pressure',
  doorway: 'structure',
  'starry-sky': 'insight',
  rain: 'emotion',
  'ancient-tree': 'structure',
  river: 'emotion',
  mountain: 'pressure',
  mirror: 'insight',
  darkness: 'emotion',
  light: 'insight',
  key: 'insight',
  staircase: 'direction',
  garden: 'vitality',
  bell: 'insight',
  birds: 'vitality',
  flower: 'vitality',
  clock: 'pressure',
  mist: 'direction',
  sym_034: 'direction',
  sym_035: 'pressure',
  sym_036: 'structure',
  sym_037: 'insight',
  sym_038: 'emotion',
  sym_039: 'structure',
  sym_040: 'direction',
  sym_041: 'bond',
  sym_042: 'direction',
  sym_043: 'vitality',
  sym_044: 'emotion',
  sym_045: 'bond',
  sym_046: 'vitality',
  sym_047: 'insight',
  sym_048: 'bond',
  sym_049: 'structure',
  sym_050: 'bond',
  sym_051: 'structure',
  sym_052: 'vitality',
  sym_053: 'direction',
  sym_054: 'insight',
  sym_055: 'vitality',
  sym_056: 'emotion',
  sym_057: 'pressure',
  sym_058: 'vitality',
  sym_059: 'pressure',
  sym_060: 'pressure',
  sym_061: 'vitality',
  sym_062: 'bond',
  sym_063: 'pressure',
  sym_064: 'emotion',
  sym_065: 'structure',
  sym_066: 'bond',
  sym_067: 'emotion',
  sym_068: 'vitality',
  sym_069: 'pressure',
  sym_070: 'bond',
  sym_071: 'vitality',
  sym_072: 'bond',
  sym_073: 'bond',
  sym_074: 'pressure',
  sym_075: 'structure',
  sym_076: 'pressure',
  sym_077: 'insight',
  sym_078: 'pressure',
  sym_079: 'pressure',
  sym_080: 'bond',
  sym_081: 'insight',
  sym_082: 'direction',
  sym_083: 'structure',
  sym_084: 'bond',
  sym_085: 'bond',
  sym_086: 'direction',
  sym_087: 'direction',
  sym_088: 'emotion',
  sym_089: 'vitality',
  sym_090: 'pressure',
  sym_091: 'vitality',
  sym_092: 'bond',
  sym_093: 'insight',
  sym_094: 'pressure',
  sym_095: 'structure',
  sym_096: 'direction',
  sym_097: 'structure',
  sym_098: 'structure',
  sym_099: 'pressure',
  sym_100: 'pressure',
  sym_101: 'structure',
  sym_102: 'vitality',
  sym_103: 'insight',
  sym_104: 'emotion',
  sym_105: 'emotion',
  sym_106: 'pressure',
  sym_107: 'pressure',
  sym_108: 'pressure',
  sym_109: 'vitality',
  sym_110: 'insight',
  sym_111: 'emotion',
  sym_112: 'insight',
  sym_113: 'bond',
  sym_114: 'emotion',
  sym_115: 'vitality',
  sym_116: 'pressure',
  sym_117: 'direction',
  sym_118: 'direction',
  sym_119: 'pressure',
  sym_120: 'direction',
  sym_121: 'emotion',
  sym_122: 'bond',
  sym_123: 'bond',
  sym_124: 'structure',
  sym_125: 'direction',
  sym_126: 'vitality',
  sym_127: 'vitality',
  sym_128: 'insight',
  sym_129: 'structure',
  sym_130: 'vitality',
  sym_131: 'structure',
  sym_132: 'pressure',
  sym_133: 'direction',
  sym_134: 'pressure',
  sym_135: 'insight',
  sym_136: 'emotion',
  sym_137: 'vitality',
  sym_138: 'structure',
  sym_139: 'pressure',
  sym_140: 'insight',
  sym_141: 'emotion',
  sym_142: 'bond',
  sym_143: 'bond',
  sym_144: 'bond',
  sym_145: 'vitality',
  sym_146: 'insight',
  sym_147: 'direction',
  sym_148: 'structure',
  sym_149: 'emotion',
  sym_150: 'emotion',
  sym_151: 'vitality',
  sym_152: 'bond',
  sym_153: 'bond',
  sym_154: 'bond',
  sym_155: 'emotion',
  sym_156: 'structure',
  sym_157: 'vitality',
  sym_158: 'bond',
  sym_159: 'emotion',
  sym_160: 'structure',
  sym_161: 'pressure',
  sym_162: 'insight',
  sym_163: 'pressure',
  sym_164: 'bond',
  sym_165: 'insight',
  sym_166: 'direction',
  sym_167: 'pressure',
  sym_168: 'vitality',
  sym_169: 'pressure',
  sym_170: 'vitality',
  sym_171: 'structure',
  sym_172: 'structure',
  sym_173: 'pressure',
  sym_174: 'direction',
  sym_175: 'pressure',
  sym_176: 'pressure',
  sym_177: 'pressure',
  sym_178: 'structure',
  sym_179: 'vitality',
  sym_180: 'vitality',
  sym_181: 'direction',
  sym_182: 'vitality',
  sym_183: 'pressure',
  sym_184: 'insight',
  sym_185: 'direction',
  sym_186: 'direction',
  sym_187: 'structure',
  sym_188: 'pressure',
  sym_189: 'direction',
  sym_190: 'insight',
  sym_191: 'structure',
  sym_192: 'insight',
  sym_193: 'emotion',
  sym_194: 'insight',
  sym_195: 'vitality',
  sym_196: 'vitality',
  sym_197: 'pressure',
  sym_198: 'pressure',
  sym_199: 'structure',
  sym_200: 'bond',
  sym_201: 'insight',
  sym_202: 'vitality',
  sym_203: 'direction',
  sym_204: 'insight',
  sym_205: 'vitality',
  sym_206: 'vitality',
  sym_207: 'vitality',
  sym_208: 'emotion',
  sym_209: 'emotion',
  sym_210: 'vitality',
  sym_211: 'insight',
  sym_212: 'direction',
  sym_213: 'direction',
  sym_214: 'insight',
  sym_215: 'vitality',
  sym_216: 'emotion',
  sym_217: 'direction',
  sym_218: 'direction',
  sym_219: 'emotion',
  sym_220: 'insight',
  sym_221: 'pressure',
  sym_222: 'pressure',
  sym_223: 'vitality',
  sym_224: 'vitality',
  sym_225: 'emotion',
  sym_226: 'emotion',
  sym_227: 'vitality',
  sym_228: 'structure',
  sym_229: 'insight',
  sym_230: 'insight',
  sym_231: 'pressure',
  sym_232: 'direction',
  sym_233: 'insight',
  sym_234: 'insight',
  sym_235: 'bond',
  sym_236: 'bond',
  sym_237: 'vitality',
  sym_238: 'pressure',
  sym_239: 'insight',
  sym_240: 'vitality',
  sym_241: 'insight',
};

const AXIS_LABEL: Record<PsychAxis, BilingualText> = {
  structure: {vi: 'cấu trúc nội tâm & ranh giới', en: 'inner structure & boundaries'},
  emotion: {vi: 'dòng cảm xúc & tầng vô thức', en: 'emotional tide & unconscious'},
  direction: {vi: 'định hướng & chuyển giao', en: 'direction & transition'},
  pressure: {vi: 'áp lực & cơ chế phòng vệ', en: 'pressure & defense reflex'},
  insight: {vi: 'nhận thức & giá trị lõi', en: 'clarity & core values'},
  bond: {vi: 'mối quan hệ & sự bày tỏ thật', en: 'bonds & authentic expression'},
  vitality: {vi: 'sinh khí & quá trình chuyển hóa', en: 'vitality & renewal'},
};

function buildSymbolicInteractions(
  matchedSymbols: DreamSymbol[],
  tone: ModifierTone
): SymbolicInteraction[] {
  if (matchedSymbols.length < 2) return [];
  const results: SymbolicInteraction[] = [];
  const usedPairs = new Set<string>();

  // 1. Check curated high-precision pairs first
  for (let i = 0; i < matchedSymbols.length; i++) {
    for (let j = i + 1; j < matchedSymbols.length; j++) {
      const a = matchedSymbols[i].id;
      const b = matchedSymbols[j].id;
      const key = [a, b].sort().join('+');
      if (PAIRWISE_INTERACTIONS[key]) {
        results.push({
          symbolIds: [a, b],
          ...PAIRWISE_INTERACTIONS[key],
        });
        usedPairs.add(key);
        if (results.length >= 2) return results;
      }
    }
  }

  // 2. Dynamic axis-interaction synthesis if fewer than 2 curated pairs matched
  if (results.length === 0) {
    const first = matchedSymbols[0];
    const second = matchedSymbols[1];
    const axisA = SYMBOL_AXIS[first.id] ?? 'emotion';
    const axisB = SYMBOL_AXIS[second.id] ?? 'insight';
    const nameAVi = first.name.vi.split('/')[0].trim();
    const nameBVi = second.name.vi.split('/')[0].trim();
    const nameAEn = first.name.en.split('/')[0].trim();
    const nameBEn = second.name.en.split('/')[0].trim();

    let viDynamic: string;
    let enDynamic: string;

    if (axisA === axisB) {
      viDynamic = `Cả “${nameAVi}” và “${nameBVi}” cùng đánh thẳng vào trục ${AXIS_LABEL[axisA].vi}. Việc tiềm thức lặp lại cùng một chủ đề qua hai hình ảnh khác nhau cho thấy đây đang là nút thắt trung tâm chiếm phần lớn năng lượng ngầm của bạn lúc này — khó giải quyết nếu chỉ tiếp tục né tránh bằng suy nghĩ bề mặt.`;
      enDynamic = `Both “${nameAEn}” and “${nameBEn}” hammer the exact same axis (${AXIS_LABEL[axisA].en}). Repeating one theme through twin motifs proves it holds the central emotional charge behind your current week.`;
    } else if (tone === 'turbulent') {
      viDynamic = `Trong sắc thái áp lực cao, “${nameAVi}” (${AXIS_LABEL[axisA].vi}) đang va chạm trực diện với “${nameBVi}” (${AXIS_LABEL[axisB].vi}). Nói cách khác, phần bạn đang cố kiểm soát ở lĩnh vực này đang gây xáo trộn sang lĩnh vực kia — giải pháp thực tế là tách riêng từng đầu mối thay vì giải quyết dồn một lúc.`;
      enDynamic = `Under high pressure, “${nameAEn}” (${AXIS_LABEL[axisA].en}) collides directly with “${nameBEn}” (${AXIS_LABEL[axisB].en}). Strain in one sphere is spilling straight into the other — separate the two tangles rather than tackling both blindly.`;
    } else if (tone === 'serene') {
      viDynamic = `Dưới sắc thái tĩnh tại, “${nameAVi}” (${AXIS_LABEL[axisA].vi}) và “${nameBVi}” (${AXIS_LABEL[axisB].vi}) đang nâng đỡ lẫn nhau. Tiềm thức ghi nhận bạn đang học được cách kết nối nhu cầu thực tế với sự hiểu biết chín chắn thay vì để chúng kéo ngược chiều nhau như trước.`;
      enDynamic = `In calm tone, “${nameAEn}” (${AXIS_LABEL[axisA].en}) and “${nameBEn}” (${AXIS_LABEL[axisB].en}) reinforce each other cleanly — signaling mature alignment between real needs and clear perspective.`;
    } else {
      viDynamic = `Giấc mơ đặt “${nameAVi}” (${AXIS_LABEL[axisA].vi}) đối diện với “${nameBVi}” (${AXIS_LABEL[axisB].vi}). Trong tâm lý học Jung, việc ghép hai trục khác nhau đòi hỏi bạn quan sát sự cân bằng: đừng để một bên lấn át hoàn toàn bên còn lại trong quyết định hiện tại.`;
      enDynamic = `Placing “${nameAEn}” (${AXIS_LABEL[axisA].en}) beside “${nameBEn}” (${AXIS_LABEL[axisB].en}) invites Jungian balance: verify that one priority is not silencing the other in your current choice.`;
    }

    results.push({
      symbolIds: [first.id, second.id],
      headline: {
        vi: `Giao thoa: ${nameAVi} & ${nameBVi}`,
        en: `Synthesis: ${nameAEn} & ${nameBEn}`,
      },
      analysis: {vi: viDynamic, en: enDynamic},
    });
  }

  return results;
}

/**
 * Generate 3 sharp Gestalt Dialogue self-inquiry questions tailored to detected symbols + modifier tone.
 */
function buildGestaltDialogue(
  matchedSymbols: DreamSymbol[],
  modifier: ModifierAnalysis
): BilingualText[] {
  const questions: BilingualText[] = [];

  if (matchedSymbols.length > 0) {
    // 1. Primary symbol's sharp direct prompt
    questions.push(matchedSymbols[0].prompt);

    // 2. Classic Gestalt "I am the object/figure" projection inquiry
    const targetSym = matchedSymbols[1] ?? matchedSymbols[0];
    const targetVi = targetSym.name.vi.split('/')[0].trim();
    const targetEn = targetSym.name.en.split('/')[0].trim();
    questions.push({
      vi: `Hãy thử đóng vai chính “${targetVi}” trong giấc mơ và nói một câu bắt đầu bằng: “Tôi xuất hiện ở đây hôm nay vì bạn đang cứ cố tình…” — câu trả lời bật ra đầu tiên không qua suy nghĩ là gì?`,
      en: `Speak aloud in first person as “${targetEn}” and finish this sentence fast: “I showed up tonight because you keep pretending…” — what unedited truth spills out first?`,
    });

    // 3. Tone-calibrated behavioral confrontation prompt
    if (modifier.tone === 'turbulent' || modifier.tone === 'mixed') {
      questions.push({
        vi: 'Trong 7 ngày qua, hành động né tránh hoặc gồng giữ nào của chính bạn đã trực tiếp đổ thêm áp suất vào cảnh hỗn loạn này?',
        en: 'Over the past seven days, which specific habit of avoidance or over-control quietly added pressure to this exact scene?',
      });
    } else if (modifier.tone === 'serene') {
      questions.push({
        vi: 'Khoảnh khắc bình yên này cho thấy điều gì bạn đã thực sự sẵn sàng buông tay hoặc tha thứ — và bước giữ vững nó trong tuần này là gì?',
        en: 'What does this rare ease confirm you are genuinely ready to release — and how will you protect that footing this week?',
      });
    } else {
      questions.push({
        vi: 'Nếu phải tóm tắt xung đột cốt lõi giữa điều bạn ĐANG LÀM mỗi ngày và điều giấc mơ ĐANG CHỈ RA bằng một câu thẳng thắn, bạn sẽ viết gì?',
        en: 'In one blunt line, what is the core contradiction between how you spend your days and what this dream keeps putting in front of you?',
      });
    }
  } else {
    questions.push(
      {
        vi: 'Đâu là khoảnh khắc khiến cơ thể bạn thấy rõ phản ứng nhất (tức ngực, nhẹ lòng, muốn quay đi) khi kể lại giấc mơ này?',
        en: 'Which exact moment in retelling this dream triggered the clearest physical shift in your chest, jaw, or gut?',
      },
      {
        vi: 'Hãy chọn một đồ vật hoặc nhân vật phụ tưởng như vô nghĩa nhất trong mơ — nếu nó đại diện cho một phần bị quên lãng của chính bạn, nó đang cần bạn thừa nhận điều gì?',
        en: 'Pick the smallest background detail from the dream — if it spoke for a neglected part of you, what would it demand you admit?',
      },
      {
        vi: 'Chuyện gì trong 72 giờ qua chưa được khép lại dứt khoát mà bạn cứ cố tự nhủ “thôi kệ đi”?',
        en: 'What minor friction from the past 72 hours stayed unclosed while you brushed it off with “whatever, forget it”?',
      }
    );
  }

  return questions.slice(0, 3);
}

const STRESS_SYMBOL_IDS = new Set([
  'falling',
  'sym_035',
  'sym_059',
  'sym_060',
  'sym_063',
  'sym_064',
  'sym_069',
  'sym_074',
  'sym_076',
  'sym_078',
  'sym_079',
  'sym_086',
  'sym_087',
  'sym_090',
  'sym_094',
  'sym_100',
  'sym_106',
  'sym_107',
  'sym_108',
  'sym_116',
  'sym_117',
  'sym_119',
  'sym_120',
  'sym_122',
  'sym_134',
  'sym_139',
  'sym_140',
  'sym_143',
  'sym_144',
  'sym_149',
  'sym_153',
  'sym_160',
  'sym_161',
  'sym_163',
  'sym_167',
  'sym_169',
  'sym_171',
  'sym_173',
  'sym_175',
  'sym_176',
  'sym_177',
  'sym_181',
  'sym_183',
  'sym_185',
  'sym_188',
  'sym_189',
  'sym_197',
  'sym_198',
  'sym_221',
  'sym_222',
  'sym_228',
  'sym_229',
  'sym_231',
  'sym_232',
  'sym_235',
  'sym_238',
]);

const LOSS_OR_REUNION_IDS = new Set([
  'sym_062',
  'sym_065',
  'sym_072',
  'sym_085',
  'sym_088',
  'sym_129',
  'sym_136',
  'sym_142',
  'sym_148',
  'sym_150',
  'sym_155',
  'sym_159',
  'sym_166',
  'sym_167',
  'sym_171',
  'sym_173',
  'sym_174',
  'sym_200',
  'sym_208',
  'sym_209',
  'sym_216',
  'sym_226',
  'sym_229',
  'sym_234',
]);

const MINDFUL_PRACTICES: Record<MindfulPractice['id'], MindfulPractice> = {
  breath_478: {
    id: 'breath_478',
    tone: 'calming',
    durationSeconds: 120,
    durationLabel: {vi: '2 phút', en: '2 min'},
    title: {vi: 'Thở 4-7-8 hạ nhịp căng thẳng', en: '4-7-8 Calming Breath'},
    subtitle: {
      vi: 'Giảm nhanh phản xạ báo động khi giấc mơ mang sắc thái gấp gáp, rượt đuổi hoặc áp lực cao.',
      en: 'Slows threat arousal after urgent, chasing, or high-pressure dreams.',
    },
    steps: [
      {
        vi: 'Ngồi thả lỏng lưng, hai chân bám phẳng xuống sàn, tách nhẹ hai hàm răng cách nhau 1–2mm.',
        en: 'Sit supported, feet flat on the floor, letting upper and lower teeth part slightly.',
      },
      {vi: 'Hít êm qua mũi đếm chậm 1–2–3–4.', en: 'Inhale gently through your nose for a slow count of 4.'},
      {vi: 'Giữ hơi tự nhiên không gồng ngực trong 7 nhịp.', en: 'Hold softly without chest tension for 7 counts.'},
      {
        vi: 'Thở ra dài qua miệng đếm 8 nhịp. Lặp lại 4–6 vòng đều đặn.',
        en: 'Exhale slowly through your mouth for 8 counts. Repeat 4–6 steady cycles.',
      },
    ],
  },
  grounding_hand: {
    id: 'grounding_hand',
    tone: 'grounding',
    durationSeconds: 120,
    durationLabel: {vi: '2 phút', en: '2 min'},
    title: {vi: 'Tiếp đất & Tách bạch quá khứ – hiện tại', en: 'Grounding & Present Anchor'},
    subtitle: {
      vi: 'Phù hợp khi giấc mơ gợi lại ký ức cũ, mất mát hoặc cảm giác nặng ngực kéo dài.',
      en: 'Stabilizes heavy echoes from past figures, grief, or sudden loss.',
    },
    steps: [
      {
        vi: 'Đặt một bàn tay ấm giữa ngực, theo dõi nhịp lên xuống thực tế của lồng ngực.',
        en: 'Place one warm palm at your sternum, tracking physical rise and fall.',
      },
      {
        vi: 'Nói thầm thật ngắn: “Đó là ký ức / giấc mơ, còn hôm nay tôi đang ngồi an toàn ở đây.”',
        en: 'Note quietly: “That was a dream or memory; right now I am seated safely here.”',
      },
      {
        vi: 'Mở mắt nhìn quanh và chạm mắt vào 3 vật thể vững chắc thật sự trong căn phòng.',
        en: 'Open your eyes and lock onto 3 solid real objects in the room.',
      },
      {
        vi: 'Thở ra dài 3 nhịp, hạ mềm hai vai xuống.',
        en: 'Take 3 long exhales while letting both shoulders drop heavily.',
      },
    ],
  },
  box_breath: {
    id: 'box_breath',
    tone: 'clarity',
    durationSeconds: 120,
    durationLabel: {vi: '2 phút', en: '2 min'},
    title: {vi: 'Thở vuông 4-4-4-4 định tâm rõ ràng', en: '4-4-4-4 Box Breathing Reset'},
    subtitle: {
      vi: 'Ổn định sự tỉnh táo khi giấc mơ mang tính đối chiếu hoặc chuyển pha.',
      en: 'Sharpens calm clarity when dreams surface transition or ambiguity.',
    },
    steps: [
      {vi: 'Giữ cột sống thẳng tự nhiên, thả mềm cơ bụng.', en: 'Rest your spine tall and soften your abdomen.'},
      {vi: 'Hít vào đều 4 giây → giữ hơi nhẹ 4 giây.', en: 'Inhale smoothly 4s → pause gently 4s.'},
      {vi: 'Thở ra chậm 4 giây → nghỉ nhẹ 4 giây cuối hơi.', en: 'Exhale calmly 4s → rest softly 4s.'},
      {
        vi: 'Duy trì 6–7 vòng để trả tâm trí về độ phẳng khách quan.',
        en: 'Hold 6–7 steady rounds until thoughts settle clearly.',
      },
    ],
  },
  gratitude_three: {
    id: 'gratitude_three',
    tone: 'gratitude',
    durationSeconds: 120,
    durationLabel: {vi: '2 phút', en: '2 min'},
    title: {vi: 'Neo giữ 3 bằng chứng vững vàng hôm nay', en: 'Three Grounded Anchors'},
    subtitle: {
      vi: 'Củng cố sắc thái tĩnh tại và sáng rõ sau giấc mơ chuyển hóa tích cực.',
      en: 'Reinforces steady calm after peaceful or integrating dreams.',
    },
    steps: [
      {vi: 'Hít sâu 2 nhịp chậm, cảm nhận sự nhẹ nhõm trong cơ thể.', en: 'Take 2 unhurried breaths noting real physical ease.'},
      {vi: 'Gọi tên 1 bước tiến thật sự bạn đã làm tốt tuần qua.', en: 'Name one genuine step forward handled well this week.'},
      {vi: 'Gọi tên 1 nơi chốn hoặc con người mang lại sự chân thật ấm áp.', en: 'Recall one grounded place or honest tie offering real warmth.'},
      {vi: 'Chọn 1 ưu tiên duy nhất đáng giữ vững trong hôm nay.', en: 'Commit calmly to one clear priority worth tending today.'},
    ],
  },
};

function selectMindfulPractice(
  mood: 1 | 2 | 3 | 4 | 5,
  matchedIds: string[],
  tone: ModifierTone
): MindfulPractice {
  const hasStress = matchedIds.some((id) => STRESS_SYMBOL_IDS.has(id));
  const hasLossOrReunion = matchedIds.some((id) => LOSS_OR_REUNION_IDS.has(id));

  if (mood <= 1 && hasLossOrReunion) return MINDFUL_PRACTICES.grounding_hand;
  if (mood <= 2 || hasStress || tone === 'turbulent') return MINDFUL_PRACTICES.breath_478;
  if (mood >= 4 && !hasLossOrReunion && tone !== 'mixed') return MINDFUL_PRACTICES.gratitude_three;
  if (mood === 3 && hasLossOrReunion) return MINDFUL_PRACTICES.grounding_hand;
  return MINDFUL_PRACTICES.box_breath;
}

/**
 * Scan dream title & content across all 233 symbols in DREAM_SYMBOLS.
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
    vi: 'Cảm giác nặng nề lúc vừa mở mắt xác nhận giấc mơ không chỉ là hình ảnh ngẫu nhiên mà đã chạm thẳng vào điểm chịu tải thật của hệ thần kinh.',
    en: 'Waking heavy confirms these images touched genuine nervous-system strain rather than passing sleep noise.',
  },
  2: {
    vi: 'Dư âm bất an khi thức dậy cho thấy có một xung đột chưa được giải quyết triệt để vẫn giữ trạng thái cảnh giác ngầm bên trong bạn.',
    en: 'Lingering waking unease indicates an unresolved inner conflict kept baseline vigilance switched on overnight.',
  },
  3: {
    vi: 'Trạng thái bình lặng khi thức dậy là lợi thế hiếm có: bạn đủ khoảng cách khách quan để bóc tách thông điệp giấc mơ mà không bị hoảng loạn.',
    en: 'Waking neutral grants clear distance to dissect these symbols honestly without emotional hijacking.',
  },
  4: {
    vi: 'Cảm giác nhẹ nhõm buổi sáng cho thấy quá trình sắp xếp lại ký ức và cảm xúc trong giấc ngủ REM vừa diễn ra khá mạch lạc.',
    en: 'Morning ease confirms REM sleep integrated recent tension cleanly rather than looping threat.',
  },
  5: {
    vi: 'Năng lượng tỉnh táo, sáng rõ là tín hiệu tốt lành của sự đồng pha giữa điều bạn thực sự muốn và hành động bạn đang thực hiện.',
    en: 'Vibrant morning clarity echoes strong alignment between real values and daily choices.',
  },
};

const PHASE_RHYTHM_NOTES: Record<number, BilingualText> = {
  0: {
    vi: 'Nhịp Trăng Non gợi bối cảnh khởi tạo — ưu tiên loại bỏ một thói quen cũ trước khi nhét thêm dự định mới.',
    en: 'The New Moon favors clearing stale baggage before piling on fresh ambitions.',
  },
  1: {
    vi: 'Trong pha Trăng Lưỡi Liềm Đầu Tháng, hãy kiểm chứng tín hiệu mới bằng những bước nhỏ thay vì vội kết luận.',
    en: 'Waxing Crescent favors testing emerging clues modestly before committing hard.',
  },
  2: {
    vi: 'Nhịp Thượng Huyền cân bằng sáng – tối nhắc bạn nhìn thẳng song song cả khát vọng lẫn giới hạn thực tế.',
    en: 'First Quarter splits light and dark — face ambition and real friction side by side.',
  },
  3: {
    vi: 'Pha Trăng Khuyết Đầu Tháng khuyến khích cắt gọt phần thừa để giữ lại đúng trọng tâm quyết định.',
    en: 'Waxing Gibbous favors trimming noise down to the decisive core.',
  },
  4: {
    vi: 'Độ sáng Trăng Tròn thường đẩy những cảm xúc âm ỉ lên bề mặt rõ rệt nhất — hãy quan sát thẳng thay vì đè nén lại.',
    en: 'Full Moon brightness often forces simmering themes above the surface — inspect them plainly.',
  },
  5: {
    vi: 'Pha Trăng Khuyết Cuối Tháng phù hợp cho việc rà soát rút kinh nghiệm thực tế từ giai đoạn vừa qua.',
    en: 'Waning Gibbous favors candid digestion of recent lessons.',
  },
  6: {
    vi: 'Dưới nhịp Hạ Huyền, việc buông dứt điểm một kỳ vọng không còn hợp lý sẽ trả lại rất nhiều khoảng thở.',
    en: 'Last Quarter favors dropping one outgrown expectation to recover breathing space.',
  },
  7: {
    vi: 'Cuối chu kỳ Trăng Lưỡi Liềm là lúc thu hẹp kích thích ngoài và củng cố lại chất lượng giấc ngủ thật.',
    en: 'Waning Crescent turns attention inward toward quiet recovery and deep sleep.',
  },
};

const AXIS_CORE_NEED: Record<PsychAxis, BilingualText> = {
  pressure: {
    vi: 'giảm tải áp lực gồng giữ và tách bạch trách nhiệm thực tế khỏi nỗi sợ bị phán xét',
    en: 'lowering acute self-pressure and separating real responsibility from fear of harsh judgment',
  },
  emotion: {
    vi: 'gọi tên thẳng cảm xúc đang dâng tràn thay vì tiếp tục nén nó xuống dưới sự bận rộn',
    en: 'naming surging emotion directly instead of burying it beneath busyness',
  },
  structure: {
    vi: 'thiết lập lại ranh giới riêng tư giữa bình an bên trong và kỳ vọng từ bên ngoài',
    en: 'rebuilding a firm boundary between private peace and external expectations',
  },
  direction: {
    vi: 'chốt một bước đi nhỏ rõ ràng thay vì ép bản thân nhìn thấy trọn vẹn cả chặng đường dài',
    en: 'choosing one clear next step rather than demanding full visibility across the entire horizon',
  },
  insight: {
    vi: 'tin vào dữ kiện bạn đã thấy rõ và ngừng trì hoãn một quyết định trung thực',
    en: 'trusting evidence already in view and stopping delay on one honest decision',
  },
  bond: {
    vi: 'bày tỏ ranh giới và nhu cầu thật thay vì cố duy trì vai diễn làm vừa lòng người khác',
    en: 'voicing genuine boundaries and needs instead of holding an agreeable facade',
  },
  vitality: {
    vi: 'nhường không gian cho phần mới đang hình thành thay vì bám chặt vào cấu trúc cũ đã chật',
    en: 'making real room for emerging energy instead of clinging to an outgrown shell',
  },
};

const AXIS_ADVICE_ACTION: Record<PsychAxis, BilingualText> = {
  pressure: {
    vi: 'Viết ra giấy 3 việc đang đè nặng nhất lúc này, gạch bỏ hoặc dời lại ít nhất 1 việc không thật sự khẩn cấp trong 48 giờ tới.',
    en: 'Write down the 3 heaviest demands on your plate right now and defer or drop at least 1 that is not truly urgent within 48 hours.',
  },
  emotion: {
    vi: 'Dành 5 phút viết không chỉnh sửa đúng câu: “Điều khiến tôi thực sự khó chịu/xúc động nhất tuần này là…” để xả bớt áp suất trước khi nó quay lại trong giấc ngủ.',
    en: 'Spend 5 unedited minutes finishing the line: “What genuinely frustrates or moves me most this week is…” so emotion vents consciously instead of spiking overnight.',
  },
  structure: {
    vi: 'Đặt lại 1 ranh giới cụ thể trong ngày hôm nay (ví dụ: giờ tắt thông báo công việc, từ chối một yêu cầu vượt sức, hoặc dành riêng 30 phút không bị ngắt quãng).',
    en: 'Enforce 1 concrete boundary today — such as muting work alerts at a set hour, declining one overload request, or claiming 30 uninterrupted minutes.',
  },
  direction: {
    vi: 'Thay vì giải cả bài toán lớn trong đầu, chọn đúng 1 hành động kiểm chứng nhỏ có thể hoàn thành trong 20 phút ngay hôm nay để lấy lại cảm giác chủ động.',
    en: 'Instead of solving the entire future mentally, pick 1 small reality-test you can finish in 20 minutes today to restore agency.',
  },
  insight: {
    vi: 'Kiểm chứng lại giả định bạn đang lo nhất bằng một sự thật cụ thể (hỏi thẳng người liên quan hoặc đối chiếu số liệu) thay vì tự suy diễn kịch bản trong đầu.',
    en: 'Test your sharpest worry against one plain fact — ask directly or verify the numbers — instead of spiraling inside mental assumptions.',
  },
  bond: {
    vi: 'Gọi tên 1 điều bạn vẫn nuốt vào trong để giữ hòa khí và thử diễn đạt nó bằng câu ngắn, điềm tĩnh với người liên quan (hoặc viết trước thành bản nháp rõ ràng).',
    en: 'Identify 1 truth you have swallowed to keep the peace and express it briefly and calmly — or draft it clearly before speaking.',
  },
  vitality: {
    vi: 'Bảo vệ một thói quen phục hồi năng lượng thật trong 24 giờ tới (ngủ sớm hơn 45 phút, đi bộ không cầm điện thoại hoặc quay lại một việc giúp bạn thấy sống động).',
    en: 'Protect one genuine renewal habit in the next 24 hours — sleeping 45 minutes earlier, a phone-free walk, or a small activity that restores aliveness.',
  },
};

function joinListNatural(items: string[], lang: Lang): string {
  if (items.length === 0) return '';
  if (items.length === 1) return `“${items[0]}”`;
  if (items.length === 2) {
    return lang === 'vi' ? `“${items[0]}” và “${items[1]}”` : `“${items[0]}” and “${items[1]}”`;
  }
  const head = items.slice(0, -1).map((x) => `“${x}”`).join(', ');
  const tail = `“${items[items.length - 1]}”`;
  return lang === 'vi' ? `${head} và ${tail}` : `${head}, and ${tail}`;
}

function getMoodBrief(mood: 1 | 2 | 3 | 4 | 5): BilingualText {
  switch (mood) {
    case 1:
      return {vi: 'cảm giác nặng nề lúc thức dậy', en: 'heavy waking weight'};
    case 2:
      return {vi: 'dư âm bất an khi mở mắt', en: 'lingering waking unease'};
    case 3:
      return {vi: 'trạng thái bình lặng quan sát khi thức dậy', en: 'calm observational distance on waking'};
    case 4:
      return {vi: 'cảm giác nhẹ nhõm buổi sáng', en: 'morning ease'};
    case 5:
      return {vi: 'năng lượng tỉnh táo, sáng rõ lúc thức giấc', en: 'bright morning clarity'};
  }
}

/**
 * Weave ALL detected symbols, pairwise interactions, modifier tone, and waking mood
 * into a cohesive 3-part Holistic Dream Synthesis (bigPicture, coreMessage, combinedAdvice).
 */
function buildHolisticConclusion(
  matchedSymbols: DreamSymbol[],
  interactions: SymbolicInteraction[],
  modifier: ModifierAnalysis,
  mood: 1 | 2 | 3 | 4 | 5
): HolisticConclusion {
  const namesVi = matchedSymbols.map((s) => s.name.vi.split('/')[0].trim());
  const namesEn = matchedSymbols.map((s) => s.name.en.split('/')[0].trim());

  // Rank distinct psychological axes across ALL detected symbols
  const axisCounts = new Map<PsychAxis, number>();
  for (const sym of matchedSymbols) {
    const ax = SYMBOL_AXIS[sym.id] ?? 'emotion';
    axisCounts.set(ax, (axisCounts.get(ax) ?? 0) + 1);
  }
  const sortedAxes = Array.from(axisCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([ax]) => ax);

  const primaryAxis: PsychAxis =
    sortedAxes[0] ?? (modifier.tone === 'turbulent' || mood <= 2 ? 'pressure' : modifier.tone === 'serene' || mood >= 4 ? 'vitality' : 'insight');
  const secondaryAxis: PsychAxis | undefined = sortedAxes[1];

  const moodBrief = getMoodBrief(mood);
  const topWords =
    modifier.tone === 'turbulent'
      ? modifier.turbulentHits.slice(0, 3)
      : modifier.tone === 'serene'
      ? modifier.sereneHits.slice(0, 3)
      : modifier.tone === 'mixed'
      ? [...modifier.turbulentHits.slice(0, 2), ...modifier.sereneHits.slice(0, 2)]
      : [];

  const modifierClauseVi =
    topWords.length > 0
      ? ` qua các sắc thái đi kèm (${topWords.map((w) => `“${w}”`).join(', ')})`
      : '';
  const modifierClauseEn =
    topWords.length > 0
      ? ` through cues like ${topWords.map((w) => `“${w}”`).join(', ')}`
      : '';

  // 1. BIG PICTURE
  let bigPicture: BilingualText;
  if (matchedSymbols.length >= 2) {
    const listVi = joinListNatural(namesVi, 'vi');
    const listEn = joinListNatural(namesEn, 'en');
    const axisChainVi = sortedAxes
      .slice(0, 3)
      .map((ax) => AXIS_LABEL[ax].vi)
      .join(' → ');
    const axisChainEn = sortedAxes
      .slice(0, 3)
      .map((ax) => AXIS_LABEL[ax].en)
      .join(' → ');
    const leadInteraction = interactions[0];

    const bridgeVi = leadInteraction
      ? `Điểm va chạm sắc nét nhất là ${leadInteraction.headline.vi.toLowerCase()}: ${leadInteraction.analysis.vi}`
      : `Chuỗi biểu tượng này vận hành theo mạch ${axisChainVi}, cho thấy các mảng đời sống đang kéo trực tiếp lên nhau thay vì tồn tại tách rời.`;
    const bridgeEn = leadInteraction
      ? `The sharpest collision is ${leadInteraction.headline.en.toLowerCase()}: ${leadInteraction.analysis.en}`
      : `This sequence runs along ${axisChainEn}, confirming these areas are tugging directly on each other rather than existing in silos.`;

    const toneWrapVi =
      modifier.tone === 'turbulent'
        ? `Cả câu chuyện bị đẩy lên sắc thái áp lực cao${modifierClauseVi}, cộng hưởng với ${moodBrief.vi} — chứng tỏ cơ chế phòng vệ ban ngày đang gồng quá mức để giữ vẻ ổn thỏa.`
        : modifier.tone === 'serene'
        ? `Đặt trong sắc thái tĩnh tại${modifierClauseVi} và ${moodBrief.vi}, tâm thức đang cho thấy một tiến trình tích hợp lành mạnh: những mảnh ghép tưởng như khác nhau bắt đầu tìm được nhịp khớp mới.`
        : modifier.tone === 'mixed'
        ? `Sự đan xen đối lập${modifierClauseVi} cùng ${moodBrief.vi} phản ánh giai đoạn chuyển pha thật sự: cấu trúc cũ đang lung lay ngay lúc điểm tựa mới kịp lộ diện.`
        : `Giọng kể trung tính cùng ${moodBrief.vi} giúp bạn nhìn thẳng chuỗi hình tượng như một bản đồ khách quan về mối bận tâm ngầm hiện tại.`;

    const toneWrapEn =
      modifier.tone === 'turbulent'
        ? `Heightened strain${modifierClauseEn}, paired with ${moodBrief.en}, signals daytime defenses working overtime to keep appearances intact.`
        : modifier.tone === 'serene'
        ? `Calm phrasing${modifierClauseEn} alongside ${moodBrief.en} points to clean integration: distinct threads are settling into sturdier alignment.`
        : modifier.tone === 'mixed'
        ? `Polarized shifts${modifierClauseEn} and ${moodBrief.en} mark authentic transition — older scaffolding loosening while fresh footing takes shape.`
        : `Neutral tone alongside ${moodBrief.en} lets you read this sequence like a clean psychological map of current priorities.`;

    bigPicture = {
      vi: `Giấc mơ này không chỉ nói riêng lẻ về từng hình ảnh ${listVi}, mà là cách tiềm thức xâu chuỗi toàn bộ ${matchedSymbols.length} mắt xích đó thành một kịch bản duy nhất. ${bridgeVi} ${toneWrapVi}`,
      en: `Rather than isolating ${listEn}, your subconscious weaves all ${matchedSymbols.length} motifs into one connected narrative. ${bridgeEn} ${toneWrapEn}`,
    };
  } else if (matchedSymbols.length === 1) {
    const sym = matchedSymbols[0];
    const singleVi = namesVi[0];
    const singleEn = namesEn[0];
    const toneLineVi =
      modifier.tone === 'turbulent'
        ? `Việc nó xuất hiện trong bối cảnh căng thẳng${modifierClauseVi} cùng ${moodBrief.vi} cho thấy vấn đề đã vượt qua mức khó chịu thoảng qua và chạm ngưỡng báo động.`
        : modifier.tone === 'serene'
        ? `Sắc thái êm ả${modifierClauseVi} kết hợp với ${moodBrief.vi} lại đổi nghĩa biểu tượng sang hướng tích cực: bạn đang tiêu hóa câu chuyện này chín chắn hơn bạn tưởng.`
        : modifier.tone === 'mixed'
        ? `Sự pha trộn giữa sức ép và điểm sáng${modifierClauseVi} cùng ${moodBrief.vi} cho thấy bạn đang đứng đúng giữa khúc giao thời của chủ đề này.`
        : `Cùng với ${moodBrief.vi}, giấc mơ như một tấm gương phẳng đưa chủ đề này ra trước ánh sáng nhận thức.`;
    const toneLineEn =
      modifier.tone === 'turbulent'
        ? `Surfacing under strain${modifierClauseEn} with ${moodBrief.en} shows this tension has moved past mild annoyance into active overload.`
        : modifier.tone === 'serene'
        ? `Gentle tone${modifierClauseEn} with ${moodBrief.en} flips the motif toward integration — you are metabolizing this steadier than you realize.`
        : modifier.tone === 'mixed'
        ? `Mixed friction and calm${modifierClauseEn} with ${moodBrief.en} place you squarely mid-transition around this theme.`
        : `Paired with ${moodBrief.en}, the dream holds up a steady mirror to bring this theme into clear awareness.`;

    bigPicture = {
      vi: `Toàn bộ năng lượng của giấc mơ dồn thẳng vào một hình tượng trung tâm duy nhất là “${singleVi}” — đại diện cho trục ${AXIS_LABEL[primaryAxis].vi}. ${sym.insight.vi} ${toneLineVi}`,
      en: `The dream’s entire charge concentrates into a single focal image — “${singleEn}” — anchoring ${AXIS_LABEL[primaryAxis].en}. ${sym.insight.en} ${toneLineEn}`,
    };
  } else {
    const toneVi =
      modifier.tone === 'turbulent'
        ? `Dù không trùng từ khóa cố định, sắc thái dồn nén${modifierClauseVi} và ${moodBrief.vi} đủ chỉ rõ hệ thần kinh vừa xả ra một cụm áp lực bị kìm giữ ban ngày.`
        : modifier.tone === 'serene'
        ? `Sắc thái thông thoáng${modifierClauseVi} đi cùng ${moodBrief.vi} cho thấy giấc ngủ đêm qua đã hoàn tất một vòng cân bằng cảm xúc tương đối trọn vẹn.`
        : modifier.tone === 'mixed'
        ? `Bối cảnh đối lập${modifierClauseVi} xen lẫn ${moodBrief.vi} gợi ý tâm trí đang đặt cạnh nhau một điều bạn muốn buông bỏ và một hướng đi mới.`
        : `Cách kể mộc mạc kết hợp với ${moodBrief.vi} cho thấy tiềm thức đang xếp lại ký ức đời thường mà chưa cần mượn đến hình ảnh biểu tượng mạnh.`;
    const toneEn =
      modifier.tone === 'turbulent'
        ? `Even without a catalog keyword, tense cues${modifierClauseEn} and ${moodBrief.en} confirm your nervous system just vented pressurized daytime strain.`
        : modifier.tone === 'serene'
        ? `Open phrasing${modifierClauseEn} with ${moodBrief.en} indicates overnight sleep balanced recent emotion fairly cleanly.`
        : modifier.tone === 'mixed'
        ? `Contrasting cues${modifierClauseEn} alongside ${moodBrief.en} suggest weighing something to release against an emerging path.`
        : `Plain phrasing plus ${moodBrief.en} reflects everyday memory consolidation without needing dramatic archetype imagery.`;

    bigPicture = {
      vi: `Câu chuyện này mang dấu ấn trải nghiệm cá nhân rất riêng nên nằm ngoài 233 biểu tượng phổ biến trong từ điển. ${toneVi} Trong trị liệu Gestalt, chính cảm giác cơ thể và chi tiết phụ bạn nhớ rõ nhất lại giữ chìa khóa thật sự.`,
      en: `This narrative carries personal imagery outside our 233 common symbols. ${toneEn} In Gestalt work, the bodily shift and the oddest background detail you still recall hold the real clue.`,
    };
  }

  // 2. CORE SUBCONSCIOUS MESSAGE (1–2 sharp sentences)
  let coreMessage: BilingualText;
  if (modifier.tone === 'turbulent' || mood <= 2) {
    if (secondaryAxis && secondaryAxis !== primaryAxis) {
      coreMessage = {
        vi: `Càng cố gồng chịu cả hai đầu cùng lúc, bạn càng kiệt sức: nút thắt cốt lõi lúc này là ${AXIS_CORE_NEED[primaryAxis].vi}, đồng thời ${AXIS_CORE_NEED[secondaryAxis].vi}. Đây không phải cảnh báo xấu mà là tín hiệu cơ thể buộc bạn dừng lại để sắp xếp lại thứ tự ưu tiên ngay trong đời thực.`,
        en: `Trying to brace both fronts at once is what drains you: the core need right now is ${AXIS_CORE_NEED[primaryAxis].en}, while also ${AXIS_CORE_NEED[secondaryAxis].en}. This is not a bad omen — it is a clear prompt to reorder waking priorities before overload builds further.`,
      };
    } else {
      coreMessage = {
        vi: `Thông điệp thẳng thắn nhất từ tiềm thức: bạn đang trì hoãn việc ${AXIS_CORE_NEED[primaryAxis].vi}. Khi bạn né tránh nó lúc tỉnh, giấc mơ sẽ phóng đại nó lên gấp nhiều lần để buộc bạn phải nhìn thẳng.`,
        en: `Your subconscious puts it plainly: you have been postponing ${AXIS_CORE_NEED[primaryAxis].en}. Whatever gets sidestepped while awake returns magnified in sleep until faced directly.`,
      };
    }
  } else if (modifier.tone === 'serene' && mood >= 4) {
    coreMessage = {
      vi: `Bạn đã vượt qua giai đoạn chống cự gay gắt nhất ở trục ${AXIS_LABEL[primaryAxis].vi}. Thông điệp cốt lõi là tiếp tục củng cố ${AXIS_CORE_NEED[primaryAxis].vi} bằng nhịp độ đều đặn thay vì tự phá hỏng sự bình yên vừa có bởi thói quen sốt ruột cũ.`,
      en: `You are past the sharpest resistance around ${AXIS_LABEL[primaryAxis].en}. Keep reinforcing ${AXIS_CORE_NEED[primaryAxis].en} steadily rather than disrupting fresh calm with old impatience.`,
    };
  } else if (modifier.tone === 'mixed') {
    coreMessage = {
      vi: `Bạn đang đứng giữa hai lực kéo: một phần cũ muốn né tránh thay đổi, còn phần tỉnh táo bên trong đã sẵn sàng ${AXIS_CORE_NEED[primaryAxis].vi}. Sự khó chịu hiện tại không phải bước lùi mà là dấu hiệu chuyển hóa thật đang diễn ra.`,
      en: `Two pulls compete inside you: an older reflex resisting change, and a clearer side ready for ${AXIS_CORE_NEED[primaryAxis].en}. Present discomfort is genuine transition, not regression.`,
    };
  } else {
    coreMessage = {
      vi: `Tiềm thức đang đặt trước mặt bạn một lời nhắc nhẹ nhưng rất rõ: hãy chủ động ${AXIS_CORE_NEED[primaryAxis].vi} trước khi áp lực nhỏ tích tụ thành mệt mỏi kéo dài.`,
      en: `Your subconscious offers one quiet, firm cue: actively tend to ${AXIS_CORE_NEED[primaryAxis].en} before small friction hardens into chronic drain.`,
    };
  }

  // 3. COMBINED ADVICE (2–3 concrete, tailored real-world tips)
  const advice: BilingualText[] = [];
  const usedAxes = new Set<PsychAxis>();

  for (const ax of sortedAxes) {
    if (advice.length >= 2) break;
    advice.push(AXIS_ADVICE_ACTION[ax]);
    usedAxes.add(ax);
  }

  if (advice.length === 0) {
    advice.push(AXIS_ADVICE_ACTION[primaryAxis]);
    usedAxes.add(primaryAxis);
  }

  // Add a sharp 2nd or 3rd behavioral action tailored to tone + mood + symbol count
  if (modifier.tone === 'turbulent' || mood <= 2) {
    advice.push({
      vi: 'Tối nay hãy hạ tải trước giờ ngủ 45 phút: tránh tranh luận, tránh lướt tin gây kích thích mạnh và hạ nhẹ nhịp thở ra dài hơn nhịp hít vào để báo hiệu an toàn cho hệ thần kinh.',
      en: 'Lower stimulation 45 minutes before bed tonight: pause tense debates and scrolling, and lengthen exhales past inhales so your nervous system registers safety.',
    });
  } else if (modifier.tone === 'mixed') {
    advice.push({
      vi: 'Lập một cột giấy đơn giản 2 bên: “Điều đã không còn phù hợp cần dừng lại” và “Điểm tựa mới đang bắt đầu ổn” — chọn đúng 1 mục bên trái để khép nhẹ trong tuần này.',
      en: 'Draw two simple columns — “Outgrown pattern to stop” vs. “New footing already forming” — and gently close 1 item on the left this week.',
    });
  } else if (modifier.tone === 'serene' && mood >= 4) {
    advice.push({
      vi: 'Ghi ngắn lại 1 lựa chọn hoặc thói quen gần đây giúp bạn giữ được sự nhẹ nhõm này và lặp lại nó thêm ít nhất 2 lần trong tuần để neo thành nếp vững chắc.',
      en: 'Note 1 recent habit or choice that supported this ease and repeat it at least twice this week so it locks in as steady rhythm.',
    });
  } else {
    const fallbackAxis: PsychAxis = usedAxes.has('direction') ? 'emotion' : 'direction';
    advice.push(AXIS_ADVICE_ACTION[fallbackAxis]);
  }

  // Add a 3rd targeted synthesis tip for multi-symbol dreams or extra grounding
  if (matchedSymbols.length >= 2) {
    const pairVi =
      matchedSymbols.length === 2
        ? `giữa “${namesVi[0]}” và “${namesVi[1]}”`
        : `giữa ${namesVi.slice(0, 2).map((n) => `“${n}”`).join(', ')} và “${namesVi[2]}”`;
    const pairEn =
      matchedSymbols.length === 2
        ? `between “${namesEn[0]}” and “${namesEn[1]}”`
        : `between ${namesEn.slice(0, 2).map((n) => `“${n}”`).join(', ')} and “${namesEn[2]}”`;
    advice.push({
      vi: `Chọn tách riêng từng việc thay vì gộp chung: viết tên 2 tình huống thực tế tương ứng ${pairVi} trong tuần qua và giải quyết dứt điểm từng đầu mối nhỏ một.`,
      en: `Separate tangled fronts: name the real-life situations behind ${pairEn} from this past week and address one small thread at a time.`,
    });
  } else if (advice.length < 3 && !usedAxes.has('structure')) {
    advice.push(AXIS_ADVICE_ACTION.structure);
  }

  return {
    bigPicture,
    coreMessage,
    combinedAdvice: advice.slice(0, 3),
  };
}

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
 * Execute full offline Jungian & Gestalt dream analysis with Holistic Dream Synthesis.
 */
export function analyzeDream(input: AnalyzeDreamInput): SymbolicSynthesis {
  const autoMatchedIds = detectSymbolsFromText(input.title, input.content);
  const mergedIds = Array.from(new Set([...input.manualSymbolIds, ...autoMatchedIds]));
  const matchedSymbols: DreamSymbol[] = mergedIds
    .map((id) => DREAM_SYMBOLS.find((s) => s.id === id))
    .filter((s): s is DreamSymbol => Boolean(s));

  const modifierAnalysis = analyzeModifiers(input.title, input.content, mergedIds);
  const interactions = buildSymbolicInteractions(matchedSymbols, modifierAnalysis.tone);
  const gestaltDialogue = buildGestaltDialogue(matchedSymbols, modifierAnalysis);
  const holisticConclusion = buildHolisticConclusion(
    matchedSymbols,
    interactions,
    modifierAnalysis,
    input.mood
  );

  const moodNote = MOOD_REFLECTIONS[input.mood];
  const phaseNote = PHASE_RHYTHM_NOTES[((input.moonPhaseIndex % 8) + 8) % 8];

  const summaryNote: BilingualText = {
    vi: `${phaseNote.vi} Trong nhịp tiết ${input.solarTerm.vi}, ${moodNote.vi.charAt(0).toLowerCase()}${moodNote.vi.slice(1)}`,
    en: `${phaseNote.en} During ${input.solarTerm.en}, ${moodNote.en.charAt(0).toLowerCase()}${moodNote.en.slice(1)}`,
  };

  return {
    detectedSymbolIds: mergedIds,
    autoMatchedIds,
    summaryNote,
    holisticConclusion,
    modifierAnalysis,
    interactions,
    gestaltDialogue,
    reflectionQuestions: gestaltDialogue,
    mindfulPractice: selectMindfulPractice(input.mood, mergedIds, modifierAnalysis.tone),
    disclaimer: REFLECTION_DISCLAIMER,
  };
}

/**
 * Retrieve saved synthesis or compute full holistic Jungian/Gestalt synthesis for older entries.
 */
export function getOrComputeSynthesis(entry: DreamEntry): SymbolicSynthesis {
  if (
    entry.synthesis &&
    entry.synthesis.summaryNote &&
    entry.synthesis.holisticConclusion &&
    entry.synthesis.disclaimer &&
    entry.synthesis.mindfulPractice &&
    entry.synthesis.modifierAnalysis &&
    entry.synthesis.gestaltDialogue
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
