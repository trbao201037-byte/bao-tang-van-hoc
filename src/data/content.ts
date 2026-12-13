export type Img = {
  src: string;
  caption: string;
  source: string;
};

export type BookStory = {
  id: string;
  title: string;
  author: string;
  year: string;
  situation: string;
  keyDetails: [string, string];
  artistry: string;
  commonTrap: string;
  essayPrompt: string;
};

export type LibraryBook = {
  id: string;
  code: string;
  theme: string;
  subtitle: string;
  coverColor: string;
  accentColor: string;
  textColor: string;
  spineSrc: string;
  spineColor: string;
  leanLeft?: boolean;
  stories: [BookStory, BookStory, BookStory];
};

export type TimelinePeriod = {
  id: string;
  label: string;
  stageName: string;
  moodLabel: string;
  bgTint: string;
  context: string;
  contextMilestones: { year: string; event: string }[];
  features: string[];
  backgroundImages: string[];
  image: Img;
  quoteCard: {
    quote: string;
    caption: string;
  };
  detailSections: {
    overview: string;
    literaryTrends: { title: string; summary: string }[];
    artisticValues: string[];
    representativeWorks: { title: string; author: string; note?: string }[];
    displayedMaterials: string;
    archivalNote: string;
  };
};

export type LiteraryAuthor = {
  id: string;
  name: string;
  lifespan: string;
  epithet: string;
  quote: string;
  fileHint: string;
  portraitSrc: string;
  profile: {
    biography: string;
    context: string;
    style: string;
    achievements: string;
    awardSummary: string;
    notableWorks: string[];
  };
};

export type LiteraryFaceStage = {
  id: string;
  stageCode: string;
  periodLabel: string;
  authors: LiteraryAuthor[];
};

export const SITE = {
  title: "[NHÓM ĐIỀN]",
  subtitle: "[NHÓM ĐIỀN]",
  members: ["[NHÓM ĐIỀN]"],
  school: "[NHÓM ĐIỀN]",
};

export const GAME_URL = "https://trbao201037-byte.github.io/kinh-lup/?v=3";

export const LIBRARY_BOOKS: LibraryBook[] = [
  {
    id: "noi-tam-nhan-cach",
    code: "01",
    theme: "Nội tâm và nhân cách",
    subtitle: "Tha hóa, cô đơn, trưởng thành, thức tỉnh hay giữ lương thiện",
    coverColor: "#1E2F4D",
    accentColor: "#D8BE84",
    textColor: "#F9F5EB",
    spineSrc: "/assets/aistudio/spine_1_blue_297e0a6a.png",
    spineColor: "#2C4356",
    stories: [
      {
        id: "chi-pheo",
        title: "Chí Phèo",
        author: "Nam Cao",
        year: "1941",
        situation:
          "Chí Phèo vốn là anh nông dân hiền lành bị Bá Kiến đẩy vào tù, trở thành kẻ lưu manh chuyên rạch mặt ăn vạ. Cuộc gặp với Thị Nở và bát cháo hành đánh thức khát vọng hoàn lương, nhưng khi bị xã hội cự tuyệt, anh tìm đến cái chết để bảo toàn phần người vừa thức tỉnh.",
        keyDetails: [
          "Bát cháo hành của Thị Nở: hơi ấm tình người bình dị khiến Chí lần đầu vừa ngạc nhiên vừa rưng rưng xúc động.",
          "Tiếng chửi đầu truyện không ai đáp lại: khắc họa bi kịch bị tước quyền làm người và nỗi cô độc tuyệt đối.",
        ],
        artistry:
          "Kết cấu đầu cuối tương ứng, trần thuật linh hoạt kết hợp lời nửa trực tiếp, miêu tả diễn biến tâm lí tinh tế cùng ngôn ngữ đời thường giàu chất triết lí.",
        commonTrap:
          "Quy kết Chí Phèo tha hóa do bản tính hung dữ hoặc bỏ qua ý nghĩa của hành động tự sát đòi quyền làm người lương thiện.",
        essayPrompt:
          "Từ bi kịch của Chí Phèo, ranh giới giữa tha hóa và lương thiện phụ thuộc vào bản chất cá nhân hay sự bao dung của cộng đồng?",
      },
      {
        id: "doi-thua",
        title: "Đời thừa",
        author: "Nam Cao",
        year: "1943",
        situation:
          "Hộ là nhà văn nghèo nuôi lí tưởng nghệ thuật cao đẹp, nhưng vì gánh nặng cơm áo nuôi vợ con anh buộc phải viết văn cẩu thả. Sự bất lực khiến Hộ rơi vào day dứt, tự khinh bỉ mình và trút giận lên gia đình trong những cơn say.",
        keyDetails: [
          "Giọt nước mắt ăn năn khi tỉnh rượu, nắm lấy tay Từ khóc nức nở: chứng minh nhân cách lương thiện chưa hề tắt lịm.",
          "Tuyên ngôn về một tác phẩm thật giá trị phải vượt lên mọi bờ cõi và giới hạn, ca ngợi tình thương và lẽ công bằng.",
        ],
        artistry:
          "Khai thác xung đột nội tâm gay gắt giữa khát vọng tinh thần và nhu cầu sinh tồn; giọng văn tự thú giàu sức ám ảnh và tự vấn.",
        commonTrap:
          "Nhìn Hộ như kẻ gia trưởng vũ phu một chiều mà quên mất bi kịch chết mòn của người trí thức nghèo bị cơm áo ghì sát đất.",
        essayPrompt:
          "Người làm sáng tạo hôm nay cần giữ bản lĩnh thế nào trước sự giằng co giữa giá trị chân chính và áp lực mưu sinh?",
      },
      {
        id: "hai-dua-tre",
        title: "Hai đứa trẻ",
        author: "Thạch Lam",
        year: "1938",
        situation:
          "Trong phiên chợ tàn nơi phố huyện nghèo, hai chị em Liên và An cố thức khuya trông hàng tạp hóa nhỏ và chờ chuyến tàu đêm từ Hà Nội chạy qua — khoảnh khắc ánh sáng thoáng chốc giữa bóng tối quẩn quanh.",
        keyDetails: [
          "Đoàn tàu rực sáng lướt qua rồi khuất dần vào đêm tối: biểu tượng cho thế giới tươi sáng hơn và khao khát đổi đời mơ hồ.",
          "Ánh đèn con của chị Tí hắt một vùng sáng nhỏ xíu: gợi kiếp sống leo lắt, quẩn quanh của những người dân phố huyện.",
        ],
        artistry:
          "Truyện ngắn trữ tình không có cốt truyện kịch tính, thiên về cảm giác mong manh, nhịp điệu chậm rãi và tương phản tinh tế giữa sáng và tối.",
        commonTrap:
          "Chỉ miêu tả cảnh nghèo phố huyện mà bỏ qua thế giới nội tâm giàu trắc ẩn của Liên và ý nghĩa nhân văn của việc đợi tàu.",
        essayPrompt:
          "Vì sao một tia sáng thoáng qua như chuyến tàu đêm lại đủ nâng đỡ tinh thần cho những kiếp người sống trong tù đọng?",
      },
    ],
  },
  {
    id: "gia-dinh-tinh-cam",
    code: "02",
    theme: "Gia đình và tình cảm",
    subtitle: "Ruột thịt, tình yêu, sẻ chia, hy sinh hay lệch nhịp",
    coverColor: "#C48829",
    accentColor: "#FFF5DF",
    textColor: "#21160B",
    spineSrc: "/assets/aistudio/spine_2_yellow_2e01411f.png",
    spineColor: "#C59E5F",
    stories: [
      {
        id: "vo-nhat",
        title: "Vợ nhặt",
        author: "Kim Lân",
        year: "1955",
        situation:
          "Giữa nạn đói khủng khiếp năm 1945, anh Tràng nghèo khổ bất ngờ nhặt được vợ chỉ sau câu nói đùa và bốn bát bánh đúc. Bà cụ Tứ đón nàng dâu mới trong nước mắt thương con, sự chắt chiu ấm áp và niềm tin hướng về ngày mai.",
        keyDetails: [
          "Nồi chè khoán nấu bằng cám của bà cụ Tứ: vừa phơi bày cái đói thắt lòng vừa kết tinh tấm lòng người mẹ giữ niềm vui cho con.",
          "Hình ảnh lá cờ đỏ sao vàng bay phấp phới trong óc Tràng ở cuối truyện: mở ra ánh sáng đổi đời từ bóng tối nạn đói.",
        ],
        artistry:
          "Tạo tình huống truyện độc đáo và éo le, khắc họa tâm lí nhân vật tự nhiên qua ngôn ngữ khẩu ngữ mộc mạc đậm sắc thái Bắc Bộ.",
        commonTrap:
          "Xem cuộc hôn nhân của Tràng là sự bồng bột rẻ rúng thân phận, bỏ quên khát vọng tổ ấm và tình thương cứu rỗi con người.",
        essayPrompt:
          "Trong những hoàn cảnh khắc nghiệt nhất, tình cảm gia đình và lòng nhân ái giúp con người giữ vững hy vọng bằng cách nào?",
      },
      {
        id: "chiec-luoc-nga",
        title: "Chiếc lược ngà",
        author: "Nguyễn Quang Sáng",
        year: "1966",
        situation:
          "Sau tám năm đi chiến đấu, ông Sáu về thăm nhà nhưng bé Thu nhất quyết không nhận cha vì vết thẹo trên mặt. Đúng lúc em hiểu ra và cất tiếng gọi Ba, ông Sáu phải lên đường và dồn hết thương nhớ vào việc làm chiếc lược ngà tặng con trước khi hy sinh.",
        keyDetails: [
          "Bé Thu hất cái trứng cá ra khỏi bát cơm: phản ứng bướng bỉnh nhưng trong sáng, xuất phát từ tình yêu tuyệt đối với cha trong tấm ảnh.",
          "Cây lược ngà khắc dòng chữ 'Yêu nhớ tặng Thu con của ba': kỷ vật thiêng liêng nối liền tình phụ tử vượt qua cái chết.",
        ],
        artistry:
          "Xây dựng tình huống bất ngờ giàu kịch tính, kết cấu truyện lồng truyện qua lời kể của bác Ba, miêu tả tâm lí trẻ thơ chân thực.",
        commonTrap:
          "Trách bé Thu bướng bỉnh vô lễ mà không nhận ra nguyên nhân sâu xa từ tình thương cha chung thủy và vết thương chiến tranh.",
        essayPrompt:
          "Kỷ vật chiếc lược ngà gợi suy nghĩ gì về những giá trị tình cảm bền vững có thể vượt lên mất mát thời chiến?",
      },
      {
        id: "chiec-thuyen-ngoai-xa",
        title: "Chiếc thuyền ngoài xa",
        author: "Nguyễn Minh Châu",
        year: "1983",
        situation:
          "Nghệ sĩ nhiếp ảnh Phùng bắt gặp cảnh thuyền lưới vó đẹp như tranh mực tàu giữa sương sớm, nhưng ngay sau đó chứng kiến người đàn ông hàng chài đánh vợ và nghe câu chuyện nhẫn nhịn vì con của người đàn bà tại tòa án huyện.",
        keyDetails: [
          "Bức ảnh đẹp toàn bích va chạm trực diện với cảnh bạo lực gia đình ngay khi con thuyền cập bến.",
          "Lời bộc bạch của người đàn bà hàng chài: 'Đàn bà ở thuyền chúng tôi phải sống cho con chứ không thể sống cho mình.'",
        ],
        artistry:
          "Tình huống nhận thức giàu chiều sâu chiêm nghiệm, trần thuật ngôi thứ nhất qua cái nhìn tự vấn của người nghệ sĩ, đối thoại kịch tính.",
        commonTrap:
          "Phán xét người vợ nhu nhược hoặc quy kết người chồng ác thuần túy mà quên nhìn gánh nặng mưu sinh đè lên gia đình nghèo.",
        essayPrompt:
          "Khi cái đẹp bề ngoài che lấp nỗi đau bên trong gia đình, cần thái độ nhìn nhận thế nào để thấu hiểu thay vì phán xét vội vàng?",
      },
    ],
  },
  {
    id: "than-phan-bat-cong",
    code: "03",
    theme: "Thân phận và bất công",
    subtitle: "Mưu sinh chật vật, giữ phẩm giá, bị hoàn cảnh chèn ép",
    coverColor: "#6E4730",
    accentColor: "#E8CDA4",
    textColor: "#F9F5EB",
    spineSrc: "/assets/aistudio/spine_3_brown_8c260ba1.png",
    spineColor: "#8E6346",
    stories: [
      {
        id: "lao-hac",
        title: "Lão Hạc",
        author: "Nam Cao",
        year: "1943",
        situation:
          "Vì nghèo túng và quyết giữ nguyên vẹn mảnh vườn cho đứa con trai đi phu đồn điền cao su, Lão Hạc đành bán cậu Vàng trong nỗi ân hận dày vò, gửi tiền nhờ ông giáo giữ hộ rồi chọn ăn bả chó để tự kết liễu mà không làm phiền hàng xóm.",
        keyDetails: [
          "Lão Hạc bật khóc như con nít khi kể chuyện bán cậu Vàng: nỗi đau của lương tâm trong sạch khi buộc phải phụ người bạn trung thành.",
          "Số tiền dành dụm cho đám ma và mảnh vườn nguyên vẹn: khẳng định lòng tự trọng kiên cường đến hơi thở cuối cùng.",
        ],
        artistry:
          "Nhân vật ông giáo đóng vai trò điểm nhìn chuyển hóa từ hoài nghi sang thấu cảm; giọng văn đan xen xót xa và triết lí nhân sinh.",
        commonTrap:
          "Xem cái chết của Lão Hạc là hành động bế tắc tiêu cực mà bỏ quên ý nghĩa bảo toàn nhân phẩm và tình phụ tử cao cả.",
        essayPrompt:
          "Từ ánh nhìn ban đầu còn dè chừng đến giọt nước mắt cảm phục của ông giáo, ta học được gì về cách nhìn nhận phẩm giá con người?",
      },
      {
        id: "vo-chong-a-phu",
        title: "Vợ chồng A Phủ",
        author: "Tô Hoài",
        year: "1952",
        situation:
          "Mị là cô gái Mèo yêu tự do nhưng bị bắt làm con dâu gạt nợ nhà thống lí Pá Tra, sống lùi lũi như con rùa nuôi trong xó cửa. Đêm tình mùa xuân và giọt nước mắt của A Phủ bị trói đánh thức sức sống tiềm tàng giúp Mị cắt dây trói tự giải thoát.",
        keyDetails: [
          "Tiếng sáo gọi bạn tình đêm xuân khiến Mị uống rượu ừng ực rồi muốn đi chơi: khát vọng sống vẫn âm ỉ dưới lớp vỏ tê liệt.",
          "Giọt nước mắt lấp lánh trên má A Phủ trong đêm đông: chất xúc tác chuyển hóa nỗi thương thân thành hành động tự cứu.",
        ],
        artistry:
          "Miêu tả tâm lí nhân vật chuyển biến tinh tế từ câm lặng đến bùng nổ phản kháng, kết hợp không gian văn hóa vùng cao Tây Bắc.",
        commonTrap:
          "Chỉ kể lại chuỗi đau khổ của Mị như một nạn nhân thụ động mà quên phân tích sức sống tiềm tàng và bước ngoặt tự do.",
        essayPrompt:
          "Sức mạnh nào khiến một con người từng cam chịu như Mị dám thực hiện hành động thay đổi vận mệnh của cả bản thân và người khác?",
      },
      {
        id: "tat-den-tuc-nuoc-vo-bo",
        title: "Tắt đèn (Tức nước vỡ bờ)",
        author: "Ngô Tất Tố",
        year: "1939",
        situation:
          "Giữa vụ sưu thuế ngặt nghèo, anh Dậu ốm nặng vừa được khiêng từ đình về, chưa kịp húp bát cháo thì cai lệ và người nhà lí trưởng ập vào đòi sưu và định trói anh lần nữa, buộc chị Dậu vùng lên chống trả quyết liệt.",
        keyDetails: [
          "Chuỗi xưng hô thay đổi liên tục của chị Dậu: từ 'cháu — ông' nhẫn nhục sang 'tôi — ông' rồi 'mày — bà' phản kháng dữ dội.",
          "Bát cháo cám vừa nấu cho chồng ốm: làm nổi bật đối lập giữa tình thương gia đình và bộ máy cường quyền tàn bạo.",
        ],
        artistry:
          "Khắc họa tính cách qua hành động và đối thoại giàu kịch tính, nhịp văn dồn dập tăng tiến, tạo xung đột trực diện sắc nét.",
        commonTrap:
          "Chỉ khen sức khỏe thể chất của chị Dậu khi quật ngã cai lệ mà bỏ quên sức mạnh tinh thần từ tình thương chồng con.",
        essayPrompt:
          "Hiện tượng 'tức nước vỡ bờ' gợi suy nghĩ gì về giới hạn của sự nhẫn nhịn và bản năng tự vệ trước bất công?",
      },
    ],
  },
  {
    id: "chien-tranh-que-huong",
    code: "04",
    theme: "Chiến tranh và quê hương",
    subtitle: "Thời cuộc biến động, đồng đội, mất mát, gắn bó nguồn cội",
    coverColor: "#8B1E1E",
    accentColor: "#F1D497",
    textColor: "#F9F5EB",
    spineSrc: "/assets/aistudio/spine_4_red_50d72c38.png",
    spineColor: "#8B1E1E",
    stories: [
      {
        id: "lang",
        title: "Làng",
        author: "Kim Lân",
        year: "1948",
        situation:
          "Ông Hai ở nơi tản cư luôn tự hào khoe về làng Chợ Dầu. Khi nghe tin đồn cả làng theo giặc, ông rơi vào bẽ bàng tủi nhục, giằng xé giữa tình yêu làng và lòng trung thành với kháng chiến trước khi vỡ òa vui mừng lúc tin đồn được cải chính.",
        keyDetails: [
          "Lời tự nhủ nghẹn ngào: 'Làng thì yêu thật, nhưng làng theo Tây mất rồi thì phải thù' — tình yêu nước rộng lớn hơn tình làng.",
          "Niềm vui khoe 'Tây nó đốt nhà tôi rồi bác ạ': nghịch lí cảm động khẳng định danh dự quê hương quý hơn tài sản riêng.",
        ],
        artistry:
          "Đặt nhân vật vào tình huống thử thách tâm lí gay gắt, miêu tả độc thoại nội tâm chân thực bằng khẩu ngữ nông dân sinh động.",
        commonTrap:
          "Chỉ dừng ở nét hài hước của thói quen khoe làng mà bỏ qua bước chuyển nhận thức sâu sắc của người nông dân thời kháng chiến.",
        essayPrompt:
          "Khi danh dự quê hương đứng trước thử thách hoặc hiểu lầm, tình yêu cội nguồn cần được thể hiện qua thái độ nào?",
      },
      {
        id: "rung-xa-nu",
        title: "Rừng xà nu",
        author: "Nguyễn Trung Thành",
        year: "1965",
        situation:
          "Đêm Tnú trở về thăm làng Xô Man sau ba năm đi lực lượng, cụ Mết kể cho cả buôn làng nghe câu chuyện đau thương mà bất khuất của Tnú và các thế hệ người Tây Nguyên cầm vũ khí bảo vệ rừng xà nu cùng quê hương.",
        keyDetails: [
          "Rừng xà nu nối tiếp nhau vươn thẳng đón ánh nắng dù mang đầy vết thương bom đạn: biểu tượng sức sống bất diệt của cộng đồng.",
          "Đôi bàn tay Tnú bị đốt mười đầu ngón vẫn vững vàng cầm súng: chứng tích tội ác chiến tranh và ý chí kiên trung.",
        ],
        artistry:
          "Bút pháp sử thi hào hùng kết hợp cảm hứng lãng mạn, kết cấu truyện lồng trong lời kể bên bếp lửa, biểu tượng giàu sức gợi.",
        commonTrap:
          "Tách rời Tnú khỏi tập thể buôn làng hoặc chỉ nhìn đôi bàn tay bị đốt như bi kịch cá nhân thay vì mạch tiếp nối thế hệ.",
        essayPrompt:
          "Vì sao ký ức mất mát của cá nhân trong thời chiến thường trở thành nguồn sức mạnh tinh thần cho cả cộng đồng?",
      },
      {
        id: "nhung-ngoi-sao-xa-xoi",
        title: "Những ngôi sao xa xôi",
        author: "Lê Minh Khuê",
        year: "1971",
        situation:
          "Trên cao điểm Trường Sơn đầy bom đạn, ba nữ thanh niên xung phong Phương Định, Thao và Nho sống trong hang đá, làm nhiệm vụ đo đất lấp hố bom và phá bom nổ chậm, vẫn giữ trọn nét hồn nhiên và tình đồng đội gắn bó.",
        keyDetails: [
          "Cơn mưa đá bất ngờ khiến Phương Định vui sướng nhặt đá rồi ngẩn ngơ nhớ mẹ, nhớ thành phố: giữ lại vẻ đẹp trong trẻo giữa chiến trường.",
          "Khoảnh khắc hồi hộp lắng nghe từng nhịp tích tắc bên quả bom nổ chậm: tôn vinh lòng dũng cảm bình dị mà phi thường.",
        ],
        artistry:
          "Trần thuật ngôi thứ nhất từ góc nhìn nữ sinh Hà Nội giàu cảm xúc, nhịp câu ngắn dồn dập lúc phá bom và mềm mại khi hồi tưởng.",
        commonTrap:
          "Thần thánh hóa các cô gái thành chiến sĩ không biết sợ, làm mờ đi nét nữ tính, nhạy cảm và rất đời thường của tuổi trẻ.",
        essayPrompt:
          "Điều gì giúp những người trẻ giữ được tâm hồn mơ mộng và nhân hậu ngay giữa những thử thách khắc nghiệt nhất?",
      },
    ],
  },
  {
    id: "nhan-sinh-nghe-thuat",
    code: "05",
    theme: "Nhân sinh và nghệ thuật",
    subtitle: "Cống hiến thầm lặng, thời gian, vẻ ngoài và sự thật",
    coverColor: "#2F4A39",
    accentColor: "#DFD5BC",
    textColor: "#F9F5EB",
    spineSrc: "/assets/aistudio/spine_5_green_43342a55.png",
    spineColor: "#3D5543",
    leanLeft: true,
    stories: [
      {
        id: "chu-nguoi-tu-tu",
        title: "Chữ người tử tù",
        author: "Nguyễn Tuân",
        year: "1939",
        situation:
          "Viên quản ngục say mê tài viết chữ của Huấn Cao — người tử tù mang án phản nghịch đang chờ ngày ra pháp trường. Cảm động trước tấm lòng biệt nhỡn liên tài, Huấn Cao quyết định cho chữ ngay trong buồng giam chật hẹp đêm cuối cùng.",
        keyDetails: [
          "Cảnh cho chữ xưa nay chưa từng có giữa nhà tù tối tăm đầy khói hương và ánh đuốc: nơi cái Đẹp và thiên lương chiến thắng bạo tàn.",
          "Lời khuyên của Huấn Cao dành cho quản ngục hãy thay chốn ở: khẳng định cái Đẹp chỉ song hành cùng tâm hồn trong sạch.",
        ],
        artistry:
          "Bút pháp lãng mạn với thủ pháp tương phản gay gắt (ánh sáng — bóng tối, tử tù — quản ngục), ngôn từ cổ kính trang trọng.",
        commonTrap:
          "Chỉ ca ngợi tài hoa thư pháp của Huấn Cao mà xem nhẹ khí phách hiên ngang và mối tri âm xuất phát từ tấm lòng tôn trọng cái đẹp.",
        essayPrompt:
          "Giữa tài năng nghệ thuật và thiên lương làm người, yếu tố nào quyết định sức sống lâu bền của một giá trị văn hóa?",
      },
      {
        id: "lang-le-sa-pa",
        title: "Lặng lẽ Sa Pa",
        author: "Nguyễn Thành Long",
        year: "1970",
        situation:
          "Trên chuyến xe qua miền núi Sa Pa, ông họa sĩ già và cô kỹ sư trẻ tình cờ trò chuyện ba mươi phút với anh thanh niên làm công tác khí tượng một mình trên đỉnh Yên Sơn cao 2.600 mét — cuộc gặp ngắn ngủi nhưng để lại dư âm sâu sắc.",
        keyDetails: [
          "Lịch sinh hoạt ngăn nắp, tự trồng hoa và đọc sách giữa sương mù đỉnh núi: giữ gìn vẻ đẹp đời sống dù sống một mình.",
          "Bức chân dung anh thanh niên mà ông họa sĩ trăn trở chưa dám vẽ trọn: gợi sự khiêm nhường của những cống hiến thầm lặng.",
        ],
        artistry:
          "Cốt truyện nhẹ nhàng như bức ký họa trữ tình, mượn cái nhìn giàu trải nghiệm của người nghệ sĩ để khám phá chất thơ đời thường.",
        commonTrap:
          "Biến anh thanh niên thành hình mẫu giáo điều khô cứng mà bỏ qua nỗi 'thèm người' rất thật và niềm vui sẻ chia của tuổi trẻ.",
        essayPrompt:
          "Trong xã hội dễ bị thu hút bởi sự phô trương bề nổi, những đóng góp âm thầm giữ vai trò gì đối với sự phát triển chung?",
      },
      {
        id: "ben-que",
        title: "Bến quê",
        author: "Nguyễn Minh Châu",
        year: "1985",
        situation:
          "Nhĩ từng đi khắp năm châu nhưng nay nằm liệt giường vì bạo bệnh. Qua khung cửa sổ, anh bỗng nhận ra vẻ đẹp kì diệu của bãi bồi bên kia sông Hồng và nhờ con trai sang bờ bên kia thay mình, nhưng cậu bé lại sa vào ván cờ trên phố.",
        keyDetails: [
          "Cánh tay gầy gò của Nhĩ giơ lên xua xua khi thấy thằng Tuấn mải chơi cờ phá thế: nỗi bất lực xót xa trước vòng lặp vội vã của đời người.",
          "Sắc đỏ rực của hoa bằng lăng cuối mùa và phù sa sông Hồng: biểu tượng cho những giá trị giản dị, bền vững dễ bị lãng quên.",
        ],
        artistry:
          "Truyện ngắn giàu tính chiêm nghiệm triết lí, kết hợp hình ảnh biểu tượng đa tầng nghĩa với dòng độc thoại nội tâm lắng đọng.",
        commonTrap:
          "Chỉ hiểu Nhĩ như người nuối tiếc tuổi trẻ đã qua mà bỏ sót thông điệp phổ quát về việc nhận ra giá trị đích thực nơi gần gũi nhất.",
        essayPrompt:
          "Con người thường cần bao nhiêu trải nghiệm hay vấp váp để nhận ra vẻ đẹp của những điều bình dị ngay bên cạnh mình?",
      },
    ],
  },
];

export const TIMELINE: TimelinePeriod[] = [
  {
    id: "1930-1945",
    label: "1930–1945",
    stageName: "Văn học hiện đại hình thành và phát triển",
    moodLabel: "Bi kịch tha hóa · Cách tân thi pháp",
    bgTint: "#F4EFE2",
    context:
      "Xã hội Việt Nam dưới chế độ thực dân nửa phong kiến với khủng hoảng kinh tế, đời sống nhân dân khó khăn cùng sự phát triển mạnh của báo chí, xuất bản đã thúc đẩy quá trình hiện đại hóa văn học mạnh mẽ.",
    contextMilestones: [
      {
        year: "1930 – 1945",
        event:
          "Xã hội Việt Nam dưới chế độ thực dân nửa phong kiến, tồn tại nhiều mâu thuẫn giữa giai cấp thống trị và người lao động.",
      },
      {
        year: "1929 – 1933",
        event:
          "Khủng hoảng kinh tế, đời sống nhân dân khó khăn, đặc biệt là nông dân và tầng lớp lao động nghèo.",
      },
      {
        year: "Thập niên 1930",
        event:
          "Báo chí, xuất bản và hoạt động sáng tác văn học phát triển mạnh, tạo điều kiện cho truyện ngắn phổ biến rộng rãi.",
      },
      {
        year: "1930 – 1945",
        event:
          "Quá trình hiện đại hóa văn học diễn ra mạnh mẽ, hình thành hai khuynh hướng sáng tác nổi bật: hiện thực phê phán và lãng mạn.",
      },
    ],
    features: [
      "Tập trung phản ánh hiện thực xã hội và số phận con người dưới chế độ cũ.",
      "Khám phá sâu sắc bi kịch của người nông dân, người trí thức nghèo và những con người nhỏ bé.",
      "Đề cao giá trị nhân đạo, tình thương, lòng trắc ẩn và khát vọng sống.",
      "Nhân vật được xây dựng với đời sống nội tâm và tính cách ngày càng phức tạp.",
    ],
    backgroundImages: [
      "/assets/aistudio/image_fd4ff497.png",
      "/assets/aistudio/image_f8b13646.png",
      "/assets/aistudio/image_426128f4.png",
      "/assets/aistudio/image_fe1ede19.png",
    ],
    image: {
      src: "/images/timeline/1930-1945.jpg",
      caption: "Tư liệu nghiên cứu Văn học Việt Nam hiện đại",
      source: "Lưu trữ Bảo tàng",
    },
    quoteCard: {
      quote:
        "Cuộc cách mạng hiện đại hóa đưa truyện ngắn thoát khỏi lối kể sự kiện trung đại để đạt tới độ chín muồi về nghệ thuật phân tích tâm lý.",
      caption:
        "Tư liệu nghiên cứu Văn học Việt Nam hiện đại · Lưu trữ Bảo tàng",
    },
    detailSections: {
      overview:
        "Giai đoạn đặt nền móng cho văn học Việt Nam hiện đại, khi truyện ngắn thoát khỏi khuôn khổ tự sự trung đại để khám phá trực diện thân phận con người và chiều sâu tâm lý cá nhân.",
      literaryTrends: [
        {
          title: "Hiện thực phê phán",
          summary:
            "Phản ánh những bất công, áp bức, bóc lột và bi kịch của người nông dân, người lao động nghèo.",
        },
        {
          title: "Lãng mạn",
          summary:
            "Đề cao đời sống tình cảm, khát vọng cá nhân, vẻ đẹp tâm hồn và những rung động tinh tế của con người.",
        },
        {
          title: "Trào phúng",
          summary:
            "Sử dụng tiếng cười châm biếm để phơi bày sự giả dối, lố bịch và những thói hư tật xấu trong xã hội.",
        },
        {
          title: "Trữ tình",
          summary:
            "Khai thác những cảnh đời bình dị, những cảm xúc mong manh và tình người trong cuộc sống thường nhật.",
        },
      ],
      artisticValues: [
        "Cốt truyện tập trung vào một tình huống hoặc sự kiện có ý nghĩa.",
        "Nghệ thuật miêu tả tâm lý nhân vật phát triển rõ nét.",
        "Kết hợp giữa tự sự, miêu tả và biểu cảm.",
        "Ngôn ngữ gần gũi đời sống, giàu tính cá thể hóa; giọng điệu đa dạng từ châm biếm đến trữ tình, triết lý.",
      ],
      representativeWorks: [
        { title: "Chí Phèo (1941)", author: "Nam Cao" },
        { title: "Lão Hạc (1943)", author: "Nam Cao" },
        { title: "Một bữa no (1943)", author: "Nam Cao" },
        { title: "Hai đứa trẻ (1938)", author: "Thạch Lam" },
        { title: "Gió lạnh đầu mùa (1937)", author: "Thạch Lam" },
        { title: "Tinh thần thể dục (1939)", author: "Nguyễn Công Hoan" },
        { title: "Sợi tóc (1942)", author: "Thạch Lam" },
      ],
      displayedMaterials:
        "Chân dung các nhà văn, bìa sách và bản in cũ, trích đoạn tác phẩm, sơ đồ hai khuynh hướng hiện thực phê phán và lãng mạn.",
      archivalNote:
        "Bước chuyển căn bản của giai đoạn này là cuộc cách mạng hiện đại hóa. Truyện ngắn thoát khỏi lối kể sự kiện đơn thuần của văn học trung đại để trở thành một thể loại độc lập, đạt tới độ chín muồi về nghệ thuật phân tích tâm lý.",
    },
  },
  {
    id: "1945-1954",
    label: "1945–1954",
    stageName: "Văn học kháng chiến bước đầu định hình",
    moodLabel: "Nhận đường · Kháng chiến & đại chúng",
    bgTint: "#F7ECE6",
    context:
      "Từ sau Cách mạng tháng Tám năm 1945 và cuộc kháng chiến toàn quốc bùng nổ năm 1946, các nhà văn trực tiếp tham gia kháng chiến, chuyển hướng ngòi bút phục vụ cách mạng và gắn bó sâu sắc với quần chúng nhân dân.",
    contextMilestones: [
      {
        year: "Tháng 8/1945",
        event:
          "Cách mạng tháng Tám năm 1945 thành công, nước Việt Nam Dân chủ Cộng hòa ra đời, mở ra kỷ nguyên độc lập dân tộc.",
      },
      {
        year: "19/12/1946",
        event: "Cuộc kháng chiến toàn quốc chống thực dân Pháp bùng nổ.",
      },
      {
        year: "1946 – 1954",
        event:
          "Cuộc kháng chiến diễn ra lâu dài, tác động sâu sắc đến đời sống xã hội và hoạt động sáng tác văn học.",
      },
      {
        year: "1947 – 1950",
        event:
          "Nhà văn trực tiếp tham gia kháng chiến, nhiều tác phẩm được hình thành từ trải nghiệm thực tế ở chiến khu và đời sống nhân dân.",
      },
      {
        year: "1948 – 1954",
        event:
          "Văn học chuyển hướng phục vụ nhiệm vụ cách mạng, gắn bó với quần chúng và cuộc đấu tranh giải phóng dân tộc.",
      },
    ],
    features: [
      "Hình tượng người nông dân, người chiến sĩ và quần chúng cách mạng trở thành những đối tượng sáng tác quan trọng.",
      "Đề tài kháng chiến, tình quân dân, tình đồng chí và sự thay đổi của làng quê được khai thác sâu sắc.",
      "Văn học hướng đến việc phản ánh hiện thực rộng lớn của dân tộc trong những năm đầu độc lập và kháng chiến.",
      "Tinh thần lạc quan, niềm tin vào tương lai và tình yêu quê hương đất nước được đề cao.",
    ],
    backgroundImages: [
      "/assets/aistudio/image_9417ec56.png",
      "/assets/aistudio/image_2647a6d3.png",
      "/assets/aistudio/image_0cab5dd3.png",
      "/assets/aistudio/image_302714f6.png",
    ],
    image: {
      src: "/images/timeline/1945-1954.jpg",
      caption: "Chặng đường \"Nhận đường\" trong kháng chiến chống Pháp",
      source: "Lưu trữ Bảo tàng",
    },
    quoteCard: {
      quote:
        "Nhà văn thôi nhìn đời qua lăng kính cái tôi cô độc để học cách nhìn bằng đôi mắt của nhân dân, đặt nền móng cho nền văn xuôi cách mạng.",
      caption:
        "Chặng đường \"Nhận đường\" trong kháng chiến chống Pháp · Lưu trữ Bảo tàng",
    },
    detailSections: {
      overview:
        "Chặng đường chuyển mình quyết liệt của văn học Việt Nam sau Cách mạng tháng Tám, đưa ngòi bút gắn bó máu thịt với cuộc kháng chiến chống Pháp và đời sống quần chúng nhân dân.",
      literaryTrends: [
        {
          title: "Khuynh hướng yêu nước và cách mạng",
          summary:
            "Ca ngợi độc lập dân tộc, tinh thần đoàn kết và niềm tin vào chính quyền cách mạng.",
        },
        {
          title: "Khuynh hướng hiện thực kháng chiến",
          summary:
            "Phản ánh cuộc sống chiến đấu, lao động, gian khổ và những chuyển biến trong nhận thức của nhân dân.",
        },
        {
          title: "Khuynh hướng sử thi và cảm hứng anh hùng",
          summary:
            "Tập trung khắc họa con người trong mối quan hệ với cộng đồng, đất nước và vận mệnh dân tộc.",
        },
        {
          title: "Khuynh hướng khám phá sự chuyển biến của con người",
          summary:
            "Thể hiện quá trình thay đổi trong nhận thức, tư tưởng của những con người từ cuộc sống cũ bước vào cách mạng.",
        },
      ],
      artisticValues: [
        "Không gian truyện mở rộng từ làng quê đến chiến khu, căn cứ và những vùng chiến đấu.",
        "Nhân vật được đặt trong các tình huống thử thách để bộc lộ sự chuyển biến về tư tưởng và tình cảm.",
        "Kết hợp chất hiện thực với cảm hứng trữ tình, lãng mạn.",
        "Ngôn ngữ giản dị, gần gũi với quần chúng, mang đậm màu sắc đời sống kháng chiến.",
      ],
      representativeWorks: [
        { title: "Đôi mắt (1948)", author: "Nam Cao" },
        { title: "Làng (1948)", author: "Kim Lân" },
        { title: "Trận phố Ràng (1949)", author: "Trần Đăng" },
        { title: "Thư nhà", author: "Hồ Phương" },
      ],
      displayedMaterials:
        "Hình ảnh chiến khu Việt Bắc, báo chí kháng chiến, chân dung nhà văn – chiến sĩ, bản in truyện ngắn và những tư liệu về đời sống văn nghệ thời kỳ kháng chiến.",
      archivalNote:
        "Bước chuyển bản chất nằm ở sự dịch chuyển điểm nhìn nghệ thuật. Nhà văn thôi nhìn đời qua lăng kính cái tôi cô độc để học cách nhìn bằng đôi mắt của nhân dân, đặt nền móng cho nền văn xuôi cách mạng.",
    },
  },
  {
    id: "1954-1975",
    label: "1954–1975",
    stageName: "Văn học sử thi phát triển đến đỉnh cao",
    moodLabel: "Sử thi anh hùng · Lãng mạn cách mạng",
    bgTint: "#F2EFE4",
    context:
      "Trong hai mươi mốt năm đất nước chia cắt hai miền (1954–1975), văn học đồng hành cùng công cuộc xây dựng chủ nghĩa xã hội ở miền Bắc và cuộc kháng chiến chống Mỹ giải phóng miền Nam cho đến ngày thống nhất đất nước.",
    contextMilestones: [
      {
        year: "Tháng 7/1954",
        event:
          "Hiệp định Genève được ký kết, đất nước tạm thời chia thành hai miền với hai chế độ chính trị khác nhau.",
      },
      {
        year: "1954 – 1964",
        event:
          "Miền Bắc tiến hành xây dựng chủ nghĩa xã hội, đồng thời trở thành hậu phương lớn cho cuộc kháng chiến chống Mỹ.",
      },
      {
        year: "1954 – 1975",
        event:
          "Miền Nam tiếp tục cuộc đấu tranh chống Mỹ và chính quyền Việt Nam Cộng hòa.",
      },
      {
        year: "Năm 1965",
        event:
          "Chiến tranh mở rộng ra cả nước, ảnh hưởng sâu sắc đến đời sống và hoạt động sáng tác văn học.",
      },
      {
        year: "30/4/1975",
        event:
          "Cuộc kháng chiến chống Mỹ kết thúc, đất nước được thống nhất.",
      },
    ],
    features: [
      "Con người được đặt trong mối quan hệ với quê hương, đất nước và cộng đồng.",
      "Hình tượng người chiến sĩ, người mẹ, người phụ nữ và người dân lao động trở thành những hình tượng tiêu biểu.",
      "Đề cao tinh thần yêu nước, ý chí chiến đấu, lòng dũng cảm và sự hi sinh.",
      "Hiện thực chiến tranh và công cuộc xây dựng đất nước trở thành nguồn cảm hứng sáng tác chủ đạo.",
    ],
    backgroundImages: [
      "/assets/aistudio/image_323bd719.png",
      "/assets/aistudio/image_f858a902.png",
      "/assets/aistudio/image_54adde3d.png",
      "/assets/aistudio/image_375a0400.png",
    ],
    image: {
      src: "/images/timeline/1954-1975.jpg",
      caption:
        "Văn học thời kỳ kháng chiến chống Mỹ và xây dựng hậu phương",
      source: "Lưu trữ Bảo tàng",
    },
    quoteCard: {
      quote:
        "Sự hòa nhập trọn vẹn giữa cái tôi và cái ta, nơi truyện ngắn đạt tới độ kết tinh rực rỡ của thi pháp sử thi anh hùng.",
      caption:
        "Văn học thời kỳ kháng chiến chống Mỹ và xây dựng hậu phương · Lưu trữ Bảo tàng",
    },
    detailSections: {
      overview:
        "Thời kỳ văn học vươn tới tầm vóc sử thi hào hùng, hòa quyện tình yêu đất nước với chủ nghĩa anh hùng cách mạng trong hai thập kỷ kháng chiến chống Mỹ và xây dựng hậu phương miền Bắc.",
      literaryTrends: [
        {
          title: "Văn học cách mạng miền Bắc",
          summary:
            "Phản ánh công cuộc xây dựng chủ nghĩa xã hội, đời sống lao động và tinh thần chi viện cho miền Nam.",
        },
        {
          title: "Văn học kháng chiến miền Nam",
          summary:
            "Tập trung phản ánh cuộc đấu tranh cách mạng, cuộc sống và tinh thần kiên cường của nhân dân miền Nam.",
        },
        {
          title: "Khuynh hướng sử thi và cảm hứng lãng mạn",
          summary:
            "Ca ngợi chủ nghĩa anh hùng cách mạng, lòng yêu nước, tinh thần đoàn kết và sự hi sinh vì độc lập dân tộc.",
        },
        {
          title: "Dòng văn học đô thị miền Nam",
          summary:
            "Bên cạnh dòng văn học cách mạng, truyện ngắn ở đô thị miền Nam cũng phản ánh những biến động xã hội, tâm trạng cá nhân và những vấn đề nhân sinh dưới góc nhìn đa dạng.",
        },
      ],
      artisticValues: [
        "Kết hợp giữa chất hiện thực và cảm hứng lãng mạn, sử thi.",
        "Xây dựng nhân vật tiêu biểu cho phẩm chất và tinh thần của thời đại.",
        "Tình huống truyện thường gắn với thử thách, lựa chọn và sự hi sinh.",
        "Không gian nghệ thuật mở rộng từ hậu phương đến tiền tuyến, từ làng quê đến chiến trường.",
      ],
      representativeWorks: [
        { title: "Lặng lẽ Sa Pa (1970)", author: "Nguyễn Thành Long" },
        { title: "Mảnh trăng cuối rừng (1970)", author: "Nguyễn Minh Châu" },
        { title: "Những đứa con trong gia đình (1966)", author: "Nguyễn Thi" },
        { title: "Rừng xà nu (1965)", author: "Nguyễn Trung Thành" },
        { title: "Chiếc lược ngà (1966)", author: "Nguyễn Quang Sáng" },
        {
          title: "Một chuyện chép ở bệnh viện",
          author: "Bùi Đức Ái (Anh Đức)",
        },
      ],
      displayedMaterials:
        "Hình ảnh hậu phương miền Bắc, chiến trường miền Nam, chân dung nhà văn, bìa sách, bản thảo và tư liệu về hoạt động sáng tác trong chiến tranh.",
      archivalNote:
        "Bước chuyển đỉnh cao của giai đoạn này là sự hòa nhập trọn vẹn giữa cái tôi và cái ta. Nếu chặng 1945–1954 mới là bước đầu tìm đường thì đến thời kỳ này, truyện ngắn đã đạt tới độ kết tinh rực rỡ của thi pháp sử thi anh hùng.",
    },
  },
  {
    id: "sau-1975",
    label: "Sau 1975",
    stageName: "Văn học đổi mới và mở rộng chiều sâu",
    moodLabel: "Thế sự đời tư · Chiêm nghiệm nhân bản",
    bgTint: "#F9F5EB",
    context:
      "Từ sau năm 1975 và đặc biệt từ công cuộc Đổi mới năm 1986, văn học chuyển mạnh sang cảm hứng thế sự – đời tư, nhìn nhận lại chiến tranh và mở rộng không gian tự do sáng tạo trong bối cảnh hội nhập hiện đại.",
    contextMilestones: [
      {
        year: "Năm 1975",
        event:
          "Đất nước thống nhất, kết thúc chiến tranh, mở ra thời kỳ hòa bình và xây dựng đất nước.",
      },
      {
        year: "1975 – 1985",
        event:
          "Xã hội chuyển từ thời chiến sang thời bình, đặt ra nhiều vấn đề mới về kinh tế, văn hóa, đạo đức và đời sống con người.",
      },
      {
        year: "1975 – 1985",
        event:
          "Chứng kiến những chuyển biến ban đầu trong tư duy sáng tác, đặc biệt là nhu cầu nhìn nhận lại chiến tranh và khám phá đời sống cá nhân.",
      },
      {
        year: "Năm 1986",
        event:
          "Công cuộc Đổi mới tạo điều kiện cho văn học đổi mới mạnh mẽ về tư duy nghệ thuật và phương thức biểu đạt.",
      },
      {
        year: "Từ 1990 – nay",
        event:
          "Quá trình hội nhập quốc tế, sự phát triển của công nghệ và truyền thông mở rộng không gian sáng tác, tiếp nhận văn học.",
      },
    ],
    features: [
      "Quan niệm nghệ thuật về con người trở nên đa chiều, phức tạp; chú trọng đời sống nội tâm và những mâu thuẫn cá nhân.",
      "Đề tài sáng tác mở rộng từ chiến tranh, hậu chiến đến gia đình, tình yêu, đô thị hóa, môi trường và các vấn đề xã hội.",
      "Nhà văn không chỉ phản ánh hiện thực mà còn đặt ra những câu hỏi về đạo đức, nhân sinh và giá trị sống.",
      "Xuất hiện nhiều tiếng nói cá nhân, nhiều cách nhìn và cách đánh giá khác nhau về cuộc sống.",
    ],
    backgroundImages: [
      "/assets/aistudio/image_90d40c20.png",
      "/assets/aistudio/image_96a7fc22.png",
      "/assets/aistudio/image_529c2ee6.png",
      "/assets/aistudio/image_e61113e3.png",
    ],
    image: {
      src: "/images/timeline/sau-1975.jpg",
      caption: "Dòng chảy văn học thời kỳ Đổi mới và đương đại",
      source: "Lưu trữ Bảo tàng",
    },
    quoteCard: {
      quote:
        "Truyện ngắn khép lại âm hưởng sử thi cộng đồng để trở về với chiều sâu nhân bản, nhìn con người ở cả ánh sáng lẫn bóng tối đời thường.",
      caption:
        "Dòng chảy văn học thời kỳ Đổi mới và đương đại · Lưu trữ Bảo tàng",
    },
    detailSections: {
      overview:
        "Bước ngoặt đổi mới tư duy nghệ thuật sau chiến tranh, mở rộng không gian đối thoại về thân phận con người trong nhịp sống thời bình đa thanh và giàu suy tư triết học.",
      literaryTrends: [
        {
          title: "Khuynh hướng thế sự – đời tư",
          summary:
            "Khai thác những vấn đề thường nhật, quan hệ gia đình, tình yêu, đạo đức và số phận cá nhân.",
        },
        {
          title: "Khuynh hướng nhận thức lại lịch sử và chiến tranh",
          summary:
            "Nhìn nhận quá khứ từ nhiều góc độ, quan tâm đến những mất mát, tổn thương và số phận con người sau chiến tranh.",
        },
        {
          title: "Khuynh hướng hiện thực – phản biện xã hội",
          summary:
            "Phản ánh những mâu thuẫn, bất cập và nghịch lý trong đời sống xã hội.",
        },
        {
          title: "Khuynh hướng nhân văn",
          summary:
            "Tập trung khám phá thân phận con người, đặc biệt là những cá nhân nhỏ bé, yếu thế trong xã hội.",
        },
        {
          title: "Khuynh hướng sáng tác đương đại",
          summary:
            "Mở rộng đề tài về đô thị, môi trường, giới, bản sắc văn hóa và những biến đổi trong đời sống hiện đại.",
        },
      ],
      artisticValues: [
        "Kết cấu truyện linh hoạt, có thể phi tuyến tính, phân mảnh hoặc đảo trộn thời gian.",
        "Điểm nhìn trần thuật đa dạng, chú trọng góc nhìn chủ quan và trải nghiệm cá nhân.",
        "Ngôn ngữ phong phú, kết hợp giữa chất đời thường, trữ tình, triết luận và giễu nhại.",
        "Xuất hiện nhiều thử nghiệm về hình thức tự sự, biểu tượng, yếu tố kỳ ảo và truyện cực ngắn.",
      ],
      representativeWorks: [
        { title: "Bến quê (1985)", author: "Nguyễn Minh Châu" },
        { title: "Chiếc thuyền ngoài xa (1983)", author: "Nguyễn Minh Châu" },
        { title: "Tướng về hưu (1987)", author: "Nguyễn Huy Thiệp" },
        { title: "Muối của rừng (1986)", author: "Nguyễn Huy Thiệp" },
        { title: "Cánh đồng bất tận (2005)", author: "Nguyễn Ngọc Tư" },
        {
          title: "Người đàn bà trên chuyến tàu tốc hành (1983)",
          author: "Nguyễn Minh Châu",
        },
      ],
      displayedMaterials:
        "Bìa sách các tác phẩm sau Đổi mới, chân dung nhà văn, bản thảo, tư liệu về các cuộc thi truyện ngắn và những hình thức xuất bản văn học đương đại.",
      archivalNote:
        "Bước chuyển mang tính bước ngoặt của văn học đương đại. Truyện ngắn khép lại âm hưởng sử thi cộng đồng để trở về với chiều sâu nhân bản, nhìn con người ở cả ánh sáng lẫn bóng tối trong đời sống thường nhật.",
    },
  },
];

export const INTERACTIVE_GAME = {
  title: "Trò chơi tương tác",
  characterChat: {
    id: "tro-chuyen-nhan-vat",
    title: "Trò chuyện cùng nhân vật",
    summary:
      "Không gian tương tác cùng chatbot nhập vai các nhân vật văn học kinh điển.",
    paragraphs: [
      "Trò chuyện trực tiếp để lắng nghe tâm tư, thấu hiểu số phận nhân vật và bối cảnh thời đại một cách sống động.",
    ],
    placeholderText: "Chatbot sẽ được gắn tại đây",
    image: {
      src: "/assets/aistudio/Cuo__c_tro__chuye__n_cu_ng_Chi__Phe_o_07844a68.png",
      caption: "Minh họa hướng dẫn sử dụng Chatbot nhập vai",
      source: "",
    },
  },
  magnifierGame: {
    id: "tro-choi-kinh-lup",
    title: "Trò chơi kính lúp",
    kicker: "KHÔNG GIAN TƯƠNG TÁC · GIẢI MÃ NGHỆ THUẬT NGÔN TỪ",
    heading: "TRÒ CHƠI KÍNH LÚP: SOI CHI TIẾT ĐẮT GIÁ",
    summary:
      "Trực tiếp hóa thân thành nhà phê bình văn học, dùng 'kính lúp' phát hiện 3 chi tiết nghệ thuật đắt giá nhất trong trích đoạn và nhận phân tích từ trợ lý AI.",
    paragraphs: [] as string[],
    emptyNotice:
      "Chưa có đường dẫn trò chơi. Nhóm vui lòng cập nhật biến GAME_URL trong src/data/content.ts.",
  },
};

export const LITERARY_FACE_STAGES: LiteraryFaceStage[] = [
  {
    id: "giai-doan-1930-1945",
    stageCode: "GIAI ĐOẠN 01",
    periodLabel: "1930 – 1945",
    authors: [
      {
        id: "nam-cao",
        name: "Nam Cao",
        lifespan: "1915 – 1951",
        epithet: "Nhà văn hiện thực nhân đạo xuất sắc",
        quote:
          "“Nghệ thuật không cần phải là ánh trăng lừa dối, nghệ thuật có thể chỉ là tiếng đau khổ kia, thoát ra từ những kiếp lầm than.”",
        fileHint: "nam-cao.jpg",
        portraitSrc: "/assets/aistudio/nam-cao_2011a4a0.jpg",
        profile: {
          biography:
            "Tên thật là Trần Hữu Tri, sinh tại làng Đại Hoàng (tỉnh Hà Nam). Xuất thân trong một gia đình nông dân nghèo, ông từng làm nhiều nghề kiếm sống tại Sài Gòn, Hà Nội như dạy học tư, viết báo trước khi tham gia cách mạng năm 1943 và hy sinh trên đường đi công tác vùng địch hậu.",
          context:
            "Hoạt động sáng tác mạnh nhất trước Cách mạng tháng Tám 1945, trong bối cảnh xã hội Việt Nam nửa thực dân nửa phong kiến ngột ngạt, bần cùng hóa người nông dân và đẩy tầng lớp trí thức tiểu tư sản vào bi kịch sống mòn.",
          style:
            "Bậc thầy của chủ nghĩa hiện thực tâm lý. Giọng văn bề ngoài lạnh lùng, tỉnh táo nhưng bên trong thấm đẫm tinh thần nhân đạo sâu sắc; đi sâu phân tích diễn biến nội tâm phức tạp và bi kịch tha hóa tinh thần của con người.",
          achievements:
            "Đặt nền móng vững chắc cho truyện ngắn hiện đại Việt Nam; được truy tặng Giải thưởng Hồ Chí Minh về Văn học Nghệ thuật (1996). Tác phẩm tiêu biểu: Chí Phèo, Lão Hạc, Đời thừa, Giăng sáng, Sống mòn.",
          awardSummary:
            "Đặt nền móng vững chắc cho truyện ngắn hiện đại Việt Nam; được truy tặng Giải thưởng Hồ Chí Minh về Văn học Nghệ thuật (1996).",
          notableWorks: [
            "Chí Phèo",
            "Lão Hạc",
            "Đời thừa",
            "Giăng sáng",
            "Sống mòn",
          ],
        },
      },
      {
        id: "nguyen-cong-hoan",
        name: "Nguyễn Công Hoan",
        lifespan: "1903 – 1977",
        epithet: "Bậc thầy truyện ngắn trào phúng hiện đại",
        quote:
          "“Tôi coi văn chương là một thứ khí giới để đấu tranh cho công lý và vạch trần sự giả dối.”",
        fileHint: "nguyen-cong-hoan.jpg",
        portraitSrc: "/assets/aistudio/nguyen-cong-hoan_77e2506a.jpg",
        profile: {
          biography:
            "Quê ở huyện Văn Giang, tỉnh Hưng Yên, xuất thân trong một gia đình Nho học thất thế. Ông tốt nghiệp trường Cao đẳng Sư phạm, từng đi dạy học ở nhiều tỉnh trước khi giữ cương vị Chủ tịch đầu tiên của Hội Nhà văn Việt Nam.",
          context:
            "Viết nhiều trong giai đoạn 1930–1945, khi xã hội thành thị và nông thôn thời Pháp thuộc bộc lộ hàng loạt nghịch lý, bất công, thói tham lam và sự giả dối của tầng lớp quan lại, tư sản.",
          style:
            "Cờ đầu của dòng văn học hiện thực trào phúng. Ông có tài tạo dựng những tình huống truyện éo le, bất ngờ, kết cấu chặt chẽ như một vở kịch ngắn cùng tiếng cười châm biếm sâu cay mà xót xa cho kiếp người nghèo khổ.",
          achievements:
            "Sáng tác hơn 200 truyện ngắn, được trao Giải thưởng Hồ Chí Minh về Văn học Nghệ thuật (1996). Tác phẩm tiêu biểu: Kép Tư Bền, Đồng hào có ma, Tinh thần thể dục, Bước đường cùng.",
          awardSummary:
            "Sáng tác hơn 200 truyện ngắn, được trao Giải thưởng Hồ Chí Minh về Văn học Nghệ thuật (1996).",
          notableWorks: [
            "Kép Tư Bền",
            "Đồng hào có ma",
            "Tinh thần thể dục",
            "Bước đường cùng",
          ],
        },
      },
      {
        id: "thach-lam",
        name: "Thạch Lam",
        lifespan: "1910 – 1942",
        epithet: "Cây bút truyện ngắn trữ tình tinh tế",
        quote:
          "“Văn chương là một thứ khí giới thanh cao và đắc lực mà chúng ta có, để vừa tố cáo và thay đổi một thế giới giả dối và tàn ác.”",
        fileHint: "thach-lam.jpg",
        portraitSrc: "/assets/aistudio/thach-lam_d6e9fd4f.jpg",
        profile: {
          biography:
            "Tên thật là Nguyễn Tường Vinh (sau đổi là Nguyễn Tường Lân), sinh tại Hà Nội nhưng tuổi thơ gắn bó sâu nặng với phố huyện Cẩm Giàng (Hải Dương). Ông là cây bút trụ cột và có khuynh hướng riêng biệt trong nhóm Tự lực văn đoàn.",
          context:
            "Tập trung phản ánh đời sống tĩnh lặng nơi phố huyện nghèo và những ngõ nhỏ Hà Nội những năm 1930–1940, nơi những kiếp người nhỏ bé, lam lũ âm thầm mưu sinh trong bóng tối.",
          style:
            "Chuyên viết kiểu truyện không có cốt truyện, đi sâu khai thác thế giới cảm giác và những rung động nội tâm mong manh, tinh tế. Văn phong nhẹ nhàng, trong trẻo, giàu chất thơ và thấm đẫm lòng trắc ẩn.",
          achievements:
            "Nâng tầm thể loại truyện ngắn trữ tình Việt Nam hiện đại. Tác phẩm tiêu biểu: Hai đứa trẻ, Gió lạnh đầu mùa, Nắng trong vườn, Sợi tóc, Hà Nội băm sáu phố phường.",
          awardSummary:
            "Nâng tầm thể loại truyện ngắn trữ tình Việt Nam hiện đại với phong vị nhân hậu, tinh tế.",
          notableWorks: [
            "Hai đứa trẻ",
            "Gió lạnh đầu mùa",
            "Nắng trong vườn",
            "Sợi tóc",
            "Hà Nội băm sáu phố phường",
          ],
        },
      },
      {
        id: "nguyen-tuan",
        name: "Nguyễn Tuân",
        lifespan: "1910 – 1987",
        epithet: "Người nghệ sĩ suốt đời đi tìm cái Đẹp và cái Thật",
        quote:
          "“Tôi quan niệm đã viết văn thì phải viết cho hay, cho đúng với cái tạng của mình, không bắt chước ai.”",
        fileHint: "nguyen-tuan.jpg",
        portraitSrc: "/assets/aistudio/nguyen-tuan_39568dc7.jpg",
        profile: {
          biography:
            "Sinh tại Hà Nội trong một gia đình nhà Nho khi Hán học đã tàn. Là người nghệ sĩ suốt đời xê dịch để đi tìm cái Đẹp và cái Thật, sau Cách mạng tháng Tám ông nhiệt thành dùng ngòi bút phục vụ hai cuộc kháng chiến của dân tộc.",
          context:
            "Trước 1945, ông viết trong nỗi bất hòa sâu sắc với xã hội thực dân tư sản phàm tục, tìm về những giá trị văn hóa cổ truyền đang mai một. Sau 1945, cảm hứng sáng tác hòa nhịp cùng công cuộc chiến đấu và lao động xây dựng đất nước.",
          style:
            "Tài hoa, uyên bác và độc đáo; luôn tiếp cận con người ở phương diện tài hoa nghệ sĩ và sự vật ở phương diện thẩm mỹ. Ngôn ngữ giàu tính tạo hình, nhạc điệu và kiến thức đa ngành phong phú.",
          achievements:
            "Bậc thầy nghệ thuật ngôn từ Việt Nam; được trao Giải thưởng Hồ Chí Minh về Văn học Nghệ thuật (1996). Tác phẩm tiêu biểu: Tập Vang bóng một thời (Chữ người tử tù), Tùy bút sông Đà.",
          awardSummary:
            "Bậc thầy nghệ thuật ngôn từ Việt Nam; được trao Giải thưởng Hồ Chí Minh về Văn học Nghệ thuật (1996).",
          notableWorks: [
            "Tập Vang bóng một thời (Chữ người tử tù)",
            "Tùy bút sông Đà",
          ],
        },
      },
    ],
  },
  {
    id: "giai-doan-1945-1954",
    stageCode: "GIAI ĐOẠN 02",
    periodLabel: "1945 – 1954",
    authors: [
      {
        id: "kim-lan",
        name: "Kim Lân",
        lifespan: "1920 – 2007",
        epithet: "Nhà văn của làng quê và người nông dân Việt Nam",
        quote:
          "“Viết về người nông dân, tôi chỉ viết những gì mình đã sống, đã cảm thấy ruột rà máu thịt.”",
        fileHint: "kim-lan.jpg",
        portraitSrc: "/assets/aistudio/kim-lan_4c2d1216.jpg",
        profile: {
          biography:
            "Tên thật là Nguyễn Văn Tài, quê ở huyện Từ Sơn, tỉnh Bắc Ninh. Do hoàn cảnh gia đình khó khăn, ông sớm phải tự lập làm thợ sơn guốc, khắc tranh bình phong trước khi đến với văn chương và hoạt động văn nghệ kháng chiến.",
          context:
            "Gắn liền với nạn đói khủng khiếp năm Ất Dậu 1945 và những ngày đầu toàn quốc kháng chiến chống thực dân Pháp đầy gian khổ nhưng sục sôi tinh thần yêu nước của người dân Bắc Bộ.",
          style:
            "Mộc mạc, chân chất, hóm hỉnh nhưng vô cùng tinh tế. Ông am hiểu sâu sắc tâm lý, lời ăn tiếng nói của người nông dân, luôn phát hiện vẻ đẹp nhân hậu và khát vọng sống mãnh liệt ngay trong cảnh ngộ khốn cùng.",
          achievements:
            "Cây bút viết về nông thôn xuất sắc của văn học hiện đại; được trao Giải thưởng Nhà nước về Văn học Nghệ thuật (2001). Tác phẩm tiêu biểu: Làng, Vợ nhặt, Con chó xấu xí.",
          awardSummary:
            "Cây bút viết về nông thôn xuất sắc của văn học hiện đại; được trao Giải thưởng Nhà nước về Văn học Nghệ thuật (2001).",
          notableWorks: ["Làng", "Vợ nhặt", "Con chó xấu xí"],
        },
      },
      {
        id: "to-hoai",
        name: "Tô Hoài",
        lifespan: "1920 – 2014",
        epithet: "Cây đại thụ của văn xuôi hiện đại Việt Nam",
        quote:
          "“Mỗi trang văn đều phải soi bóng thời đại mà nó ra đời và mang hơi thở của đời sống thực.”",
        fileHint: "to-hoai.jpg",
        portraitSrc: "/assets/aistudio/to-hoai_9fdbe5ec.jpg",
        profile: {
          biography:
            "Tên thật là Nguyễn Sen, quê gốc huyện Thanh Oai (Hà Nội). Trưởng thành từ phong trào báo chí và Hội Văn hóa Cứu quốc, ông có sức sáng tạo bền bỉ suốt hơn 70 năm cầm bút với gia tài đồ sộ ở nhiều thể loại.",
          context:
            "Nổi bật nhất ở mảng truyện ngắn là những chuyến đi thực tế gắn bó cùng bộ đội và đồng bào các dân tộc miền núi Tây Bắc trong cuộc kháng chiến chống thực dân Pháp những năm 1950.",
          style:
            "Lối kể chuyện tự nhiên, hấp dẫn, giàu tính tạo hình; vốn từ vựng phong phú, sinh động và đậm đà bản sắc phong tục tập quán từng vùng miền.",
          achievements:
            "Được trao Giải thưởng Hồ Chí Minh về Văn học Nghệ thuật (1996). Tác phẩm tiêu biểu: Vợ chồng A Phủ (trong tập Truyện Tây Bắc), Dế Mèn phiêu lưu ký, Miền Tây.",
          awardSummary:
            "Sự nghiệp cầm bút bền bỉ hơn 70 năm; được trao Giải thưởng Hồ Chí Minh về Văn học Nghệ thuật (1996).",
          notableWorks: [
            "Vợ chồng A Phủ (trong tập Truyện Tây Bắc)",
            "Dế Mèn phiêu lưu ký",
            "Miền Tây",
          ],
        },
      },
    ],
  },
  {
    id: "giai-doan-1954-1975",
    stageCode: "GIAI ĐOẠN 03",
    periodLabel: "1954 – 1975",
    authors: [
      {
        id: "nguyen-thanh-long",
        name: "Nguyễn Thành Long",
        lifespan: "1925 – 1991",
        epithet: "Cây bút truyện ngắn trữ tình trong trẻo",
        quote:
          "“Văn học phải làm cho con người thêm yêu đời, thêm tin vào những vẻ đẹp thầm lặng quanh mình.”",
        fileHint: "nguyen-thanh-long.jpg",
        portraitSrc: "/assets/aistudio/nguyen-thanh-long_8633b430.jpg",
        profile: {
          biography:
            "Quê ở huyện Duy Xuyên, tỉnh Quảng Nam. Ông bắt đầu viết văn từ những năm kháng chiến chống Pháp ở Nam Trung Bộ và dành trọn sự nghiệp văn chương cho hai thể loại truyện ngắn và ký.",
          context:
            "Gắn với công cuộc xây dựng chủ nghĩa xã hội ở miền Bắc và những chuyến đi thực tế lên vùng cao Tây Bắc trong thập niên 1960–1970, ca ngợi những con người lặng lẽ cống hiến cho đất nước.",
          style:
            "Giọng văn trong trẻo, nhẹ nhàng, giàu chất trữ tình; thường xây dựng những cuộc gặp gỡ tình cờ trong thời gian ngắn để làm bừng sáng vẻ đẹp tâm hồn của con người lao động mới.",
          achievements:
            "Đại diện tiêu biểu của dòng truyện ngắn trữ tình cách mạng. Tác phẩm tiêu biểu: Lặng lẽ Sa Pa, Giữa trong xanh, Lý Sơn mùa tỏi.",
          awardSummary:
            "Đại diện tiêu biểu của dòng truyện ngắn trữ tình cách mạng Việt Nam giai đoạn 1954–1975.",
          notableWorks: [
            "Lặng lẽ Sa Pa",
            "Giữa trong xanh",
            "Lý Sơn mùa tỏi",
          ],
        },
      },
      {
        id: "le-minh-khue",
        name: "Lê Minh Khuê",
        lifespan: "Sinh năm 1949",
        epithet: "Giọng văn nữ tiêu biểu trên tuyến lửa Trường Sơn",
        quote:
          "“Chiến tranh đi qua, điều còn lại sâu thẳm nhất trong văn chương vẫn là thân phận và tâm hồn con người.”",
        fileHint: "le-minh-khue.jpg",
        portraitSrc: "/assets/aistudio/le-minh-khue_fa8affe5.jpg",
        profile: {
          biography:
            "Quê ở huyện Tĩnh Gia, tỉnh Thanh Hóa. Năm 1965, bà gia nhập lực lượng thanh niên xung phong trên tuyến đường Trường Sơn khói lửa, sau đó trở thành phóng viên chiến trường và biên tập viên tại Nhà xuất bản Hội Nhà văn.",
          context:
            "Khởi đầu từ hiện thực khốc liệt của cuộc kháng chiến chống Mỹ cứu nước những năm 1970 trên các trọng điểm đánh phá của không quân địch, sau 1975 mở rộng sang những trăn trở của đời sống thời bình.",
          style:
            "Tinh tế, nhạy bén trong việc miêu tả thế giới nội tâm nữ giới; kết hợp hài hòa giữa chất hiện thực sắc sảo của chiến tranh với nét lãng mạn, trẻ trung và giàu nhân ái.",
          achievements:
            "Giọng văn nữ tiêu biểu của văn học thời kỳ chống Mỹ và Đổi mới; được trao Giải thưởng Nhà nước về Văn học Nghệ thuật (2012). Tác phẩm tiêu biểu: Những ngôi sao xa xôi, Cao điểm mùa hạ, Bi kịch nhỏ.",
          awardSummary:
            "Giọng văn nữ tiêu biểu của văn học thời kỳ chống Mỹ và Đổi mới; được trao Giải thưởng Nhà nước về Văn học Nghệ thuật (2012).",
          notableWorks: [
            "Những ngôi sao xa xôi",
            "Cao điểm mùa hạ",
            "Bi kịch nhỏ",
          ],
        },
      },
    ],
  },
  {
    id: "giai-doan-sau-1975",
    stageCode: "GIAI ĐOẠN 04",
    periodLabel: "SAU 1975",
    authors: [
      {
        id: "nguyen-minh-chau",
        name: "Nguyễn Minh Châu",
        lifespan: "1930 – 1989",
        epithet: "Người mở đường tinh anh và tài năng của văn học Đổi mới",
        quote:
          "“Nhà văn tồn tại ở trên đời trước hết để làm công việc giống như kẻ nâng giấc cho những người cùng đường, tuyệt lộ.”",
        fileHint: "nguyen-minh-chau.jpg",
        portraitSrc: "/assets/aistudio/nguyen-minh-chau_1c5fec71.jpg",
        profile: {
          biography:
            "Tên thật là Nguyễn Thí, quê ở huyện Quỳnh Lưu, tỉnh Nghệ An. Ông là nhà văn quân đội trưởng thành qua hai cuộc kháng chiến và là người tiên phong mở đường xuất sắc cho công cuộc Đổi mới văn học Việt Nam.",
          context:
            "Đặc biệt thăng hoa trong giai đoạn sau năm 1975, khi đất nước chuyển từ thời chiến sang thời bình với nhiều bộn bề, lo toan và những vấn đề phức tạp về đạo đức, nhân sinh, số phận cá nhân.",
          style:
            "Giàu tính triết lý, chiêm nghiệm sâu sắc; nhìn nhận con người đa diện, phức tạp gắn liền với những tình huống nhận thức và hình ảnh biểu tượng nghệ thuật đa nghĩa.",
          achievements:
            "Được mệnh danh là \"Người mở đường tinh anh và tài năng\"; truy tặng Giải thưởng Hồ Chí Minh về Văn học Nghệ thuật (2000). Tác phẩm tiêu biểu: Chiếc thuyền ngoài xa, Bến quê, Người đàn bà trên chuyến tàu tốc hành.",
          awardSummary:
            "Được mệnh danh là \"Người mở đường tinh anh và tài năng\"; truy tặng Giải thưởng Hồ Chí Minh về Văn học Nghệ thuật (2000).",
          notableWorks: [
            "Chiếc thuyền ngoài xa",
            "Bến quê",
            "Người đàn bà trên chuyến tàu tốc hành",
          ],
        },
      },
      {
        id: "nguyen-huy-thiep",
        name: "Nguyễn Huy Thiệp",
        lifespan: "1950 – 2021",
        epithet: "Hiện tượng độc đáo tạo bước ngoặt cho truyện ngắn đương đại",
        quote:
          "“Văn học phải chạm tới tận cùng sự thật của kiếp người, không né tránh và không tô hồng.”",
        fileHint: "nguyen-huy-thiep.jpg",
        portraitSrc: "/assets/aistudio/nguyen-huy-thiep_4e33e5e1.jpg",
        profile: {
          biography:
            "Quê gốc ở huyện Thanh Trì, Hà Nội. Ông tốt nghiệp khoa Sử trường Đại học Sư phạm Hà Nội, từng có 10 năm dạy học ở vùng núi Tây Bắc và trải qua nhiều công việc mưu sinh trước khi tạo nên hiện tượng văn đàn cuối thập niên 1980.",
          context:
            "Xã hội Việt Nam giai đoạn đầu Đổi mới (sau 1986), thời điểm có sự va đập mạnh mẽ giữa các giá trị truyền thống và những biến động dữ dội của thực tại đời sống hiện đại.",
          style:
            "Ngôn ngữ sắc lạnh, cô đọng, giàu tính đối thoại và cấu trúc phân mảnh; dám nhìn thẳng vào những góc khuất bản năng, lịch sử và số phận con người không né tránh.",
          achievements:
            "Tạo bước ngoặt lớn cho truyện ngắn Việt Nam đương đại; được truy tặng Giải thưởng Nhà nước về Văn học Nghệ thuật (2022). Tác phẩm tiêu biểu: Tướng về hưu, Muối của rừng, Chảy đi sông ơi, Những ngọn gió Hua Tát.",
          awardSummary:
            "Tạo bước ngoặt lớn cho truyện ngắn Việt Nam đương đại; được truy tặng Giải thưởng Nhà nước về Văn học Nghệ thuật (2022).",
          notableWorks: [
            "Tướng về hưu",
            "Muối của rừng",
            "Chảy đi sông ơi",
            "Những ngọn gió Hua Tát",
          ],
        },
      },
    ],
  },
];
