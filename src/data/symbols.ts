import type {DreamSymbol} from '../types';

export const DREAM_SYMBOLS: DreamSymbol[] = [
  {
    id: 'water',
    name: {vi: 'Nước / Biển', en: 'Water / Sea'},
    keywords: {vi: 'nước biển đại dương sóng cảm xúc lặng sâu', en: 'water sea ocean waves emotion calm deep tide'},
    category: 'elements',
    insight: {
      vi: 'Trong tâm lý học chiều sâu, mặt nước thường phản ánh trạng thái cảm xúc hiện tại. Biển lặng gợi mở sự cân bằng nội tâm, trong khi sóng lớn cho thấy cảm xúc chưa được gọi tên đang muốn được lắng nghe.',
      en: 'In depth psychology, water often mirrors your emotional climate. Still water reflects inner composure, while turbulent waves signal unacknowledged feelings seeking gentle attention.',
    },
    prompt: {
      vi: 'Mặt nước trong giấc mơ mang trạng thái nào — êm ả, sâu thẳm hay cuộn sóng — và cảm xúc nào trong ngày hôm nay tương đồng với nó?',
      en: 'What was the water’s texture — still, deep, or restless — and which waking emotion feels most like it today?',
    },
  },
  {
    id: 'flying',
    name: {vi: 'Bay lượn', en: 'Flying'},
    keywords: {vi: 'bay lượn tự do bầu trời lơ lửng vượt qua', en: 'flying soaring freedom sky floating perspective'},
    category: 'sensations',
    insight: {
      vi: 'Giấc mơ bay thường gắn với nhu cầu mở rộng góc nhìn, cảm giác giải phóng khỏi áp lực hoặc mong muốn vượt lên trên một tình huống đang khiến bạn cảm thấy bó buộc.',
      en: 'Dreams of flying commonly relate to expanding your perspective, releasing accumulated pressure, or craving autonomy beyond a situation that feels constraining.',
    },
    prompt: {
      vi: 'Khi ở trên cao, bạn thấy nhẹ nhõm hay lo lắng? Lĩnh vực nào trong cuộc sống đang khiến bạn mong muốn có thêm không gian thở?',
      en: 'Did flying feel liberating or precarious? Which area of life is inviting more breathing room right now?',
    },
  },
  {
    id: 'old-house',
    name: {vi: 'Ngôi nhà cũ', en: 'Old House'},
    keywords: {vi: 'ngôi nhà cũ ký ức tuổi thơ căn phòng gốc rễ', en: 'old house home memory childhood rooms identity'},
    category: 'architecture',
    insight: {
      vi: 'Ngôi nhà thường tượng trưng cho cấu trúc nội tâm và bản sắc cá nhân. Những căn phòng cũ phản ánh ký ức, thói quen hoặc phần tính cách đã đồng hành cùng bạn suốt thời gian dài.',
      en: 'Houses frequently represent the architecture of the self. Familiar or weathered rooms evoke memories, ingrained habits, and enduring facets of your personal history.',
    },
    prompt: {
      vi: 'Bạn đã dừng lại ở căn phòng nào trong ngôi nhà đó, và điều gì từ quá khứ đang cần được đón nhận bằng sự bao dung?',
      en: 'Which room lingered most clearly in memory, and what part of your past could use compassionate acknowledgment?',
    },
  },
  {
    id: 'forest',
    name: {vi: 'Rừng cây', en: 'Forest'},
    keywords: {vi: 'rừng cây xanh lạc lối hoang sơ yên tĩnh khám phá', en: 'forest woods trees wilderness path quiet solitude'},
    category: 'nature',
    insight: {
      vi: 'Khu rừng gợi nhắc vùng vô thức màu mỡ nhưng chưa rõ đường đi. Cảm giác thư thái hay lạc lối trong rừng phản ánh mức độ thoải mái của bạn trước sự chưa chắc chắn.',
      en: 'A forest symbolizes rich, uncharted inner territory. Whether you feel grounded or lost reflects your current comfort with uncertainty and slow discovery.',
    },
    prompt: {
      vi: 'Điều gì trong cuộc sống hiện tại giống như một khu rừng chưa rõ lối ra, và bước nhỏ nhất bạn có thể quan sát là gì?',
      en: 'What current situation feels like stepping into dense woods, and what is the smallest next observation you can make?',
    },
  },
  {
    id: 'moonlight',
    name: {vi: 'Ánh trăng', en: 'Moonlight'},
    keywords: {vi: 'ánh trăng đêm dịu sáng trực giác chu kỳ nghỉ ngơi', en: 'moonlight moon night glow intuition rhythm cycle'},
    category: 'celestial',
    insight: {
      vi: 'Ánh trăng là ánh sáng dịu không chói gắt, biểu trưng cho sự quan sát tinh tế, trực giác và khả năng nhìn nhận cảm xúc ngay trong khoảng tối của đời sống.',
      en: 'Moonlight illuminates without harsh glare, reflecting subtle awareness, intuition, and the capacity to sit peacefully with what is quiet or unclear.',
    },
    prompt: {
      vi: 'Ánh sáng dịu ấy đang soi rõ điều gì mà ban ngày bận rộn bạn thường vô tình bỏ lỡ?',
      en: 'What quiet truth becomes easier to notice in soft light that daytime busyness tends to obscure?',
    },
  },
  {
    id: 'path',
    name: {vi: 'Con đường', en: 'The Road'},
    keywords: {vi: 'con đường lối đi hành trình lựa chọn ngã rẽ', en: 'road path journey direction choice trail'},
    category: 'architecture',
    insight: {
      vi: 'Con đường phản ánh cảm nhận của bạn về hướng đi, nhịp tiến triển và sự chuyển giao giai đoạn. Mặt đường gồ ghề hay thẳng tắp thường gợi lại cảm giác chủ động hiện tại.',
      en: 'A path reflects how you experience momentum, transition, and personal direction. Its clarity or bends mirror how steadied you feel about upcoming choices.',
    },
    prompt: {
      vi: 'Bạn đang đi với nhịp độ nào trên con đường đó, và điều gì khiến bạn muốn chậm lại hoặc rẽ hướng?',
      en: 'At what pace were you traveling, and what might invite you to slow down or pause at a bend?',
    },
  },
  {
    id: 'falling',
    name: {vi: 'Rơi tự do', en: 'Falling'},
    keywords: {vi: 'rơi tự do ngã trượt hụt hẫng kiểm soát bất an', en: 'falling dropping slip control tension grounding'},
    category: 'sensations',
    insight: {
      vi: 'Cảm giác rơi rất phổ biến trong giai đoạn căng thẳng hoặc thiếu ngủ. Tâm lý học coi đây là tín hiệu nhắc bạn để ý nơi cơ thể đang gồng giữ và cảm giác thiếu điểm tựa.',
      en: 'Falling dreams often arise during heightened stress or fragmented sleep. Rather than omens, they highlight areas where you feel ungrounded or stretched thin.',
    },
    prompt: {
      vi: 'Bạn đang cố giữ chặt điều gì trong đời thực? Một hành động giản dị nào giúp cơ thể bạn cảm thấy có điểm tựa hôm nay?',
      en: 'Where are you gripping too tightly while awake? What simple habit could help you feel more grounded today?',
    },
  },
  {
    id: 'fire',
    name: {vi: 'Lửa', en: 'Fire'},
    keywords: {vi: 'lửa ngọn lửa ấm áp chuyển hóa giận dữ năng lượng', en: 'fire flame warmth transformation anger vitality'},
    category: 'elements',
    insight: {
      vi: 'Lửa mang hai mặt rõ rệt: hơi ấm nuôi dưỡng và sức mạnh thiêu rụi. Nó biểu trưng cho động lực, sự chuyển hóa hoặc năng lượng cảm xúc mạnh cần được điều tiết chánh niệm.',
      en: 'Fire embodies dual qualities: sustaining warmth and intense release. It reflects vitality, transformation, or strong feelings that ask for calm containment.',
    },
    prompt: {
      vi: 'Ngọn lửa trong mơ sưởi ấm hay khiến bạn e ngại? Năng lượng nào bên trong bạn đang cần được định hướng dịu dàng hơn?',
      en: 'Did the fire feel comforting or consuming? What intense feeling in your life benefits from steady, mindful pacing?',
    },
  },
  {
    id: 'doorway',
    name: {vi: 'Cánh cửa', en: 'Doorway'},
    keywords: {vi: 'cánh cửa ngưỡng mở đóng cơ hội ranh giới', en: 'door doorway threshold open closed boundary transition'},
    category: 'architecture',
    insight: {
      vi: 'Cánh cửa tượng trưng cho ngưỡng chuyển tiếp và ranh giới cá nhân. Cửa mở gợi sự sẵn sàng đón nhận; cửa đóng nhắc bạn về việc bảo vệ sự riêng tư hoặc do dự trước thay đổi.',
      en: 'Doorways mark thresholds and boundaries. An open door often signals readiness, while a closed one may reflect healthy protection or hesitation before change.',
    },
    prompt: {
      vi: 'Bạn đứng trước cánh cửa với tâm thế tò mò hay chần chừ? Có ranh giới nào bạn đang muốn mở ra hoặc khép lại?',
      en: 'Did you approach the doorway with curiosity or pause? What boundary in daily life feels ready to shift?',
    },
  },
  {
    id: 'starry-sky',
    name: {vi: 'Bầu trời sao', en: 'Starry Sky'},
    keywords: {vi: 'bầu trời sao vũ trụ đêm rộng lớn hy vọng chiêm nghiệm', en: 'stars starry sky cosmos night awe wonder'},
    category: 'celestial',
    insight: {
      vi: 'Bầu trời sao mở rộng cảm giác khiêm nhường và kết nối với điều lớn lao hơn bản thân, thường xuất hiện khi tâm trí tìm kiếm ý nghĩa hoặc khoảng lặng sau thời gian quá tải.',
      en: 'A starry sky invites awe and wider perspective. It frequently appears when the mind seeks calm meaning beyond immediate daily pressures.',
    },
    prompt: {
      vi: 'Khi nhớ lại khung cảnh rộng lớn ấy, mối bận tâm nào hiện tại bỗng trở nên nhẹ nhàng và nhỏ bé hơn?',
      en: 'When recalling that vast sky, which immediate worry softens or shrinks in perspective?',
    },
  },
  {
    id: 'rain',
    name: {vi: 'Cơn mưa', en: 'Rain'},
    keywords: {vi: 'cơn mưa giọt nước gột rửa buồn bã dịu mát lắng đọng', en: 'rain shower drops cleansing relief sorrow soothing'},
    category: 'elements',
    insight: {
      vi: 'Mưa thường gắn với quá trình giải tỏa cảm xúc và làm dịu tâm trí sau chuỗi ngày khô cứng. Nghe tiếng mưa trong mơ gợi nhắc nhu cầu được nghỉ ngơi và tự gột rửa muộn phiền.',
      en: 'Rain mirrors emotional release and gentle clearing after sustained tension. It can indicate a healthy softening or need for quiet restoration.',
    },
    prompt: {
      vi: 'Cơn mưa mang cảm giác se lạnh hay dễ chịu? Điều gì trong lòng bạn đã sẵn sàng được trôi đi như nước mưa?',
      en: 'Did the rain feel refreshing or somber? What emotional weight feels ready to wash away gently?',
    },
  },
  {
    id: 'ancient-tree',
    name: {vi: 'Cây cổ thụ', en: 'Ancient Tree'},
    keywords: {vi: 'cây cổ thụ rễ tán lá bền bỉ vững chãi thời gian', en: 'ancient tree oak roots canopy stability growth'},
    category: 'nature',
    insight: {
      vi: 'Cây cổ thụ biểu trưng cho sự bền bỉ, khả năng bám rễ và trưởng thành qua từng mùa. Hình ảnh này phản ánh nguồn nội lực ổn định mà bạn vẫn luôn nuôi dưỡng.',
      en: 'An ancient tree embodies grounded strength, patience, and continuity across seasons. It mirrors inner resilience built steadily over time.',
    },
    prompt: {
      vi: 'Những giá trị hay thói quen cốt lõi nào đang đóng vai trò như bộ rễ giữ bạn vững vàng trong giai đoạn này?',
      en: 'Which core values or simple habits act as deep roots keeping you steady during this season?',
    },
  },
  {
    id: 'river',
    name: {vi: 'Dòng sông', en: 'River'},
    keywords: {vi: 'dòng sông chảy nước trôi thời gian tiếp nối thay đổi', en: 'river stream flow current time change'},
    category: 'nature',
    insight: {
      vi: 'Khác với mặt biển rộng, dòng sông nhấn mạnh tính liên tục và sự trôi chảy của thời gian. Giấc mơ này gợi mở cách bạn ứng xử với thay đổi: chống lại dòng nước hay thuận theo nhịp thở.',
      en: 'A river highlights continuity and motion through time. It reflects how you relate to change — whether resisting the current or moving steadily with it.',
    },
    prompt: {
      vi: 'Bạn đang đứng bên bờ quan sát, bơi ngược dòng hay trôi theo mặt nước? Nơi nào bạn có thể thực hành sự thuận theo?',
      en: 'Were you watching from the bank, swimming upstream, or floating along? Where could easing resistance help today?',
    },
  },
  {
    id: 'mountain',
    name: {vi: 'Ngọn núi', en: 'Mountain'},
    keywords: {vi: 'ngọn núi đỉnh cao thử thách kiên nhẫn tầm nhìn tĩnh tại', en: 'mountain peak climb stillness challenge perspective'},
    category: 'nature',
    insight: {
      vi: 'Ngọn núi tượng trưng cho cả thử thách cần vượt qua lẫn sự vững chãi tĩnh tại. Khoảng cách từ chân núi đến đỉnh phản ánh hành trình bền bỉ mà bạn đang bước đi.',
      en: 'Mountains represent both meaningful challenges and unshakeable stillness. Your vantage point reflects how you pace long-term efforts.',
    },
    prompt: {
      vi: 'Nếu coi thử thách hiện tại là một dốc núi, đâu là chỗ nghỉ chân phù hợp để bạn hít thở sâu trước khi đi tiếp?',
      en: 'If your current challenge were a mountain trail, where can you pause to catch your breath before continuing?',
    },
  },
  {
    id: 'mirror',
    name: {vi: 'Chiếc gương', en: 'Mirror'},
    keywords: {vi: 'chiếc gương phản chiếu hình ảnh bản thân tự nhận thức', en: 'mirror reflection image self-awareness truth'},
    category: 'objects',
    insight: {
      vi: 'Chiếc gương liên quan trực tiếp đến sự tự nhận thức và cách bạn nhìn nhận chính mình qua ánh mắt của người khác. Gương mờ hay trong phản ánh mức độ rõ ràng của hình ảnh bản thân.',
      en: 'Mirrors speak directly to self-perception and honest reflection. A clear or clouded surface often corresponds to how kindly and clearly you see yourself.',
    },
    prompt: {
      vi: 'Hình ảnh phản chiếu trong gương có khác với cách bạn tự nghĩ về mình không? Bạn muốn gửi lời dịu dàng nào cho người đối diện?',
      en: 'Did the reflection surprise you or feel familiar? What kind observation would you offer the person looking back?',
    },
  },
  {
    id: 'darkness',
    name: {vi: 'Bóng tối', en: 'Darkness / Shadow'},
    keywords: {vi: 'bóng tối đêm ẩn giấu nỗi sợ chưa biết tĩnh lặng', en: 'darkness shadow night unknown rest mystery'},
    category: 'sensations',
    insight: {
      vi: 'Bóng tối không hẳn mang nghĩa tiêu cực; nó thường chỉ điều bạn chưa hiểu rõ hoặc phần cảm xúc bị cất giấu. Trong chánh niệm, bóng tối cũng là môi trường để mắt và tâm được nghỉ ngơi.',
      en: 'Darkness is not inherently ominous; it often signifies the unfamiliar or unexamined. Mindfully observed, darkness also provides deep quiet where perception rests.',
    },
    prompt: {
      vi: 'Điều gì ẩn trong bóng tối khiến bạn chú ý nhất — sự tò mò hay cảm giác đề phòng?',
      en: 'When sitting with the dark in memory, what showed up first — unease, curiosity, or relief?',
    },
  },
  {
    id: 'light',
    name: {vi: 'Ánh sáng', en: 'Light'},
    keywords: {vi: 'ánh sáng bình minh tia nắng rõ ràng giác ngộ ấm áp', en: 'light dawn sunbeam clarity warmth insight'},
    category: 'celestial',
    insight: {
      vi: 'Ánh sáng thường xuất hiện như biểu tượng của sự sáng tỏ, hiểu biết mới hoặc cảm giác nhẹ nhõm sau thời gian mơ hồ. Đó là dấu hiệu tâm trí đang kết nối lại với điểm tựa tích cực.',
      en: 'Light symbolizes emerging clarity, renewed understanding, or gentle relief following confusion. It often marks a shift toward greater awareness.',
    },
    prompt: {
      vi: 'Ánh sáng đến từ đâu trong giấc mơ, và nhận thức mới nào đang dần hé mở trong suy nghĩ của bạn?',
      en: 'Where did the light originate, and what quiet realization feels ready to come into focus?',
    },
  },
  {
    id: 'key',
    name: {vi: 'Chìa khóa', en: 'Key'},
    keywords: {vi: 'chìa khóa mở khóa giải pháp bí mật khả năng tiếp cận', en: 'key unlock solution access insight readiness'},
    category: 'objects',
    insight: {
      vi: 'Chìa khóa gợi nhắc cảm giác tìm thấy giải pháp, quyền chủ động hoặc câu trả lời vẫn nằm sẵn bên trong bạn. Đánh mất hay tìm thấy chìa khóa phản ánh sự tự tin hiện tại.',
      en: 'Keys reflect agency, problem-solving, and access to insights you already hold. Finding or misplacing one mirrors how resourceful you feel right now.',
    },
    prompt: {
      vi: 'Câu hỏi nào trong cuộc sống hiện tại vẫn đang chờ đúng một “chiếc chìa khóa” về góc nhìn để trở nên thông thoáng hơn?',
      en: 'Which lingering question might shift simply by approaching it with a different mental key?',
    },
  },
  {
    id: 'staircase',
    name: {vi: 'Cầu thang', en: 'Staircase'},
    keywords: {vi: 'cầu thang bậc bước lên xuống chuyển tầng tiến bộ', en: 'staircase stairs steps ascend descend transition'},
    category: 'architecture',
    insight: {
      vi: 'Cầu thang mô tả sự chuyển dịch từng bước giữa các tầng nhận thức: đi lên thường gắn với khát vọng và nỗ lực, còn đi xuống gợi việc trở về nền tảng và cảm xúc sâu hơn.',
      en: 'Staircases reflect gradual movement between states of awareness: ascending aligns with aspiration and effort, while descending suggests returning to depth and grounding.',
    },
    prompt: {
      vi: 'Bạn đang đi lên hay đi xuống cầu thang? Bước nhỏ vừa sức nhất bạn muốn thực hiện trong tuần này là gì?',
      en: 'Were you climbing up or walking down? What single steady step feels most realistic this week?',
    },
  },
  {
    id: 'garden',
    name: {vi: 'Khu vườn', en: 'Garden'},
    keywords: {vi: 'khu vườn chăm sóc nuôi dưỡng cây cỏ bình yên phát triển', en: 'garden courtyard care tending growth sanctuary'},
    category: 'nature',
    insight: {
      vi: 'Khu vườn biểu trưng cho không gian tâm trí mà bạn đang chủ động chăm bón. Tình trạng xanh tốt hay hoang dại cho thấy sự quan tâm bạn đang dành cho sức khỏe tinh thần.',
      en: 'A garden mirrors the inner sanctuary you actively tend. Its rhythm reflects how much steady care and patience you offer your own well-being.',
    },
    prompt: {
      vi: 'Trong “khu vườn” đời sống lúc này, điều gì xứng đáng được tưới nước mỗi ngày và thói quen nào nên nhổ bớt?',
      en: 'In the garden of your daily routine, what deserves more watering and what habit has outgrown its space?',
    },
  },
  {
    id: 'bell',
    name: {vi: 'Tiếng chuông', en: 'Bell Sound'},
    keywords: {vi: 'tiếng chuông âm thanh tỉnh thức nhắc nhở vang vọng tĩnh lặng', en: 'bell chime resonance mindfulness awareness wake'},
    category: 'sensations',
    insight: {
      vi: 'Âm thanh vang vọng của tiếng chuông giống như lời mời quay về hiện tại. Trong giấc mơ, nó thường phản ánh một khoảnh khắc bạn muốn thức tỉnh trước thói quen vô thức.',
      en: 'The clear resonance of a bell acts like a mindfulness anchor. In dreams, it reflects a quiet nudge to pause and return fully to the present moment.',
    },
    prompt: {
      vi: 'Âm thanh ấy gợi nhắc bạn cần quay về chú ý điều gì trong ngày — hơi thở, một lời hứa hay sự nghỉ ngơi đúng lúc?',
      en: 'What simple cue in waking life is calling you back to presence — breath, rest, or an honest conversation?',
    },
  },
  {
    id: 'birds',
    name: {vi: 'Cánh chim', en: 'Birds / Wings'},
    keywords: {vi: 'cánh chim bay hót tự do nhẹ nhàng tin tức chuyển mùa', en: 'bird birds wings flight lightness messenger freedom'},
    category: 'nature',
    insight: {
      vi: 'Cánh chim biểu trưng cho những ý nghĩ nhẹ nhàng, khát khao tự do và sự chuyển động tinh tế giữa các mùa trong đời. Đàn chim bay gợi cảm giác hòa nhịp cùng cộng đồng.',
      en: 'Birds convey lightness of thought, freedom, and subtle seasonal shifts. Observing them often mirrors ideas taking shape or longing for simplicity.',
    },
    prompt: {
      vi: 'Ý nghĩ hay ý tưởng nào vừa lướt qua tâm trí bạn mà bạn muốn dành thêm sự nâng niu?',
      en: 'Which passing idea or quiet hope feels light and worth honoring gently?',
    },
  },
  {
    id: 'flower',
    name: {vi: 'Hoa nở', en: 'Blooming Flower'},
    keywords: {vi: 'hoa nở bông hoa hương thơm dịu dàng nở rộ trân trọng', en: 'flower bloom blossom petal unfolding beauty'},
    category: 'nature',
    insight: {
      vi: 'Khoảnh khắc hoa nở gắn với sự mở lòng, chấp nhận vẻ đẹp mong manh và ghi nhận thành quả sau thời gian kiên nhẫn ươm mầm mà không thúc ép.',
      en: 'A blooming flower speaks to unfolding in its own time, appreciating subtle beauty, and recognizing quiet growth that happened without forcing.',
    },
    prompt: {
      vi: 'Điều tốt đẹp nào trong bạn đang âm thầm nở rộ dù trước đây bạn từng nghĩ nó chưa đủ nhanh?',
      en: 'What quiet quality or effort in you is beginning to bloom at its own natural pace?',
    },
  },
  {
    id: 'clock',
    name: {vi: 'Đồng hồ', en: 'Clock / Time'},
    keywords: {vi: 'đồng hồ thời gian kim giây chậm vội deadline nhịp sống', en: 'clock watch time rhythm urgency patience'},
    category: 'objects',
    insight: {
      vi: 'Đồng hồ phản chiếu mối quan hệ của bạn với thời gian: cảm giác hối hả, tiếc nuối hay mong muốn hiện diện trọn vẹn hơn. Đồng hồ đứng yên thường nhắc nhu cầu tạm dừng.',
      en: 'Clocks illuminate your relationship with time — urgency, nostalgia, or pacing. A stopped clock often echoes a deep wish to pause without rushing.',
    },
    prompt: {
      vi: 'Gần đây bạn đang chạy theo chiếc đồng hồ bên ngoài hay lắng nghe nhịp sinh học bên trong mình?',
      en: 'Have you been moving by external deadlines lately, or honoring your body’s natural pace?',
    },
  },
  {
    id: 'mist',
    name: {vi: 'Làn sương', en: 'Mist / Fog'},
    keywords: {vi: 'làn sương mù mờ ảo buổi sớm chưa rõ bình tĩnh chờ đợi', en: 'mist fog haze veil morning patience clarity'},
    category: 'celestial',
    insight: {
      vi: 'Làn sương nhắc nhở rằng không phải lúc nào ta cũng cần thấy toàn bộ con đường ngay lập tức. Sự dịu mắt của sương khuyến khích bạn kiên nhẫn đi từng bước nhỏ trong chánh niệm.',
      en: 'Mist reminds us we rarely need to see the entire horizon at once. Its soft veil encourages patience and attending only to the next clear step.',
    },
    prompt: {
      vi: 'Điều gì hiện tại vẫn còn mờ như sương sớm, và bạn có thể cho phép bản thân thêm thời gian quan sát không?',
      en: 'What situation remains gently unclear right now, and can you allow clarity to arrive without forcing it?',
    },
  },
  {
    id: 'sym_034',
    name: {vi: 'Cây cầu', en: 'Bridge'},
    keywords: {vi: 'cây cầu bắc qua kết nối chuyển tiếp vượt qua giao điểm', en: 'bridge crossing transition connection span link'},
    category: 'architecture',
    insight: {
      vi: 'Cây cầu biểu trưng cho sự chuyển tiếp an toàn giữa hai giai đoạn sống hoặc hai góc nhìn khác nhau. Nó phản ánh khả năng tạo kết nối và tìm điểm chung ngay cả khi mọi thứ đang thay đổi.',
      en: 'A bridge symbolizes steady transition between two life chapters or viewpoints. It reflects your capacity to build connection and move thoughtfully across change.',
    },
    prompt: {
      vi: 'Bạn đang đi qua một “cây cầu” nào trong hiện tại, và điều gì ở bờ bên kia khiến bạn háo hức nhất?',
      en: 'Which transition feels like crossing a bridge right now, and what gently awaits you on the far side?',
    },
  },
  {
    id: 'sym_035',
    name: {vi: 'Cơn bão', en: 'Storm'},
    keywords: {vi: 'cơn bão sấm gió lớn giải tỏa cảm xúc mạnh kiên cường', en: 'storm thunder wind intensity release resilience'},
    category: 'elements',
    insight: {
      vi: 'Cơn bão phản ánh những đợt cảm xúc dồn nén đang đi đến lúc được giải tỏa. Giống như thời tiết, cảm xúc mạnh cũng có khởi đầu, đỉnh điểm rồi lắng lại để bầu không khí trở nên trong lành hơn.',
      en: 'A storm reflects strong, accumulated emotions moving toward release. Like weather, intense feelings rise, crest, and eventually clear to leave fresher air.',
    },
    prompt: {
      vi: 'Sau khi cảm xúc lắng xuống giống như trời quang sau bão, điều gì giúp bạn cảm thấy bình an và vững tâm nhất?',
      en: 'When strong feelings pass like clearing weather, what simple comfort helps you settle back into calm?',
    },
  },
  {
    id: 'sym_036',
    name: {vi: 'Đôi giày', en: 'Shoes'},
    keywords: {vi: 'đôi giày bước đi hành trang vai trò tự tin vừa vặn', en: 'shoes footwear steps role readiness comfort path'},
    category: 'objects',
    insight: {
      vi: 'Đôi giày gắn với cách bạn bước đi trong đời sống thường nhật và sự vừa vặn của vai trò hiện tại. Đôi giày êm ái gợi cảm giác tự tin, còn chật hay lạc chiếc nhắc bạn kiểm tra lại nhu cầu cá nhân.',
      en: 'Shoes mirror how comfortably you move through daily life and current roles. A good fit reflects readiness, while pinched or missing shoes invite checking your needs.',
    },
    prompt: {
      vi: 'Vai trò hay nhịp sống hiện tại có đang “vừa vặn” với bạn không, hay cần điều chỉnh nhẹ để bước đi thoải mái hơn?',
      en: 'Do your current commitments fit comfortably right now, or would a small adjustment ease your stride?',
    },
  },
  {
    id: 'sym_037',
    name: {vi: 'Thư viện', en: 'Library'},
    keywords: {vi: 'thư viện sách tri thức học hỏi ký ức tìm hiểu', en: 'library books knowledge learning wisdom archive'},
    category: 'architecture',
    insight: {
      vi: 'Thư viện tượng trưng cho kho tàng trải nghiệm, sự hiếu kỳ lành mạnh và khả năng học hỏi liên tục từ chính câu chuyện của mình. Nó thường xuất hiện khi tâm trí sẵn sàng đón nhận góc nhìn mới.',
      en: 'A library represents your inner archive of experience, curiosity, and lifelong learning. It often appears when your mind is open to fresh understanding.',
    },
    prompt: {
      vi: 'Bài học hay kỹ năng nào gần đây khiến bạn cảm thấy hứng thú muốn tìm hiểu sâu hơn?',
      en: 'What idea, skill, or personal lesson feels most worth exploring more deeply right now?',
    },
  },
  {
    id: 'sym_038',
    name: {vi: 'Đám mây', en: 'Clouds'},
    keywords: {vi: 'đám mây trôi bồng bềnh suy nghĩ vô thường thư giãn mơ mộng', en: 'clouds drifting sky softness thoughts imagination rest'},
    category: 'celestial',
    insight: {
      vi: 'Trong thực hành chánh niệm, suy nghĩ thường được ví như những đám mây bay qua bầu trời tâm trí. Hình ảnh đám mây nhắc bạn khả năng quan sát nhẹ nhàng mà không cần bám giữ hay phán xét.',
      en: 'In mindfulness practice, thoughts are often likened to clouds drifting across open sky. Clouds invite gentle observation without clinging or rushing to judge.',
    },
    prompt: {
      vi: 'Suy nghĩ lặp lại nào hôm nay bạn có thể lặng lẽ ngắm nó trôi qua như một đám mây ngang trời?',
      en: 'Which recurring thought today can you simply watch drift past like a cloud in open sky?',
    },
  },
  {
    id: 'sym_039',
    name: {vi: 'Con thuyền', en: 'Boat'},
    keywords: {vi: 'con thuyền chèo lướt nước cân bằng định hướng nâng đỡ', en: 'boat vessel sailing balance steering support'},
    category: 'objects',
    insight: {
      vi: 'Con thuyền tượng trưng cho phương tiện giúp bạn giữ thăng bằng khi đi qua dòng chảy cảm xúc. Việc ngồi vững trên thuyền phản ánh sự tin tưởng vào khả năng tự chăm sóc và thích nghi của bản thân.',
      en: 'A boat represents how you keep steady while navigating emotional currents. Feeling supported aboard mirrors trust in your adaptability and self-care.',
    },
    prompt: {
      vi: 'Thói quen hay mối quan hệ nào đang đóng vai trò như “con thuyền” nâng đỡ bạn qua những ngày nhiều biến động?',
      en: 'Which daily anchors or relationships help steady your boat during busier seasons?',
    },
  },
  {
    id: 'sym_040',
    name: {vi: 'Hành lang', en: 'Corridor'},
    keywords: {vi: 'hành lang lối nối chờ đợi chuyển giao kiên nhẫn khoảng đệm', en: 'corridor hallway passage waiting pause transition'},
    category: 'architecture',
    insight: {
      vi: 'Hành lang là khoảng đệm yên tĩnh nối liền hai không gian. Giấc mơ này nhắc rằng những giai đoạn “ở giữa” cũng có giá trị riêng — nơi bạn sắp xếp lại suy nghĩ trước khi bước vào chương tiếp theo.',
      en: 'A corridor is the quiet space linking two rooms. It reminds you that in-between seasons carry value — giving your mind room to settle before what comes next.',
    },
    prompt: {
      vi: 'Trong giai đoạn chuyển tiếp này, bạn có thể tận hưởng điều gì thay vì chỉ vội vàng chờ đến đích?',
      en: 'While moving through this in-between phase, what small detail can you appreciate right here?',
    },
  },
  {
    id: 'sym_041',
    name: {vi: 'Bức thư', en: 'Letter'},
    keywords: {vi: 'bức thư lời nhắn bày tỏ giao tiếp chân thành viết lách', en: 'letter note message expression honesty writing'},
    category: 'objects',
    insight: {
      vi: 'Bức thư phản ánh mong muốn được lắng nghe, thấu hiểu hoặc nhu cầu diễn đạt thành lời những suy nghĩ chưa nói ra. Nó khuyến khích sự giao tiếp chân thành với người khác và với chính mình.',
      en: 'A letter reflects the wish to communicate clearly, be heard, or put unspoken feelings into words. It encourages gentle honesty with yourself and others.',
    },
    prompt: {
      vi: 'Nếu viết một lá thư ngắn gửi cho chính mình lúc này, thông điệp động viên đầu tiên bạn muốn nhắn là gì?',
      en: 'If you wrote a brief note to yourself today, what single encouraging line would you put first?',
    },
  },
  {
    id: 'sym_042',
    name: {vi: 'Chuyến tàu', en: 'Train'},
    keywords: {vi: 'chuyến tàu đường ray tiến độ đồng hành nhịp điệu hành trình', en: 'train railway journey momentum pacing schedule'},
    category: 'objects',
    insight: {
      vi: 'Chuyến tàu gợi lên cảm giác tiến về phía trước theo nhịp ổn định và có định hướng. Nó thường phản ánh cách bạn phối hợp kế hoạch cá nhân, sự kiên trì và tinh thần tận hưởng cảnh sắc dọc đường.',
      en: 'A train evokes steady forward motion along an intentional track. It often mirrors how you pace long-term plans while staying present to the scenery passing by.',
    },
    prompt: {
      vi: 'Bạn có đang hài lòng với “tốc độ” và điểm dừng của hành trình hiện tại không?',
      en: 'Does the pace and direction of your current journey feel sustainable and true to you?',
    },
  },
  {
    id: 'sym_043',
    name: {vi: 'Bầu trời bình minh', en: 'Dawn Sky'},
    keywords: {vi: 'bình minh rạng đông khởi đầu mới hy vọng tươi sáng tái sinh', en: 'dawn sunrise horizon renewal optimism morning'},
    category: 'celestial',
    insight: {
      vi: 'Khoảnh khắc bình minh biểu trưng cho tinh thần lạc quan thực tế và khả năng bắt đầu lại một cách dịu dàng. Mỗi buổi sáng đều mang đến cơ hội thử lại với sự hiểu biết trưởng thành hơn.',
      en: 'Dawn embodies grounded optimism and the quiet gift of a fresh start. It reminds you that every new morning welcomes a gentler attempt shaped by past insight.',
    },
    prompt: {
      vi: 'Bạn muốn đón nhận “khởi đầu mới” nào trong tuần này với tâm thế nhẹ nhàng và không áp lực?',
      en: 'What small fresh start would you welcome this week with lightness rather than pressure?',
    },
  },
  {
    id: 'sym_044',
    name: {vi: 'Mùa tuyết', en: 'Snow'},
    keywords: {vi: 'tuyết rơi trắng xóa tĩnh lặng nghỉ ngơi tinh khôi làm mới', en: 'snow winter stillness quietness pause reset'},
    category: 'elements',
    insight: {
      vi: 'Mặt tuyết phủ kín âm thanh ồn ào, gợi nhắc sự tĩnh lặng phục hồi và khoảng trắng cần thiết cho tâm trí. Giấc mơ này phản ánh nhu cầu giảm bớt kích thích bên ngoài để nuôi dưỡng năng lượng bên trong.',
      en: 'Snow softens harsh noise into restorative quiet. It reflects a healthy desire to dial down outside stimulation and give your attention clean white space.',
    },
    prompt: {
      vi: 'Hôm nay bạn có thể tạo ra 10 phút yên tĩnh thực sự bằng cách tạm gác điều gì sang một bên?',
      en: 'What distraction could you briefly set aside to claim ten minutes of restorative quiet today?',
    },
  },
  {
    id: 'sym_045',
    name: {vi: 'Chiếc mặt nạ', en: 'Mask'},
    keywords: {vi: 'mặt nạ vai diễn thể hiện chân thật bảo vệ ranh giới', en: 'mask persona authenticity expression boundary'},
    category: 'objects',
    insight: {
      vi: 'Trong tâm lý học, mặt nạ (persona) là cách ta thích nghi với từng môi trường xã hội. Nhìn thấy hay tháo mặt nạ trong mơ gợi mở câu hỏi về sự cân bằng giữa phép lịch sự và sự sống thật với cảm xúc.',
      en: 'In psychology, the mask or persona helps us navigate social settings. Noticing or removing it invites reflecting on balance between fitting in and staying authentic.',
    },
    prompt: {
      vi: 'Nơi nào trong đời sống khiến bạn cảm thấy thoải mái nhất khi được là chính mình mà không cần gồng giữ?',
      en: 'With whom or in which setting do you feel safest setting aside performance and simply being yourself?',
    },
  },
  {
    id: 'sym_046',
    name: {vi: 'Đàn cá', en: 'Fish'},
    keywords: {vi: 'đàn cá bơi uyển chuyển sinh động dòng nước gắn kết sáng tạo', en: 'fish swimming agility flow vitality creativity'},
    category: 'nature',
    insight: {
      vi: 'Đàn cá uyển chuyển dưới mặt nước thường phản ánh sức sống dẻo dai, ý tưởng sáng tạo đang nảy nở và cảm giác hòa nhịp mềm mại với hoàn cảnh xung quanh.',
      en: 'Fish gliding through water often reflect quiet vitality, emerging creative ideas, and agile ease in moving through changing environments.',
    },
    prompt: {
      vi: 'Nguồn cảm hứng hay hoạt động sáng tạo nào đang khiến bạn cảm thấy linh hoạt và sống động nhất gần đây?',
      en: 'Which playful or creative activity has made you feel most alive and fluid lately?',
    },
  },
  {
    id: 'sym_047',
    name: {vi: 'Chiếc la bàn', en: 'Compass'},
    keywords: {vi: 'la bàn phương hướng giá trị cốt lõi lựa chọn dẫn lối', en: 'compass direction values alignment clarity choice'},
    category: 'objects',
    insight: {
      vi: 'Chiếc la bàn tượng trưng cho hệ giá trị cốt lõi — điều luôn âm thầm chỉ lối ngay cả khi hoàn cảnh xung quanh thay đổi. Nó phản ánh năng lực tự định hướng chín chắn của bạn.',
      en: 'A compass symbolizes your core values — the steady inner reference guiding decisions even when circumstances shift. It affirms your own sound judgment.',
    },
    prompt: {
      vi: 'Một giá trị cốt lõi nào (như sự tử tế, tự do, kiên nhẫn) sẽ giúp bạn dễ chọn lựa hơn trong tình huống sắp tới?',
      en: 'Which single core value — kindness, honesty, or patience — clarifies a choice sitting before you?',
    },
  },
  {
    id: 'sym_048',
    name: {vi: 'Hòn đảo', en: 'Island'},
    keywords: {vi: 'hòn đảo riêng tư độc lập nghỉ ngơi tự chủ nạp lại', en: 'island solitude sanctuary independence recharge'},
    category: 'nature',
    insight: {
      vi: 'Hòn đảo gợi lên nhu cầu về một khoảng không gian riêng tư lành mạnh để tự nạp lại năng lượng, suy ngẫm và nhận rõ ranh giới cá nhân giữa nhịp sống đông đúc.',
      en: 'An island mirrors a healthy longing for personal sanctuary — space to recharge, think clearly, and honor your own boundaries amidst busy company.',
    },
    prompt: {
      vi: 'Sự ở một mình đối với bạn lúc này mang lại cảm giác bình yên, tự do hay nhớ kết nối với ai đó?',
      en: 'Does solitude right now feel restorative and spacious, or is it gently inviting warmer connection?',
    },
  },
  {
    id: 'sym_049',
    name: {vi: 'Cánh cửa sổ', en: 'Window'},
    keywords: {vi: 'cửa sổ tầm nhìn góc nhìn mới ánh nắng thoáng đãng hy vọng', en: 'window view perspective sunlight openness horizon'},
    category: 'architecture',
    insight: {
      vi: 'Cánh cửa sổ tượng trưng cho cách bạn mở rộng góc nhìn mà không nhất thiết phải thay đổi hoàn cảnh ngay lập tức. Kéo rèm hay mở cửa sổ phản ánh sự cởi mở đón nhận thông tin và năng lượng mới.',
      en: 'A window reflects how perspective expands even before external circumstances change. Opening a window signals readiness for fresh air and new viewpoints.',
    },
    prompt: {
      vi: 'Có vấn đề nào bạn đã nhìn quá gần, nay cần thử đứng lùi lại và ngắm nó qua một “khung cửa sổ” rộng hơn?',
      en: 'What situation have you examined up close that might look gentler through a wider window?',
    },
  },
  {
    id: 'sym_050',
    name: {vi: 'Tiếng hát', en: 'Singing / Music'},
    keywords: {vi: 'tiếng hát âm nhạc giai điệu đồng điệu cảm xúc vui vẻ', en: 'singing music melody harmony resonance joy'},
    category: 'sensations',
    insight: {
      vi: 'Giai điệu và tiếng hát gắn liền với sự hòa điệu nội tâm, khả năng diễn đạt cảm xúc tự nhiên và niềm vui giản dị khi kết nối với nhịp điệu của cơ thể.',
      en: 'Music and singing embody emotional resonance, effortless self-expression, and the simple joy of attuning your attention to rhythm and harmony.',
    },
    prompt: {
      vi: 'Nếu chọn một “giai điệu” mô tả tâm trạng hiện tại của bạn — nhanh, chậm, trầm hay tươi sáng — đó sẽ là giai điệu nào?',
      en: 'If your mood today were a melody — slow, bright, steady, or gentle — how would it sound?',
    },
  },
  {
    id: 'sym_051',
    name: {vi: 'Chiếc ô', en: 'Umbrella'},
    keywords: {vi: 'chiếc ô dù che chở bảo vệ chăm sóc bản thân vững vàng', en: 'umbrella shelter care protection preparedness comfort'},
    category: 'objects',
    insight: {
      vi: 'Chiếc ô biểu trưng cho sự chủ động bảo vệ tinh thần và lòng trắc ẩn dành cho chính mình giữa những ngày thời tiết cảm xúc ẩm ướt. Nó cho thấy bạn biết cách tự che chở đúng lúc.',
      en: 'An umbrella represents healthy emotional shelter and practical self-care on overcast days. It reflects your ability to look after yourself thoughtfully.',
    },
    prompt: {
      vi: 'Cách tự chăm sóc giản dị nào luôn giúp bạn cảm thấy được che chở và dịu lại khi ngày làm việc quá căng thẳng?',
      en: 'What reliable act of self-care acts as your umbrella when a day feels heavier than expected?',
    },
  },
  {
    id: 'sym_052',
    name: {vi: 'Đồi cỏ', en: 'Meadow / Hill'},
    keywords: {vi: 'đồi cỏ xanh thoáng đãng thư thái bao la chữa lành', en: 'meadow hill grass openness ease peace ground'},
    category: 'nature',
    insight: {
      vi: 'Đồi cỏ trải rộng mang lại cảm giác thoáng đạt, mềm mại và an toàn. Giấc mơ này phản ánh mong muốn được thả lỏng khỏi sự cầu toàn và hòa nhịp cùng vẻ đẹp đơn sơ.',
      en: 'An open meadow or green hill conveys spacious ease, softness, and grounded calm. It mirrors a desire to step back from perfectionism into simplicity.',
    },
    prompt: {
      vi: 'Bạn có đang tự đặt tiêu chuẩn quá cao ở đâu không, và cảm giác ra sao nếu cho phép mình được nhẹ nhõm hơn một chút?',
      en: 'Where might you soften perfectionism and let things be as easy as resting on an open hill?',
    },
  },
  {
    id: 'sym_053',
    name: {vi: 'Dấu chân', en: 'Footprints'},
    keywords: {vi: 'dấu chân vết bước ghi nhận nỗ lực hành trình kiên nhẫn', en: 'footprints trail steps progress acknowledgment memory'},
    category: 'sensations',
    insight: {
      vi: 'Dấu chân nhắc nhở bạn nhìn lại quãng đường đã đi qua thay vì chỉ chú ý phần đường phía trước. Từng bước nhỏ kiên định đều đã góp phần tạo nên sự trưởng thành hiện tại của bạn.',
      en: 'Footprints invite looking back with appreciation at how far you have already traveled. Steady, modest steps add up to meaningful personal growth.',
    },
    prompt: {
      vi: 'Nhìn lại vài tháng qua, có tiến bộ nhỏ nào bạn vẫn chưa từng dừng lại để ghi nhận và khen ngợi chính mình không?',
      en: 'Looking back over the past few months, which quiet step forward deserves your gratitude today?',
    },
  },
  {
    id: 'sym_054',
    name: {vi: 'Ngọn đèn', en: 'Lantern'},
    keywords: {vi: 'ngọn đèn lồng ấm áp soi đường chỉ dẫn chánh niệm', en: 'lantern lamp warm glow guidance focus care'},
    category: 'objects',
    insight: {
      vi: 'Khác với ánh mặt trời rực rỡ, ngọn đèn cầm tay chỉ soi sáng đủ một vài bước phía trước. Nó biểu trưng cho sự chú tâm vững vàng và niềm tin nhẹ nhàng rằng từng bước rõ ràng là đủ.',
      en: 'A handheld lantern lights just the next few paces ahead. It symbolizes mindful focus and the comforting truth that seeing the next step clearly is enough.',
    },
    prompt: {
      vi: 'Điều gì đang đóng vai trò như “ngọn đèn” ấm áp giữ cho tâm trí bạn sáng rõ trong tuần này?',
      en: 'What small practice or reminder serves as a warm lantern keeping your focus steady this week?',
    },
  },
  {
    id: 'sym_055',
    name: {vi: 'Cánh bướm', en: 'Butterfly'},
    keywords: {vi: 'cánh bướm chuyển hóa nhẹ nhàng trưởng thành thay đổi tích cực', en: 'butterfly transformation lightness growth renewal ease'},
    category: 'nature',
    insight: {
      vi: 'Cánh bướm là biểu tượng quen thuộc của sự chuyển hóa tự nhiên, kiên nhẫn và nhẹ nhàng sau thời gian thu mình. Nó phản ánh khả năng đổi mới tư duy theo hướng linh hoạt và tích cực hơn.',
      en: 'A butterfly embodies gentle, natural transformation after a quiet season of incubation. It mirrors evolving habits and growing lighter in perspective.',
    },
    prompt: {
      vi: 'Phiên bản hiện tại của bạn đã nhẹ nhàng và cởi mở hơn so với chính bạn của một năm trước ở điểm nào?',
      en: 'In what quiet way do you feel more flexible, open, or grounded than you were a year ago?',
    },
  },
  {
    id: 'sym_056',
    name: {vi: 'Tiếng gió', en: 'Wind'},
    keywords: {vi: 'tiếng gió thổi mát lành thông thoáng dịch chuyển năng lượng', en: 'wind breeze air flow refresh change movement'},
    category: 'elements',
    insight: {
      vi: 'Cơn gió mang theo hơi thở tươi mới và nhắc ta rằng mọi trạng thái đều chuyển động chứ không đứng yên. Gió nhẹ tượng trưng cho sự thông thoáng trong suy nghĩ và cảm giác được làm mới.',
      en: 'Wind carries fresh breath and reminds you that life stays fluid rather than fixed. A cool breeze echoes mental clearing and welcome movement.',
    },
    prompt: {
      vi: 'Một thói quen nhỏ nào có thể mang lại luồng “gió mát” tươi mới cho nhịp sinh hoạt hằng ngày của bạn?',
      en: 'What simple shift in routine could bring a welcome breeze of freshness into your week?',
    },
  },
  {
    id: 'sym_057',
    name: {vi: 'Chiếc ba lô', en: 'Backpack'},
    keywords: {vi: 'ba lô hành trang gánh vác chuẩn bị ưu tiên gọn nhẹ', en: 'backpack pack luggage load priorities preparation'},
    category: 'objects',
    insight: {
      vi: 'Chiếc ba lô phản ánh những trách nhiệm, kỳ vọng hoặc kế hoạch bạn đang mang theo mỗi ngày. Nhận ra trọng lượng của nó giúp bạn chủ động giữ lại điều thiết thực và đặt bớt điều không còn cần thiết.',
      en: 'A backpack mirrors the responsibilities, plans, and expectations you carry daily. Noticing its weight invites setting down what is no longer yours to haul.',
    },
    prompt: {
      vi: 'Nếu được lấy một “món đồ” nặng nề ra khỏi chiếc ba lô tinh thần hôm nay, bạn sẽ chọn đặt xuống điều gì?',
      en: 'If you could lift one heavy expectation out of your mental backpack today, which would you set down?',
    },
  },
  {
    id: 'sym_058',
    name: {vi: 'Bãi cát', en: 'Beach / Sand'},
    keywords: {vi: 'bãi cát bờ biển thư giãn ấm áp buông bỏ linh hoạt', en: 'beach sand shore warmth relaxation surrender ease'},
    category: 'nature',
    insight: {
      vi: 'Bãi cát nằm nơi giao hòa giữa mặt đất vững chãi và mặt biển cảm xúc. Hạt cát mềm mịn nhắc bạn về tính linh hoạt, sự nghỉ ngơi trọn vẹn và khả năng buông lỏng sau thời gian nỗ lực.',
      en: 'A sandy shore rests where steady earth meets fluid emotion. Its warmth invites genuine rest, flexibility, and letting rigid plans soften for a while.',
    },
    prompt: {
      vi: 'Khoảnh khắc nghỉ ngơi thuần túy nào gần đây giúp bạn thực sự thả lỏng cả cơ thể lẫn tâm trí?',
      en: 'When did you last enjoy a moment of pure rest where both body and thoughts softened completely?',
    },
  },
];

