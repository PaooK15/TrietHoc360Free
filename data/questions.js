// Ngân hàng 150 câu hỏi ôn tập Triết học Mác - Lênin
// Chuẩn theo Giáo trình Triết học Mác - Lênin (K-2021, NXB Chính trị quốc gia Sự thật)
// và Đặc tả Ma trận đề thi học phần GE4091 (2026 - 2027)
(function (global) {
  "use strict";

  const CLOS = [
    {
      id: "CLO1",
      short: "Nhận biết",
      label: "CLO1 · Nhận biết",
      desc: "Trình bày được những kiến thức cơ bản của Triết học Mác – Lênin."
    },
    {
      id: "CLO2",
      short: "Phân tích",
      label: "CLO2 · Phân tích",
      desc: "Phân tích được các vấn đề khoa học dựa trên nguyên tắc thế giới quan, phương pháp luận của triết học Mác – Lênin."
    },
    {
      id: "CLO3",
      short: "Vận dụng",
      label: "CLO3 · Vận dụng",
      desc: "Vận dụng thế giới quan, nguyên tắc phương pháp luận của triết học Mác – Lênin vào nghiên cứu các khoa học cụ thể và giải quyết các vấn đề do thực tiễn cuộc sống đặt ra."
    },
    {
      id: "CLO5",
      short: "Phản biện",
      label: "CLO5 · Phản biện",
      desc: "Phản biện và bảo vệ được quan điểm của cá nhân về những vấn đề liên quan đến triết học Mác – Lênin, quan điểm, chính sách về phát triển nền kinh tế thị trường định hướng xã hội chủ nghĩa của Đảng và Nhà nước Việt Nam."
    }
  ];

  const CHAPTERS = [
    {
      id: 1,
      short: "Ch.1",
      title: "Chương 1",
      name: "Triết học và vai trò của triết học trong đời sống",
      topics: [
        "1.1. Triết học và vấn đề cơ bản của triết học",
        "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội"
      ]
    },
    {
      id: 2,
      short: "Ch.2",
      title: "Chương 2",
      name: "Chủ nghĩa duy vật biện chứng",
      topics: [
        "2.1. Vật chất và ý thức",
        "2.2. Phép biện chứng duy vật",
        "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng"
      ]
    },
    {
      id: 3,
      short: "Ch.3",
      title: "Chương 3",
      name: "Chủ nghĩa duy vật lịch sử",
      topics: [
        "3.1. Học thuyết hình thái kinh tế - xã hội",
        "3.2. Giai cấp và dân tộc",
        "3.3. Nhà nước và cách mạng xã hội",
        "3.4. Ý thức xã hội",
        "3.5. Triết học về con người"
      ]
    }
  ];

  const EXAM_MATRIX = {
    total: 50,
    durationMinutes: 60,
    rows: [
      {
        chapter: 1,
        label: "Chương 1: Triết học và vai trò của triết học trong đời sống",
        subtopics: [
          "1.1. Triết học và vấn đề cơ bản của triết học",
          "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội"
        ],
        clo1: 4,
        clo2: 3,
        clo3: 2,
        clo5: 1,
        total: 10
      },
      {
        chapter: 2,
        label: "Chương 2: Chủ nghĩa duy vật biện chứng",
        subtopics: [
          "2.1. Vật chất và ý thức",
          "2.2. Phép biện chứng duy vật",
          "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng"
        ],
        clo1: 8,
        clo2: 6,
        clo3: 4,
        clo5: 2,
        total: 20
      },
      {
        chapter: 3,
        label: "Chương 3: Chủ nghĩa duy vật lịch sử",
        subtopics: [
          "3.1. Học thuyết hình thái kinh tế - xã hội",
          "3.2. Giai cấp và dân tộc",
          "3.3. Nhà nước và cách mạng xã hội",
          "3.4. Ý thức xã hội",
          "3.5. Triết học về con người"
        ],
        clo1: 8,
        clo2: 6,
        clo3: 4,
        clo5: 2,
        total: 20
      }
    ]
  };

  const QUESTIONS = [
    // ==================== CHƯƠNG 1 (30 câu: 12 CLO1, 9 CLO2, 6 CLO3, 3 CLO5) ====================
    // Mục 1.1: Triết học và vấn đề cơ bản của triết học (16 câu: 7 CLO1, 5 CLO2, 3 CLO3, 1 CLO5)
    {
      id: "TH1-001",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Triết học ra đời ở cả phương Đông và phương Tây vào khoảng thời gian nào?",
      options: [
        "Từ thế kỷ I đến thế kỷ III sau Công nguyên",
        "Từ thế kỷ XV đến thế kỷ XVI sau Công nguyên",
        "Từ thế kỷ VIII đến thế kỷ VI trước Công nguyên",
        "Từ thế kỷ XII đến thế kỷ X trước Công nguyên"
      ],
      answer: 2,
      explain: "Theo Giáo trình Triết học Mác - Lênin (2021), triết học ra đời gần như cùng thời gian ở cả phương Đông và phương Tây (khoảng từ thế kỷ VIII đến thế kỷ VI trước Công nguyên) tại các trung tâm văn minh lớn thời cổ đại."
    },
    {
      id: "TH1-002",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Ở Hy Lạp cổ đại, thuật ngữ \"triết học\" (philosophia) có nghĩa gốc là gì?",
      options: [
        "Sự truy tìm bản chất của vũ trụ",
        "Yêu mến sự thông thái",
        "Chiêm ngưỡng để dẫn tới lẽ phải",
        "Khoa học về các quy luật tự nhiên"
      ],
      answer: 1,
      explain: "Ở phương Tây, thuật ngữ philosophia trong tiếng Hy Lạp cổ đại mang nghĩa gốc là \"yêu mến sự thông thái\", vừa giải thích vũ trụ vừa định hướng nhận thức và hành vi của con người."
    },
    {
      id: "TH1-003",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Theo quan niệm của người Ấn Độ cổ đại, thuật ngữ \"Dar'sana\" (triết học) mang hàm ý nào sau đây?",
      options: [
        "Nghệ thuật tổ chức bộ máy nhà nước phong kiến",
        "Thuật hùng biện trong sinh hoạt nghị trường cổ đại",
        "Hệ thống các câu chuyện thần thoại giải thích tự nhiên",
        "Chiêm ngưỡng, tri thức dựa trên lý trí dẫn dắt con người đến với lẽ phải"
      ],
      answer: 3,
      explain: "Ở Ấn Độ cổ đại, thuật ngữ Dar'sana (triết học) có nghĩa gốc là chiêm ngưỡng, hàm ý là tri thức dựa trên lý trí, con đường suy ngẫm để dẫn dắt con người đến với lẽ phải."
    },
    {
      id: "TH1-004",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Theo Ph. Ăngghen, vấn đề cơ bản lớn của mọi triết học, đặc biệt là của triết học hiện đại, là gì?",
      options: [
        "Vấn đề quan hệ giữa tư duy với tồn tại",
        "Vấn đề nguồn gốc của nhà nước và pháp quyền",
        "Vấn đề cấu tạo vi mô của thế giới vật chất",
        "Vấn đề phương pháp giáo dục đạo đức công dân"
      ],
      answer: 0,
      explain: "Ph. Ăngghen viết: \"Vấn đề cơ bản lớn của mọi triết học, đặc biệt là của triết học hiện đại, là vấn đề quan hệ giữa tư duy với tồn tại\" (tức giữa ý thức với vật chất)."
    },
    {
      id: "TH1-005",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Mặt thứ nhất của vấn đề cơ bản của triết học giải quyết câu hỏi nào?",
      options: [
        "Con người có khả năng nhận thức được thế giới hay không?",
        "Xã hội loài người phát triển qua những hình thái kinh tế nào?",
        "Thế giới tồn tại ở trạng thái đứng im hay vận động?",
        "Giữa ý thức và vật chất thì cái nào có trước, cái nào có sau, cái nào quyết định cái nào?"
      ],
      answer: 3,
      explain: "Vấn đề cơ bản của triết học có hai mặt: mặt thứ nhất (bản thể luận) trả lời giữa ý thức và vật chất cái nào có trước, có sau và quyết định cái nào; mặt thứ hai (nhận thức luận) trả lời con người có khả năng nhận thức thế giới hay không."
    },
    {
      id: "TH1-006",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Ba hình thức cơ bản của chủ nghĩa duy vật trong lịch sử theo trình tự phát triển là gì?",
      options: [
        "Duy vật siêu hình, duy vật chất phác, duy vật biện chứng",
        "Duy vật tự phát, duy vật kinh viện, duy vật thực nghiệm",
        "Duy vật chất phác, duy vật siêu hình, duy vật biện chứng",
        "Duy vật chủ quan, duy vật khách quan, duy vật biện chứng"
      ],
      answer: 2,
      explain: "Chủ nghĩa duy vật đã phát triển qua ba hình thức cơ bản: chủ nghĩa duy vật chất phác (thời cổ đại), chủ nghĩa duy vật siêu hình (thế kỷ XV - XVIII) và chủ nghĩa duy vật biện chứng (do C. Mác và Ph. Ăngghen sáng lập)."
    },
    {
      id: "TH1-007",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Lịch sử phép biện chứng đã trải qua ba hình thức cơ bản nào?",
      options: [
        "Phép biện chứng tự phát, phép biện chứng duy tâm, phép biện chứng duy vật",
        "Phép biện chứng cổ đại, phép biện chứng kinh viện, phép biện chứng siêu hình",
        "Phép biện chứng chất phác, phép biện chứng máy móc, phép biện chứng thực nghiệm",
        "Phép biện chứng chủ quan, phép biện chứng nhị nguyên, phép biện chứng duy vật"
      ],
      answer: 0,
      explain: "Ba hình thức của phép biện chứng trong lịch sử gồm: phép biện chứng tự phát (thời cổ đại), phép biện chứng duy tâm (đỉnh cao ở triết học cổ điển Đức) và phép biện chứng duy vật (do C. Mác, Ph. Ăngghen xây dựng và V.I. Lênin phát triển)."
    },
    {
      id: "TH1-008",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Về nguồn gốc nhận thức, triết học chỉ xuất hiện khi tư duy con người đạt đến trình độ nào?",
      options: [
        "Chỉ biết ghi nhận các cảm giác rời rạc, riêng lẻ hằng ngày",
        "Phát triển tư duy trừu tượng và năng lực khái quát để rút ra cái chung",
        "Xây dựng được các truyền thuyết và tín ngưỡng tô tem giáo",
        "Tách biệt hoàn toàn các khoa học chuyên ngành ra khỏi tư duy lý luận"
      ],
      answer: 1,
      explain: "Nguồn gốc nhận thức của triết học gắn với sự hình thành tư duy trừu tượng và năng lực khái quát, giúp con người rút ra cái chung từ muôn vàn sự kiện riêng lẻ thay thế tư duy huyền thoại và tôn giáo nguyên thủy."
    },
    {
      id: "TH1-009",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Điều kiện xã hội trực tiếp dẫn đến sự ra đời của triết học trong lịch sử là gì?",
      options: [
        "Xã hội cộng sản nguyên thủy còn sơ khai, chưa có phân công lao động",
        "Nền sản xuất có phân công lao động, xuất hiện giai cấp, nhà nước và tầng lớp trí thức",
        "Cuộc cách mạng công nghiệp phát triển mạnh ở Tây Âu",
        "Sự thống nhất hoàn toàn giữa lao động chân tay và lao động trí óc"
      ],
      answer: 1,
      explain: "Triết học ra đời khi chế độ cộng sản nguyên thủy tan rã, chế độ chiếm hữu nô lệ hình thành, xã hội có phân công lao động, xuất hiện giai cấp, nhà nước và lao động trí óc tách khỏi lao động chân tay."
    },
    {
      id: "TH1-010",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Điểm khác biệt căn bản giữa chủ nghĩa duy tâm chủ quan và chủ nghĩa duy tâm khách quan là gì?",
      options: [
        "Một bên thừa nhận vật chất có trước, bên kia thừa nhận ý thức có trước",
        "Một bên là nhất nguyên luận, bên kia là nhị nguyên luận",
        "Một bên thừa nhận thế giới khả tri, bên kia phủ nhận khả năng nhận thức",
        "Một bên coi ý thức con người có trước, bên kia coi tinh thần khách quan độc lập với con người có trước"
      ],
      answer: 3,
      explain: "Cả hai đều khẳng định tinh thần có trước vật chất, nhưng chủ nghĩa duy tâm chủ quan coi cảm giác, ý thức con người là cái có trước; còn chủ nghĩa duy tâm khách quan coi tinh thần khách quan (ý niệm, tinh thần tuyệt đối) có trước."
    },
    {
      id: "TH1-011",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Việc giải quyết mặt thứ hai trong vấn đề cơ bản của triết học là căn cứ để phân chia các học thuyết thành những khuynh hướng nào?",
      options: [
        "Chủ nghĩa duy vật và chủ nghĩa duy tâm",
        "Phương pháp biện chứng và phương pháp siêu hình",
        "Thuyết khả tri (có thể biết) và thuyết bất khả tri (không thể biết)",
        "Nhất nguyên luận và đa nguyên luận"
      ],
      answer: 2,
      explain: "Mặt thứ hai đặt ra câu hỏi con người có khả năng nhận thức được thế giới hay không, từ đó phân chia thành thuyết khả tri (khẳng định nhận thức được bản chất sự vật) và thuyết bất khả tri."
    },
    {
      id: "TH1-012",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Sự đối lập căn bản giữa phương pháp biện chứng và phương pháp siêu hình thể hiện ở điểm nào?",
      options: [
        "Một bên xem xét sự vật trong mối liên hệ và vận động phát triển nội tại; bên kia xem xét sự vật cô lập, tĩnh tại",
        "Một bên chỉ nghiên cứu tự nhiên; bên kia chỉ nghiên cứu xã hội",
        "Một bên sử dụng thí nghiệm hóa học; bên kia sử dụng thống kê xã hội học",
        "Một bên thừa nhận tôn giáo; bên kia phủ nhận hoàn toàn khoa học"
      ],
      answer: 0,
      explain: "Phương pháp siêu hình nhận thức đối tượng ở trạng thái cô lập, tĩnh tại và tìm nguyên nhân biến đổi ở bên ngoài; còn phương pháp biện chứng xem xét đối tượng trong mối liên hệ phổ biến, vận động và đấu tranh giữa các mặt đối lập nội tại."
    },
    {
      id: "TH1-013",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO3",
      question: "Nhận định \"Mọi sự vật xung quanh chỉ là phức hợp các cảm giác của chính tôi; ngoài cảm giác của tôi không có thực tại nào khác\" thể hiện lập trường triết học nào?",
      options: [
        "Chủ nghĩa duy vật chất phác",
        "Chủ nghĩa duy tâm chủ quan",
        "Chủ nghĩa duy tâm khách quan",
        "Chủ nghĩa duy vật siêu hình"
      ],
      answer: 1,
      explain: "Quy sự tồn tại của thế giới khách quan vào phức hợp cảm giác cá nhân và phủ nhận thực tại độc lập bên ngoài ý thức là đặc trưng điển hình của chủ nghĩa duy tâm chủ quan (như quan điểm của G. Berkeley)."
    },
    {
      id: "TH1-014",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO3",
      question: "Khi đánh giá một doanh nghiệp gặp khó khăn, cách tiếp cận nào sau đây mang tính chất của phương pháp siêu hình?",
      options: [
        "Xem xét đồng thời nội lực quản trị, nguồn vốn và biến động thị trường để tìm nguyên nhân",
        "Phân tích mâu thuẫn giữa quy mô tăng nhanh và năng lực điều hành chưa theo kịp",
        "Quy kết hoàn toàn thất bại cho yếu tố bên ngoài, tách rời doanh nghiệp khỏi bối cảnh ngành và phủ nhận khả năng tự đổi mới",
        "Theo dõi quá trình tích lũy thay đổi nhỏ dẫn đến bước ngoặt chuyển đổi mô hình"
      ],
      answer: 2,
      explain: "Cô lập đối tượng khỏi các mối liên hệ, coi đối tượng bất biến và quy mọi nguyên nhân biến đổi cho bên ngoài chính là biểu hiện của phương pháp tư duy siêu hình."
    },
    {
      id: "TH1-015",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO3",
      question: "Trong nghiên cứu khoa học tự nhiên hiện đại, lập trường của nhà khoa học khẳng định các quy luật tự nhiên tồn tại khách quan và con người từng bước khám phá được bản chất của chúng phù hợp với quan điểm nào?",
      options: [
        "Chủ nghĩa duy vật và thuyết khả tri",
        "Chủ nghĩa duy tâm chủ quan và thuyết bất khả tri",
        "Nhị nguyên luận và thuyết hoài nghi",
        "Chủ nghĩa duy tâm khách quan và triết học kinh viện"
      ],
      answer: 0,
      explain: "Khẳng định thế giới tự nhiên tồn tại khách quan là lập trường duy vật; khẳng định con người có khả năng nhận thức được bản chất, quy luật của thế giới là lập trường của thuyết khả tri."
    },
    {
      id: "TH1-016",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO5",
      question: "Có ý kiến cho rằng: \"Triết học là sự suy tư trừu tượng, không liên quan đến thế giới quan của người bình thường hay hoạt động khoa học\". Luận điểm phản biện nào sau đây là chuẩn xác theo triết học Mác - Lênin?",
      options: [
        "Đúng, vì chỉ các triết gia chuyên nghiệp mới cần có thế giới quan khi nghiên cứu",
        "Sai, vì triết học chỉ nghiên cứu các tín ngưỡng tôn giáo nên ai cũng tiếp xúc hằng ngày",
        "Đúng, vì trong thời đại hiện nay khoa học tự nhiên đã thay thế hoàn toàn vai trò thế giới quan",
        "Sai, vì triết học là hạt nhân lý luận của thế giới quan, chi phối cách con người nhìn nhận thế giới và định hướng tư duy khoa học"
      ],
      answer: 3,
      explain: "Triết học không tách rời đời sống: bản thân triết học là thế giới quan và là hạt nhân lý luận của thế giới quan, ảnh hưởng trực tiếp đến cách nhìn nhận, định hướng hành động của con người và phương pháp tư duy của các khoa học cụ thể."
    },

    // Mục 1.2: Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội (14 câu: 5 CLO1, 4 CLO2, 3 CLO3, 2 CLO5)
    {
      id: "TH1-017",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Ba nguồn gốc lý luận trực tiếp cho sự ra đời của triết học Mác là gì?",
      options: [
        "Triết học cổ đại Hy Lạp, kinh tế trọng thương, chủ nghĩa xã hội khoa học",
        "Triết học cổ điển Đức, kinh tế chính trị học cổ điển Anh, chủ nghĩa xã hội không tưởng Pháp",
        "Triết học kinh viện Tây Âu, vật lý học Newton, học thuyết tiến hóa",
        "Triết học phương Đông cổ đại, xã hội học Pháp, kinh tế học hiện đại"
      ],
      answer: 1,
      explain: "Ba nguồn gốc lý luận trực tiếp của chủ nghĩa Mác gồm: Triết học cổ điển Đức (Hegel, Feuerbach), Kinh tế chính trị học cổ điển Anh (Adam Smith, David Ricardo) và Chủ nghĩa xã hội không tưởng Pháp (Saint Simon, Charles Fourier)."
    },
    {
      id: "TH1-018",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Ba phát minh lớn nào của khoa học tự nhiên nửa đầu thế kỷ XIX là tiền đề cho sự ra đời triết học Mác?",
      options: [
        "Tia X, hiện tượng phóng xạ urani và thuyết tương đối",
        "Định luật vạn vật hấp dẫn, quang học sóng và bảng tuần hoàn hóa học",
        "Định luật bảo toàn và chuyển hóa năng lượng, thuyết tế bào và thuyết tiến hóa của Darwin",
        "Động cơ hơi nước, điện từ trường và di truyền học phân tử"
      ],
      answer: 2,
      explain: "Ba tiền đề khoa học tự nhiên trực tiếp cho sự ra đời của triết học Mác là: Định luật bảo toàn và chuyển hóa năng lượng, thuyết tế bào và thuyết tiến hóa của Charles Darwin."
    },
    {
      id: "TH1-019",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Cơ sở thực tiễn chủ yếu nhất cho sự ra đời của triết học Mác vào những năm 40 của thế kỷ XIX là gì?",
      options: [
        "Sự phát triển ổn định của chế độ phong kiến ở Tây Âu",
        "Sự ra đời của các trường đại học tổng hợp ở Đức",
        "Cuộc đấu tranh giành độc lập ở các thuộc địa châu Á",
        "Sự xuất hiện và thực tiễn cách mạng của giai cấp vô sản với tư cách lực lượng chính trị - xã hội độc lập"
      ],
      answer: 3,
      explain: "Khi phương thức sản xuất tư bản chủ nghĩa phát triển, giai cấp vô sản xuất hiện trên vũ đài lịch sử như một lực lượng chính trị - xã hội độc lập. Thực tiễn cách mạng của giai cấp vô sản là cơ sở chủ yếu nhất cho sự ra đời triết học Mác."
    },
    {
      id: "TH1-020",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Triết học Mác - Lênin có hai chức năng cơ bản nào?",
      options: [
        "Chức năng thế giới quan và chức năng phương pháp luận",
        "Chức năng giải thích và chức năng dự báo giá cả thị trường",
        "Chức năng giáo dục và chức năng quản lý hành chính",
        "Chức năng lập pháp và chức năng phê bình nghệ thuật"
      ],
      answer: 0,
      explain: "Triết học Mác - Lênin thực hiện hai chức năng cơ bản là chức năng thế giới quan (thế giới quan duy vật biện chứng) và chức năng phương pháp luận (phương pháp luận duy vật biện chứng)."
    },
    {
      id: "TH1-021",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Đối tượng nghiên cứu của triết học Mác - Lênin là gì?",
      options: [
        "Các quy luật kỹ thuật chuyên sâu trong sản xuất công nghiệp",
        "Giải quyết mối quan hệ giữa vật chất và ý thức trên lập trường duy vật biện chứng và nghiên cứu những quy luật chung nhất của tự nhiên, xã hội, tư duy",
        "Lịch sử các triều đại phong kiến và tôn giáo cổ đại",
        "Chỉ nghiên cứu các hiện tượng tâm lý cá nhân"
      ],
      answer: 1,
      explain: "Đối tượng của triết học Mác - Lênin là giải quyết mối quan hệ giữa vật chất và ý thức trên lập trường duy vật biện chứng và nghiên cứu những quy luật vận động, phát triển chung nhất của tự nhiên, xã hội và tư duy."
    },
    {
      id: "TH1-022",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Thực chất cuộc cách mạng trong triết học do C. Mác và Ph. Ăngghen thực hiện thể hiện ở điểm cốt lõi nào?",
      options: [
        "Sao chép nguyên vẹn phép biện chứng duy tâm của Hegel và chủ nghĩa duy vật của Feuerbach",
        "Chỉ nghiên cứu các quy luật tự nhiên mà không bàn đến lịch sử xã hội",
        "Loại bỏ hoàn toàn triết học khỏi đời sống chính trị - xã hội",
        "Khắc phục tính trực quan, siêu hình của duy vật cũ và tính duy tâm của phép biện chứng cũ, sáng tạo ra chủ nghĩa duy vật biện chứng và duy vật lịch sử"
      ],
      answer: 3,
      explain: "C. Mác và Ph. Ăngghen khắc phục tính trực quan, siêu hình của chủ nghĩa duy vật cũ và tính duy tâm, thần bí của phép biện chứng duy tâm, thống nhất chủ nghĩa duy vật với phép biện chứng và mở rộng sang nhận thức lịch sử xã hội."
    },
    {
      id: "TH1-023",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Ba phát minh khoa học tự nhiên (bảo toàn năng lượng, tế bào, tiến hóa) có ý nghĩa triết học gì đối với sự ra đời của triết học Mác?",
      options: [
        "Chứng minh giới tự nhiên tồn tại cô lập, bất biến vĩnh viễn",
        "Khẳng định mọi hiện tượng sinh học đều do lực lượng siêu nhiên tạo ra",
        "Cung cấp cơ sở khoa học tự nhiên cho thấy tính thống nhất vật chất, mối liên hệ và sự phát triển biện chứng trong giới tự nhiên",
        "Chứng minh nguyên tử là hạt nhỏ nhất không thể phân chia"
      ],
      answer: 2,
      explain: "Ba phát minh chứng minh giới tự nhiên có mối liên hệ phổ biến, vận động, chuyển hóa và phát triển từ thấp đến cao, qua đó bác bỏ quan điểm duy tâm và siêu hình, tạo tiền đề khoa học cho phép biện chứng duy vật."
    },
    {
      id: "TH1-024",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Trong giai đoạn V.I. Lênin phát triển triết học Mác, tác phẩm \"Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán\" (1909) giải quyết nhiệm vụ trọng tâm nào?",
      options: [
        "Bảo vệ và phát triển chủ nghĩa duy vật biện chứng trước cuộc khủng hoảng vật lý học đầu thế kỷ XX và sự tấn công của chủ nghĩa duy tâm mới",
        "Tổng kết kinh nghiệm xây dựng chủ nghĩa xã hội sau năm 1917",
        "Phân tích đặc điểm của chế độ phong kiến phương Đông",
        "Trình bày học thuyết giá trị thặng dư trong kinh tế học"
      ],
      answer: 0,
      explain: "Trong bối cảnh cuộc khủng hoảng vật lý học cuối thế kỷ XIX - đầu thế kỷ XX, V.I. Lênin viết \"Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán\" để phê phán chủ nghĩa duy tâm Makhơ, tổng kết thành tựu khoa học tự nhiên và nêu định nghĩa kinh điển về vật chất."
    },
    {
      id: "TH1-025",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Vì sao sự ra đời của triết học Mác đã chấm dứt tham vọng coi \"triết học là khoa học của các khoa học\"?",
      options: [
        "Vì triết học Mác phủ nhận giá trị của mọi môn khoa học cụ thể",
        "Vì triết học Mác hòa tan hoàn toàn vào vật lý học và toán học",
        "Vì triết học Mác xác định rõ ranh giới nghiên cứu những quy luật chung nhất, không làm thay nhiệm vụ của các khoa học chuyên ngành",
        "Vì triết học Mác chỉ còn nghiên cứu các vấn đề đạo đức học"
      ],
      answer: 2,
      explain: "Triết học Hegel là học thuyết cuối cùng mang tham vọng \"khoa học của các khoa học\". Triết học Mác đoạn tuyệt quan niệm đó, xác định đối tượng là các quy luật chung nhất của tự nhiên, xã hội và tư duy, đứng trên cơ sở liên minh bình đẳng với các khoa học cụ thể."
    },
    {
      id: "TH1-026",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO3",
      question: "Sinh viên vận dụng tốt nhất chức năng phương pháp luận của triết học Mác - Lênin vào nghiên cứu khoa học chuyên ngành bằng cách nào?",
      options: [
        "Học thuộc lòng các khái niệm triết học để thay thế dữ liệu thí nghiệm chuyên ngành",
        "Sử dụng các nguyên lý, quy luật chung nhất làm định hướng tiếp cận khách quan, toàn diện và phát triển khi nghiên cứu chuyên môn",
        "Áp đặt các khẩu hiệu chính trị vào kết quả đo đạc tự nhiên",
        "Chỉ nghiên cứu lý thuyết thuần túy, tách rời thực tiễn nghề nghiệp"
      ],
      answer: 1,
      explain: "Phương pháp luận duy vật biện chứng không thay thế khoa học cụ thể mà trang bị phương pháp tư duy chung nhất (khách quan, toàn diện, lịch sử - cụ thể, phát triển) để tiếp cận và giải quyết đúng các vấn đề khoa học và thực tiễn."
    },
    {
      id: "TH1-027",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO3",
      question: "Trong bối cảnh cuộc Cách mạng công nghiệp lần thứ tư và chuyển đổi số hiện nay, triết học Mác - Lênin phát huy vai trò gì đối với định hướng phát triển xã hội?",
      options: [
        "Cung cấp cơ sở thế giới quan và phương pháp luận khoa học để phân tích xu hướng phát triển xã hội, đặt con người làm trung tâm",
        "Trực tiếp lập trình các thuật toán trí tuệ nhân tạo thay kỹ sư công nghệ",
        "Kêu gọi từ chối công nghệ mới để bảo toàn phương thức sản xuất cũ",
        "Chỉ có giá trị tư liệu lịch sử đối với thế kỷ XIX"
      ],
      answer: 0,
      explain: "Triết học Mác - Lênin là cơ sở thế giới quan, phương pháp luận khoa học và cách mạng giúp phân tích đúng xu hướng phát triển của xã hội trong điều kiện cách mạng khoa học - công nghệ hiện đại, gắn tiến bộ kỹ thuật với giải phóng và phát triển con người."
    },
    {
      id: "TH1-028",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO3",
      question: "Vận dụng bài học thống nhất giữa lý luận và thực tiễn của triết học Mác - Lênin, một sinh viên cần giải quyết tình trạng học lý thuyết suông như thế nào?",
      options: [
        "Bỏ qua việc học lý thuyết nền tảng, chỉ làm theo kinh nghiệm cảm tính",
        "Tách biệt hoàn toàn kiến thức nhà trường với đời sống xã hội",
        "Chỉ ghi chép đầy đủ bài giảng để đối phó kỳ thi",
        "Gắn việc nắm vững nguyên lý lý luận với thực tập nghề nghiệp, nghiên cứu thực tế và tự kiểm nghiệm qua hành động"
      ],
      answer: 3,
      explain: "Triết học Mác - Lênin thống nhất chặt chẽ giữa lý luận và thực tiễn: lý luận soi đường cho thực tiễn, còn thực tiễn là cơ sở, động lực và tiêu chuẩn kiểm nghiệm lý luận."
    },
    {
      id: "TH1-029",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO5",
      question: "Trước quan điểm cho rằng \"Triết học Mác - Lênin ra đời từ thế kỷ XIX nên đã lỗi thời, không còn phù hợp với công cuộc Đổi mới ở Việt Nam hiện nay\", lập luận bảo vệ nào sau đây là đúng đắn nhất?",
      options: [
        "Triết học Mác - Lênin là một hệ thống giáo điều đóng kín, bất biến nên chỉ cần giữ nguyên từng câu chữ của thế kỷ XIX",
        "Triết học Mác - Lênin mang bản chất khoa học, sáng tạo và tự đổi mới cùng thực tiễn; nó là cơ sở lý luận khoa học cho đường lối đổi mới và xây dựng kinh tế thị trường định hướng XHCN ở Việt Nam",
        "Việt Nam chỉ áp dụng triết học Mác - Lênin trong lĩnh vực văn hóa nghệ thuật chứ không liên quan đến kinh tế",
        "Không cần dựa vào cơ sở lý luận triết học nào khi hoạch định đường lối phát triển đất nước"
      ],
      answer: 1,
      explain: "Tính sáng tạo và phát triển không ngừng là đặc trưng bản chất của triết học Mác - Lênin. Ở Việt Nam, việc vận dụng và phát triển sáng tạo thế giới quan, phương pháp luận duy vật biện chứng và duy vật lịch sử là cơ sở lý luận khoa học của công cuộc Đổi mới và phát triển kinh tế thị trường định hướng XHCN."
    },
    {
      id: "TH1-030",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO5",
      question: "Nếu có ý kiến cho rằng \"Phát triển kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam là sự từ bỏ hoàn toàn nền tảng triết học Mác - Lênin\", bạn phản biện như thế nào cho chuẩn xác?",
      options: [
        "Thừa nhận kinh tế thị trường đồng nghĩa với chủ nghĩa tư bản nên không còn liên quan đến chủ nghĩa Mác - Lênin",
        "Khẳng định mọi mô hình kinh tế đều giống nhau, không phụ thuộc vào định hướng chính trị - xã hội",
        "Cho rằng triết học Mác - Lênin chỉ bàn về kinh tế kế hoạch hóa tập trung cứng nhắc",
        "Khẳng định kinh tế thị trường là thành tựu chung của văn minh nhân loại; việc phát triển kinh tế thị trường định hướng XHCN chính là sự vận dụng sáng tạo phép biện chứng và quy luật quan hệ sản xuất phù hợp lực lượng sản xuất vào điều kiện cụ thể của Việt Nam"
      ],
      answer: 3,
      explain: "Kinh tế thị trường là sản phẩm của văn minh nhân loại, không phải sở hữu riêng của chủ nghĩa tư bản. Phát triển kinh tế thị trường định hướng XHCN ở Việt Nam thể hiện sự tôn trọng quy luật khách quan của sản xuất hàng hóa kết hợp vai trò quản lý của Nhà nước pháp quyền XHCN vì mục tiêu dân giàu, nước mạnh, dân chủ, công bằng, văn minh."
    },

    // ==================== CHƯƠNG 2 (60 câu: 24 CLO1, 18 CLO2, 12 CLO3, 6 CLO5) ====================
    // Mục 2.1: Vật chất và ý thức (18 câu: 7 CLO1, 5 CLO2, 4 CLO3, 2 CLO5)
    {
      id: "TH2-001",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Chủ nghĩa duy vật thời cổ đại có đặc điểm gì khi quan niệm về phạm trù vật chất?",
      options: [
        "Đồng nhất vật chất với các dạng cụ thể cảm tính như nước, lửa, không khí, ngũ hành, nguyên tử",
        "Phủ nhận hoàn toàn tính tồn tại khách quan của giới tự nhiên",
        "Đồng nhất vật chất với năng lượng điện từ",
        "Xác định vật chất là thực tại khách quan mang lại cảm giác"
      ],
      answer: 0,
      explain: "Chủ nghĩa duy vật thời cổ đại có ưu điểm là xuất phát từ chính thế giới tự nhiên để giải thích tự nhiên, nhưng mang tính trực quan, chất phác khi quy vật chất về một hay một vài dạng cụ thể."
    },
    {
      id: "TH2-002",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Trong định nghĩa vật chất của V.I. Lênin, thuộc tính chung nhất và cơ bản nhất của vật chất là gì?",
      options: [
        "Có khối lượng và kích thước đo được bằng mắt thường",
        "Tồn tại ở trạng thái đứng im tuyệt đối",
        "Là thực tại khách quan, tồn tại không lệ thuộc vào cảm giác",
        "Chỉ tồn tại dưới dạng chất rắn, lỏng hoặc khí"
      ],
      answer: 2,
      explain: "V.I. Lênin định nghĩa: \"Vật chất là một phạm trù triết học dùng để chỉ thực tại khách quan được đem lại cho con người trong cảm giác, được cảm giác của chúng ta chép lại, chụp lại, phản ánh, và tồn tại không lệ thuộc vào cảm giác\"."
    },
    {
      id: "TH2-003",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Theo triết học Mác - Lênin, năm hình thức vận động cơ bản của vật chất từ thấp đến cao gồm những hình thức nào?",
      options: [
        "Cơ học, vật lý, hóa học, sinh học và xã hội",
        "Cơ học, nhiệt học, quang học, điện học và tâm lý",
        "Vật lý, hóa học, thiên văn học, địa chất và kinh tế",
        "Tự nhiên, tư duy, ngôn ngữ, văn hóa và chính trị"
      ],
      answer: 0,
      explain: "Vận động là phương thức tồn tại của vật chất, bao gồm năm hình thức cơ bản theo trình độ từ thấp đến cao: cơ học, vật lý, hóa học, sinh học và xã hội."
    },
    {
      id: "TH2-004",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Nguồn gốc tự nhiên của ý thức bao gồm những yếu tố nào?",
      options: [
        "Tâm thức bẩm sinh và ý niệm tuyệt đối",
        "Lao động và ngôn ngữ của con người",
        "Bộ óc người và sự phản ánh thế giới khách quan vào bộ óc người",
        "Máy móc tính toán và hệ thống thông tin số"
      ],
      answer: 2,
      explain: "Nguồn gốc tự nhiên của ý thức gồm bộ óc người (dạng vật chất có tổ chức cao nhất) và thế giới khách quan tác động vào bộ óc để tạo nên sự phản ánh ý thức."
    },
    {
      id: "TH2-005",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Hai sức kích thích chủ yếu từ nguồn gốc xã hội làm chuyển biến bộ óc vượn thành bộ óc người và hình thành ý thức là gì?",
      options: [
        "Thức ăn và khí hậu tự nhiên",
        "Lao động và ngôn ngữ",
        "Tôn giáo và nghệ thuật",
        "Chiến tranh và thương mại"
      ],
      answer: 1,
      explain: "Theo Ph. Ăngghen và giáo trình, lao động và ngôn ngữ là hai sức kích thích chủ yếu có nguồn gốc xã hội trực tiếp hình thành và phát triển ý thức con người."
    },
    {
      id: "TH2-006",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Theo chủ nghĩa duy vật biện chứng, bản chất của ý thức là gì?",
      options: [
        "Một thực thể vật chất đặc biệt tiết ra từ bộ óc như mật từ gan",
        "Sự sao chép máy móc, thụ động mọi kích thích bên ngoài",
        "Bản thể tinh thần có trước và sinh ra thế giới tự nhiên",
        "Hình ảnh chủ quan của thế giới khách quan, là quá trình phản ánh tích cực, sáng tạo hiện thực khách quan của óc người"
      ],
      answer: 3,
      explain: "Bản chất của ý thức là hình ảnh chủ quan của thế giới khách quan, là sự phản ánh năng động, sáng tạo hiện thực khách quan vào trong bộ óc con người trên cơ sở thực tiễn xã hội - lịch sử."
    },
    {
      id: "TH2-007",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Xét theo các lớp cấu trúc, kết cấu của ý thức bao gồm những yếu tố cơ bản nào?",
      options: [
        "Tự ý thức, tiềm thức, vô thức",
        "Cảm giác, tri giác, biểu tượng",
        "Tri thức, tình cảm, niềm tin, ý chí",
        "Cơ học, sinh học, xã hội"
      ],
      answer: 2,
      explain: "Theo các lớp cấu trúc, ý thức gồm tri thức (yếu tố cốt lõi, phương thức tồn tại của ý thức), tình cảm, niềm tin và ý chí; còn theo các cấp độ gồm tự ý thức, tiềm thức và vô thức."
    },
    {
      id: "TH2-008",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Cuộc cách mạng trong khoa học tự nhiên cuối thế kỷ XIX - đầu thế kỷ XX (tia X 1895, phóng xạ 1896, điện tử 1897...) đã làm phá sản quan điểm nào?",
      options: [
        "Quan điểm cho rằng thế giới thống nhất ở tính vật chất",
        "Quan điểm của chủ nghĩa duy vật biện chứng",
        "Quan điểm của thuyết khả tri về khả năng nhận thức thế giới",
        "Quan điểm duy vật siêu hình đồng nhất vật chất với nguyên tử bất biến hoặc khối lượng"
      ],
      answer: 3,
      explain: "Các phát minh tia X, phóng xạ, điện tử và thuyết tương đối chứng minh nguyên tử không phải là phần tử nhỏ nhất, khối lượng thay đổi theo vận tốc, qua đó làm phá sản quan điểm duy vật siêu hình về vật chất."
    },
    {
      id: "TH2-009",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Trong mối quan hệ giữa vận động và đứng im, triết học Mác - Lênin khẳng định điều gì?",
      options: [
        "Vận động là tuyệt đối, vĩnh viễn; đứng im chỉ mang tính tương đối, tạm thời",
        "Đứng im là tuyệt đối, vận động chỉ là tạm thời",
        "Vật chất có thể tách rời hoàn toàn khỏi vận động",
        "Chỉ các sinh vật sống mới vận động, còn vật vô cơ luôn đứng im"
      ],
      answer: 0,
      explain: "Vận động là thuộc tính cố hữu, phương thức tồn tại của vật chất nên mang tính tuyệt đối; đứng im là một trạng thái đặc biệt của vận động (cân bằng tạm thời trong một mối quan hệ xác định) nên mang tính tương đối."
    },
    {
      id: "TH2-010",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Quan điểm của chủ nghĩa duy vật biện chứng về không gian và thời gian là gì?",
      options: [
        "Là sản phẩm thuần túy của cảm giác chủ quan, không có tính khách quan",
        "Là hình thức tồn tại của vật chất vận động, mang tính khách quan và thống nhất với nhau",
        "Là hai thực thể trống rỗng tách rời hoàn toàn với vật chất",
        "Chỉ tồn tại trong phạm vi tư duy toán học thuần túy"
      ],
      answer: 1,
      explain: "Không gian và thời gian là những hình thức tồn tại tất yếu của vật chất vận động, mang tính khách quan, vô tận và thống nhất chặt chẽ với nhau."
    },
    {
      id: "TH2-011",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Trong mối quan hệ biện chứng giữa vật chất và ý thức, vai trò quyết định của vật chất đối với ý thức thể hiện ở điểm nào?",
      options: [
        "Ý thức quyết định sự tồn tại khách quan của giới tự nhiên",
        "Vật chất chỉ tạo ra nguồn gốc ý thức, còn nội dung ý thức hoàn toàn tự sinh ra",
        "Vật chất quyết định nguồn gốc, nội dung, bản chất, sự vận động và phát triển của ý thức",
        "Vật chất và ý thức hoàn toàn tách biệt, không tác động qua lại"
      ],
      answer: 2,
      explain: "Chủ nghĩa duy vật biện chứng khẳng định vật chất là cái có trước và quyết định cả nguồn gốc, nội dung, bản chất cũng như sự vận động, biến đổi của ý thức."
    },
    {
      id: "TH2-012",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Tính độc lập tương đối của ý thức và sự tác động trở lại của ý thức đối với vật chất được thực hiện thông qua con đường nào?",
      options: [
        "Ý thức tự biến thành vật chất trực tiếp mà không cần hành động",
        "Thông qua hoạt động thực tiễn của con người",
        "Thông qua suy nghĩ thuần túy trong đầu óc cá nhân",
        "Thông qua sự cầu nguyện tinh thần"
      ],
      answer: 1,
      explain: "Ý thức không tự làm thay đổi trực tiếp thế giới vật chất mà chỉ đạo hoạt động thực tiễn của con người; qua thực tiễn, ý thức tác động trở lại vật chất theo hướng thúc đẩy hoặc kìm hãm."
    },
    {
      id: "TH2-013",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO3",
      question: "Định nghĩa vật chất của V.I. Lênin mang lại ý nghĩa phương pháp luận gì cho các nhà khoa học tự nhiên khi nghiên cứu thế giới vi mô và vũ trụ?",
      options: [
        "Giới hạn vật chất ở một dạng hạt cố định để tránh phải tìm tòi thêm",
        "Quy mọi quy luật sinh học và xã hội về quy luật cơ học cổ điển",
        "Bác bỏ mọi thành tựu của vật lý lượng tử và thuyết tương đối",
        "Mở đường cổ vũ khoa học tự nhiên khám phá những dạng tồn tại và cấu trúc mới của vật chất mà không rơi vào khủng hoảng duy tâm"
      ],
      answer: 3,
      explain: "Bằng việc xác định thuộc tính chung nhất của vật chất là thực tại khách quan chứ không quy về một dạng cụ thể như nguyên tử, định nghĩa của V.I. Lênin giúp các khoa học cụ thể tự tin khám phá cấu trúc vô tận của thế giới vật chất."
    },
    {
      id: "TH2-014",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO3",
      question: "Khi nghiên cứu các hiện tượng sinh học hay xã hội phức tạp, việc vận dụng học thuyết về các hình thức vận động của vật chất đòi hỏi điều gì?",
      options: [
        "Tôn trọng tính đặc thù của hình thức vận động bậc cao, không quy giản thô thiển hình thức cao về hình thức thấp",
        "Quy toàn bộ hành vi xã hội về phản ứng hóa học hoặc chuyển động cơ học",
        "Cho rằng hình thức vận động xã hội tồn tại hoàn toàn độc lập, không liên quan đến tự nhiên",
        "Chỉ dùng phương pháp đo đạc cơ học để nghiên cứu tâm lý xã hội"
      ],
      answer: 0,
      explain: "Các hình thức vận động cao bao hàm hình thức thấp hơn nhưng có chất lượng và quy luật đặc thù riêng; do đó trong nghiên cứu khoa học không được quy giản cơ học hình thức cao về hình thức thấp."
    },
    {
      id: "TH2-015",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO3",
      question: "Một sinh viên lập kế hoạch ôn thi bằng cách đánh giá đúng năng lực hiện có, quỹ thời gian thực tế, đồng thời chủ động tìm phương pháp học hiệu quả và kiên trì thực hiện. Cách làm đó vận dụng nguyên tắc phương pháp luận nào?",
      options: [
        "Chủ nghĩa duy tâm chủ quan",
        "Chủ nghĩa duy vật siêu hình thụ động",
        "Thuyết bất khả tri",
        "Tôn trọng tính khách quan kết hợp phát huy tính năng động chủ quan"
      ],
      answer: 3,
      explain: "Xuất phát từ điều kiện thực tế (năng lực, thời gian) là tôn trọng tính khách quan; chủ động đổi mới phương pháp và nỗ lực thực hiện là phát huy tính năng động chủ quan của ý thức."
    },
    {
      id: "TH2-016",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO3",
      question: "Trong quản lý và hoạch định chính sách địa phương, biểu hiện nào sau đây vi phạm nguyên tắc tôn trọng tính khách quan?",
      options: [
        "Khảo sát nguồn lực tài nguyên, hạ tầng và trình độ nhân lực trước khi đặt chỉ tiêu tăng trưởng",
        "Kết hợp đầu tư công nghệ mới với nâng cao trình độ quản trị và ý thức người lao động",
        "Đặt ra chỉ tiêu kinh tế quá cao chỉ dựa trên ý muốn chủ quan bất chấp điều kiện thực tế",
        "Điều chỉnh kế hoạch kịp thời khi điều kiện thị trường biến động"
      ],
      answer: 2,
      explain: "Đề ra mục tiêu bất chấp điều kiện vật chất khách quan là rơi vào bệnh chủ quan duy ý chí — sai lầm phổ biến khi tuyệt đối hóa vai trò của ý thức mà xem nhẹ tính khách quan của vật chất."
    },
    {
      id: "TH2-017",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO5",
      question: "Trước nhận định \"Trí tuệ nhân tạo (AI) hiện đại xử lý dữ liệu nhanh hơn con người nên sẽ sớm có ý thức tự thân và thay thế hoàn toàn tư duy con người\", lập luận phản biện nào đúng theo triết học Mác - Lênin?",
      options: [
        "Đúng, vì bộ vi xử lý silicon hoạt động hoàn toàn giống bộ óc sinh học và đời sống xã hội của con người",
        "Sai, vì ý thức mang bản chất xã hội, gắn với bộ óc người sống, hoạt động lao động cải tạo thế giới và ngôn ngữ; AI chỉ là công cụ mô phỏng xử lý thông tin theo chương trình do con người tạo ra",
        "Đúng, vì khối lượng dữ liệu lớn tự động sinh ra tình cảm, niềm tin và ý chí như con người",
        "Sai, vì máy móc không có khả năng thực hiện bất kỳ phép tính logic nào"
      ],
      answer: 1,
      explain: "Theo chủ nghĩa duy vật biện chứng, ý thức là sản phẩm lịch sử - xã hội gắn liền với bộ óc người sống, thực tiễn lao động và ngôn ngữ. AI dù mạnh mẽ vẫn là công cụ vật chất kỹ thuật do con người chế tạo, không có ý thức xã hội và nhu cầu tự thân."
    },
    {
      id: "TH2-018",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO5",
      question: "Có quan điểm phản bác đường lối phát triển kinh tế Việt Nam cho rằng: \"Chỉ cần đổi mới tư duy và ý chí quyết tâm chính trị là đủ đưa đất nước phát triển nhanh, không cần bận tâm đến trình độ cơ sở vật chất - kỹ thuật\". Bạn bảo vệ quan điểm đúng đắn như thế nào?",
      options: [
        "Phản bác bệnh chủ quan duy ý chí: theo mối quan hệ biện chứng vật chất - ý thức, phát huy ý chí đổi mới tư duy phải đi đôi với xuất phát từ thực tế khách quan về nguồn lực, cơ sở vật chất - kỹ thuật và quy luật kinh tế",
        "Đồng tình, vì ý thức và quyết tâm chính trị luôn quyết định tuyệt đối mọi kết quả kinh tế",
        "Phản bác bằng cách khẳng định con người hoàn toàn thụ động trước điều kiện vật chất, không cần đổi mới tư duy",
        "Cho rằng tăng trưởng kinh tế chỉ phụ thuộc vào yếu tố địa lý tự nhiên"
      ],
      answer: 0,
      explain: "Đảng Cộng sản Việt Nam rút ra bài học sâu sắc từ công cuộc Đổi mới là mọi đường lối phải xuất phát từ thực tế khách quan, tôn trọng quy luật khách quan, đồng thời phát huy cao độ tính năng động chủ quan, trí tuệ và nguồn lực con người; tránh cả chủ quan duy ý chí lẫn thụ động trông chờ."
    },

    // Mục 2.2: Phép biện chứng duy vật (26 câu: 10 CLO1, 8 CLO2, 5 CLO3, 3 CLO5)
    {
      id: "TH2-019",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong phép biện chứng duy vật, khái niệm \"biện chứng khách quan\" dùng để chỉ điều gì?",
      options: [
        "Sự phản ánh biện chứng vào trong đầu óc con người",
        "Phương pháp tách rời các sự vật để quan sát riêng lẻ",
        "Nghệ thuật tranh luận logic trong ngôn ngữ học",
        "Biện chứng của bản thân thế giới tồn tại khách quan, độc lập với ý thức con người"
      ],
      answer: 3,
      explain: "Biện chứng khách quan là biện chứng của bản thân thế giới vật chất tồn tại khách quan, độc lập với ý thức con người; còn biện chứng chủ quan (phép biện chứng) là sự phản ánh biện chứng khách quan vào tư duy."
    },
    {
      id: "TH2-020",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Nguyên lý về mối liên hệ phổ biến khẳng định mối liên hệ có ba tính chất cơ bản nào?",
      options: [
        "Tính chủ quan, tính ngẫu nhiên, tính bất biến",
        "Tính khách quan, tính phổ biến, tính đa dạng phong phú",
        "Tính trừu tượng, tính khép kín, tính đồng nhất",
        "Tính tạm thời, tính cá biệt, tính siêu hình"
      ],
      answer: 1,
      explain: "Theo giáo trình, mối liên hệ phổ biến có ba tính chất cơ bản: tính khách quan, tính phổ biến (diễn ra ở cả tự nhiên, xã hội và tư duy) và tính đa dạng, phong phú."
    },
    {
      id: "TH2-021",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Theo nguyên lý về sự phát triển của phép biện chứng duy vật, \"phát triển\" được hiểu đúng nhất là gì?",
      options: [
        "Quá trình vận động từ thấp đến cao, từ kém hoàn thiện đến hoàn thiện hơn, từ chất cũ đến chất mới ở trình độ cao hơn",
        "Sự lặp lại nguyên xi một chu trình cũ khép kín",
        "Mọi sự tăng lên hoặc giảm đi thuần túy về mặt số lượng",
        "Trạng thái đứng im ổn định lâu dài của sự vật"
      ],
      answer: 0,
      explain: "Phát triển là quá trình vận động tiến lên từ thấp đến cao, từ đơn giản đến phức tạp, từ kém hoàn thiện đến hoàn thiện hơn, tạo ra cái mới thay thế cái cũ."
    },
    {
      id: "TH2-022",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong các cặp phạm trù của phép biện chứng duy vật, \"cái chung\" là phạm trù triết học dùng để chỉ điều gì?",
      options: [
        "Một sự vật, một hiện tượng nhất định tồn tại tách biệt",
        "Những nét, thuộc tính chỉ có ở một sự vật, hiện tượng đơn lẻ mà không lặp lại ở sự vật khác",
        "Những mặt, những thuộc tính không những có ở một sự vật, hiện tượng nào đó mà còn lặp lại trong nhiều sự vật, hiện tượng khác",
        "Tổng hợp ngẫu nhiên các hình thức bên ngoài của sự vật"
      ],
      answer: 2,
      explain: "Cái chung chỉ những mặt, những thuộc tính lặp lại trong nhiều sự vật, hiện tượng (nhiều cái riêng); cái riêng chỉ một sự vật, hiện tượng nhất định; cái đơn nhất chỉ những thuộc tính chỉ có ở một cái riêng."
    },
    {
      id: "TH2-023",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Phạm trù \"nguyên nhân\" trong phép biện chứng duy vật dùng để chỉ điều gì?",
      options: [
        "Mọi hiện tượng xuất hiện trước một hiện tượng khác theo trình tự thời gian",
        "Những biến đổi xuất hiện do tác động tương tác",
        "Sự tương tác giữa các mặt trong một sự vật hoặc giữa các sự vật với nhau gây nên những biến đổi nhất định",
        "Hoàn cảnh bên ngoài ngẫu nhiên đi kèm sự vật"
      ],
      answer: 2,
      explain: "Nguyên nhân là phạm trù chỉ sự tương tác giữa các mặt trong một sự vật hoặc giữa các sự vật với nhau gây nên những biến đổi nhất định (kết quả)."
    },
    {
      id: "TH2-024",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong cặp phạm trù \"nội dung và hình thức\", khái niệm \"nội dung\" dùng để chỉ điều gì?",
      options: [
        "Vỏ bọc bên ngoài có thể nhìn thấy bằng mắt thường",
        "Những đặc điểm ngẫu nhiên không ổn định",
        "Phương thức tồn tại và biểu hiện của sự vật trong không gian",
        "Tổng thể tất cả các mặt, yếu tố tạo nên sự vật, hiện tượng"
      ],
      answer: 3,
      explain: "Nội dung là tổng thể tất cả các mặt, yếu tố tạo nên sự vật, hiện tượng; còn hình thức là phương thức tồn tại, biểu hiện và phát triển của sự vật, là hệ thống các mối liên hệ tương đối bền vững giữa các yếu tố cấu thành nội dung."
    },
    {
      id: "TH2-025",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong quy luật lượng - chất, khái niệm \"độ\" dùng để chỉ điều gì?",
      options: [
        "Thời điểm sự vật thực hiện bước nhảy chuyển sang chất mới",
        "Khoảng giới hạn mà trong đó sự thay đổi về lượng chưa làm thay đổi căn bản về chất của sự vật",
        "Toàn bộ các thuộc tính cơ bản quy định sự vật là nó",
        "Số lượng các bộ phận cấu thành sự vật"
      ],
      answer: 1,
      explain: "Độ là khái niệm dùng để chỉ mối liên hệ thống nhất và quy định lẫn nhau giữa chất với lượng; là giới hạn tồn tại của sự vật mà trong đó sự thay đổi về lượng chưa dẫn đến sự thay đổi về chất."
    },
    {
      id: "TH2-026",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Quy luật nào được V.I. Lênin xác định là \"hạt nhân của phép biện chứng\"?",
      options: [
        "Quy luật thống nhất và đấu tranh của các mặt đối lập",
        "Quy luật chuyển hóa từ những thay đổi về lượng dẫn đến những thay đổi về chất và ngược lại",
        "Quy luật phủ định của phủ định",
        "Quy luật quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất"
      ],
      answer: 0,
      explain: "Quy luật thống nhất và đấu tranh của các mặt đối lập (quy luật mâu thuẫn) là hạt nhân của phép biện chứng vì nó vạch ra nguồn gốc, động lực bên trong của mọi sự vận động và phát triển."
    },
    {
      id: "TH2-027",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Hai đặc trưng cơ bản của \"phủ định biện chứng\" là gì?",
      options: [
        "Tính khách quan và tính kế thừa",
        "Tính chủ quan và tính xóa bỏ sạch trơn",
        "Tính ngẫu nhiên và tính tuần hoàn khép kín",
        "Tính áp đặt từ bên ngoài và tính bất biến"
      ],
      answer: 0,
      explain: "Phủ định biện chứng là sự tự phủ định làm tiền đề cho sự phát triển tiếp theo, mang hai đặc trưng cơ bản là tính khách quan (do mâu thuẫn bên trong) và tính kế thừa (giữ lại nhân tố tích cực của cái cũ)."
    },
    {
      id: "TH2-028",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Hình thức vận động tiến lên của sự phát triển được quy luật phủ định của phủ định khái quát theo mô hình nào?",
      options: [
        "Đường thẳng tắp không có quanh co",
        "Đường xoáy ốc",
        "Đường tròn khép kín lặp lại nguyên vẹn cái ban đầu",
        "Đường gấp khúc ngẫu nhiên vô hướng"
      ],
      answer: 1,
      explain: "Quy luật phủ định của phủ định khái quát khuynh hướng phát triển theo đường xoáy ốc: dường như quay lại điểm xuất phát nhưng trên cơ sở mới, ở trình độ cao hơn, hàm chứa tính kế thừa, lặp lại và tiến lên."
    },
    {
      id: "TH2-029",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Từ nguyên lý về mối liên hệ phổ biến, phép biện chứng duy vật rút ra những nguyên tắc phương pháp luận nào?",
      options: [
        "Nguyên tắc phiến diện và nguyên tắc chiết trung",
        "Nguyên tắc chủ quan và nguyên tắc giáo điều",
        "Nguyên tắc cô lập và nguyên tắc bảo thủ",
        "Nguyên tắc toàn diện và nguyên tắc lịch sử - cụ thể"
      ],
      answer: 3,
      explain: "Vì mọi sự vật tồn tại trong các mối liên hệ ràng buộc, quy định lẫn nhau và mang tính đa dạng trong từng điều kiện hoàn cảnh cụ thể, nên cần tuân thủ nguyên tắc toàn diện và nguyên tắc lịch sử - cụ thể."
    },
    {
      id: "TH2-030",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Vì sao nguyên tắc phát triển yêu cầu khắc phục tư tưởng bảo thủ, trì trệ và định kiến?",
      options: [
        "Vì mọi sự vật luôn đứng im vĩnh viễn trong trạng thái ban đầu",
        "Vì mọi sự biến đổi đều chỉ là sự lặp lại tuần hoàn khép kín",
        "Vì khuynh hướng chung của thế giới là vận động đi lên, cái mới hợp quy luật tất yếu chiến thắng cái cũ lỗi thời",
        "Vì phát triển chỉ diễn ra nhờ tác động ngẫu nhiên từ bên ngoài"
      ],
      answer: 2,
      explain: "Nguyên lý về sự phát triển chỉ rõ cái mới hợp quy luật sẽ ra đời thay thế cái cũ dù quá trình đó có quanh co, phức tạp; do đó phải ủng hộ cái mới, khắc phục bảo thủ, trì trệ và định kiến."
    },
    {
      id: "TH2-031",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Phân tích mối quan hệ biện chứng giữa \"cái riêng\" và \"cái chung\", nhận định nào sau đây đúng?",
      options: [
        "Cái chung tồn tại độc lập bên ngoài và sinh ra cái riêng",
        "Cái chung phong phú hơn cái riêng vì bao hàm tất cả thuộc tính",
        "Cái riêng hoàn toàn không chứa đựng cái chung nào",
        "Cái chung chỉ tồn tại trong cái riêng, thông qua cái riêng để biểu hiện sự tồn tại của mình"
      ],
      answer: 3,
      explain: "Cái chung chỉ tồn tại trong cái riêng, thông qua cái riêng; cái riêng phong phú hơn cái chung (vì ngoài cái chung còn có cái đơn nhất), còn cái chung sâu sắc hơn cái riêng vì phản ánh bản chất lặp lại."
    },
    {
      id: "TH2-032",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Trong cặp phạm trù \"tất nhiên và ngẫu nhiên\", vì sao trong nhận thức và thực tiễn cần căn cứ vào cái tất nhiên nhưng không được bỏ qua cái ngẫu nhiên?",
      options: [
        "Vì cái tất nhiên quyết định xu hướng phát triển cơ bản, nhưng nó tự vạch đường đi qua vô số cái ngẫu nhiên và có thể chuyển hóa với cái ngẫu nhiên",
        "Vì cái tất nhiên và cái ngẫu nhiên hoàn toàn tách rời nhau",
        "Vì cái ngẫu nhiên hoàn toàn không tuân theo quy luật nào và luôn quyết định bản chất sự vật",
        "Vì chỉ cần nắm được một vài hiện tượng ngẫu nhiên là đủ thay thế quy luật"
      ],
      answer: 0,
      explain: "Tất nhiên và ngẫu nhiên thống nhất biện chứng: cái tất nhiên bộc lộ thông qua cái ngẫu nhiên, còn cái ngẫu nhiên là hình thức biểu hiện và bổ sung cho cái tất nhiên; đồng thời chúng có thể chuyển hóa cho nhau trong những điều kiện nhất định."
    },
    {
      id: "TH2-033",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Phân tích mối quan hệ giữa \"bản chất\" và \"hiện tượng\", câu nào sau đây diễn đạt chính xác nhất?",
      options: [
        "Hiện tượng luôn phản ánh nguyên xi, đồng nhất hoàn toàn với bản chất",
        "Bản chất tồn tại tách rời khỏi mọi hiện tượng bên ngoài",
        "Bản chất bao giờ cũng bộc lộ ra qua hiện tượng, còn hiện tượng là biểu hiện của bản chất nhưng có thể cải biến hoặc xuyên tạc bản chất",
        "Hiện tượng quyết định hoàn toàn sự biến đổi của bản chất"
      ],
      answer: 2,
      explain: "Bản chất và hiện tượng thống nhất nhưng có mâu thuẫn: bản chất sâu sắc, ổn định hơn và luôn bộc lộ qua hiện tượng; còn hiện tượng phong phú, biến đổi nhanh hơn và đôi khi phản ánh bản chất một cách không đầy đủ hoặc xuyên tạc (hiện tượng giả)."
    },
    {
      id: "TH2-034",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Trong cặp phạm trù \"khả năng và hiện thực\", điều kiện để biến một khả năng thành hiện thực trong đời sống xã hội là gì?",
      options: [
        "Chỉ cần sự xuất hiện của các điều kiện tự nhiên thuần túy",
        "Ngoài các điều kiện khách quan cần thiết còn phải có vai trò quyết định trực tiếp của hoạt động thực tiễn có ý thức của con người",
        "Mọi khả năng đều tự động biến thành hiện thực cùng một lúc",
        "Chỉ cần mong muốn chủ quan của một cá nhân"
      ],
      answer: 1,
      explain: "Trong tự nhiên, khả năng chuyển hóa thành hiện thực chủ yếu qua các quá trình tự phát; còn trong xã hội, bên cạnh điều kiện khách quan thì hoạt động thực tiễn có mục đích của con người giữ vai trò quyết định biến khả năng thành hiện thực."
    },
    {
      id: "TH2-035",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Theo quy luật lượng - chất, quy luật chuyển hóa từ thay đổi về lượng thành thay đổi về chất chỉ ra điều gì về cách thức vận động và phát triển?",
      options: [
        "Sự phát triển chỉ là phép cộng cơ học về số lượng mà không bao giờ đổi chất",
        "Sự phát triển diễn ra bằng cách tích lũy dần dần về lượng vượt quá độ, đạt tới điểm nút và thực hiện bước nhảy để chuyển sang chất mới; chất mới lại tạo điều kiện cho lượng mới biến đổi",
        "Chất thay đổi trước hoàn toàn ngẫu nhiên rồi mới cần có lượng",
        "Chỉ có bước nhảy đột biến mới tạo nên phát triển"
      ],
      answer: 1,
      explain: "Quy luật lượng - chất chỉ ra cách thức phổ biến của sự phát triển: biến đổi từ dần dần về lượng đến nhảy vọt về chất tại điểm nút, và chất mới ra đời lại quy định quy mô, tốc độ biến đổi mới của lượng."
    },
    {
      id: "TH2-036",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Trong quy luật thống nhất và đấu tranh của các mặt đối lập, mối quan hệ giữa \"thống nhất\" và \"đấu tranh\" của các mặt đối lập có đặc điểm gì?",
      options: [
        "Thống nhất là tuyệt đối, đấu tranh là tương đối",
        "Thống nhất và đấu tranh đều là vĩnh viễn như nhau",
        "Hai mặt đối lập chỉ đấu tranh mà không bao giờ nương tựa vào nhau",
        "Thống nhất là tương đối, tạm thời; đấu tranh là tuyệt đối, gắn liền với sự vận động, phát triển không ngừng"
      ],
      answer: 3,
      explain: "Sự thống nhất của các mặt đối lập là có điều kiện, tạm thời, tương đối (gắn với trạng thái đứng im tương đối); còn sự đấu tranh giữa các mặt đối lập là tuyệt đối, là nguồn gốc động lực thúc đẩy sự vật vận động, phát triển."
    },
    {
      id: "TH2-037",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Khi đánh giá kết quả học tập của một sinh viên theo nguyên tắc toàn diện, cách làm nào sau đây là đúng đắn nhất?",
      options: [
        "Chỉ căn cứ vào điểm thi cuối kỳ của một môn duy nhất",
        "Đánh đồng mọi yếu tố quan trọng ngang nhau mà không xác định khâu trọng tâm",
        "Xem xét kết hợp quá trình chuyên cần, kiến thức nền, kỹ năng thực hành, phương pháp học và hoàn cảnh khách quan, có xác định trọng tâm",
        "Chỉ nhìn vào kết quả của học kỳ đầu tiên và kết luận cố định cho cả khóa học"
      ],
      answer: 2,
      explain: "Nguyên tắc toàn diện yêu cầu xem xét các mặt, các mối liên hệ bên trong và bên ngoài đồng thời phân biệt được vị trí, vai trò trọng tâm của từng mối liên hệ, tránh phiến diện lẫn dàn trải bình quân."
    },
    {
      id: "TH2-038",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Vận dụng quy luật lượng - chất trong học tập đại học, thái độ nào sau đây khắc phục được đồng thời cả bệnh \"tả khuynh\" (nóng vội) và \"hữu khuynh\" (bảo thủ)?",
      options: [
        "Kiên trì tích lũy kiến thức, kỹ năng từng bước (tích lũy về lượng) và chủ động nắm bắt cơ hội chuyển hóa phương pháp học, thi chứng chỉ hoặc nghiên cứu khoa học khi đã đủ điều kiện (thực hiện bước nhảy)",
        "Không ôn luyện hằng ngày, chỉ học dồn vào đêm trước kỳ thi",
        "Ngần ngại không dám đăng ký học phần nâng cao hay thực tập dù đã tích lũy đủ nền tảng",
        "Chuyển đổi ngành học liên tục mỗi tháng khi chưa kịp nắm vững kiến thức cơ sở"
      ],
      answer: 0,
      explain: "Tả khuynh là nóng vội thực hiện bước nhảy khi chưa tích lũy đủ lượng; hữu khuynh là bảo thủ, không dám thực hiện bước nhảy khi lượng đã tích lũy tới điểm nút. Vận dụng đúng là vừa kiên trì tích lũy lượng vừa quyết đoán thực hiện bước nhảy đúng thời điểm."
    },
    {
      id: "TH2-039",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Trong nghiên cứu y sinh hoặc điều tra dịch tễ học, việc phân biệt đâu là nguyên nhân chủ yếu, đâu là nguyên nhân thứ yếu và đâu là điều kiện xúc tác nhằm mục đích gì?",
      options: [
        "Để xử lý đồng loạt mọi yếu tố với chi phí như nhau",
        "Để tác động đúng khâu quyết định làm phát sinh hoặc loại bỏ kết quả mong muốn trong thực tiễn",
        "Để chứng minh nguyên nhân và kết quả không bao giờ đổi chỗ cho nhau",
        "Để phủ nhận sự tồn tại của các hiện tượng ngẫu nhiên"
      ],
      answer: 1,
      explain: "Phân loại nguyên nhân (bên trong/bên ngoài, chủ yếu/thứ yếu, trực tiếp/gián tiếp) và điều kiện giúp nhà khoa học tập trung nguồn lực giải quyết đúng nguyên nhân chủ yếu và tạo điều kiện thuận lợi để điều khiển kết quả."
    },
    {
      id: "TH2-040",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Khi thiết kế một công trình phần mềm hay kỹ thuật theo cặp phạm trù \"nội dung và hình thức\", giải pháp nào hợp lý nhất?",
      options: [
        "Chỉ chăm chút giao diện bắt mắt dù chức năng cốt lõi bên trong bị lỗi nặng",
        "Thay đổi liên tục giao diện mỗi ngày mà không nâng cấp thuật toán bên trong",
        "Giữ nguyên quy trình quản lý lỗi thời dù quy mô người dùng đã tăng gấp trăm lần",
        "Xây dựng kiến trúc chức năng và dữ liệu vững chắc (nội dung), đồng thời chọn giao diện, quy chuẩn tổ chức phù hợp (hình thức) để thúc đẩy hiệu quả sử dụng"
      ],
      answer: 3,
      explain: "Nội dung quyết định hình thức, nhưng hình thức có tính độc lập tương đối và tác động trở lại nội dung: hình thức phù hợp sẽ thúc đẩy nội dung phát triển, còn hình thức lạc hậu sẽ kìm hãm nội dung."
    },
    {
      id: "TH2-041",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Một doanh nghiệp sản xuất nhận thấy mâu thuẫn giữa công nghệ thủ công năng suất thấp với nhu cầu đơn hàng ngày càng tăng. Vận dụng quy luật mâu thuẫn, doanh nghiệp cần làm gì?",
      options: [
        "Phát hiện đúng bản chất mâu thuẫn và từng bước giải quyết bằng cách cải tiến quy trình, đầu tư công nghệ mới để tạo động lực phát triển",
        "Che giấu, né tránh mâu thuẫn để giữ sự yên ổn tạm thời",
        "Cắt giảm toàn bộ khách hàng để quay lại quy mô nhỏ như cũ",
        "Điều hòa mâu thuẫn bằng khẩu hiệu thi đua mà không đổi mới kỹ thuật"
      ],
      answer: 0,
      explain: "Mâu thuẫn khách quan chỉ được giải quyết bằng đấu tranh, cải biến thực chất giữa các mặt đối lập chứ không phải điều hòa hay né tránh; giải quyết đúng mâu thuẫn là động lực để sự vật vươn lên trình độ mới."
    },
    {
      id: "TH2-042",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO5",
      question: "Có ý kiến cực đoan cho rằng: \"Đổi mới căn bản giáo dục hay cải cách văn hóa là phải xóa bỏ sạch trơn toàn bộ truyền thống cũ để làm lại từ đầu\". Quan điểm phản biện nào phù hợp với quy luật phủ định của phủ định?",
      options: [
        "Đồng tình, vì muốn có cái mới bắt buộc phải đập bỏ hoàn toàn mọi giá trị quá khứ",
        "Khẳng định không cần đổi mới bất cứ điều gì vì truyền thống luôn hoàn hảo",
        "Phản bác lối phủ định siêu hình: đổi mới thực chất là phủ định biện chứng, vừa kiên quyết loại bỏ yếu tố lỗi thời, vừa kế thừa có chọn lọc những giá trị tích cực của truyền thống",
        "Cho rằng mọi sự thay đổi chỉ là quay vòng về đúng trạng thái ban đầu"
      ],
      answer: 2,
      explain: "Phép biện chứng duy vật phê phán cả thái độ phủ định sạch trơn (siêu hình) lẫn thái độ bảo thủ kế thừa nguyên xi cái cũ; phủ định biện chứng đòi hỏi kế thừa có chọn lọc, cải biến những hạt nhân hợp lý vào cái mới."
    },
    {
      id: "TH2-043",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO5",
      question: "Một lập luận cho rằng: \"Kinh tế thị trường định hướng xã hội chủ nghĩa kết hợp cơ chế thị trường với vai trò quản lý của Nhà nước là sự ghép nối chiết trung, mâu thuẫn không thể dung hòa\". Bạn phản biện quan điểm này dựa trên phép biện chứng duy vật như thế nào?",
      options: [
        "Thừa nhận đó là hai mặt đối lập hoàn toàn triệt tiêu nhau nên không thể cùng tồn tại",
        "Khẳng định kinh tế thị trường không chịu sự tác động của thể chế nhà nước",
        "Cho rằng nguyên tắc toàn diện cho phép ghép mọi yếu tố bất kỳ lại với nhau không cần chọn lọc",
        "Khẳng định trong phép biện chứng duy vật, thống nhất của các mặt đối lập là điều kiện tồn tại và phát triển; Việt Nam giải quyết biện chứng mối quan hệ giữa quy luật thị trường (tính năng động, hiệu quả) và định hướng XHCN (công bằng, an sinh xã hội) để tạo động lực phát triển bền vững"
      ],
      answer: 3,
      explain: "Sự kết hợp giữa bàn tay thị trường và vai trò điều tiết của Nhà nước pháp quyền XHCN không phải phép cộng chiết trung mà là sự vận dụng thống nhất biện chứng giữa phát triển lực lượng sản xuất (hiệu quả thị trường) và thực hiện tiến bộ, công bằng xã hội ngay trong từng bước phát triển."
    },
    {
      id: "TH2-044",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO5",
      question: "Trước ý kiến hoài nghi rằng: \"Quá trình xây dựng chủ nghĩa xã hội trên thế giới từng trải qua khủng hoảng, thoái trào nên con đường đi lên CNXH là không tất yếu\", bạn vận dụng quy luật phủ định của phủ định để phản biện ra sao?",
      options: [
        "Phát triển lịch sử phải luôn đi theo đường thẳng tắp, nếu có khủng hoảng nghĩa là mục tiêu sai hoàn toàn",
        "Lịch sử chỉ lặp lại nguyên xi chế độ tư bản chủ nghĩa theo vòng tròn khép kín",
        "Phát triển xã hội diễn ra theo đường xoáy ốc phức tạp, có bước quanh co, thụt lùi tạm thời nhưng xu hướng chung tiến lên xã hội công bằng, giải phóng con người vẫn mang tính tất yếu lịch sử",
        "Con người không thể tác động gì vào tiến trình lịch sử"
      ],
      answer: 2,
      explain: "Quy luật phủ định của phủ định khẳng định con đường phát triển của sự vật không thẳng tắp mà quanh co, phức tạp theo đường xoáy ốc; những vấp váp tạm thời không phủ nhận xu hướng tất yếu tiến lên hình thái xã hội cao hơn nếu con người nhận thức và cải tạo đúng quy luật."
    },

    // Mục 2.3: Lý luận nhận thức của chủ nghĩa duy vật biện chứng (16 câu: 7 CLO1, 5 CLO2, 3 CLO3, 1 CLO5)
    {
      id: "TH2-045",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Theo triết học Mác - Lênin, thực tiễn là gì?",
      options: [
        "Mọi hoạt động suy nghĩ thuần túy trong đầu óc con người",
        "Toàn bộ hoạt động vật chất - cảm tính có tính lịch sử - xã hội của con người nhằm cải tạo tự nhiên và xã hội phục vụ nhân loại",
        "Chỉ những thí nghiệm được thực hiện trong phòng thí nghiệm khoa học",
        "Hoạt động bản năng tìm kiếm thức ăn của động vật"
      ],
      answer: 1,
      explain: "Thực tiễn là toàn bộ hoạt động vật chất - cảm tính, có tính lịch sử - xã hội của con người nhằm cải tạo tự nhiên và xã hội phục vụ nhân loại tiến bộ."
    },
    {
      id: "TH2-046",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Ba hình thức cơ bản của hoạt động thực tiễn gồm những hình thức nào?",
      options: [
        "Hoạt động sản xuất vật chất, hoạt động chính trị - xã hội và hoạt động thực nghiệm khoa học",
        "Hoạt động tư duy lý luận, hoạt động giải trí và hoạt động tín ngưỡng",
        "Hoạt động cảm giác, hoạt động tri giác và hoạt động biểu tượng",
        "Hoạt động giao lưu văn hóa, hoạt động du lịch và hoạt động thể thao"
      ],
      answer: 0,
      explain: "Thực tiễn gồm ba hình thức cơ bản: hoạt động sản xuất vật chất (cơ bản và đóng vai trò quyết định nhất), hoạt động chính trị - xã hội và hoạt động thực nghiệm khoa học."
    },
    {
      id: "TH2-047",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Hình thức thực tiễn nào giữ vai trò cơ bản nhất và quyết định các hình thức thực tiễn khác?",
      options: [
        "Hoạt động sản xuất vật chất",
        "Hoạt động chính trị - xã hội",
        "Hoạt động thực nghiệm khoa học",
        "Hoạt động sáng tác nghệ thuật"
      ],
      answer: 0,
      explain: "Hoạt động sản xuất vật chất là hình thức thực tiễn sớm nhất, cơ bản nhất và quan trọng nhất vì nó tạo ra của cải vật chất duy trì sự tồn tại của con người và làm cơ sở cho mọi hoạt động khác."
    },
    {
      id: "TH2-048",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Theo V.I. Lênin, con đường biện chứng của sự nhận thức chân lý diễn ra theo trình tự nào?",
      options: [
        "Từ tư duy trừu tượng đến trực quan sinh động, rồi dừng lại ở tư duy",
        "Từ trực quan sinh động đến tư duy trừu tượng, và từ tư duy trừu tượng đến thực tiễn",
        "Chỉ dừng lại ở cảm giác trực tiếp không cần khái quát",
        "Từ niềm tin tôn giáo đến tưởng tượng cá nhân"
      ],
      answer: 1,
      explain: "V.I. Lênin khái quát con đường biện chứng của nhận thức: \"Từ trực quan sinh động đến tư duy trừu tượng, và từ tư duy trừu tượng đến thực tiễn - đó là con đường biện chứng của sự nhận thức chân lý, của sự nhận thức thực tại khách quan\"."
    },
    {
      id: "TH2-049",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Giai đoạn nhận thức cảm tính (trực quan sinh động) bao gồm ba hình thức kế tiếp nhau nào?",
      options: [
        "Khái niệm, phán đoán, suy lý",
        "Tư duy, tưởng tượng, trực giác",
        "Cảm giác, tri giác, biểu tượng",
        "Quan sát, giả thuyết, chứng minh"
      ],
      answer: 2,
      explain: "Nhận thức cảm tính gồm ba hình thức: cảm giác (phản ánh thuộc tính riêng lẻ), tri giác (tổng hợp nhiều cảm giác tạo hình ảnh trọn vẹn) và biểu tượng (hình ảnh tái hiện trong óc khi sự vật không còn tác động trực tiếp)."
    },
    {
      id: "TH2-050",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Giai đoạn nhận thức lý tính (tư duy trừu tượng) bao gồm ba hình thức cơ bản nào?",
      options: [
        "Cảm giác, tri giác, biểu tượng",
        "Ghi nhớ, liên tưởng, cảm xúc",
        "Phân tích, tổng hợp, tưởng tượng",
        "Khái niệm, phán đoán, suy lý"
      ],
      answer: 3,
      explain: "Nhận thức lý tính phản ánh gián tiếp, trừu tượng và khái quát bản chất, quy luật của sự vật thông qua ba hình thức: khái niệm, phán đoán và suy lý (suy luận)."
    },
    {
      id: "TH2-051",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Theo lý luận nhận thức duy vật biện chứng, \"chân lý\" là gì?",
      options: [
        "Tri thức phù hợp với hiện thực khách quan mà con người phản ánh và được thực tiễn kiểm nghiệm",
        "Ý kiến được đa số người cùng đồng thuận bất kể đúng sai thực tế",
        "Mọi nhận định của các học giả nổi tiếng trong sách vở",
        "Niềm tin chủ quan mang lại cảm giác yên tâm cho cá nhân"
      ],
      answer: 0,
      explain: "Chân lý là tri thức phù hợp với hiện thực khách quan và được thực tiễn kiểm nghiệm; chân lý có tính khách quan, tính tương đối - tuyệt đối và tính cụ thể."
    },
    {
      id: "TH2-052",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Chủ nghĩa duy vật biện chứng giải thích nguồn gốc và bản chất của nhận thức khác với chủ nghĩa duy vật siêu hình trước Mác ở điểm cốt lõi nào?",
      options: [
        "Coi nhận thức là sự phản ánh thụ động như tấm gương soi",
        "Coi nhận thức là sự hồi tưởng lại tri thức có sẵn của linh hồn",
        "Coi nhận thức là quá trình phản ánh tích cực, tự giác và sáng tạo thế giới khách quan vào bộ óc người trên cơ sở thực tiễn",
        "Phủ nhận hoàn toàn vai trò của các giác quan trong nhận thức"
      ],
      answer: 2,
      explain: "Khác với chủ nghĩa duy vật cũ xem nhận thức như sự soi gương thụ động, chủ nghĩa duy vật biện chứng chỉ rõ nhận thức là quá trình biện chứng năng động, sáng tạo, gắn chặt với hoạt động thực tiễn cải tạo thế giới."
    },
    {
      id: "TH2-053",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Vai trò của thực tiễn đối với nhận thức thể hiện ở những phương diện cơ bản nào?",
      options: [
        "Thực tiễn là sản phẩm phụ của tư duy trừu tượng thuần túy",
        "Thực tiễn chỉ là công cụ phụ trợ sau khi lý thuyết đã hoàn tất",
        "Thực tiễn chỉ cần thiết cho khoa học kỹ thuật, không liên quan đến khoa học xã hội",
        "Thực tiễn là cơ sở, động lực, mục đích của nhận thức và là tiêu chuẩn để kiểm tra chân lý"
      ],
      answer: 3,
      explain: "Thực tiễn đóng bốn vai trò quyết định đối với nhận thức: (1) cơ sở của nhận thức; (2) động lực của nhận thức; (3) mục đích của nhận thức; (4) tiêu chuẩn duy nhất kiểm tra chân lý."
    },
    {
      id: "TH2-054",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Trong mối quan hệ biện chứng giữa nhận thức cảm tính và nhận thức lý tính, vì sao không được tuyệt đối hóa một giai đoạn nào?",
      options: [
        "Vì cả hai giai đoạn đều không phản ánh được hiện thực khách quan",
        "Vì nhận thức cảm tính cung cấp chất liệu trực tiếp sinh động, còn nhận thức lý tính giúp nắm bắt bản chất quy luật; tách rời sẽ rơi vào chủ nghĩa duy cảm hoặc chủ nghĩa duy lý",
        "Vì nhận thức lý tính có thể tự sinh ra tri thức đúng mà không cần kinh nghiệm cảm giác",
        "Vì nhận thức cảm tính luôn sai lầm hoàn toàn"
      ],
      answer: 1,
      explain: "Nhận thức cảm tính là cơ sở cung cấp tài liệu trực quan nhưng chưa vạch ra bản chất; nhận thức lý tính khái quát bản chất nhưng nếu xa rời cảm tính và thực tiễn sẽ rơi vào duy lý trừu tượng, giáo điều."
    },
    {
      id: "TH2-055",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Tính tương đối và tính tuyệt đối của chân lý có mối quan hệ với nhau như thế nào?",
      options: [
        "Chân lý tuyệt đối được tạo thành từ tổng số những chân lý tương đối trong quá trình phát triển vô tận của nhận thức",
        "Chân lý tương đối luôn là sai lầm, chỉ có chân lý tuyệt đối mới là đúng",
        "Con người đạt ngay được chân lý tuyệt đối trọn vẹn trong một lần nhận thức",
        "Chân lý chỉ mang tính chủ quan, không có tính khách quan"
      ],
      answer: 0,
      explain: "Chân lý vừa có tính tương đối (phản ánh đúng nhưng chưa đầy đủ, còn bị giới hạn bởi điều kiện lịch sử) vừa có tính tuyệt đối (nội dung phù hợp hoàn toàn với khách quan); tổng hòa sự tiến gần liên tục của chân lý tương đối tạo nên chân lý tuyệt đối."
    },
    {
      id: "TH2-056",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Nguyên tắc \"Chân lý có tính cụ thể\" đòi hỏi điều gì trong tư duy và hành động?",
      options: [
        "Áp dụng một kết luận đúng ở điều kiện này một cách rập khuôn cho mọi không gian, thời gian khác",
        "Tùy tiện thay đổi chuẩn mực đúng sai theo sở thích cá nhân",
        "Phủ nhận mọi quy luật chung chỉ thừa nhận từng sự kiện rời rạc",
        "Mọi tri thức đúng đều gắn với điều kiện, hoàn cảnh lịch sử - cụ thể nhất định; không thể áp dụng máy móc thoát ly bối cảnh"
      ],
      answer: 3,
      explain: "Không có chân lý trừu tượng mà chân lý luôn cụ thể: một luận điểm đúng trong điều kiện lịch sử, không gian, thời gian xác định có thể trở thành sai lầm nếu áp dụng máy móc sang hoàn cảnh đã thay đổi."
    },
    {
      id: "TH2-057",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO3",
      question: "Trong nghiên cứu khoa học tự nhiên hoặc kỹ thuật, quá trình thu thập số liệu quan sát, xây dựng mô hình lý thuyết rồi tiến hành thử nghiệm thực tế thể hiện quy luật nhận thức nào?",
      options: [
        "Chỉ thu thập số liệu cảm tính mà không cần khái quát mô hình lý thuyết",
        "Đi từ suy đoán chủ quan rồi bỏ qua bước kiểm nghiệm thực tế",
        "Đi từ thực tiễn và trực quan sinh động đến tư duy trừu tượng rồi quay trở lại kiểm nghiệm trong thực tiễn",
        "Tách rời hoàn toàn lý thuyết và thực nghiệm"
      ],
      answer: 2,
      explain: "Quy trình quan sát/đo đạc (trực quan sinh động) → khái quát quy luật, giả thuyết (tư duy trừu tượng) → thí nghiệm, ứng dụng sản xuất (thực tiễn) chính là sự vận dụng trực tiếp con đường biện chứng của nhận thức."
    },
    {
      id: "TH2-058",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO3",
      question: "Một chính sách thử nghiệm (sandbox) được triển khai thí điểm ở phạm vi nhỏ trước khi nhân rộng toàn quốc thể hiện việc vận dụng nguyên tắc nào của lý luận nhận thức?",
      options: [
        "Chủ nghĩa duy lý thuần túy không cần kiểm chứng thực tế",
        "Dùng thực tiễn làm tiêu chuẩn kiểm tra tính đúng đắn của chủ trương, tri thức lý luận",
        "Bỏ qua giai đoạn tư duy trừu tượng trong quản lý nhà nước",
        "Thuyết bất khả tri về quản trị xã hội"
      ],
      answer: 1,
      explain: "Triển khai thí điểm để đánh giá hiệu quả thực tế, điều chỉnh chính sách trước khi ban hành đại trà là cách vận dụng nguyên tắc lấy thực tiễn làm tiêu chuẩn kiểm tra chân lý và tôn trọng tính cụ thể của chân lý."
    },
    {
      id: "TH2-059",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO3",
      question: "Trong học tập và công tác, thói quen chỉ làm theo kinh nghiệm vụn vặt, ngại học lý luận hệ thống hoặc ngược lại chỉ đọc sách mà xa rời thực tế sẽ dẫn tới sai lầm nào?",
      options: [
        "Đạt tới chân lý tuyệt đối nhanh hơn",
        "Rơi vào bệnh kinh nghiệm chủ nghĩa (khi xem nhẹ lý luận) hoặc bệnh giáo điều (khi xa rời thực tiễn)",
        "Phát huy đồng thời cả hai giai đoạn cảm tính và lý tính",
        "Tăng cường sự thống nhất giữa lý luận và thực tiễn"
      ],
      answer: 1,
      explain: "Tuyệt đối hóa kinh nghiệm thực tiễn trực tiếp mà coi thường lý luận dẫn tới bệnh kinh nghiệm; tuyệt đối hóa lý luận sách vở tách rời thực tiễn cụ thể dẫn tới bệnh giáo điều."
    },
    {
      id: "TH2-060",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO5",
      question: "Có quan điểm cho rằng: \"Tính đúng đắn của một đường lối kinh tế không phụ thuộc vào thực tiễn đời sống nhân dân mà chỉ cần phù hợp với các công thức kinh tế học phương Tây\". Phản biện nào sau đây bảo vệ đúng quan điểm triết học Mác - Lênin?",
      options: [
        "Đồng tình, vì các mô hình lý thuyết nước ngoài luôn là chân lý phổ quát áp dụng cho mọi quốc gia",
        "Khẳng định chân lý phụ thuộc hoàn toàn vào số phiếu bình chọn trên mạng xã hội",
        "Cho rằng mọi lý thuyết kinh tế đều vô ích, chỉ cần làm theo cảm tính",
        "Phản bác: thực tiễn là tiêu chuẩn khách quan tối cao của chân lý và chân lý có tính cụ thể; đường lối kinh tế thị trường định hướng XHCN ở Việt Nam được kiểm chứng bằng tăng trưởng kinh tế, ổn định xã hội và nâng cao đời sống nhân dân Việt Nam"
      ],
      answer: 3,
      explain: "Theo lý luận nhận thức duy vật biện chứng, thực tiễn là tiêu chuẩn kiểm tra chân lý và mọi chân lý đều có tính cụ thể. Thành tựu gần 40 năm Đổi mới ở Việt Nam là bằng chứng thực tiễn khẳng định tính đúng đắn của mô hình kinh tế thị trường định hướng XHCN."
    },

    // ==================== CHƯƠNG 3 (60 câu: 24 CLO1, 18 CLO2, 12 CLO3, 6 CLO5) ====================
    // Mục 3.1: Học thuyết hình thái kinh tế - xã hội (16 câu: 6 CLO1, 5 CLO2, 3 CLO3, 2 CLO5)
    {
      id: "TH3-001",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Theo chủ nghĩa duy vật lịch sử, yếu tố nào giữ vai trò là cơ sở của sự tồn tại và phát triển của xã hội loài người?",
      options: [
        "Điều kiện khí hậu và địa lý tự nhiên",
        "Sự thay đổi các tư tưởng tôn giáo",
        "Hoạt động sản xuất vật chất",
        "Hoạt động sáng tác văn học nghệ thuật"
      ],
      answer: 2,
      explain: "Sản xuất vật chất là quá trình con người sử dụng công cụ lao động tác động vào tự nhiên để tạo ra của cải vật chất thỏa mãn nhu cầu tồn tại và phát triển, đóng vai trò nền tảng quyết định sự tồn tại và phát triển xã hội."
    },
    {
      id: "TH3-002",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Kết cấu của lực lượng sản xuất bao gồm hai yếu tố cơ bản nào?",
      options: [
        "Người lao động và tư liệu sản xuất",
        "Cơ sở hạ tầng và kiến trúc thượng tầng",
        "Quan hệ sở hữu và quan hệ phân phối",
        "Công cụ lao động và nhà nước pháp quyền"
      ],
      answer: 0,
      explain: "Lực lượng sản xuất là sự kết hợp giữa người lao động (với tri thức, kinh nghiệm, kỹ năng) và tư liệu sản xuất (gồm đối tượng lao động và tư liệu lao động, trong đó công cụ lao động là yếu tố động nhất)."
    },
    {
      id: "TH3-003",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Trong kết cấu của lực lượng sản xuất, yếu tố nào giữ vai trò hàng đầu, quyết định nhất?",
      options: [
        "Đối tượng lao động sẵn có trong tự nhiên",
        "Nhà xưởng và kho bãi",
        "Người lao động",
        "Phương tiện giao thông vận tải"
      ],
      answer: 2,
      explain: "Trong lực lượng sản xuất, người lao động là nhân tố hàng đầu giữ vai trò quyết định vì chính con người sáng tạo, cải tiến và sử dụng công cụ lao động; còn công cụ lao động là yếu tố động nhất, cách mạng nhất."
    },
    {
      id: "TH3-004",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Quan hệ sản xuất bao gồm ba mặt quan hệ nào trong quá trình sản xuất?",
      options: [
        "Quan hệ giữa con người với tự nhiên, giữa khoa học với công nghệ, giữa nhà nước với nhân dân",
        "Quan hệ gia đình, quan hệ dòng tộc và quan hệ dân tộc",
        "Quan hệ chính trị, quan hệ pháp luật và quan hệ đạo đức",
        "Quan hệ sở hữu đối với tư liệu sản xuất, quan hệ trong tổ chức quản lý và trao đổi hoạt động, quan hệ về phân phối sản phẩm lao động"
      ],
      answer: 3,
      explain: "Quan hệ sản xuất là tổng hợp các quan hệ kinh tế - vật chất giữa người với người trong quá trình sản xuất, gồm 3 mặt: sở hữu đối với tư liệu sản xuất (giữ vai trò quyết định), tổ chức quản lý sản xuất và phân phối sản phẩm."
    },
    {
      id: "TH3-005",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Trong triết học Mác - Lênin, khái niệm \"cơ sở hạ tầng\" dùng để chỉ điều gì?",
      options: [
        "Toàn bộ những quan hệ sản xuất của một xã hội hợp thành cơ cấu kinh tế của xã hội đó",
        "Hệ thống cầu đường, điện lưới, trường học và bệnh viện",
        "Lực lượng sản xuất và trình độ công nghệ hiện đại",
        "Hệ thống các cơ quan nhà nước và pháp luật"
      ],
      answer: 0,
      explain: "Cơ sở hạ tầng là toàn bộ những quan hệ sản xuất của một xã hội trong sự vận động hiện thực của chúng hợp thành cơ cấu kinh tế của xã hội đó (gồm quan hệ sản xuất thống trị, tàn dư và mầm mống)."
    },
    {
      id: "TH3-006",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Một hình thái kinh tế - xã hội được cấu thành từ ba yếu tố cơ bản nào?",
      options: [
        "Địa lý tự nhiên, dân số và ngôn ngữ",
        "Lực lượng sản xuất, quan hệ sản xuất (cơ sở hạ tầng) và kiến trúc thượng tầng",
        "Giai cấp, dân tộc và nhân loại",
        "Gia đình, nhà trường và truyền thông"
      ],
      answer: 1,
      explain: "Hình thái kinh tế - xã hội dùng để chỉ xã hội ở từng nấc thang lịch sử nhất định với ba yếu tố cơ bản: lực lượng sản xuất (nền tảng vật chất - kỹ thuật), quan hệ sản xuất (cơ sở hạ tầng) và kiến trúc thượng tầng."
    },
    {
      id: "TH3-007",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Nội dung cốt lõi của quy luật quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất là gì?",
      options: [
        "Quan hệ sản xuất quyết định hoàn toàn trình độ công cụ lao động",
        "Lực lượng sản xuất và quan hệ sản xuất biến đổi độc lập không liên quan nhau",
        "Lực lượng sản xuất quyết định sự hình thành, biến đổi của quan hệ sản xuất; quan hệ sản xuất tác động trở lại thúc đẩy hoặc kìm hãm lực lượng sản xuất",
        "Chỉ cần thay đổi quan hệ sở hữu trên giấy tờ là lực lượng sản xuất tự động hiện đại hóa"
      ],
      answer: 2,
      explain: "Lực lượng sản xuất là nội dung vật chất thường xuyên biến đổi, quyết định quan hệ sản xuất (hình thức xã hội). Khi quan hệ sản xuất phù hợp sẽ thúc đẩy lực lượng sản xuất phát triển; khi lỗi thời, nó trở thành xiềng xích kìm hãm và tất yếu đòi hỏi được thay thế."
    },
    {
      id: "TH3-008",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Trong mối quan hệ biện chứng giữa cơ sở hạ tầng và kiến trúc thượng tầng, yếu tố nào của kiến trúc thượng tầng có quyền lực tác động mạnh mẽ và trực tiếp nhất tới cơ sở hạ tầng?",
      options: [
        "Nhà nước",
        "Nghệ thuật và văn học dân gian",
        "Các nghi lễ tôn giáo truyền thống",
        "Phong tục tập quán địa phương"
      ],
      answer: 0,
      explain: "Cơ sở hạ tầng quyết định kiến trúc thượng tầng; ngược lại, kiến trúc thượng tầng tác động trở lại cơ sở hạ tầng, trong đó nhà nước với bộ máy quyền lực công cộng và pháp luật giữ vai trò tác động trực tiếp, mạnh mẽ nhất."
    },
    {
      id: "TH3-009",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Vì sao C. Mác khẳng định \"sự phát triển của các hình thái kinh tế - xã hội là một quá trình lịch sử - tự nhiên\"?",
      options: [
        "Vì xã hội loài người phát triển thuần túy theo quy luật sinh học như thực vật",
        "Vì sự thay thế nhau của các hình thái kinh tế - xã hội tuân theo các quy luật khách quan của xã hội (nhất là quy luật LLSX - QHSX và CSHT - KTTT), không phụ thuộc ý muốn chủ quan",
        "Vì mọi quốc gia đều bắt buộc phải đi qua tuần tự từng hình thái không thể bỏ qua",
        "Vì lịch sử do một lực lượng siêu nhiên định đoạt sẵn"
      ],
      answer: 1,
      explain: "Quá trình lịch sử - tự nhiên nghĩa là sự vận động của xã hội bị chi phối bởi các quy luật khách quan (quy luật QHSX phù hợp trình độ LLSX, quy luật CSHT - KTTT), tuy diễn ra thông qua hoạt động có ý thức của con người và cho phép một số dân tộc rút ngắn, bỏ qua một hoặc vài hình thái trong điều kiện thời đại."
    },
    {
      id: "TH3-010",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Vì sao ngày nay khoa học đã trở thành \"lực lượng sản xuất trực tiếp\"?",
      options: [
        "Vì các nhà khoa học không cần sử dụng tư liệu sản xuất nào",
        "Vì khoa học thuộc về kiến trúc thượng tầng nên không liên quan đến kinh tế",
        "Vì khoa học đã thay thế hoàn toàn vai trò của người lao động",
        "Vì tri thức khoa học được kết tinh trực tiếp vào công cụ lao động, quy trình công nghệ và năng lực của người lao động, trực tiếp tạo ra giá trị và năng suất vượt trội"
      ],
      answer: 3,
      explain: "Trong điều kiện cách mạng khoa học - công nghệ hiện đại, mọi phát minh khoa học nhanh chóng chuyển hóa thành công nghệ, máy móc tự động và tri thức kỹ năng của người lao động, trực tiếp quyết định năng suất sản xuất."
    },
    {
      id: "TH3-011",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Khi quan hệ sản xuất trở nên lạc hậu hơn hoặc \"vượt trước\" giả tạo so với trình độ phát triển của lực lượng sản xuất thì hệ quả tất yếu là gì?",
      options: [
        "Đều tự động thúc đẩy năng suất lao động tăng vọt",
        "Đều kìm hãm sự phát triển của lực lượng sản xuất",
        "Không gây ảnh hưởng gì đến quá trình sản xuất vật chất",
        "Làm triệt tiêu nhu cầu tiêu dùng của xã hội"
      ],
      answer: 1,
      explain: "Sự phù hợp đòi hỏi QHSX tương thích với trình độ LLSX hiện có; cả hai thái cực — QHSX lỗi thời kìm hãm hay QHSX được áp đặt vượt trước quá xa trình độ LLSX — đều gây bất cập, làm suy giảm động lực phát triển."
    },
    {
      id: "TH3-012",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO3",
      question: "Thực tiễn Việt Nam trước Đổi mới (1986) gặp khó khăn kinh tế vì áp đặt mô hình sở hữu công hữu thuần nhất, bao cấp khi trình độ lực lượng sản xuất còn thấp kém và không đồng đều. Đổi mới kinh tế nhiều thành phần từ năm 1986 là sự vận dụng trực tiếp quy luật nào?",
      options: [
        "Quy luật phủ định sạch trơn mọi thành phần kinh tế",
        "Quy luật tuần hoàn khép kín của tự nhiên",
        "Quy luật đồng nhất kiến trúc thượng tầng với dân số",
        "Quy luật quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất"
      ],
      answer: 3,
      explain: "Phát triển nền kinh tế nhiều thành phần, đa dạng hóa hình thức sở hữu và phân phối theo lao động, hiệu quả kinh tế chính là nhằm tạo ra các quan hệ sản xuất phù hợp với trình độ lực lượng sản xuất nhiều tầng nấc của nước ta."
    },
    {
      id: "TH3-013",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO3",
      question: "Trong chiến lược phát triển của một quốc gia hoặc doanh nghiệp công nghệ, việc chú trọng song song đầu tư máy móc hiện đại và đào tạo nâng cao trình độ kỹ năng cho đội ngũ nhân sự là vận dụng triết lý nào?",
      options: [
        "Phát triển đồng bộ cả hai mặt vật chất kỹ thuật và nhân tố con người trong lực lượng sản xuất",
        "Chỉ coi trọng vốn tài chính mà xem nhẹ người lao động",
        "Tách rời kiến trúc thượng tầng khỏi cơ sở hạ tầng",
        "Giảm vai trò của tri thức khoa học trong sản xuất"
      ],
      answer: 0,
      explain: "Lực lượng sản xuất gồm người lao động và tư liệu sản xuất. Công nghệ dù hiện đại đến đâu cũng cần người lao động có tri thức, kỹ năng làm chủ thì mới tạo ra năng suất và chất lượng cao."
    },
    {
      id: "TH3-014",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO3",
      question: "Việc Nhà nước hoàn thiện hệ thống pháp luật kinh tế, cải cách thủ tục hành chính và phòng chống tham nhũng để tạo môi trường thông thoáng cho sản xuất kinh doanh thể hiện mối quan hệ nào?",
      options: [
        "Ý thức xã hội luôn lạc hậu tuyệt đối so với tồn tại xã hội",
        "Cơ sở hạ tầng tự động thay đổi mà không cần thể chế pháp luật",
        "Sự tác động tích cực trở lại của kiến trúc thượng tầng (nhà nước, pháp luật) đối với cơ sở hạ tầng và lực lượng sản xuất",
        "Phương thức sản xuất không chịu tác động của chính trị"
      ],
      answer: 2,
      explain: "Khi kiến trúc thượng tầng (thể chế nhà nước, pháp luật) tiến bộ, minh bạch và phù hợp với yêu cầu của cơ sở hạ tầng, nó sẽ thúc đẩy mạnh mẽ sự phát triển kinh tế - xã hội."
    },
    {
      id: "TH3-015",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO5",
      question: "Trước luận điểm xuyên tạc: \"Việt Nam chọn con đường đi lên chủ nghĩa xã hội bỏ qua chế độ tư bản chủ nghĩa là trái với quy luật lịch sử - tự nhiên của C. Mác\", bạn phản biện và bảo vệ quan điểm của Đảng ta như thế nào?",
      options: [
        "Thừa nhận Việt Nam buộc phải phát triển đầy đủ giai đoạn chủ nghĩa tư bản thống trị rồi mới được nghĩ đến chủ nghĩa xã hội",
        "Phủ nhận hoàn toàn tính khách quan của các quy luật kinh tế - xã hội",
        "Cho rằng Việt Nam bỏ qua toàn bộ mọi thành tựu kinh tế, kỹ thuật của thế giới tư bản",
        "Khẳng định quy luật lịch sử - tự nhiên không buộc mọi dân tộc đi tuần tự giống hệt nhau; trong điều kiện thời đại mới, việc Việt Nam \"bỏ qua chế độ TBCN\" là bỏ qua việc xác lập vị trí thống trị của QHSX và KTTT TBCN, nhưng vẫn tiếp thu, kế thừa những thành tựu khoa học - công nghệ, quản lý và kinh tế thị trường mà nhân loại đạt được dưới CNTB để phát triển nhanh LLSX"
      ],
      answer: 3,
      explain: "Đại hội IX và các kỳ Đại hội Đảng xác định rõ: bỏ qua chế độ TBCN là bỏ qua việc xác lập vị trí thống trị của quan hệ sản xuất và kiến trúc thượng tầng tư bản chủ nghĩa, đồng thời kế thừa những thành tựu mà nhân loại đạt được dưới chế độ TBCN (đặc biệt là khoa học, công nghệ và kinh nghiệm quản lý) để phát triển nhanh lực lượng sản xuất, xây dựng nền kinh tế hiện đại."
    },
    {
      id: "TH3-016",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO5",
      question: "Để bảo vệ quan điểm phát triển nền kinh tế thị trường định hướng xã hội chủ nghĩa nhiều thành phần của Đảng và Nhà nước Việt Nam trước ý kiến cho rằng \"chấp nhận kinh tế tư nhân là đi chệch định hướng XHCN\", luận điểm nào chuẩn xác nhất?",
      options: [
        "Chỉ kinh tế nhà nước mới được phép tồn tại trong suốt thời kỳ quá độ",
        "Kinh tế tư nhân sẽ tự động thay thế vai trò định hướng của Nhà nước pháp quyền XHCN",
        "Trong thời kỳ quá độ có trình độ LLSX chưa đồng đều, việc phát huy mọi thành phần kinh tế (trong đó kinh tế nhà nước giữ vai trò chủ đạo, kinh tế tư nhân là một động lực quan trọng) là tuân thủ quy luật QHSX phù hợp với trình độ LLSX nhằm giải phóng sức sản xuất và nâng cao đời sống nhân dân",
        "Phát triển kinh tế không cần gắn với tiến bộ và công bằng xã hội"
      ],
      answer: 2,
      explain: "Theo quy luật QHSX phù hợp với trình độ LLSX, nền kinh tế thị trường định hướng XHCN ở Việt Nam có nhiều hình thức sở hữu, nhiều thành phần kinh tế bình đẳng trước pháp luật nhằm giải phóng mọi tiềm năng phát triển lực lượng sản xuất dưới sự quản lý của Nhà nước pháp quyền XHCN."
    },

    // Mục 3.2: Giai cấp và dân tộc (10 câu: 4 CLO1, 3 CLO2, 2 CLO3, 1 CLO5)
    {
      id: "TH3-017",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO1",
      question: "Trong tác phẩm \"Sáng kiến vĩ đại\", đặc trưng cơ bản nhất quyết định sự khác biệt giữa các giai cấp trong định nghĩa của V.I. Lênin là gì?",
      options: [
        "Sự khác nhau về trình độ học vấn và nghề nghiệp",
        "Địa vị khác nhau của các tập đoàn người trong một hệ thống sản xuất xã hội nhất định, đặc biệt là quan hệ sở hữu đối với tư liệu sản xuất",
        "Sự khác nhau về mức thu nhập thuần túy bằng tiền",
        "Sự khác nhau về độ tuổi và khu vực cư trú"
      ],
      answer: 1,
      explain: "V.I. Lênin định nghĩa giai cấp dựa trên 4 dấu hiệu kinh tế - xã hội, trong đó quan hệ đối với tư liệu sản xuất (quyền sở hữu TLSX) là dấu hiệu cơ bản và giữ vai trò quyết định địa vị của mỗi giai cấp."
    },
    {
      id: "TH3-018",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO1",
      question: "Nguyên nhân sâu xa (kinh tế) và nguyên nhân trực tiếp dẫn đến sự ra đời của giai cấp trong lịch sử là gì?",
      options: [
        "Sự phát triển của lực lượng sản xuất tạo ra của cải dư thừa (sâu xa) và sự xuất hiện chế độ tư hữu về tư liệu sản xuất (trực tiếp)",
        "Sự khác biệt bẩm sinh về thể lực và trí tuệ giữa các cá nhân",
        "Sự ra đời của chữ viết và tôn giáo",
        "Chiến tranh giữa các bộ lạc nguyên thủy là nguyên nhân duy nhất"
      ],
      answer: 0,
      explain: "Nguyên nhân sâu xa của sự phân hóa giai cấp là sự phát triển của lực lượng sản xuất làm xuất hiện sản phẩm dư thừa tương đối; nguyên nhân trực tiếp là sự xuất hiện chế độ tư hữu về tư liệu sản xuất."
    },
    {
      id: "TH3-019",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO1",
      question: "Bốn hình thức cộng đồng người đã tồn tại trong lịch sử nhân loại theo trình tự từ thấp đến cao là gì?",
      options: [
        "Gia đình, làng xã, giai cấp, quốc gia",
        "Thị tộc, bộ lạc, bộ tộc, dân tộc",
        "Bộ tộc, thị tộc, bộ lạc, dân tộc",
        "Công xã, phường hội, tỉnh thành, liên bang"
      ],
      answer: 1,
      explain: "Cùng với sự phát triển của sản xuất và giao lưu xã hội, các hình thức cộng đồng người phát triển tuần tự từ thị tộc → bộ lạc → bộ tộc → dân tộc."
    },
    {
      id: "TH3-020",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO1",
      question: "Theo giáo trình, dân tộc (nation) được đặc trưng bởi những yếu tố cơ bản nào?",
      options: [
        "Chỉ bao gồm một giai cấp thống trị duy nhất",
        "Chỉ cần sống trên cùng một châu lục và nói cùng một thứ tiếng",
        "Là tập hợp những người có cùng một tôn giáo duy nhất",
        "Cộng đồng người có chung lãnh thổ, chung phương thức sinh hoạt kinh tế, chung ngôn ngữ, chung nền văn hóa và tâm lý, và có chung một nhà nước"
      ],
      answer: 3,
      explain: "Dân tộc là cộng đồng người ổn định hợp thành nhân dân một nước, có 5 đặc trưng cơ bản: chung một vùng lãnh thổ ổn định, chung phương thức sinh hoạt kinh tế, chung ngôn ngữ giao tiếp, chung nền văn hóa - tâm lý và chung một nhà nước."
    },
    {
      id: "TH3-021",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO2",
      question: "Trong xã hội có đối kháng giai cấp, đấu tranh giai cấp giữ vai trò gì đối với sự phát triển lịch sử?",
      options: [
        "Là một trong những động lực trực tiếp và quan trọng của sự phát triển xã hội có đối kháng giai cấp",
        "Chỉ là hiện tượng gây hỗn loạn hoàn toàn, không tạo ra tiến bộ xã hội",
        "Thay thế hoàn toàn vai trò của sản xuất vật chất",
        "Chỉ diễn ra trong lĩnh vực nghệ thuật và văn học"
      ],
      answer: 0,
      explain: "Đấu tranh giai cấp là động lực trực tiếp, quan trọng thúc đẩy sự phát triển của xã hội có giai cấp vì đỉnh cao của nó là cách mạng xã hội lật đổ quan hệ sản xuất lỗi thời, mở đường cho lực lượng sản xuất phát triển."
    },
    {
      id: "TH3-022",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO2",
      question: "Đặc thù nổi bật trong quá trình hình thành dân tộc Việt Nam so với nhiều nước phương Tây là gì?",
      options: [
        "Hình thành muộn sau khi chủ nghĩa tư bản đã phát triển rực rỡ",
        "Hình thành hoàn toàn từ sự sáp nhập các thành bang thương mại biển",
        "Hình thành rất sớm, gắn liền với nhu cầu trị thủy phát triển nông nghiệp và đấu tranh chống giặc ngoại xâm giữ nước",
        "Không có sự gắn kết giữa các cộng đồng dân cư đa dân tộc"
      ],
      answer: 2,
      explain: "Ở phương Tây, dân tộc hình thành gắn với sự ra đời của chủ nghĩa tư bản; ở Việt Nam và một số nước phương Đông, dân tộc hình thành rất sớm trong lịch sử gắn với yêu cầu trị thủy làm thủy lợi và đấu tranh chống ngoại xâm bảo vệ độc lập."
    },
    {
      id: "TH3-023",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO2",
      question: "Phân tích mối quan hệ biện chứng giữa giai cấp, dân tộc và nhân loại theo chủ nghĩa duy vật lịch sử, nhận định nào đúng?",
      options: [
        "Lợi ích giai cấp, lợi ích dân tộc và lợi ích nhân loại luôn đối lập tuyệt đối không thể thống nhất",
        "Khi giai cấp công nhân giành chính quyền thì khái niệm dân tộc lập tức biến mất",
        "Lợi ích nhân loại trừu tượng đứng tách rời hoàn toàn khỏi vấn đề giai cấp và dân tộc",
        "Giai cấp công nhân có lợi ích căn bản thống nhất với lợi ích dân tộc và xu hướng tiến bộ của nhân loại"
      ],
      answer: 3,
      explain: "Trong thời đại ngày nay, sự nghiệp giải phóng giai cấp công nhân gắn chặt với giải phóng dân tộc và giải phóng toàn thể nhân loại khỏi áp bức, bất công."
    },
    {
      id: "TH3-024",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO3",
      question: "Trong thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam hiện nay, nội dung chủ yếu của đấu tranh giai cấp được thực hiện thông qua nhiệm vụ nào?",
      options: [
        "Phát động nội chiến vũ trang liên miên trong xã hội",
        "Thực hiện thắng lợi sự nghiệp công nghiệp hóa, hiện đại hóa, phát triển kinh tế, bảo vệ vững chắc Tổ quốc, đấu tranh chống tham nhũng, tiêu cực và các thế lực thù địch",
        "Xóa bỏ ngay lập tức mọi hình thức kinh tế ngoài nhà nước",
        "Đóng cửa hoàn toàn giao lưu văn hóa với thế giới"
      ],
      answer: 1,
      explain: "Trong điều kiện giai cấp công nhân và nhân dân lao động đã nắm chính quyền, đấu tranh giai cấp diễn ra với nội dung và hình thức mới: xây dựng thành công CNXH, thực hiện công bằng xã hội, phòng chống tham nhũng, tiêu cực và làm thất bại âm mưu chống phá."
    },
    {
      id: "TH3-025",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO3",
      question: "Vận dụng quan điểm về liên minh giai cấp và đại đoàn kết dân tộc của chủ nghĩa Mác - Lênin, chính sách xã hội nào ở Việt Nam thể hiện rõ tinh thần đó?",
      options: [
        "Xây dựng khối liên minh công nhân - nông dân - trí thức làm nền tảng cho đại đoàn kết toàn dân tộc, bình đẳng và tương trợ giữa các dân tộc anh em",
        "Chỉ chăm lo quyền lợi cho cư dân đô thị, bỏ qua vùng đồng bào dân tộc thiểu số",
        "Phân biệt đối xử theo thành phần xuất thân trong tiếp cận giáo dục",
        "Tách rời giới trí thức khỏi sự nghiệp phát triển đất nước"
      ],
      answer: 0,
      explain: "Đại đoàn kết toàn dân tộc trên nền tảng liên minh giai cấp công nhân với giai cấp nông dân và đội ngũ trí thức dưới sự lãnh đạo của Đảng là đường lối chiến lược nhất quán của cách mạng Việt Nam."
    },
    {
      id: "TH3-026",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO5",
      question: "Có quan điểm cho rằng: \"Trong kỷ nguyên toàn cầu hóa và kinh tế thị trường hiện nay, xã hội không còn phân hóa giai cấp hay mâu thuẫn lợi ích nên khái niệm đấu tranh giai cấp không còn ý nghĩa\". Bạn phản biện luận điểm này như thế nào?",
      options: [
        "Đồng tình, vì thu nhập bình quân đầu người tăng lên thì tự nhiên xóa bỏ mọi sự khác biệt về sở hữu tư liệu sản xuất",
        "Khẳng định đấu tranh giai cấp chỉ có ý nghĩa khi xóa bỏ toàn bộ giao thương quốc tế",
        "Phản bác: chừng nào còn sự khác biệt về sở hữu tư liệu sản xuất và bất bình đẳng lợi ích kinh tế - xã hội, chừng đó còn cơ cấu giai cấp và đấu tranh giải quyết mâu thuẫn lợi ích; ở Việt Nam hiện nay là đấu tranh bảo vệ thành quả cách mạng, công bằng xã hội và phòng chống tham nhũng, suy thoái",
        "Cho rằng toàn cầu hóa chỉ làm gia tăng mâu thuẫn tôn giáo chứ không liên quan đến kinh tế"
      ],
      answer: 2,
      explain: "Thực tiễn toàn cầu hóa cho thấy khoảng cách giàu nghèo và xung đột lợi ích giữa các tầng lớp, nhóm sở hữu tư bản với người lao động vẫn hiện hữu. Tại Việt Nam, Nhà nước pháp quyền XHCN sử dụng các công cụ điều tiết kinh tế, an sinh xã hội và phòng chống tham nhũng để bảo vệ lợi ích chính đáng của nhân dân lao động."
    },

    // Mục 3.3: Nhà nước và cách mạng xã hội (11 câu: 5 CLO1, 3 CLO2, 2 CLO3, 1 CLO5)
    {
      id: "TH3-027",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Theo quan điểm của chủ nghĩa Mác - Lênin, nguồn gốc trực tiếp dẫn đến sự ra đời của nhà nước là gì?",
      options: [
        "Sự xuất hiện chế độ tư hữu và sự phân chia xã hội thành các giai cấp có mâu thuẫn đối kháng không thể điều hòa được",
        "Một bản khế ước xã hội tự nguyện giữa mọi người ngay từ thời nguyên thủy",
        "Ý muốn ban phát quyền lực của thượng đế cho các vị vua",
        "Nhu cầu tổ chức các lễ hội văn hóa cộng đồng"
      ],
      answer: 0,
      explain: "Nhà nước không tồn tại vĩnh viễn mà ra đời khi xã hội phát triển đến giai đoạn có chế độ tư hữu và xuất hiện mâu thuẫn giai cấp đối kháng không thể điều hòa được."
    },
    {
      id: "TH3-028",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Ba đặc trưng cơ bản giúp phân biệt nhà nước với tổ chức thị tộc trước đây là gì?",
      options: [
        "Quản lý theo huyết thống; mọi thành viên tự nguyện vũ trang bình đẳng; không có thu thuế",
        "Quản lý dân cư theo lãnh thổ; có hệ thống cơ quan quyền lực chuyên nghiệp mang tính cưỡng chế; có hệ thống thuế khóa để nuôi bộ máy",
        "Chỉ tồn tại ở đô thị; không có biên giới địa lý; chỉ giải quyết tranh chấp dân sự",
        "Lãnh đạo bằng uy tín tinh thần; không có quân đội hay nhà tù; không có pháp luật thành văn"
      ],
      answer: 1,
      explain: "Theo Ph. Ăngghen, nhà nước có ba đặc trưng cơ bản: phân chia và quản lý dân cư theo đơn vị hành chính - lãnh thổ; thiết lập quyền lực công cộng đặc biệt (quân đội, cảnh sát, tòa án, nhà tù); và đặt ra chế độ thuế khóa."
    },
    {
      id: "TH3-029",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Hai chức năng cơ bản xét theo tính chất quyền lực của nhà nước là gì?",
      options: [
        "Chức năng lập pháp và chức năng báo chí",
        "Chức năng sản xuất nông nghiệp và chức năng du lịch",
        "Chức năng thống trị chính trị của giai cấp và chức năng xã hội",
        "Chức năng tôn giáo và chức năng văn học"
      ],
      answer: 2,
      explain: "Bất kỳ nhà nước nào cũng có chức năng thống trị chính trị (bảo vệ lợi ích giai cấp cầm quyền) và chức năng xã hội (quản lý các công việc chung của xã hội như an ninh, hạ tầng, y tế, giáo dục), cùng chức năng đối nội và đối ngoại."
    },
    {
      id: "TH3-030",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Vấn đề cơ bản của mọi cuộc cách mạng xã hội là gì?",
      options: [
        "Thay đổi trang phục và tập quán sinh hoạt",
        "Mở rộng quan hệ ngoại giao đơn thuần",
        "Đổi mới phương pháp giảng dạy văn học",
        "Vấn đề chính quyền nhà nước"
      ],
      answer: 3,
      explain: "V.I. Lênin khẳng định: vấn đề chính quyền nhà nước là vấn đề cơ bản của mọi cuộc cách mạng xã hội — chuyển chính quyền từ tay giai cấp lỗi thời sang tay giai cấp cách mạng."
    },
    {
      id: "TH3-031",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Các kiểu nhà nước trong lịch sử tương ứng với sự phát triển của các hình thái kinh tế - xã hội có giai cấp bao gồm:",
      options: [
        "Nhà nước nông nghiệp, nhà nước công nghiệp và nhà nước dịch vụ",
        "Nhà nước quân chủ, nhà nước cộng hòa và nhà nước liên bang",
        "Nhà nước chủ nô, nhà nước phong kiến, nhà nước tư sản và nhà nước vô sản (xã hội chủ nghĩa)",
        "Nhà nước thị tộc, nhà nước bộ lạc và nhà nước bộ tộc"
      ],
      answer: 2,
      explain: "Kiểu nhà nước chỉ bản chất giai cấp của nhà nước gắn với hình thái KT-XH nhất định: chủ nô, phong kiến, tư sản và vô sản (XHCN). Còn quân chủ, cộng hòa... là hình thức chính thể của nhà nước."
    },
    {
      id: "TH3-032",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO2",
      question: "Điểm khác biệt căn bản giữa \"cách mạng xã hội\" với \"cải cách xã hội\" và \"đảo chính\" là gì?",
      options: [
        "Cách mạng xã hội là sự thay đổi căn bản về chất toàn bộ chế độ xã hội từ hình thái KT-XH lỗi thời lên hình thái tiến bộ hơn, do quần chúng thực hiện; còn cải cách chỉ biến đổi bộ phận trong khuôn khổ chế độ cũ và đảo chính chỉ là tranh giành quyền lực giữa các nhóm bên trên",
        "Cách mạng xã hội luôn chỉ là những thay đổi nhỏ lẻ về thuế khóa, còn cải cách làm thay đổi toàn bộ chế độ",
        "Đảo chính luôn đại diện cho lợi ích của đông đảo quần chúng nhân dân lao động",
        "Cả ba khái niệm đều đồng nhất hoàn toàn về tính chất và quy mô"
      ],
      answer: 0,
      explain: "Cách mạng xã hội làm thay đổi căn bản từ gốc chế độ kinh tế - chính trị cũ sang chế độ mới tiến bộ hơn với sự tham gia của đông đảo quần chúng; khác với cải cách cục bộ hay đảo chính cung đình."
    },
    {
      id: "TH3-033",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO2",
      question: "Vì sao V.I. Lênin gọi nhà nước vô sản (nhà nước xã hội chủ nghĩa) là \"nhà nước nửa nhà nước\" hoặc nhà nước không còn nguyên nghĩa?",
      options: [
        "Vì nhà nước xã hội chủ nghĩa không có pháp luật và cơ quan quản lý",
        "Vì nhà nước này không thực hiện chức năng bảo vệ Tổ quốc",
        "Vì nhà nước này chỉ hoạt động bán thời gian",
        "Vì nó là bộ máy phục vụ lợi ích của đại đa số nhân dân lao động, thực hiện chức năng xã hội ngày càng mở rộng và tạo tiền đề để nhà nước tự tiêu vong khi hết giai cấp"
      ],
      answer: 3,
      explain: "Các nhà nước bóc lột trước đây là bộ máy của thiểu số thống trị đa số; nhà nước XHCN là nhà nước của nhân dân, do nhân dân, vì nhân dân, thực hiện quyền lực thuộc về đa số và từng bước hướng tới tự quản xã hội cộng sản."
    },
    {
      id: "TH3-034",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO2",
      question: "Nguyên nhân sâu xa làm nảy sinh mọi cuộc cách mạng xã hội trong lịch sử là gì?",
      options: [
        "Sự bất hòa cá nhân giữa các thành viên hoàng gia",
        "Mâu thuẫn gay gắt giữa lực lượng sản xuất mới đang phát triển với quan hệ sản xuất đã lỗi thời kìm hãm nó",
        "Sự xuất hiện của thiên tai và dịch bệnh",
        "Ý muốn truyền bá tư tưởng mới của một nhóm nhỏ học giả"
      ],
      answer: 1,
      explain: "Mâu thuẫn kinh tế cơ bản giữa lực lượng sản xuất tiến bộ và quan hệ sản xuất lạc hậu (biểu hiện về mặt xã hội là mâu thuẫn giữa giai cấp cách mạng và giai cấp thống trị lỗi thời) là nguyên nhân sâu xa của cách mạng xã hội."
    },
    {
      id: "TH3-035",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO3",
      question: "Việc Việt Nam xây dựng Nhà nước pháp quyền xã hội chủ nghĩa của nhân dân, do nhân dân, vì nhân dân và đẩy mạnh chuyển đổi số hành chính công nhằm phục vụ người dân, doanh nghiệp thể hiện chức năng nào?",
      options: [
        "Kết hợp hài hòa chức năng bảo vệ chế độ, giữ vững ổn định chính trị với mở rộng và nâng cao hiệu quả chức năng quản lý, phục vụ phát triển xã hội",
        "Thu hẹp hoàn toàn vai trò quản lý kinh tế và an sinh của nhà nước",
        "Chuyển quyền lập pháp sang các tập đoàn tư nhân",
        "Xóa bỏ tính thượng tôn pháp luật trong điều hành xã hội"
      ],
      answer: 0,
      explain: "Nhà nước pháp quyền XHCN Việt Nam vừa giữ vững định hướng chính trị, bảo vệ Tổ quốc và pháp chế XHCN, vừa nâng cao năng lực quản trị hiện đại, minh bạch phục vụ nhân dân và doanh nghiệp phát triển."
    },
    {
      id: "TH3-036",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO3",
      question: "Là một sinh viên đại học, trách nhiệm công dân thiết thực nhất góp phần xây dựng Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam hiện nay là gì?",
      options: [
        "Lan truyền thông tin chưa kiểm chứng gây rối loạn trật tự công cộng",
        "Thờ ơ với các quy định pháp luật vì cho rằng đó chỉ là việc của cơ quan công quyền",
        "Chỉ tuân thủ pháp luật khi có lực lượng chức năng kiểm tra trực tiếp",
        "Sống và học tập, làm việc theo Hiến pháp và pháp luật; tích cực giám sát, phản biện xây dựng chính sách đúng đắn và phòng chống tiêu cực"
      ],
      answer: 3,
      explain: "Xây dựng Nhà nước pháp quyền XHCN đòi hỏi ý thức thượng tôn Hiến pháp và pháp luật của mọi công dân, kết hợp thực hành dân chủ có kỷ cương và trách nhiệm xã hội."
    },
    {
      id: "TH3-037",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO5",
      question: "Trước quan điểm cho rằng \"Thể chế đa nguyên chính trị, đa đảng đối lập mới thúc đẩy được kinh tế thị trường, còn Nhà nước do một Đảng lãnh đạo ở Việt Nam sẽ kìm hãm phát triển\", bạn phản biện và bảo vệ lập trường nào?",
      options: [
        "Thừa nhận mọi quốc gia trên thế giới đều phải sao chép nguyên mẫu mô hình đa đảng phương Tây",
        "Khẳng định thể chế chính trị không có bất kỳ mối liên hệ nào với phát triển kinh tế",
        "Phản bác: mỗi quốc gia có điều kiện lịch sử và con đường phát triển riêng; thực tiễn Việt Nam cho thấy sự lãnh đạo của Đảng Cộng sản và Nhà nước pháp quyền XHCN của nhân dân đã giữ vững ổn định chính trị - xã hội — điều kiện tiên quyết để thu hút đầu tư, phát triển kinh tế thị trường định hướng XHCN và bảo đảm an sinh cho nhân dân",
        "Cho rằng chỉ cần duy trì ổn định mà không cần cải cách hành chính hay lắng nghe phản biện của nhân dân"
      ],
      answer: 2,
      explain: "Theo nguyên tắc lịch sử - cụ thể và quan hệ CSHT - KTTT, tính ưu việt của thể chế được kiểm nghiệm bằng hiệu quả thực tiễn. Sự ổn định chính trị - xã hội dưới sự lãnh đạo của Đảng và Nhà nước pháp quyền XHCN là nền tảng giúp Việt Nam duy trì tăng trưởng cao, giảm nghèo bền vững và hội nhập quốc tế sâu rộng."
    },

    // Mục 3.4: Ý thức xã hội (12 câu: 5 CLO1, 4 CLO2, 2 CLO3, 1 CLO5)
    {
      id: "TH3-038",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Ba yếu tố cơ bản hợp thành \"tồn tại xã hội\" là gì?",
      options: [
        "Ý thức chính trị, ý thức pháp quyền và ý thức đạo đức",
        "Phương thức sản xuất vật chất, điều kiện tự nhiên - hoàn cảnh địa lý và dân số - mật độ dân số",
        "Tâm lý xã hội, hệ tư tưởng và khoa học tự nhiên",
        "Ngôn ngữ, văn học nghệ thuật và tín ngưỡng dân gian"
      ],
      answer: 1,
      explain: "Tồn tại xã hội là toàn bộ sinh hoạt vật chất và những điều kiện sinh hoạt vật chất của xã hội, gồm ba yếu tố cơ bản: phương thức sản xuất vật chất (quyết định nhất), điều kiện tự nhiên - địa lý và dân số - mật độ dân số."
    },
    {
      id: "TH3-039",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Trong các yếu tố cấu thành tồn tại xã hội, yếu tố nào giữ vai trò quyết định nhất?",
      options: [
        "Phương thức sản xuất vật chất",
        "Điều kiện khí hậu tự nhiên",
        "Quy mô dân số và cơ cấu độ tuổi",
        "Vị trí địa lý giáp biển hay lục địa"
      ],
      answer: 0,
      explain: "Trong ba yếu tố của tồn tại xã hội, phương thức sản xuất vật chất là yếu tố cơ bản và giữ vai trò quyết định nhất đối với đời sống tinh thần và sự biến đổi của ý thức xã hội."
    },
    {
      id: "TH3-040",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Theo trình độ phản ánh, kết cấu của ý thức xã hội được chia thành hai bộ phận nào?",
      options: [
        "Ý thức cá nhân và ý thức tập thể",
        "Tâm lý xã hội và hệ tư tưởng",
        "Ý thức tự nhiên và ý thức nhân tạo",
        "Ý thức cổ đại và ý thức hiện đại"
      ],
      answer: 1,
      explain: "Xét theo trình độ phản ánh tồn tại xã hội, ý thức xã hội gồm tâm lý xã hội (phản ánh trực tiếp, tự phát tình cảm, thói quen, tập quán) và hệ tư tưởng (trình độ lý luận khái quát, có hệ thống học thuyết)."
    },
    {
      id: "TH3-041",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Trong các hình thái ý thức xã hội sau, hình thái nào phản ánh trực tiếp nhất các quan hệ kinh tế và tập trung lợi ích cơ bản của các giai cấp?",
      options: [
        "Ý thức tôn giáo",
        "Ý thức thẩm mỹ",
        "Ý thức chính trị",
        "Ý thức đạo đức gia đình"
      ],
      answer: 2,
      explain: "Trong bảy hình thái ý thức xã hội (chính trị, pháp quyền, đạo đức, lý luận khoa học, thẩm mỹ, tôn giáo, triết học), ý thức chính trị phản ánh trực tiếp và tập trung nhất lợi ích kinh tế cơ bản của các giai cấp."
    },
    {
      id: "TH3-042",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Tính độc lập tương đối của ý thức xã hội đối với tồn tại xã hội được thể hiện qua mấy biểu hiện cơ bản theo giáo trình?",
      options: [
        "Hai biểu hiện: lạc hậu và bất biến",
        "Một biểu hiện duy nhất là quyết định ngược lại hoàn toàn TTXH",
        "Ba biểu hiện: chủ quan, ngẫu nhiên và tự phát",
        "Năm biểu hiện: thường lạc hậu hơn TTXH; có thể vượt trước TTXH; có tính kế thừa; sự tác động qua lại giữa các hình thái YTXH; và YTXH tác động trở lại TTXH"
      ],
      answer: 3,
      explain: "Giáo trình nêu 5 biểu hiện của tính độc lập tương đối của ý thức xã hội: (1) thường lạc hậu hơn TTXH; (2) có thể vượt trước TTXH; (3) có tính kế thừa; (4) các hình thái YTXH tác động qua lại nhau; (5) YTXH tác động trở lại TTXH."
    },
    {
      id: "TH3-043",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO2",
      question: "Trong mối quan hệ biện chứng giữa tồn tại xã hội và ý thức xã hội, luận điểm nào của chủ nghĩa duy vật lịch sử giải thích nguồn gốc của các biến đổi tư tưởng?",
      options: [
        "Ý thức xã hội tự sinh ra từ tư duy thuần túy rồi quyết định tồn tại xã hội",
        "Tồn tại xã hội nào thì ý thức xã hội ấy; khi tồn tại xã hội (nhất là phương thức sản xuất) thay đổi thì sớm muộn ý thức xã hội cũng biến đổi theo",
        "Ý thức xã hội vĩnh viễn bất biến qua mọi thời đại kinh tế",
        "Mọi tư tưởng tiến bộ đều nảy sinh hoàn toàn ngẫu nhiên không liên quan đến đời sống vật chất"
      ],
      answer: 1,
      explain: "Tồn tại xã hội quyết định nội dung, tính chất, đặc điểm và xu hướng biến đổi của ý thức xã hội; không thể giải thích lịch sử tư tưởng chỉ từ bản thân tư tưởng mà phải tìm nguồn gốc ở điều kiện sinh hoạt vật chất của xã hội."
    },
    {
      id: "TH3-044",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO2",
      question: "Vì sao ý thức xã hội thường có xu hướng lạc hậu hơn so với tồn tại xã hội?",
      options: [
        "Vì pháp luật cấm mọi sự thay đổi về văn hóa và đạo đức",
        "Vì con người không có khả năng nhận thức sự thay đổi của kinh tế",
        "Vì ý thức xã hội luôn tách rời hoàn toàn khỏi đời sống vật chất",
        "Vì tồn tại xã hội biến đổi nhanh hơn khả năng phản ánh của ý thức; do sức mạnh của thói quen, truyền thống, tâm lý bảo thủ và vì các lực lượng lỗi thời cố giữ tư tưởng cũ để bảo vệ lợi ích của mình"
      ],
      answer: 3,
      explain: "Có 3 nguyên nhân chính khiến YTXH thường lạc hậu hơn TTXH: (1) TTXH biến đổi nhanh, YTXH phản ánh không kịp; (2) sức ì của thói quen, tập quán, truyền thống lâu đời; (3) YTXH gắn với lợi ích của nhóm, giai cấp bảo thủ tìm cách duy trì tư tưởng cũ."
    },
    {
      id: "TH3-045",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO2",
      question: "Khi nào tư tưởng, lý luận khoa học có khả năng \"vượt trước\" tồn tại xã hội và đóng vai trò kim chỉ nam đúng đắn?",
      options: [
        "Khi tư tưởng khoa học phản ánh đúng các mối liên hệ logic, tất yếu, bản chất và xu hướng phát triển khách quan của tồn tại xã hội",
        "Khi đó là những ảo tưởng không tưởng bất chấp quy luật thực tế",
        "Khi được tuyên truyền lặp đi lặp lại trên báo chí dù sai thực tế",
        "Khi thoát ly hoàn toàn khỏi nhu cầu phát triển của sản xuất vật chất"
      ],
      answer: 0,
      explain: "Ý thức xã hội (đặc biệt là các tư tưởng khoa học, triết học tiến bộ) chỉ vượt trước tồn tại xã hội một cách khoa học khi nó phản ánh trúng bản chất, quy luật vận động khách quan của hiện thực, từ đó dự báo và dẫn đường cho thực tiễn."
    },
    {
      id: "TH3-046",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO2",
      question: "Tính kế thừa trong sự phát triển của ý thức xã hội giúp giải thích hiện tượng thực tế nào?",
      options: [
        "Vì sao hệ tư tưởng của giai cấp bị trị hoàn toàn giống hệ tư tưởng của giai cấp thống trị",
        "Vì sao văn hóa của một thời đại luôn xuất hiện từ con số không",
        "Vì sao một nước có nền kinh tế phát triển chậm hơn vẫn có thể đạt trình độ rực rỡ ở một số lĩnh vực văn hóa, tư tưởng hoặc kế thừa học thuyết tiên tiến của nhân loại",
        "Vì sao kinh tế càng phát triển thì văn hóa dân tộc tự động biến mất"
      ],
      answer: 2,
      explain: "Vì các thế hệ sau luôn kế thừa di sản tư tưởng, văn hóa của các thế hệ trước và giao lưu với bên ngoài nên trình độ phát triển của các hình thái YTXH không phải lúc nào cũng song hành cơ học với trình độ phát triển kinh tế."
    },
    {
      id: "TH3-047",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO3",
      question: "Thực tế một số hủ tục lạc hậu (như trọng nam khinh nữ, mê tín dị đoan) vẫn còn tồn tại dù kinh tế - kỹ thuật đã phát triển hiện đại. Để khắc phục triệt để tình trạng này theo tinh thần duy vật lịch sử, cần giải pháp nào?",
      options: [
        "Chỉ dùng biện pháp tuyên truyền đạo đức thuần túy mà không cần nâng cao đời sống kinh tế",
        "Kết hợp đồng bộ phát triển kinh tế, nâng cao đời sống vật chất (thay đổi tồn tại xã hội) với giáo dục, pháp luật và xây dựng nếp sống văn hóa mới (cải biến ý thức xã hội)",
        "Chờ đợi kinh tế tăng trưởng thì mọi hủ tục tự động biến mất ngay lập tức",
        "Phủ nhận toàn bộ phong tục văn hóa truyền thống của dân tộc"
      ],
      answer: 1,
      explain: "Do ý thức xã hội chịu sự quyết định của tồn tại xã hội nhưng lại có tính lạc hậu tương đối bền bỉ, việc xóa bỏ hủ tục đòi hỏi vừa cải biến điều kiện kinh tế - xã hội vừa kiên trì giáo dục, nâng cao dân trí và hoàn thiện thể chế văn hóa, pháp luật."
    },
    {
      id: "TH3-048",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO3",
      question: "Chủ trương \"Xây dựng nền văn hóa Việt Nam tiên tiến, đậm đà bản sắc dân tộc\" trong thời kỳ hội nhập quốc tế là sự vận dụng trực tiếp nguyên lý nào của ý thức xã hội?",
      options: [
        "Đóng cửa văn hóa để giữ nguyên vẹn mọi tập quán cổ xưa",
        "Tuyệt đối hóa vai trò của tồn tại xã hội, coi văn hóa chỉ là sản phẩm phụ",
        "Tính kế thừa biện chứng và vai trò động lực nội sinh của ý thức xã hội (văn hóa, đạo đức, khoa học) tác động tích cực trở lại tồn tại xã hội",
        "Sao chép toàn bộ lối sống ngoại lai thay cho bản sắc dân tộc"
      ],
      answer: 2,
      explain: "Văn hóa là nền tảng tinh thần của xã hội, vừa là mục tiêu vừa là động lực phát triển. Giữ gìn bản sắc dân tộc gắn với tiếp thu tinh hoa văn hóa nhân loại là vận dụng sáng tạo tính kế thừa và sự tác động trở lại của ý thức xã hội."
    },
    {
      id: "TH3-049",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO5",
      question: "Có quan điểm cho rằng: \"Việt Nam cần ưu tiên tuyệt đối tăng trưởng GDP bằng mọi giá, còn đạo đức kinh doanh, văn hóa xã hội và bảo vệ môi trường chỉ là vấn đề thứ yếu sẽ tự cải thiện sau khi giàu có\". Bạn phản biện như thế nào theo quan điểm triết học Mác - Lênin và đường lối của Đảng?",
      options: [
        "Phản bác: tuy tồn tại xã hội quyết định ý thức xã hội, nhưng ý thức xã hội (đạo đức, pháp quyền, văn hóa, khoa học) tác động trở lại rất mạnh mẽ tới sự phát triển kinh tế; phát triển kinh tế thị trường định hướng XHCN phải gắn tăng trưởng kinh tế với tiến bộ, công bằng xã hội, văn hóa và bảo vệ môi trường bền vững",
        "Đồng tình, vì tồn tại xã hội quyết định ý thức xã hội nên không cần quan tâm đến văn hóa, đạo đức khi kinh tế đang phát triển",
        "Cho rằng văn hóa và đạo đức hoàn toàn quyết định tăng trưởng GDP nên không cần phát triển công nghiệp",
        "Khẳng định đạo đức kinh doanh không chịu ảnh hưởng của thể chế pháp luật"
      ],
      answer: 0,
      explain: "Tăng trưởng kinh tế thiếu nền tảng văn hóa, đạo đức kinh doanh, pháp quyền và bảo vệ môi trường sẽ dẫn tới khủng hoảng xã hội và suy thoái bền vững. Định hướng XHCN ở Việt Nam kiên quyết không hy sinh tiến bộ, công bằng xã hội và môi trường để chạy theo tăng trưởng đơn thuần."
    },

    // Mục 3.5: Triết học về con người (11 câu: 4 CLO1, 3 CLO2, 3 CLO3, 1 CLO5)
    {
      id: "TH3-050",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Theo triết học Mác - Lênin, con người là sự thống nhất biện chứng giữa hai phương diện nào?",
      options: [
        "Tư duy toán học và cảm xúc nghệ thuật",
        "Thể xác vật lý và linh hồn bất tử tách rời thế giới",
        "Bản năng sinh tồn thuần túy và định mệnh siêu nhiên",
        "Thực thể tự nhiên (sinh học) và thực thể xã hội"
      ],
      answer: 3,
      explain: "Con người là một thực thể sinh vật - xã hội: vừa là sản phẩm của giới tự nhiên mang các đặc điểm sinh học, vừa là thực thể xã hội hình thành và phát triển thông qua lao động, ngôn ngữ và các quan hệ xã hội."
    },
    {
      id: "TH3-051",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Trong \"Luận cương về Phoiơbắc\", C. Mác đã đưa ra luận đề nổi tiếng nào về bản chất con người?",
      options: [
        "Bản chất con người là cái trừu tượng cố hữu của từng cá nhân riêng biệt",
        "Trong tính hiện thực của nó, bản chất con người là tổng hòa những quan hệ xã hội",
        "Bản chất con người hoàn toàn do cấu trúc gen di truyền quy định bất biến",
        "Bản chất con người vốn thiện hay ác hoàn toàn do bẩm sinh"
      ],
      answer: 1,
      explain: "C. Mác viết: \"Bản chất con người không phải là một cái trừu tượng cố hữu của cá nhân riêng biệt. Trong tính hiện thực của nó, bản chất con người là tổng hòa những quan hệ xã hội\"."
    },
    {
      id: "TH3-052",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Theo C. Mác, nguyên nhân gốc rễ dẫn đến hiện tượng \"tha hóa con người\" (tiêu biểu là lao động bị tha hóa) trong xã hội tư bản là gì?",
      options: [
        "Bản tính lười biếng tự nhiên của người lao động",
        "Sự phát triển của chữ viết và sách báo",
        "Chế độ tư hữu về tư liệu sản xuất",
        "Sự gia tăng dân số ở các vùng nông thôn"
      ],
      answer: 2,
      explain: "Lao động bị tha hóa khi sản phẩm do người lao động tạo ra trở thành lực lượng xa lạ thống trị lại chính họ; nguyên nhân sâu xa của tình trạng này bắt nguồn từ chế độ tư hữu về tư liệu sản xuất."
    },
    {
      id: "TH3-053",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Theo quan điểm duy vật lịch sử, lực lượng nào giữ vai trò là chủ thể chân chính, quyết định sáng tạo ra lịch sử?",
      options: [
        "Các cá nhân vĩ nhân, lãnh tụ tách rời khỏi nhân dân",
        "Một nhóm nhỏ quý tộc nắm giữ đặc quyền",
        "Các lực lượng siêu nhiên thần bí",
        "Quần chúng nhân dân"
      ],
      answer: 3,
      explain: "Quần chúng nhân dân là chủ thể sáng tạo chân chính ra lịch sử, thể hiện ở ba phương diện: là lực lượng sản xuất cơ bản, là lực lượng trực tiếp quyết định mọi cuộc cách mạng xã hội và là người sáng tạo các giá trị văn hóa tinh thần."
    },
    {
      id: "TH3-054",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO2",
      question: "Mệnh đề \"Con người vừa là sản phẩm của lịch sử, vừa là chủ thể của lịch sử\" hàm chứa ý nghĩa biện chứng nào?",
      options: [
        "Con người sinh ra trong những điều kiện lịch sử - xã hội có sẵn quy định sự hình thành của mình, đồng thời bằng hoạt động thực tiễn sáng tạo lại chính lịch sử và bản thân mình",
        "Con người hoàn toàn bị quy định thụ động bởi hoàn cảnh, không thể thay đổi lịch sử",
        "Mỗi cá nhân có thể tùy tiện sáng tạo ra lịch sử bất chấp quy luật khách quan",
        "Lịch sử tự vận động hoàn toàn không cần đến hoạt động của con người"
      ],
      answer: 0,
      explain: "Con người làm ra lịch sử của chính mình nhưng không phải làm theo ý muốn tùy tiện mà trên cơ sở những điều kiện lịch sử khách quan vốn có từ thế hệ trước để lại."
    },
    {
      id: "TH3-055",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO2",
      question: "Phân tích mối quan hệ biện chứng giữa quần chúng nhân dân và lãnh tụ (vĩ nhân) trong tiến trình lịch sử, nhận định nào đúng?",
      options: [
        "Lãnh tụ quyết định hoàn toàn tiến trình lịch sử, quần chúng chỉ là đám đông thụ động",
        "Quần chúng nhân dân đóng vai trò quyết định lịch sử, còn lãnh tụ xuất sắc có vai trò định hướng, tổ chức, tập hợp và thúc đẩy phong trào của quần chúng khi nắm bắt đúng quy luật khách quan",
        "Lãnh tụ không có vai trò gì đối với tốc độ phát triển của phong trào cách mạng",
        "Giữa quần chúng và lãnh tụ không có sự liên hệ hay tác động qua lại nào"
      ],
      answer: 1,
      explain: "Chủ nghĩa Mác - Lênin khẳng định vai trò quyết định của quần chúng nhân dân đồng thời đánh giá đúng vai trò to lớn của lãnh tụ trong việc nhận thức quy luật, đề ra đường lối và tổ chức hành động thống nhất, chống cả tệ sùng bái cá nhân lẫn coi nhẹ vai trò lãnh đạo."
    },
    {
      id: "TH3-056",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO2",
      question: "Vì sao triết học Mác - Lênin khẳng định bản chất con người không phải là bất biến mà mang tính lịch sử - cụ thể?",
      options: [
        "Vì các quan hệ xã hội mà con người tham gia luôn vận động, biến đổi theo từng giai đoạn lịch sử nên bản chất con người cũng biến đổi theo",
        "Vì con người hoàn toàn không có tính ổn định tâm sinh lý nào",
        "Vì mỗi người sinh ra đều hoàn toàn cô lập với gia đình và cộng đồng",
        "Vì bản chất con người chỉ tồn tại trong thời kỳ cổ đại"
      ],
      answer: 0,
      explain: "Vì bản chất con người là tổng hòa các quan hệ xã hội mà các quan hệ xã hội luôn biến đổi qua các hình thái KT-XH, nên khi cải tạo các quan hệ xã hội cũng là quá trình phát triển và hoàn thiện con người."
    },
    {
      id: "TH3-057",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO3",
      question: "Trong giải quyết mối quan hệ giữa lợi ích cá nhân và lợi ích xã hội (tập thể) hiện nay, cách ứng xử nào phù hợp với triết học Mác - Lênin?",
      options: [
        "Hy sinh hoàn toàn lợi ích chính đáng của cá nhân hoặc đặt lợi ích cá nhân lên trên lợi ích cộng đồng bằng mọi giá",
        "Tách rời hoàn toàn cá nhân khỏi mọi trách nhiệm công dân",
        "Kết hợp hài hòa giữa lợi ích cá nhân chính đáng với lợi ích tập thể và xã hội, coi lợi ích cá nhân là động lực trực tiếp và lợi ích xã hội là bảo đảm bền vững",
        "Cào bằng thu nhập bất kể mức độ cống hiến của từng cá nhân"
      ],
      answer: 2,
      explain: "Xã hội và cá nhân thống nhất biện chứng: tôn trọng và bảo vệ lợi ích chính đáng của cá nhân tạo động lực sáng tạo, đồng thời hài hòa với lợi ích chung để xã hội phát triển công bằng, bền vững."
    },
    {
      id: "TH3-058",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO3",
      question: "Đảng Cộng sản Việt Nam xác định chiến lược phát triển con người là \"vừa là mục tiêu, vừa là động lực của sự nghiệp cách mạng\". Chính sách nào sau đây thể hiện trực tiếp nhất quan điểm này?",
      options: [
        "Xem nhẹ đời sống văn hóa, tinh thần của người lao động",
        "Hạn chế đầu tư cho giáo dục phổ thông để giảm chi ngân sách dài hạn",
        "Chỉ tuyển dụng nhân lực giá rẻ mà không đào tạo nâng cao trình độ",
        "Coi giáo dục - đào tạo và khoa học - công nghệ là quốc sách hàng đầu, chăm lo an sinh xã hội, y tế và phát huy quyền làm chủ của nhân dân"
      ],
      answer: 3,
      explain: "Phát triển toàn diện con người Việt Nam về trí tuệ, đạo đức, thể chất, năng lực sáng tạo và đời sống ấm no hạnh phúc chính là mục tiêu cao nhất của CNXH, đồng thời tạo ra nguồn nhân lực chất lượng cao làm động lực phát triển đất nước."
    },
    {
      id: "TH3-059",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO3",
      question: "Từ luận điểm \"bản chất con người là tổng hòa các quan hệ xã hội\", sinh viên cần rèn luyện bản thân theo định hướng nào để phát triển toàn diện?",
      options: [
        "Chủ động tham gia các môi trường học tập, nghiên cứu, lao động, hoạt động xã hội lành mạnh để bồi đắp tri thức, kỹ năng và nhân cách",
        "Thu mình tách biệt khỏi gia đình, bạn bè và tập thể để tự phát triển",
        "Chỉ chú trọng phát triển thể lực, bỏ qua tri thức và đạo đức nghề nghiệp",
        "Phó mặc sự trưởng thành của bản thân cho hoàn cảnh mà không tự rèn luyện"
      ],
      answer: 0,
      explain: "Môi trường và các quan hệ xã hội lành mạnh góp phần hình thành nhân cách con người; đồng thời với tư cách chủ thể, mỗi sinh viên cần tích cực học tập, lao động và cống hiến để hoàn thiện bản thân."
    },
    {
      id: "TH3-060",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO5",
      question: "Có ý kiến cho rằng: \"Phát triển kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam thực chất làm gia tăng tình trạng bóc lột và tha hóa con người, mâu thuẫn với mục tiêu giải phóng con người của triết học Mác - Lênin\". Luận điểm phản biện nào sau đây là chuẩn xác nhất?",
      options: [
        "Thừa nhận mọi cơ chế thị trường đều tất yếu hủy hoại con người nên phải quay lại cơ chế bao cấp hiện vật",
        "Cho rằng vấn đề bảo vệ quyền lợi người lao động không liên quan đến chính sách của Nhà nước",
        "Phản bác: khác với chủ nghĩa tư bản lấy lợi nhuận tối đa làm mục tiêu tối thượng, kinh tế thị trường định hướng XHCN ở Việt Nam lấy con người làm trung tâm, thực hiện tiến bộ và công bằng xã hội ngay trong từng bước phát triển thông qua pháp luật lao động, phúc lợi xã hội, xóa đói giảm nghèo và phát huy quyền làm chủ của nhân dân",
        "Khẳng định giải phóng con người chỉ là khẩu hiệu trừu tượng không gắn với phát triển kinh tế"
      ],
      answer: 2,
      explain: "Giải phóng con người đòi hỏi trước hết phải giải phóng sức sản xuất, xóa bỏ đói nghèo, lạc hậu và xây dựng xã hội công bằng, văn minh. Kinh tế thị trường định hướng XHCN kết hợp hiệu quả kinh tế với điều tiết phân phối, an sinh xã hội và bảo vệ quyền con người chính là con đường hiện thực hóa mục tiêu vì con người của chủ nghĩa Mác - Lênin."
    }
  ];

  global.TRIET_DATA = {
    CLOS: CLOS,
    CHAPTERS: CHAPTERS,
    EXAM_MATRIX: EXAM_MATRIX,
    QUESTIONS: QUESTIONS
  };
})(window);
