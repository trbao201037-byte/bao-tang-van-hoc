export type StoryComparison = {
  commonAxis: string;
  difference: string;
  commonMistake: string;
};

export type AssistantStory = {
  id: string;
  title: string;
  author: string;
  year: number;
  axis: string;
  aliases: string[];
  summary: string;
  details: string[];
  craft: string;
  trap: string;
  pairs: Record<string, StoryComparison>;
};

export const QUICK_ASK_PROMPTS: string[] = [
  'Tóm tắt Chí Phèo',
  'Bẫy phân tích Chiếc thuyền ngoài xa',
  'Ghép cặp Lặng lẽ Sa Pa và Bến quê',
];

const PAIRWISE_MATRIX: Record<string, StoryComparison> = {
  'ben-que__chi-pheo': {
    commonAxis:
      'Cùng đào sâu bi kịch nội tâm và sự thức tỉnh muộn màng về giá trị làm người.',
    difference:
      'Chí Phèo thức tỉnh phần người giữa xã hội tàn bạo rồi tự sát để đòi quyền lương thiện; Nhĩ trong Bến quê nhận ra vẻ đẹp giản dị gần gũi khi đã ở cuối đời.',
    commonMistake:
      'Đồng nhất nỗi ân hận mang tính triết lí của Nhĩ với sự phản kháng tuyệt vọng trước bất công xã hội của Chí Phèo.',
  },
  'ben-que__chiec-thuyen-ngoai-xa': {
    commonAxis:
      'Cùng của Nguyễn Minh Châu thời kỳ đổi mới, soi chiếu nghịch lí giữa cái nhìn hời hợt và sự thật sâu xa của đời sống.',
    difference:
      'Chiếc thuyền ngoài xa đi từ cái đẹp nghệ thuật tới góc khuất bạo lực gia đình mưu sinh; Bến quê đi từ những chuyến viễn du tới vẻ đẹp bình dị nơi bãi bồi bên kia sông.',
    commonMistake:
      'Chỉ dừng ở cảm hứng thế sự chung chung mà quên phân biệt điểm nhìn nghệ sĩ (Phùng) với chiêm nghiệm tự vấn của người bệnh (Nhĩ).',
  },
  'ben-que__lang': {
    commonAxis:
      'Cùng khẳng định sự gắn bó sâu nặng với quê hương, cội nguồn làm điểm tựa tinh thần cho con người.',
    difference:
      'Ông Hai trong Làng yêu quê nồng nhiệt gắn với danh dự kháng chiến; Nhĩ trong Bến quê chỉ thật sự thấu hiểu vẻ đẹp quê nhà khi nằm liệt giường cuối đời.',
    commonMistake:
      'Gộp chung tình yêu làng cụ thể thời chiến với cảm nhận mang tính chiêm nghiệm phổ quát về vòng đời con người.',
  },
  'ben-que__lang-le-sa-pa': {
    commonAxis:
      'Cùng thuộc trục Nhân sinh và nghệ thuật, tôn vinh vẻ đẹp thầm lặng của đời sống bình dị.',
    difference:
      'Lặng lẽ Sa Pa ngợi ca tuổi trẻ chủ động cống hiến giữa thiên nhiên cao nguyên; Bến quê lắng đọng trong nỗi trăn trở nhận ra muộn màng những điều gần gũi.',
    commonMistake:
      'Biến cả hai tác phẩm thành bài giảng đạo đức khô khan mà bỏ qua chất trữ tình suy tư riêng của từng hoàn cảnh.',
  },
  'ben-que__nhung-ngoi-sao-xa-xoi': {
    commonAxis:
      'Cùng khắc họa những rung động tinh tế trước thiên nhiên để nâng đỡ tâm hồn con người.',
    difference:
      'Phương Định trẻ trung đón cơn mưa đá giữa Trường Sơn đầy nhiệt huyết sống; Nhĩ ngắm hoa bằng lăng và bãi bồi trong nỗi bất lực của bệnh tật và tuổi xế chiều.',
    commonMistake:
      'Nhầm lẫn giọng điệu tươi tắn giàu sức sống tuổi trẻ với giọng văn trầm lắng, day dứt triết lí của văn học sau 1975.',
  },
  'chi-pheo__chiec-thuyen-ngoai-xa': {
    commonAxis:
      'Cùng đặt câu hỏi nhức nhối về thân phận con người bị cái nghèo và hoàn cảnh tăm tối bủa vây.',
    difference:
      'Chí Phèo phơi bày sự tha hóa dưới ách cường quyền thực dân phong kiến trước 1945; Chiếc thuyền ngoài xa nhìn đa chiều vào bi kịch mưu sinh và trách nhiệm gia đình thời hậu chiến.',
    commonMistake:
      'Áp dụng cách nhìn một chiều về kẻ ác/nạn nhân của văn học hiện thực phê phán vào nhân vật người chồng hàng chài đa diện.',
  },
  'chi-pheo__lang': {
    commonAxis:
      'Cùng viết về người nông dân Việt Nam trước những bước ngoặt thử thách phẩm giá và bản chất lương thiện.',
    difference:
      'Chí Phèo là bi kịch bị xã hội cũ tước đoạt nhân hình lẫn nhân tính; ông Hai trong Làng tìm thấy ánh sáng cách mạng nâng tình yêu làng lên thành tình yêu nước.',
    commonMistake:
      'Quên đối chiếu bối cảnh lịch sử: trước 1945 con người bế tắc không lối thoát, sau 1945 có cách mạng soi đường.',
  },
  'chi-pheo__lang-le-sa-pa': {
    commonAxis:
      'Cùng đặt nhân vật trong trạng thái cô độc để thử thách và bộc lộ chiều sâu nhân cách.',
    difference:
      'Chí Phèo cô độc vì bị cả làng Vũ Đại cự tuyệt đẩy vào lưu manh; anh thanh niên tự nguyện sống một mình trên đỉnh núi để phục vụ cộng đồng.',
    commonMistake:
      'Gọi chung cả hai là "nỗi cô đơn" mà không phân biệt cô độc bị ruồng bỏ với sự tĩnh lặng giàu ý nghĩa cống hiến.',
  },
  'chi-pheo__nhung-ngoi-sao-xa-xoi': {
    commonAxis:
      'Cùng làm nổi bật khát vọng giữ gìn phần người trong trẻo, lương thiện giữa hoàn cảnh khắc nghiệt.',
    difference:
      'Chí Phèo phải đánh đổi bằng cái chết mới bảo toàn được lương tri vừa thức tỉnh; ba cô gái Trường Sơn giữ nét hồn nhiên nhờ tình đồng đội và lí tưởng.',
    commonMistake:
      'So sánh máy móc mà bỏ qua sự khác biệt căn bản giữa bi kịch cá nhân đơn độc và vẻ đẹp tập thể anh hùng.',
  },
  'chiec-thuyen-ngoai-xa__lang': {
    commonAxis:
      'Cùng đặt tình cảm gắn bó với gia đình và cộng đồng trước thử thách khắc nghiệt của hoàn cảnh.',
    difference:
      'Làng tập trung vào giằng xé danh dự quê hương của người nông dân kháng chiến; Chiếc thuyền ngoài xa mổ xẻ bi kịch ẩn sau tổ ấm gia đình ngư dân thời bình.',
    commonMistake:
      'Chỉ tóm tắt lại cốt truyện mà không chỉ ra sự chuyển dịch từ cảm hứng cộng đồng sang cái nhìn đời tư thế sự.',
  },
  'chiec-thuyen-ngoai-xa__lang-le-sa-pa': {
    commonAxis:
      'Cùng nhìn đời sống qua con mắt của người nghệ sĩ (ông họa sĩ già và nhiếp ảnh gia Phùng) để tìm kiếm sự thật.',
    difference:
      'Ông họa sĩ ở Sa Pa tìm thấy niềm tin và chất thơ trong con người lao động thầm lặng; Phùng vỡ lẽ rằng nghệ thuật không thể tách rời nỗi đau trần trụi của đời thực.',
    commonMistake:
      'Coi nhẹ vai trò người quan sát nghệ sĩ, chỉ phân tích anh thanh niên hay người đàn bà hàng chài tách rời điểm nhìn trần thuật.',
  },
  'chiec-thuyen-ngoai-xa__nhung-ngoi-sao-xa-xoi': {
    commonAxis:
      'Cùng tôn vinh đức hy sinh và vẻ đẹp tâm hồn sâu kín của người phụ nữ Việt Nam.',
    difference:
      'Những ngôi sao xa xôi ca ngợi vẻ đẹp dũng cảm, hồn nhiên nơi tuyến lửa; Chiếc thuyền ngoài xa soi vào sự nhẫn nhịn đau đớn và lòng thương con thời hậu chiến.',
    commonMistake:
      'Chỉ khen chung "phẩm chất tốt đẹp" mà quên chỉ rõ góc nhìn sử thi lãng mạn khác với góc nhìn thế sự tỉnh táo.',
  },
  'lang__lang-le-sa-pa': {
    commonAxis:
      'Cùng khắc họa những con người lao động bình dị mang tinh thần cống hiến vô tư cho đất nước.',
    difference:
      'Ông Hai gắn bó với cuộc kháng chiến qua nỗi lo âu và niềm tin dành cho ngôi làng Chợ Dầu; anh thanh niên lặng lẽ làm khoa học khí tượng góp phần dựng xây hậu phương.',
    commonMistake:
      'Chỉ nói chung về "lòng yêu nước" mà không phân tích cách thể hiện qua ngôn ngữ khẩu ngữ (Kim Lân) vs chất thơ ký họa (Nguyễn Thành Long).',
  },
  'lang__nhung-ngoi-sao-xa-xoi': {
    commonAxis:
      'Cùng thuộc trục Chiến tranh và quê hương, soi rọi tình yêu đất nước qua hai thế hệ thời chiến.',
    difference:
      'Làng phản ánh chuyển biến tâm lí người nông dân kháng chiến chống Pháp; Những ngôi sao xa xôi khắc họa thế hệ trẻ thanh niên xung phong thời chống Mĩ.',
    commonMistake:
      'Nhầm lẫn bối cảnh 1948 (tản cư chống Pháp) với cao điểm Trường Sơn 1971, dẫn đến đánh đồng tâm lí nhân vật.',
  },
  'lang-le-sa-pa__nhung-ngoi-sao-xa-xoi': {
    commonAxis:
      'Cùng sáng tác vào đầu thập niên 1970, ca ngợi tuổi trẻ sống đẹp, dũng cảm và cống hiến âm thầm.',
    difference:
      'Lặng lẽ Sa Pa mang nhịp điệu êm ả nơi đỉnh núi sương mù xây dựng chủ nghĩa xã hội; Những ngôi sao xa xôi đặt tuổi trẻ đối mặt trực diện với bom đạn cao điểm Trường Sơn.',
    commonMistake:
      'Gọi cả hai đều "không có kịch tính" — thực tế Những ngôi sao xa xôi có những phút phá bom căng thẳng nghẹt thở.',
  },
};

function getPairFor(a: string, b: string): StoryComparison {
  const key = [a, b].sort().join('__');
  return (
    PAIRWISE_MATRIX[key] ?? {
      commonAxis: 'Cùng soi chiếu chiều sâu nhân bản và thân phận con người.',
      difference: 'Mỗi tác phẩm đặt nhân vật vào bối cảnh lịch sử và lựa chọn nghệ thuật riêng.',
      commonMistake: 'Phân tích dàn trải mà không đối chiếu trực tiếp hai bối cảnh và điểm nhìn.',
    }
  );
}

const RAW_STORIES: Omit<AssistantStory, 'pairs'>[] = [
  {
    id: 'chi-pheo',
    title: 'Chí Phèo',
    author: 'Nam Cao',
    year: 1941,
    axis: 'Nội tâm và nhân cách',
    aliases: ['chi pheo', 'thi no', 'ba kien', 'lang vu dai'],
    summary:
      'Chí Phèo vốn là anh nông dân hiền lành bị Bá Kiến đẩy vào tù, hóa thành kẻ lưu manh chuyên rạch mặt ăn vạ. Tình thương mộc mạc của Thị Nở và bát cháo hành đánh thức khát vọng hoàn lương, nhưng khi bị xã hội cự tuyệt, anh tự sát để đòi quyền làm người lương thiện.',
    details: [
      'Bát cháo hành của Thị Nở: hơi ấm tình người bình dị khiến Chí lần đầu vừa ngạc nhiên vừa rưng rưng xúc động.',
      'Tiếng chửi đầu truyện không ai đáp lại: khắc họa bi kịch bị tước quyền làm người và nỗi cô độc tuyệt đối.',
      'Cái chết sau khi giết Bá Kiến: lựa chọn cuối cùng để không quay lại kiếp quỷ dữ.',
    ],
    craft:
      'Kết cấu đầu cuối tương ứng, trần thuật linh hoạt kết hợp lời nửa trực tiếp, miêu tả diễn biến tâm lí tinh tế cùng ngôn ngữ đời thường giàu chất triết lí.',
    trap:
      'Quy kết Chí Phèo tha hóa do bản tính hung dữ hoặc bỏ qua ý nghĩa đòi quyền làm người lương thiện trong cái chết cuối truyện.',
  },
  {
    id: 'lang',
    title: 'Làng',
    author: 'Kim Lân',
    year: 1948,
    axis: 'Chiến tranh và quê hương',
    aliases: ['lang', 'ong hai', 'lang cho dau', 'cho dau'],
    summary:
      'Ở nơi tản cư, ông Hai luôn tự hào khoe về làng Chợ Dầu. Khi nghe tin đồn cả làng theo giặc, ông rơi vào bẽ bàng tủi nhục, đấu tranh dữ dội giữa tình yêu làng và lòng trung thành với kháng chiến trước khi vỡ òa vui sướng lúc tin đồn được cải chính.',
    details: [
      'Lời tự nhủ nghẹn ngào: "Làng thì yêu thật, nhưng làng theo Tây mất rồi thì phải thù" — tình yêu nước lớn hơn tình làng.',
      'Niềm vui khoe "Tây nó đốt nhà tôi rồi bác ạ": nghịch lí cảm động khẳng định danh dự quê hương quý hơn tài sản riêng.',
    ],
    craft:
      'Tạo tình huống thử thách tâm lí gay gắt, miêu tả độc thoại nội tâm chân thực bằng khẩu ngữ nông dân Bắc Bộ sinh động.',
    trap:
      'Chỉ dừng ở nét hài hước của thói quen khoe làng mà bỏ qua bước chuyển nhận thức sâu sắc của người nông dân thời đầu kháng chiến.',
  },
  {
    id: 'lang-le-sa-pa',
    title: 'Lặng lẽ Sa Pa',
    author: 'Nguyễn Thành Long',
    year: 1970,
    axis: 'Nhân sinh và nghệ thuật',
    aliases: ['lang le sa pa', 'lang le sapa', 'sa pa', 'sapa', 'anh thanh nien', 'yen son'],
    summary:
      'Trên chuyến xe qua miền núi Sa Pa, ông họa sĩ già và cô kỹ sư trẻ có cuộc trò chuyện ba mươi phút với anh thanh niên làm công tác khí tượng một mình trên đỉnh Yên Sơn cao 2.600 mét — cuộc gặp ngắn nhưng để lại dư âm sâu sắc về lối sống cống hiến.',
    details: [
      'Lịch sinh hoạt ngăn nắp, tự trồng hoa và đọc sách giữa sương mù đỉnh núi: giữ gìn vẻ đẹp đời sống dù sống một mình.',
      'Bức chân dung anh thanh niên mà ông họa sĩ trăn trở chưa dám vẽ trọn: gợi sự khiêm nhường của những đóng góp thầm lặng.',
    ],
    craft:
      'Cốt truyện nhẹ nhàng như bức ký họa trữ tình, mượn điểm nhìn giàu trải nghiệm của người nghệ sĩ để khám phá chất thơ đời thường.',
    trap:
      'Biến anh thanh niên thành hình mẫu giáo điều khô cứng mà bỏ quên nỗi "thèm người" rất thật và niềm vui sẻ chia của tuổi trẻ.',
  },
  {
    id: 'nhung-ngoi-sao-xa-xoi',
    title: 'Những ngôi sao xa xôi',
    author: 'Lê Minh Khuê',
    year: 1971,
    axis: 'Chiến tranh và quê hương',
    aliases: ['nhung ngoi sao xa xoi', 'ngoi sao xa xoi', 'phuong dinh', 'cao diem truong son'],
    summary:
      'Trên cao điểm Trường Sơn đầy bom đạn, ba nữ thanh niên xung phong Phương Định, Thao và Nho sống trong hang đá, làm nhiệm vụ đo đất lấp hố bom và phá bom nổ chậm, vẫn giữ trọn nét hồn nhiên mơ mộng và tình đồng đội gắn bó.',
    details: [
      'Cơn mưa đá bất ngờ khiến Phương Định vui sướng nhặt đá rồi ngẩn ngơ nhớ mẹ, nhớ thành phố: giữ lại vẻ đẹp trong trẻo giữa chiến trường.',
      'Khoảnh khắc hồi hộp lắng nghe từng nhịp tích tắc bên quả bom nổ chậm: tôn vinh lòng dũng cảm bình dị mà phi thường.',
    ],
    craft:
      'Trần thuật ngôi thứ nhất từ góc nhìn nữ sinh Hà Nội giàu cảm xúc, nhịp câu ngắn dồn dập lúc phá bom và mềm mại khi hồi tưởng.',
    trap:
      'Thần thánh hóa các cô gái thành chiến sĩ không biết sợ, làm mờ đi nét nữ tính, nhạy cảm và rất đời thường của tuổi trẻ.',
  },
  {
    id: 'chiec-thuyen-ngoai-xa',
    title: 'Chiếc thuyền ngoài xa',
    author: 'Nguyễn Minh Châu',
    year: 1983,
    axis: 'Gia đình và tình cảm',
    aliases: ['chiec thuyen ngoai xa', 'thuyen ngoai xa', 'nguoi dan ba hang chai', 'hang chai'],
    summary:
      'Nghệ sĩ nhiếp ảnh Phùng bắt gặp cảnh thuyền lưới vó đẹp như tranh mực tàu giữa sương sớm, nhưng ngay sau đó chứng kiến người đàn ông hàng chài đánh vợ và nghe câu chuyện nhẫn nhịn vì con của người đàn bà tại tòa án huyện.',
    details: [
      'Bức ảnh đẹp toàn bích va chạm trực diện với cảnh bạo lực gia đình ngay khi con thuyền cập bến.',
      'Lời bộc bạch của người đàn bà hàng chài: "Đàn bà ở thuyền chúng tôi phải sống cho con chứ không thể sống cho mình."',
    ],
    craft:
      'Tình huống nhận thức giàu chiều sâu chiêm nghiệm, trần thuật ngôi thứ nhất qua cái nhìn tự vấn của người nghệ sĩ, đối thoại kịch tính.',
    trap:
      'Phán xét người vợ nhu nhược hoặc quy kết người chồng ác thuần túy mà quên nhìn gánh nặng mưu sinh đè lên gia đình nghèo.',
  },
  {
    id: 'ben-que',
    title: 'Bến quê',
    author: 'Nguyễn Minh Châu',
    year: 1985,
    axis: 'Nhân sinh và nghệ thuật',
    aliases: ['ben que', 'ong nhi', 'bai boi', 'hoa bang lang'],
    summary:
      'Nhĩ từng đi khắp năm châu nhưng nay nằm liệt giường vì bạo bệnh. Qua khung cửa sổ, anh bỗng nhận ra vẻ đẹp kì diệu của bãi bồi bên kia sông Hồng và nhờ con trai sang bờ bên kia thay mình, nhưng cậu bé lại sa vào ván cờ trên phố.',
    details: [
      'Cánh tay gầy gò của Nhĩ giơ lên xua xua khi thấy thằng Tuấn mải chơi cờ phá thế: nỗi bất lực xót xa trước vòng lặp vội vã của đời người.',
      'Sắc đỏ rực của hoa bằng lăng cuối mùa và phù sa sông Hồng: biểu tượng cho những giá trị giản dị, bền vững dễ bị lãng quên.',
    ],
    craft:
      'Truyện ngắn giàu tính chiêm nghiệm triết lí, kết hợp hình ảnh biểu tượng đa tầng nghĩa với dòng độc thoại nội tâm lắng đọng.',
    trap:
      'Chỉ hiểu Nhĩ như người nuối tiếc tuổi trẻ đã qua mà bỏ sót thông điệp phổ quát về việc nhận ra giá trị đích thực nơi gần gũi nhất.',
  },
];

export const ASSISTANT_STORIES: AssistantStory[] = RAW_STORIES.map((story) => {
  const pairs: Record<string, StoryComparison> = {};
  for (const other of RAW_STORIES) {
    if (other.id !== story.id) {
      pairs[other.id] = getPairFor(story.id, other.id);
    }
  }
  return { ...story, pairs };
});

const OUT_OF_SCOPE_WORKS = [
  'vo nhat',
  'lao hac',
  'doi thua',
  'hai dua tre',
  'vo chong a phu',
  'tat den',
  'tuc nuoc vo bo',
  'chiec luoc nga',
  'rung xa nu',
  'chu nguoi tu tu',
  'tay tien',
  'viet bac',
  'dat nuoc',
  'song',
  'so do',
  'hanh phuc cua mot tang gia',
  'muoi nam',
  'hon truong ba da hang thit',
  'ai da dat ten cho dong song',
  'nguoi lai do song da',
];

export function normalizeVi(input: string): string {
  return input
    .toLowerCase()
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function findMentionedStories(normalizedText: string): AssistantStory[] {
  if (!normalizedText) return [];

  type Candidate = {
    story: AssistantStory;
    start: number;
    end: number;
    length: number;
  };

  const candidates: Candidate[] = [];

  for (const story of ASSISTANT_STORIES) {
    const allTerms = Array.from(
      new Set([normalizeVi(story.title), ...story.aliases.map(normalizeVi)])
    ).filter(Boolean);

    for (const term of allTerms) {
      const regex = new RegExp(`(?:^|\\s)(${escapeRegex(term)})(?=\\s|$)`, 'g');
      let match: RegExpExecArray | null;
      while ((match = regex.exec(normalizedText)) !== null) {
        const leadingSpace = match[0].length - match[1].length;
        const start = match.index + leadingSpace;
        const end = start + match[1].length;
        candidates.push({
          story,
          start,
          end,
          length: match[1].length,
        });
      }
    }
  }

  // Prefer longest matches first, then earliest position, preventing overlapping spans
  candidates.sort((a, b) => b.length - a.length || a.start - b.start);

  const accepted: Candidate[] = [];
  for (const c of candidates) {
    const overlaps = accepted.some(
      (a) => !(c.end <= a.start || c.start >= a.end)
    );
    if (!overlaps) {
      accepted.push(c);
    }
  }

  // Preserve reading order from the user's sentence, deduplicated by story id
  accepted.sort((a, b) => a.start - b.start);
  const seen = new Set<string>();
  const result: AssistantStory[] = [];
  for (const item of accepted) {
    if (!seen.has(item.story.id)) {
      seen.add(item.story.id);
      result.push(item.story);
    }
  }
  return result;
}

function mentionsOutOfScopeWork(normalizedText: string): boolean {
  for (const term of OUT_OF_SCOPE_WORKS) {
    const regex = new RegExp(`(?:^|\\s)${escapeRegex(term)}(?=\\s|$)`);
    if (regex.test(normalizedText)) return true;
  }
  return false;
}

type IntentType = 'summary' | 'details' | 'craft' | 'trap' | 'pair';

function detectIntents(normalizedText: string): IntentType[] {
  const intents: IntentType[] = [];

  if (/\b(tom tat|noi dung|cot truyen|tinh huong|ke lai|tom luoc)\b/.test(normalizedText)) {
    intents.push('summary');
  }
  if (
    /\b(chi tiet|dat gia|hinh anh dat|bat chao|con mua da|buc anh|hoa bang lang)\b/.test(
      normalizedText
    )
  ) {
    intents.push('details');
  }
  if (
    /\b(nghe thuat|but phap|ket cau|tran thuat|ngon ngu|giong dieu|thi phap)\b/.test(
      normalizedText
    )
  ) {
    intents.push('craft');
  }
  if (/\b(bay|sai lam|loi hay|nham lan|hay sai|tranh loi|de dinh)\b/.test(normalizedText)) {
    intents.push('trap');
  }
  if (/\b(ghep|ghep cap|so sanh|doi chieu|ket hop|lien he)\b/.test(normalizedText)) {
    intents.push('pair');
  }

  return intents;
}

export type AssistantReply = {
  text: string;
  showQuickPrompts?: boolean;
};

export function resolveAssistantReply(
  rawQuery: string,
  activeStoryId: string | null
): AssistantReply {
  const normalized = normalizeVi(rawQuery);
  if (!normalized) {
    return {
      text: 'Bạn hãy nhập tên tác phẩm hoặc yêu cầu (ví dụ: tóm tắt, chi tiết đắt, nghệ thuật, bẫy phân tích, ghép cặp).',
      showQuickPrompts: true,
    };
  }

  const mentioned = findMentionedStories(normalized);
  const intents = detectIntents(normalized);

  // Explicit mention of a work outside the 6 preloaded stories when none of the 6 matched
  if (mentioned.length === 0 && mentionsOutOfScopeWork(normalized)) {
    return {
      text: 'Hiện trợ lý chưa có hồ sơ cho tác phẩm này (hiện đã nạp 6 truyện: Chí Phèo, Làng, Lặng lẽ Sa Pa, Những ngôi sao xa xôi, Chiếc thuyền ngoài xa, Bến quê). Bạn có thể thử 1 trong 3 gợi ý nhanh dưới đây:',
      showQuickPrompts: true,
    };
  }

  // Case 1: 2+ stories mentioned -> Pairwise comparison (3 items: trục chung, điểm khác, lỗi hay dính)
  if (mentioned.length >= 2) {
    const [first, second] = mentioned;
    const comp = first.pairs[second.id] ?? getPairFor(first.id, second.id);
    return {
      text: [
        `Đối chiếu ${first.title} (${first.year}) ↔ ${second.title} (${second.year})`,
        `• Trục chung: ${comp.commonAxis}`,
        `• Điểm khác: ${comp.difference}`,
        `• Lỗi hay dính: ${comp.commonMistake}`,
      ].join('\n'),
    };
  }

  // Resolve target story: either the 1 mentioned story, or activeStoryId if user typed an intent-only query
  let targetStory: AssistantStory | undefined = mentioned[0];
  if (!targetStory && intents.length > 0 && activeStoryId) {
    targetStory = ASSISTANT_STORIES.find((s) => s.id === activeStoryId);
  }

  // Case 2: No story resolved -> outside 6 stories / unknown request
  if (!targetStory) {
    return {
      text: 'Hiện trợ lý chưa có hồ sơ cho yêu cầu hoặc tác phẩm này (hiện đã nạp 6 truyện: Chí Phèo, Làng, Lặng lẽ Sa Pa, Những ngôi sao xa xôi, Chiếc thuyền ngoài xa, Bến quê). Bạn thử chọn nhanh một gợi ý bên dưới:',
      showQuickPrompts: true,
    };
  }

  // Case 3: Single story + "ghép cặp" intent -> pick a strong complementary partner (or compare with activeStoryId if different)
  if (intents.includes('pair') && mentioned.length <= 1) {
    const partnerFromActive =
      mentioned.length === 1 &&
      activeStoryId &&
      activeStoryId !== targetStory.id
        ? ASSISTANT_STORIES.find((s) => s.id === activeStoryId)
        : undefined;
    const partner =
      partnerFromActive ??
      ASSISTANT_STORIES.find(
        (s) => s.id !== targetStory!.id && s.axis === targetStory!.axis
      ) ??
      ASSISTANT_STORIES.find((s) => s.id !== targetStory!.id)!;

    const comp =
      targetStory.pairs[partner.id] ?? getPairFor(targetStory.id, partner.id);

    return {
      text: [
        `Gợi ý ghép cặp ${targetStory.title} ↔ ${partner.title}`,
        `• Trục chung: ${comp.commonAxis}`,
        `• Điểm khác: ${comp.difference}`,
        `• Lỗi hay dính: ${comp.commonMistake}`,
      ].join('\n'),
    };
  }

  // Case 4: Specific intents on targetStory
  if (intents.length > 0) {
    const blocks: string[] = [
      `${targetStory.title} (${targetStory.author}, ${targetStory.year}) · Trục: ${targetStory.axis}`,
    ];
    if (intents.includes('summary')) {
      blocks.push(`• Tóm tắt: ${targetStory.summary}`);
    }
    if (intents.includes('details')) {
      blocks.push(
        `• Chi tiết đắt:\n  - ${targetStory.details.join('\n  - ')}`
      );
    }
    if (intents.includes('craft')) {
      blocks.push(`• Nghệ thuật: ${targetStory.craft}`);
    }
    if (intents.includes('trap')) {
      blocks.push(`• Bẫy phân tích: ${targetStory.trap}`);
    }
    return { text: blocks.join('\n') };
  }

  // Case 5: Story name only -> concise 4-part review card
  return {
    text: [
      `${targetStory.title} (${targetStory.author}, ${targetStory.year}) · Trục: ${targetStory.axis}`,
      `• Tóm tắt: ${targetStory.summary}`,
      `• Chi tiết đắt: ${targetStory.details[0]}`,
      `• Nghệ thuật: ${targetStory.craft}`,
      `• Bẫy phân tích: ${targetStory.trap}`,
    ].join('\n'),
  };
}
