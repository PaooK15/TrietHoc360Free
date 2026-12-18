// Ngân hàng 750 câu hỏi ôn tập Triết học Mác - Lênin (15x Ma trận GE4091)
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
        "Khoa học về các quy luật tự nhiên",
        "Chiêm ngưỡng để dẫn tới lẽ phải",
        "Yêu mến sự thông thái"
      ],
      answer: 3,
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
        "Chiêm ngưỡng, tri thức dựa trên lý trí dẫn dắt con người đến với lẽ phải",
        "Hệ thống các câu chuyện thần thoại giải thích tự nhiên",
        "Thuật hùng biện trong sinh hoạt nghị trường cổ đại"
      ],
      answer: 1,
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
        "Giữa ý thức và vật chất thì cái nào có trước, cái nào có sau, cái nào quyết định cái nào?",
        "Xã hội loài người phát triển qua những hình thái kinh tế nào?",
        "Thế giới tồn tại ở trạng thái đứng im hay vận động?",
        "Con người có khả năng nhận thức được thế giới hay không?"
      ],
      answer: 0,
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
        "Duy vật chủ quan, duy vật khách quan, duy vật biện chứng",
        "Duy vật chất phác, duy vật siêu hình, duy vật biện chứng"
      ],
      answer: 3,
      explain: "Chủ nghĩa duy vật đã phát triển qua ba hình thức cơ bản: chủ nghĩa duy vật chất phác (thời cổ đại), chủ nghĩa duy vật siêu hình (thế kỷ XV - XVIII) và chủ nghĩa duy vật biện chứng (do C. Mác và Ph. Ăngghen sáng lập)."
    },
    {
      id: "TH1-007",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Lịch sử phép biện chứng đã trải qua ba hình thức cơ bản nào?",
      options: [
        "Phép biện chứng chất phác, phép biện chứng máy móc, phép biện chứng thực nghiệm",
        "Phép biện chứng cổ đại, phép biện chứng kinh viện, phép biện chứng siêu hình",
        "Phép biện chứng tự phát, phép biện chứng duy tâm, phép biện chứng duy vật",
        "Phép biện chứng chủ quan, phép biện chứng nhị nguyên, phép biện chứng duy vật"
      ],
      answer: 2,
      explain: "Ba hình thức của phép biện chứng trong lịch sử gồm: phép biện chứng tự phát (thời cổ đại), phép biện chứng duy tâm (đỉnh cao ở triết học cổ điển Đức) và phép biện chứng duy vật (do C. Mác, Ph. Ăngghen xây dựng và V.I. Lênin phát triển)."
    },
    {
      id: "TH1-008",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Ở Trung Quốc cổ đại, chữ \"Triết\" (哲) trong tiếng Hán cổ mang hàm nghĩa gốc nào sau đây?",
      options: [
        "Sự chiêm ngưỡng thần linh để cầu mong bình an trong đời sống tinh thần",
        "Sự truy tìm bản chất của đối tượng nhận thức và biểu hiện cao của trí tuệ",
        "Nghệ thuật tranh biện nhằm chiến thắng đối thủ tại các hội nghị công dân",
        "Hệ thống các nghi lễ truyền thống dùng để duy trì trật tự trong gia tộc"
      ],
      answer: 1,
      explain: "Theo Giáo trình Triết học Mác - Lênin (2021), ở Trung Quốc cổ đại, chữ \"Triết\" hàm nghĩa là \"trí\", tức là sự truy tìm bản chất của đối tượng nhận thức, biểu thị trí tuệ và sự hiểu biết sâu sắc về thiên - địa - nhân."
    },
    {
      id: "TH1-009",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Theo định nghĩa của chủ nghĩa Mác - Lênin, triết học là khoa học nghiên cứu đối tượng nào sau đây?",
      options: [
        "Những quy luật vận động, phát triển chung nhất của tự nhiên, xã hội và tư duy",
        "Các hiện tượng tâm linh siêu nhiên nằm ngoài thế giới vật chất khách quan",
        "Các quy luật kỹ thuật chuyên biệt phục vụ trực tiếp cho sản xuất công nghiệp",
        "Lịch sử hình thành các tôn giáo lớn và hệ thống tín ngưỡng dân gian cổ đại"
      ],
      answer: 0,
      explain: "Giáo trình Triết học Mác - Lênin (2021) xác định: triết học là hệ thống quan điểm lý luận chung nhất về thế giới và vị trí con người trong thế giới đó, là khoa học về những quy luật vận động, phát triển chung nhất của tự nhiên, xã hội và tư duy."
    },
    {
      id: "TH1-010",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Hình thức tri thức nào được xem là đặc trưng trong việc phản ánh thế giới của triết học?",
      options: [
        "Hệ thống biểu tượng thần thoại và truyền thuyết dân gian mang tính cảm tính",
        "Hệ thống khái niệm, phạm trù trừu tượng và các quy luật mang tính khái quát cao",
        "Các giáo điều đức tin tuyệt đối được tiếp nhận qua mặc khải tôn giáo",
        "Những kinh nghiệm thực hành rời rạc được đúc kết từ lao động thủ công"
      ],
      answer: 1,
      explain: "Khác với huyền thoại hay tôn giáo, triết học sử dụng các công cụ lý tính là hệ thống khái niệm, phạm trù, quy luật trừu tượng để khái quát và giải thích thế giới."
    },
    {
      id: "TH1-011",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Trước khi triết học ra đời vào khoảng thế kỷ VIII - VI TCN, hoạt động nhận thức của con người chịu sự chi phối chủ yếu của yếu tố nào?",
      options: [
        "Hệ thống các bộ môn khoa học thực nghiệm hiện đại",
        "Học thuyết kinh tế chính trị về phân phối hàng hóa",
        "Thế giới quan thần thoại và tín ngưỡng nguyên thủy",
        "Phương pháp tư duy biện chứng duy vật hoàn chỉnh"
      ],
      answer: 2,
      explain: "Trước khi triết học xuất hiện, tư duy của con người chủ yếu chịu sự chi phối của thế giới quan thần thoại và tôn giáo nguyên thủy, phản ánh thế giới bằng hình tượng nhân cách hóa."
    },
    {
      id: "TH1-012",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Sự ra đời của triết học trong lịch sử gắn liền với sự hình thành và phát triển của hình thái chế độ xã hội nào?",
      options: [
        "Chế độ phong kiến phân quyền gắn với nền kinh tế tiểu nông",
        "Chế độ công xã thị tộc mẫu hệ ở giai đoạn đầu thời kỳ đồ đá",
        "Chế độ tư bản chủ nghĩa gắn liền với cuộc cách mạng công nghiệp",
        "Chế độ chiếm hữu nô lệ với sự xuất hiện giai cấp và nhà nước"
      ],
      answer: 3,
      explain: "Triết học chỉ ra đời khi xã hội cộng sản nguyên thủy tan rã, chế độ chiếm hữu nô lệ hình thành, kéo theo phân công lao động xã hội, giai cấp và nhà nước."
    },
    {
      id: "TH1-013",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Ở thời kỳ Hy Lạp cổ đại, đối tượng nghiên cứu của triết học mang đặc điểm nổi bật nào?",
      options: [
        "Chỉ tập trung giải thích các tín điều của Giáo hội Kitô giáo",
        "Tách biệt hoàn toàn khỏi các tri thức toán học, vật lý và thiên văn học",
        "Giới hạn trong việc phân tích cấu trúc ngữ pháp của ngôn ngữ tự nhiên",
        "Bao trùm mọi tri thức của nhân loại, chủ yếu là triết học tự nhiên"
      ],
      answer: 3,
      explain: "Ở Hy Lạp cổ đại, nền triết học tự nhiên bao gồm tất cả những tri thức mà con người có được vào thời đó (toán học, vật lý, thiên văn, chính trị, đạo đức...)."
    },
    {
      id: "TH1-014",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Trong thời kỳ Trung cổ ở Tây Âu, khi quyền lực của Giáo hội Thiên Chúa giáo thống trị đời sống tinh thần, triết học bị biến thành lĩnh vực nào?",
      options: [
        "Khoa học thực nghiệm tiên phong chống lại mọi tín điều tôn giáo",
        "Ngành nghiên cứu độc lập về quy luật kinh tế thị trường tự do",
        "Triết học kinh viện đóng vai trò là \"nữ tì của thần học\"",
        "Hệ thống lý luận chính trị bảo vệ chế độ dân chủ chủ nô"
      ],
      answer: 2,
      explain: "Ở Tây Âu thời Trung cổ, quyền lực của Giáo hội bao trùm mọi lĩnh vực đời sống xã hội; nền triết học tự nhiên bị thay thế bằng nền triết học kinh viện, đóng vai trò \"nữ tì của thần học\"."
    },
    {
      id: "TH1-015",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Quá trình lịch sử nào từ thế kỷ XV đến thế kỷ XVIII đã làm thu hẹp dần đối tượng nghiên cứu truyền thống của triết học?",
      options: [
        "Sự phát triển mạnh và tách ra thành các môn độc lập của khoa học chuyên ngành",
        "Sự suy tàn hoàn toàn của các ngành khoa học tự nhiên tại khu vực Tây Âu thời cận đại",
        "Việc cấm đoán giảng dạy mọi kiến thức toán học và thiên văn học ở các trường đại học",
        "Sự sáp nhập mọi ngành nghệ thuật và văn học vào chung một bộ môn lý luận trừu tượng"
      ],
      answer: 0,
      explain: "Từ thế kỷ XV - XVIII, sự phát triển mạnh mẽ của khoa học đã dẫn đến việc hình thành các bộ môn khoa học độc lập (cơ học, vật lý, hóa học, sinh học...), từng bước tách khỏi triết học."
    },
    {
      id: "TH1-016",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Trong lịch sử triết học phương Tây cận đại, hệ thống triết học của nhà tư tưởng nào được coi là biểu hiện cao nhất cuối cùng của tham vọng \"khoa học của các khoa học\"?",
      options: [
        "Democritus",
        "G.W.F. Hegel",
        "L. Feuerbach",
        "T. Hobbes"
      ],
      answer: 1,
      explain: "Trong triết học cổ điển Đức, hệ thống triết học đồ sộ của G.W.F. Hegel là đỉnh cao cuối cùng của tham vọng coi triết học là \"khoa học của các khoa học\", đứng trên mọi khoa học khác."
    },
    {
      id: "TH1-017",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Sau khi đoạn tuyệt với quan niệm \"khoa học của các khoa học\", triết học Mác xác định đối tượng nghiên cứu của mình là gì?",
      options: [
        "Thay thế các ngành vật lý và sinh học trong việc tìm kiếm các định luật thực nghiệm",
        "Nghiên cứu thuần túy các hình thức suy luận ngôn ngữ học hình thức của con người",
        "Giải quyết quan hệ vật chất - ý thức trên lập trường duy vật và các quy luật chung nhất",
        "Hệ thống hóa các nghi lễ văn hóa cổ truyền của các dân tộc phương Đông"
      ],
      answer: 2,
      explain: "Triết học Mác xác định đối tượng nghiên cứu là tiếp tục giải quyết mối quan hệ giữa tồn tại và tư duy, giữa vật chất và ý thức trên lập trường duy vật triệt để và nghiên cứu những quy luật chung nhất của tự nhiên, xã hội và tư duy."
    },
    {
      id: "TH1-018",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Theo Giáo trình Triết học Mác - Lênin (2021), khái niệm \"thế giới quan\" được hiểu chuẩn xác nhất là gì?",
      options: [
        "Tổng hợp toàn bộ số liệu thống kê về tài nguyên thiên nhiên và dân cư trên Trái Đất",
        "Kinh nghiệm sản xuất nông nghiệp truyền miệng qua nhiều thế hệ ở các làng quê cổ",
        "Tập hợp các quy định pháp luật hành chính dùng để quản lý dân cư của một quốc gia",
        "Hệ thống quan điểm, tri thức, niềm tin, lý tưởng về thế giới và vị trí con người"
      ],
      answer: 3,
      explain: "Thế giới quan là hệ thống các tri thức, quan điểm, tình cảm, niềm tin, lý tưởng xác định về thế giới và về vị trí của con người (cá nhân, xã hội, nhân loại) trong thế giới đó."
    },
    {
      id: "TH1-019",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Trong cấu trúc của thế giới quan, thành phần nào đóng vai trò là cơ sở trực tiếp hình thành nên thế giới quan?",
      options: [
        "Cảm xúc thẩm mỹ tức thời",
        "Tri thức của con người",
        "Lợi ích kinh tế ngắn hạn",
        "Nghi thức sinh hoạt cộng đồng"
      ],
      answer: 1,
      explain: "Trong các yếu tố cấu thành thế giới quan (tri thức, niềm tin, lý tưởng), tri thức là cơ sở trực tiếp hình thành thế giới quan, còn lý tưởng là trình độ phát triển cao nhất."
    },
    {
      id: "TH1-020",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Theo tiến trình phát triển lịch sử, thế giới quan của nhân loại đã trải qua ba loại hình cơ bản nào?",
      options: [
        "Thế giới quan huyền thoại, thế giới quan tôn giáo và thế giới quan triết học",
        "Thế giới quan cảm tính, thế giới quan tâm linh và thế giới quan kỹ thuật số",
        "Thế giới quan kinh nghiệm, thế giới quan nghệ thuật và thế giới quan đạo đức",
        "Thế giới quan bộ lạc, thế giới quan phong kiến và thế giới quan công nghiệp"
      ],
      answer: 0,
      explain: "Xét theo quá trình phát triển lịch sử, ba loại hình thế giới quan cơ bản lần lượt là: thế giới quan huyền thoại, thế giới quan tôn giáo và thế giới quan triết học."
    },
    {
      id: "TH1-021",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Ph. Ăngghen đã nêu ra định nghĩa kinh điển về vấn đề cơ bản của mọi triết học trong tác phẩm nào sau đây?",
      options: [
        "Tình cảnh giai cấp công nhân Anh",
        "Nguồn gốc của gia đình, của chế độ tư hữu và của nhà nước",
        "Lút-vích Phoi-ơ-bắc và sự cáo chung của triết học cổ điển Đức",
        "Biện chứng của tự nhiên"
      ],
      answer: 2,
      explain: "Ph. Ăngghen đã khái quát vấn đề cơ bản lớn của mọi triết học trong tác phẩm \"Lút-vích Phoi-ơ-bắc và sự cáo chung của triết học cổ điển Đức\" (1886)."
    },
    {
      id: "TH1-022",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Hai mặt của vấn đề cơ bản của triết học thường được gọi tương ứng bằng hai thuật ngữ nào?",
      options: [
        "Mặt tự nhiên học và mặt xã hội học",
        "Mặt bản thể luận và mặt nhận thức luận",
        "Mặt tâm lý học và mặt đạo đức học",
        "Mặt kinh tế học và mặt chính trị học"
      ],
      answer: 1,
      explain: "Mặt thứ nhất trả lời câu hỏi giữa vật chất và ý thức cái nào có trước, quyết định cái nào (bản thể luận); mặt thứ hai trả lời khả năng nhận thức thế giới của con người (nhận thức luận)."
    },
    {
      id: "TH1-023",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Khi giải quyết mặt thứ nhất của vấn đề cơ bản của triết học, các học thuyết chỉ thừa nhận một thực thể đầu tiên (vật chất hoặc tinh thần) là nguồn gốc của thế giới được gọi là gì?",
      options: [
        "Thuyết nhất nguyên luận",
        "Thuyết đa nguyên luận",
        "Thuyết nhị nguyên luận",
        "Thuyết hoài nghi luận"
      ],
      answer: 0,
      explain: "Nhất nguyên luận là khuynh hướng triết học chỉ thừa nhận một trong hai thực thể (vật chất hoặc tinh thần) là nguồn gốc sản sinh ra thế giới, gồm nhất nguyên duy vật và nhất nguyên duy tâm."
    },
    {
      id: "TH1-024",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Nhà triết học nào ở thời kỳ cận đại phương Tây là đại biểu tiêu biểu cho trường phái nhị nguyên luận?",
      options: [
        "Baruch Spinoza",
        "Karl Marx",
        "George Berkeley",
        "René Descartes"
      ],
      answer: 3,
      explain: "R. Descartes (Đề-các) là đại biểu điển hình của nhị nguyên luận thời cận đại khi thừa nhận cả vật chất (quảng tính) và tinh thần (tư duy) là hai bản nguyên độc lập song song tồn tại."
    },
    {
      id: "TH1-025",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Đặc điểm cơ bản của trường phái đa nguyên luận (như quan niệm của Empedocles với bốn yếu tố đất, nước, lửa, khí) là gì?",
      options: [
        "Phủ nhận sự tồn tại của mọi yếu tố vật chất cụ thể trong tự nhiên",
        "Khẳng định con người hoàn toàn bất lực trước việc tìm hiểu cấu tạo vũ trụ",
        "Quy mọi sự vật về một thực thể tinh thần duy nhất là ý niệm tuyệt đối",
        "Thừa nhận nhiều bản nguyên độc lập cùng tồn tại tạo nên thế giới"
      ],
      answer: 3,
      explain: "Khác với nhất nguyên luận và nhị nguyên luận, đa nguyên luận thừa nhận có nhiều yếu tố bản nguyên khác nhau, độc lập nhau cùng kết hợp tạo nên vạn vật."
    },
    {
      id: "TH1-026",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Các nhà tư tưởng Hy Lạp cổ đại như Thales, Heraclitus và Democritus thuộc hình thức nào của chủ nghĩa duy vật?",
      options: [
        "Chủ nghĩa duy vật siêu hình thế kỷ XVII - XVIII",
        "Chủ nghĩa duy vật chất phác thời cổ đại",
        "Chủ nghĩa duy vật biện chứng hiện đại",
        "Chủ nghĩa duy vật tầm thường thế kỷ XIX"
      ],
      answer: 1,
      explain: "Thales (coi nước là bản nguyên), Heraclitus (coi lửa là bản nguyên) và Democritus (thuyết nguyên tử) là những đại biểu tiêu biểu của chủ nghĩa duy vật chất phác thời cổ đại."
    },
    {
      id: "TH1-027",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Trong triết học Trung Quốc cổ đại, học thuyết nào coi năm yếu tố Kim, Mộc, Thủy, Hỏa, Thổ là cơ sở vật chất cấu thành vạn vật?",
      options: [
        "Học thuyết Âm dương - Ngũ hành",
        "Học thuyết Kiêm ái của Mặc gia",
        "Học thuyết Pháp trị của Hàn Phi Tử",
        "Học thuyết Chính danh của Nho gia"
      ],
      answer: 0,
      explain: "Thuyết Âm dương - Ngũ hành ở Trung Quốc cổ đại giải thích thế giới bắt nguồn từ sự tác động qua lại của các yếu tố vật chất cụ thể (Kim, Mộc, Thủy, Hỏa, Thổ), mang tính duy vật chất phác."
    },
    {
      id: "TH1-028",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Nhóm các nhà triết học nào sau đây là đại biểu tiêu biểu của chủ nghĩa duy vật siêu hình thế kỷ XVII - XVIII ở Tây Âu?",
      options: [
        "G. Berkeley, D. Hume và I. Kant",
        "Plato, Aristotle và Plotinus",
        "F. Bacon, T. Hobbes và J. Locke",
        "J.G. Fichte, F.W.J. Schelling và G.W.F. Hegel"
      ],
      answer: 2,
      explain: "F. Bacon, T. Hobbes, J. Locke (cùng các nhà duy vật Pháp thế kỷ XVIII và L. Feuerbach thế kỷ XIX) là những đại biểu tiêu biểu của chủ nghĩa duy vật siêu hình."
    },
    {
      id: "TH1-029",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Những nhà triết học nào sau đây đại diện cho khuynh hướng chủ nghĩa duy tâm chủ quan trong lịch sử triết học phương Tây?",
      options: [
        "G. Berkeley, D. Hume và J.G. Fichte",
        "Democritus, Epicurus và Lucretius",
        "C. Mác, Ph. Ăngghen và V.I. Lênin",
        "Thales, Anaximenes và Heraclitus"
      ],
      answer: 0,
      explain: "G. Berkeley, D. Hume và J.G. Fichte là những đại biểu điển hình của chủ nghĩa duy tâm chủ quan, khẳng định tính thứ nhất của cảm giác, ý thức cá nhân con người."
    },
    {
      id: "TH1-030",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Hai đại biểu kiệt xuất của chủ nghĩa duy tâm khách quan ở thời cổ đại Hy Lạp và thời cận đại Đức lần lượt là ai?",
      options: [
        "Thales và L. Feuerbach",
        "Democritus và F. Bacon",
        "Pyrrho và G. Berkeley",
        "Plato và G.W.F. Hegel"
      ],
      answer: 3,
      explain: "Plato (với thế giới \"ý niệm\" ở Hy Lạp cổ đại) và G.W.F. Hegel (với \"ý niệm tuyệt đối\" ở Đức cận đại) là hai đại biểu lớn nhất của chủ nghĩa duy tâm khách quan."
    },
    {
      id: "TH1-031",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Trong học thuyết nhận thức của mình, nhà triết học I. Kant sử dụng khái niệm nào để chỉ bản chất đích thực của sự vật mà con người không thể nhận thức được?",
      options: [
        "Ý niệm tuyệt đối",
        "Vật tự nó",
        "Thực thể quảng tính",
        "Phức hợp cảm giác"
      ],
      answer: 1,
      explain: "I. Kant đưa ra khái niệm \"vật tự nó\" (Ding an sich) để chỉ bản chất sự vật tồn tại độc lập bên ngoài nhưng khẳng định lý trí con người không thể nhận thức được nó."
    },
    {
      id: "TH1-032",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO1",
      question: "Đặc trưng nổi bật của thuyết hoài nghi (Skepticism) khi giải quyết vấn đề nhận thức trong lịch sử triết học là gì?",
      options: [
        "Giải thích toàn bộ nhận thức của con người chỉ là sự sao chép cơ học các tín điều tôn giáo",
        "Khẳng định con người nhận thức được tuyệt đối mọi bản chất sự vật ngay từ lần đầu quan sát",
        "Nâng sự hoài nghi lên thành nguyên tắc và phủ nhận khả năng đạt chân lý khách quan chắc chắn",
        "Đồng nhất tri thức khoa học với những dự đoán cảm tính của nghệ thuật thần thoại cổ đại"
      ],
      answer: 2,
      explain: "Thuyết hoài nghi nâng sự hoài nghi lên thành nguyên tắc trong xem xét tri thức đã đạt được và cho rằng con người không thể đạt tới chân lý khách quan chắc chắn."
    },
    {
      id: "TH1-033",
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
      id: "TH1-034",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Điều kiện xã hội trực tiếp dẫn đến sự ra đời của triết học trong lịch sử là gì?",
      options: [
        "Nền sản xuất có phân công lao động, xuất hiện giai cấp, nhà nước và tầng lớp trí thức",
        "Xã hội cộng sản nguyên thủy còn sơ khai, chưa có phân công lao động",
        "Cuộc cách mạng công nghiệp phát triển mạnh ở Tây Âu",
        "Sự thống nhất hoàn toàn giữa lao động chân tay và lao động trí óc"
      ],
      answer: 0,
      explain: "Triết học ra đời khi chế độ cộng sản nguyên thủy tan rã, chế độ chiếm hữu nô lệ hình thành, xã hội có phân công lao động, xuất hiện giai cấp, nhà nước và lao động trí óc tách khỏi lao động chân tay."
    },
    {
      id: "TH1-035",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Điểm khác biệt căn bản giữa chủ nghĩa duy tâm chủ quan và chủ nghĩa duy tâm khách quan là gì?",
      options: [
        "Một bên thừa nhận vật chất có trước, bên kia thừa nhận ý thức có trước",
        "Một bên là nhất nguyên luận, bên kia là nhị nguyên luận",
        "Một bên coi ý thức con người có trước, bên kia coi tinh thần khách quan độc lập với con người có trước",
        "Một bên thừa nhận thế giới khả tri, bên kia phủ nhận khả năng nhận thức"
      ],
      answer: 2,
      explain: "Cả hai đều khẳng định tinh thần có trước vật chất, nhưng chủ nghĩa duy tâm chủ quan coi cảm giác, ý thức con người là cái có trước; còn chủ nghĩa duy tâm khách quan coi tinh thần khách quan (ý niệm, tinh thần tuyệt đối) có trước."
    },
    {
      id: "TH1-036",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Việc giải quyết mặt thứ hai trong vấn đề cơ bản của triết học là căn cứ để phân chia các học thuyết thành những khuynh hướng nào?",
      options: [
        "Chủ nghĩa duy vật và chủ nghĩa duy tâm",
        "Phương pháp biện chứng và phương pháp siêu hình",
        "Nhất nguyên luận và đa nguyên luận",
        "Thuyết khả tri (có thể biết) và thuyết bất khả tri (không thể biết)"
      ],
      answer: 3,
      explain: "Mặt thứ hai đặt ra câu hỏi con người có khả năng nhận thức được thế giới hay không, từ đó phân chia thành thuyết khả tri (khẳng định nhận thức được bản chất sự vật) và thuyết bất khả tri."
    },
    {
      id: "TH1-037",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Sự đối lập căn bản giữa phương pháp biện chứng và phương pháp siêu hình thể hiện ở điểm nào?",
      options: [
        "Một bên thừa nhận tôn giáo; bên kia phủ nhận hoàn toàn khoa học",
        "Một bên chỉ nghiên cứu tự nhiên; bên kia chỉ nghiên cứu xã hội",
        "Một bên sử dụng thí nghiệm hóa học; bên kia sử dụng thống kê xã hội học",
        "Một bên xem xét sự vật trong mối liên hệ và vận động phát triển nội tại; bên kia xem xét sự vật cô lập, tĩnh tại"
      ],
      answer: 3,
      explain: "Phương pháp siêu hình nhận thức đối tượng ở trạng thái cô lập, tĩnh tại và tìm nguyên nhân biến đổi ở bên ngoài; còn phương pháp biện chứng xem xét đối tượng trong mối liên hệ phổ biến, vận động và đấu tranh giữa các mặt đối lập nội tại."
    },
    {
      id: "TH1-038",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Về nguồn gốc nhận thức, vì sao sự tích lũy nhiều tri thức kinh nghiệm cụ thể vẫn chưa đủ để hình thành triết học nếu thiếu năng lực khái quát hóa, trừu tượng hóa?",
      options: [
        "Vì các tri thức kinh nghiệm cụ thể luôn mâu thuẫn hoàn toàn với mọi quy luật của tự nhiên",
        "Vì triết học đòi hỏi tư duy lý luận rút ra quy luật chung nhất từ các hiện tượng riêng lẻ",
        "Vì triết học chỉ nghiên cứu những vấn đề không hề liên quan đến kinh nghiệm đời sống",
        "Vì mọi tri thức kinh nghiệm đều thuộc phạm vi độc quyền của các giáo sĩ tôn giáo"
      ],
      answer: 1,
      explain: "Kho tàng tri thức cụ thể rời rạc chỉ là tiền đề; triết học chỉ hình thành khi tư duy con người đạt trình độ trừu tượng hóa, khái quát hóa cao để rút ra cái chung nhất."
    },
    {
      id: "TH1-039",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Sự phân công lao động dẫn tới tách lao động trí óc khỏi lao động chân tay có vai trò quyết định như thế nào đối với sự ra đời của triết học?",
      options: [
        "Hình thành tầng lớp trí thức chuyên tâm nghiên cứu và hệ thống hóa tri thức lý luận",
        "Xóa bỏ hoàn toàn mọi sự khác biệt về lợi ích giai cấp trong xã hội cổ đại",
        "Làm cho toàn bộ cư dân lao động trực tiếp không còn nhu cầu nhận thức thế giới",
        "Khiến cho khoa học thực nghiệm phát triển nhanh hơn cả tư duy huyền thoại"
      ],
      answer: 0,
      explain: "Việc tách lao động trí óc khỏi lao động chân tay tạo điều kiện về thời gian, vật chất và vị thế để một tầng lớp chuyên nghiên cứu, khái quát tri thức thành các học thuyết triết học."
    },
    {
      id: "TH1-040",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Sự tách ra của các bộ môn khoa học chuyên ngành từ thế kỷ XV đến thế kỷ XVIII đã tác động sâu sắc như thế nào đến đối tượng của triết học?",
      options: [
        "Khiến triết học đánh mất hoàn toàn vai trò định hướng thế giới quan cho nhân loại",
        "Biến triết học trở thành một bộ phận phụ thuộc trực tiếp vào cơ học cổ điển",
        "Làm phá sản tham vọng \"khoa học của các khoa học\", buộc triết học tìm đối tượng riêng",
        "Mở rộng phạm vi để triết học thay thế hoàn toàn các thí nghiệm vật lý học"
      ],
      answer: 2,
      explain: "Sự độc lập của các khoa học cụ thể làm chấm dứt vai trò bao trùm mọi tri thức của triết học, đòi hỏi triết học phải xác định lại đối tượng nghiên cứu là những quy luật chung nhất."
    },
    {
      id: "TH1-041",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Địa vị \"nữ tì của thần học\" ở Tây Âu thời Trung cổ đã gây ra hệ quả chủ yếu nào đối với sự phát triển của triết học?",
      options: [
        "Thúc đẩy tự do nghiên cứu khoa học tự nhiên tách khỏi ảnh hưởng của Giáo hội",
        "Đưa phương pháp biện chứng duy vật lên giữ vị trí thống trị trong các trường đại học",
        "Xóa bỏ hoàn toàn rào cản giáo điều giữa lý trí khoa học và đức tin tôn giáo",
        "Kìm hãm tư duy sáng tạo, biến lý luận thành công cụ biện minh cho giáo điều tôn giáo"
      ],
      answer: 3,
      explain: "Triết học kinh viện Trung cổ phải phục tùng kinh thánh và giáo điều Giáo hội, khiến tư duy triết học bị gò bó, xa rời thực tiễn và kìm hãm khoa học tự nhiên."
    },
    {
      id: "TH1-042",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Trong cấu trúc của thế giới quan, mối quan hệ biện chứng giữa tri thức và niềm tin được thể hiện như thế nào?",
      options: [
        "Tri thức chỉ gia nhập thế giới quan khi được kiểm nghiệm thực tiễn và trở thành niềm tin",
        "Niềm tin luôn hình thành trước và tự động tạo ra tri thức khoa học mà không cần thực tiễn",
        "Tri thức và niềm tin là hai yếu tố đối lập nhau, triệt tiêu lẫn nhau trong nhận thức",
        "Chỉ cần tích lũy tri thức sách vở là đương nhiên có được niềm tin đúng đắn bền vững"
      ],
      answer: 0,
      explain: "Tri thức là cơ sở trực tiếp hình thành thế giới quan, nhưng bản thân tri thức chưa phải là thế giới quan nếu nó chưa qua kiểm nghiệm và chưa chuyển hóa thành niềm tin định hướng hành động."
    },
    {
      id: "TH1-043",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Theo Giáo trình Triết học Mác - Lênin (2021), lý do sâu xa nào khiến triết học giữ vai trò là \"hạt nhân lý luận\" của thế giới quan?",
      options: [
        "Vì triết học cung cấp trực tiếp kỹ năng nghề nghiệp cho mọi ngành công nghiệp",
        "Vì triết học là thế giới quan ở trình độ lý luận, chi phối các thế giới quan khác",
        "Vì triết học thay thế hoàn toàn nhu cầu thẩm mỹ, đạo đức và tôn giáo của con người",
        "Vì mọi cá nhân đều phải thông thạo kinh điển triết học trước khi lao động sản xuất"
      ],
      answer: 1,
      explain: "Triết học là hạt nhân lý luận của thế giới quan vì bản thân nó là thế giới quan khái quát nhất, giữ vai trò cốt lõi và chi phối, quy định các loại thế giới quan khác."
    },
    {
      id: "TH1-044",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Điểm khác biệt bản chất giữa thế giới quan triết học với thế giới quan huyền thoại và thế giới quan tôn giáo nằm ở yếu tố nào?",
      options: [
        "Thế giới quan triết học hoàn toàn không quan tâm đến vị trí và số phận của con người",
        "Thế giới quan triết học chỉ xuất hiện ở phương Tây mà không hề tồn tại ở phương Đông",
        "Thế giới quan triết học dùng phạm trù, quy luật lý tính có chứng minh logic để giải thích",
        "Thế giới quan triết học dựa hoàn toàn trên sự mặc khải siêu nhiên thay vì tư duy trừu tượng"
      ],
      answer: 2,
      explain: "Khác với huyền thoại (hình tượng cảm tính) và tôn giáo (đức tin vào lực lượng siêu nhiên), thế giới quan triết học diễn đạt bằng hệ thống phạm trù, quy luật lý luận có chứng minh logic."
    },
    {
      id: "TH1-045",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Vì sao cách giải quyết mặt thứ nhất của vấn đề cơ bản của triết học lại chi phối cách giải quyết mặt thứ hai?",
      options: [
        "Vì câu hỏi về khả năng nhận thức luôn là nội dung phụ thuộc vào cảm xúc cá nhân",
        "Vì các nhà duy vật thường phủ nhận khả năng nhận thức còn nhà duy tâm luôn khẳng định",
        "Vì lịch sử triết học chỉ cho phép nghiên cứu mặt thứ hai sau khi giải quyết xong chính trị",
        "Vì quan niệm về bản chất vật chất hay tinh thần sẽ định hướng lý giải nguồn gốc nhận thức"
      ],
      answer: 3,
      explain: "Việc xác định vật chất hay ý thức có trước (bản thể luận) quy định cách hiểu nhận thức là sự phản ánh thế giới khách quan hay là sự tự nhận thức của tinh thần (nhận thức luận)."
    },
    {
      id: "TH1-046",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Trong lịch sử triết học, vì sao lập trường nhị nguyên luận (như của R. Descartes) thường thiếu triệt để và dễ trượt sang chủ nghĩa duy tâm?",
      options: [
        "Nhị nguyên luận hoàn toàn phủ nhận sự tồn tại của tư duy lý tính ở con người",
        "Không giải thích được tương tác giữa vật chất và tinh thần nên hay cầu viện Thượng đế",
        "Các nhà nhị nguyên luận đồng nhất ý thức với một dạng vận động cơ học đơn thuần",
        "Nhị nguyên luận chủ trương xóa bỏ ranh giới giữa triết học với các khoa học thực nghiệm"
      ],
      answer: 1,
      explain: "Thừa nhận vật chất và tinh thần là hai bản nguyên độc lập khiến nhị nguyên luận bế tắc khi lý giải mối liên hệ giữa chúng, rốt cuộc thường phải tìm đến lực lượng siêu nhiên (Thượng đế) làm cầu nối."
    },
    {
      id: "TH1-047",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Hạn chế cơ bản nhất của chủ nghĩa duy vật chất phác thời cổ đại trong việc giải thích nguồn gốc thế giới là gì?",
      options: [
        "Dựa chủ yếu vào quan sát trực quan, đồng nhất vật chất với dạng vật thể cụ thể",
        "Viện dẫn quá nhiều đến quyền năng của các đấng sáng tạo siêu nhiên ngoài tự nhiên",
        "Áp dụng máy móc các định luật cơ học cổ điển để giải thích mọi hiện tượng xã hội",
        "Phủ nhận sự biến đổi, vận động tự thân của các sự vật và hiện tượng trong vũ trụ"
      ],
      answer: 0,
      explain: "Chủ nghĩa duy vật chất phác thời cổ đại có ưu điểm là lấy tự nhiên giải thích tự nhiên, nhưng hạn chế là còn ngây thơ, trực quan, đồng nhất vật chất với một hoặc vài chất cụ thể (nước, lửa...)."
    },
    {
      id: "TH1-048",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Nguyên nhân chủ yếu nào khiến chủ nghĩa duy vật Tây Âu thế kỷ XVII - XVIII mang đậm tính chất siêu hình, máy móc?",
      options: [
        "Do sự chi phối của thuyết tương đối và cơ học lượng tử đầu thế kỷ XX",
        "Do ảnh hưởng nặng nề của nền triết học kinh viện thần học thời Trung cổ",
        "Do chịu ảnh hưởng trực tiếp từ sự thống trị của cơ học cổ điển đương thời",
        "Do các nhà triết học thời kỳ này thiếu hoàn toàn tri thức về toán học và vật lý"
      ],
      answer: 2,
      explain: "Trong thế kỷ XVII - XVIII, cơ học cổ điển đạt được những thành tựu rực rỡ nhất, dẫn tới xu hướng quy mọi hình thức vận động phức tạp của tự nhiên và con người về vận động cơ học."
    },
    {
      id: "TH1-049",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Mặc dù mang hạn chế về phương pháp luận, chủ nghĩa duy vật siêu hình thế kỷ XVII - XVIII vẫn có đóng góp lịch sử to lớn ở phương diện nào?",
      options: [
        "Đẩy lùi thế giới quan duy tâm tôn giáo, thúc đẩy khoa học tự nhiên phát triển",
        "Xây dựng thành công hệ thống phép biện chứng duy vật thống nhất cho khoa học",
        "Hòa giải mâu thuẫn giữa giáo điều thần học phong kiến với khoa học thực nghiệm",
        "Giải thích triệt để quy luật vận động nội tại của lịch sử và xã hội loài người"
      ],
      answer: 0,
      explain: "Chủ nghĩa duy vật siêu hình thế kỷ XVII - XVIII đã góp phần quan trọng chống lại thế giới quan duy tâm, thần học Trung cổ và cổ vũ mạnh mẽ cho sự phát triển khoa học thực nghiệm."
    },
    {
      id: "TH1-050",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Xét về nguồn gốc nhận thức luận, sự ra đời của chủ nghĩa duy tâm bắt nguồn từ sai lầm nào trong quá trình tư duy?",
      options: [
        "Sử dụng phương pháp biện chứng duy vật để phân tích các hiện tượng tâm lý người",
        "Chỉ tin vào các kết quả đo đạc thực nghiệm trong phòng thí nghiệm vật lý học",
        "Quá đề cao vai trò của thực tiễn lao động sản xuất đối với sự phát triển tư duy",
        "Tuyệt đối hóa, tách rời một mặt hoặc một khía cạnh của nhận thức khỏi hiện thực"
      ],
      answer: 3,
      explain: "Về nhận thức luận, chủ nghĩa duy tâm nảy sinh do sự xem xét phiến diện, tuyệt đối hóa, thần thánh hóa một mặt của quá trình nhận thức (như cảm giác hoặc khái niệm trừu tượng)."
    },
    {
      id: "TH1-051",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Nguồn gốc xã hội sâu xa dẫn đến sự nảy sinh và tồn tại lâu dài của chủ nghĩa duy tâm trong lịch sử là gì?",
      options: [
        "Sự phát triển quá mức của các ngành công nghiệp cơ khí chính xác thời cận đại",
        "Sự tách rời lao động trí óc khỏi lao động chân tay và lợi ích của giai cấp thống trị",
        "Việc phổ cập giáo dục khoa học tự nhiên rộng rãi trong tầng lớp nhân dân lao động",
        "Sự thắng thế của chế độ cộng sản nguyên thủy trước khi hình thành các nhà nước"
      ],
      answer: 1,
      explain: "Về mặt xã hội, sự phân chia lao động trí óc với lao động chân tay (khiến lao động trí óc giữ vị thế thống trị) cùng nhu cầu bảo vệ lợi ích của giai cấp bóc lột đã nuôi dưỡng chủ nghĩa duy tâm."
    },
    {
      id: "TH1-052",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Trong giai đoạn chuyển tiếp từ Trung cổ sang Phục hưng và Cận đại, thuyết hoài nghi từng đóng vai trò tích cực nào?",
      options: [
        "Củng cố quyền uy tuyệt đối của các giáo điều kinh viện chống lại khoa học mới",
        "Chứng minh mọi quy luật của cơ học cổ điển đều chỉ là sản phẩm của ảo giác",
        "Góp phần phá vỡ sự độc tôn của giáo điều tôn giáo, thúc đẩy tinh thần phê phán",
        "Xóa bỏ hoàn toàn sự cần thiết của thí nghiệm khoa học trong nghiên cứu tự nhiên"
      ],
      answer: 2,
      explain: "Dù hạn chế khi phủ nhận chân lý khách quan, thuyết hoài nghi thời Phục hưng - Cận đại có giá trị tích cực trong việc nghi ngờ, phá vỡ uy tín giáo điều phong kiến và thần học."
    },
    {
      id: "TH1-053",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Quan niệm về \"vật tự nó\" trong triết học I. Kant thể hiện mâu thuẫn lý luận nào về mặt nhận thức?",
      options: [
        "Vừa phủ nhận tồn tại vật chất vừa khẳng định con người biết hết bản chất thế giới",
        "Vừa thừa nhận nhận thức lý tính vừa quy mọi tri thức về truyền thuyết thần thoại",
        "Vừa bảo vệ chủ nghĩa duy vật triệt để vừa bác bỏ vai trò của giác quan con người",
        "Vừa thừa nhận sự tồn tại khách quan của vật tự nó vừa phủ nhận khả năng nhận thức nó"
      ],
      answer: 3,
      explain: "I. Kant thừa nhận \"vật tự nó\" tồn tại khách quan và tác động vào giác quan con người, nhưng lại phủ nhận khả năng lý trí nhận thức được bản chất của nó."
    },
    {
      id: "TH1-054",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Theo Ph. Ăngghen, phương pháp siêu hình từng đóng vai trò lịch sử hợp lý nào đối với sự phát triển khoa học từ thế kỷ XV đến thế kỷ XVIII?",
      options: [
        "Giúp khắc phục hoàn toàn tư duy máy móc trong các nghiên cứu sinh học tiến hóa",
        "Cung cấp cái nhìn toàn diện về sự chuyển hóa lẫn nhau giữa mọi quy luật xã hội",
        "Cần thiết để phân tích, bóc tách và thu thập dữ liệu chi tiết từng bộ phận tự nhiên",
        "Thay thế vai trò của toán học và thực nghiệm trong việc kiểm chứng giả thuyết"
      ],
      answer: 2,
      explain: "Ph. Ăngghen chỉ rõ phương pháp siêu hình từng là điều kiện cần thiết trong giai đoạn đầu khoa học hiện đại để tách rời, mô tả, phân loại chi tiết từng sự vật trước khi tổng hợp."
    },
    {
      id: "TH1-055",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Điểm yếu căn bản nào khiến phép biện chứng tự phát thời cổ đại chưa thể đứng vững lâu dài trước sự lấn át của phương pháp siêu hình ở thời cận đại?",
      options: [
        "Chưa nhận thấy được sự vận động và biến đổi liên tục của thế giới tự nhiên quanh mình",
        "Mới dựa trên trực giác và phỏng đoán, thiếu cơ sở chứng minh từ khoa học thực nghiệm",
        "Hoàn toàn tách rời thế giới tự nhiên khỏi các hoạt động thực tiễn của con người cổ đại",
        "Chịu sự chi phối trực tiếp của hệ thống phạm trù duy vật biện chứng thời kỳ hiện đại"
      ],
      answer: 1,
      explain: "Phép biện chứng tự phát cổ đại nhìn thấy bức tranh biến đổi chung của thế giới nhưng mới chỉ là sự phỏng đoán trực quan, chưa có cơ sở tri thức khoa học chuyên ngành chứng minh."
    },
    {
      id: "TH1-056",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO2",
      question: "Vì sao C. Mác nhận xét phép biện chứng của G.W.F. Hegel bị \"lộn ngược đầu xuống đất\" cần phải đặt lại đúng chiều?",
      options: [
        "Vì Hegel coi biện chứng của \"ý niệm tuyệt đối\" là nguồn gốc sinh ra thế giới hiện thực",
        "Vì Hegel cho rằng thế giới tự nhiên hoàn toàn bất động, không có mâu thuẫn nội tại",
        "Vì Hegel phủ nhận hoàn toàn vai trò của tư duy trừu tượng trong việc phát triển khái niệm",
        "Vì Hegel chỉ áp dụng các quy luật biện chứng cho sinh học mà bỏ qua lịch sử xã hội"
      ],
      answer: 0,
      explain: "Hegel là nhà duy tâm khách quan nên ông đảo lộn mối quan hệ thực tế: coi biện chứng của ý niệm tuyệt đối có trước và sáng tạo ra biện chứng của tự nhiên, xã hội."
    },
    {
      id: "TH1-057",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO3",
      question: "Nhận định \"Mọi sự vật xung quanh chỉ là phức hợp các cảm giác của chính tôi; ngoài cảm giác của tôi không có thực tại nào khác\" thể hiện lập trường triết học nào?",
      options: [
        "Chủ nghĩa duy vật chất phác",
        "Chủ nghĩa duy vật siêu hình",
        "Chủ nghĩa duy tâm khách quan",
        "Chủ nghĩa duy tâm chủ quan"
      ],
      answer: 3,
      explain: "Quy sự tồn tại của thế giới khách quan vào phức hợp cảm giác cá nhân và phủ nhận thực tại độc lập bên ngoài ý thức là đặc trưng điển hình của chủ nghĩa duy tâm chủ quan (như quan điểm của G. Berkeley)."
    },
    {
      id: "TH1-058",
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
      id: "TH1-059",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO3",
      question: "Trong nghiên cứu khoa học tự nhiên hiện đại, lập trường của nhà khoa học khẳng định các quy luật tự nhiên tồn tại khách quan và con người từng bước khám phá được bản chất của chúng phù hợp với quan điểm nào?",
      options: [
        "Chủ nghĩa duy tâm chủ quan và thuyết bất khả tri",
        "Chủ nghĩa duy vật và thuyết khả tri",
        "Nhị nguyên luận và thuyết hoài nghi",
        "Chủ nghĩa duy tâm khách quan và triết học kinh viện"
      ],
      answer: 1,
      explain: "Khẳng định thế giới tự nhiên tồn tại khách quan là lập trường duy vật; khẳng định con người có khả năng nhận thức được bản chất, quy luật của thế giới là lập trường của thuyết khả tri."
    },
    {
      id: "TH1-060",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO3",
      question: "Một sinh viên ngành công nghệ thông tin cho rằng chỉ cần học giỏi lập trình là đủ, còn triết học không giúp ích gì cho tư duy nghề nghiệp. Xét theo vai trò hạt nhân lý luận của thế giới quan, sinh viên này đã bỏ qua giá trị nào?",
      options: [
        "Nền tảng tư duy khái quát và phương pháp luận định hướng cách tiếp cận khoa học",
        "Hệ thống mã nguồn lập trình sẵn có thể sao chép trực tiếp vào dự án phần mềm",
        "Các quy chuẩn kỹ thuật chi tiết về thiết kế giao diện người dùng hiện đại",
        "Kinh nghiệm thương lượng hợp đồng thương mại trong lĩnh vực công nghệ cao"
      ],
      answer: 0,
      explain: "Triết học với tư cách hạt nhân lý luận của thế giới quan không dạy kỹ thuật cụ thể nhưng trang bị tư duy lý luận chung nhất, giúp định hướng phương pháp nghiên cứu và giải quyết vấn đề chuyên ngành."
    },
    {
      id: "TH1-061",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO3",
      question: "Khi đánh giá chất lượng học tập của một sinh viên, cán bộ quản lý chỉ căn cứ duy nhất vào điểm số một bài thi cuối kỳ mà tách rời quá trình rèn luyện và hoàn cảnh học tập trước đó. Cách tiếp cận này mang hạn chế của phương pháp nào?",
      options: [
        "Phương pháp tư duy siêu hình",
        "Phương pháp biện chứng duy vật",
        "Phương pháp thực nghiệm lịch sử",
        "Phương pháp tiếp cận hệ thống"
      ],
      answer: 0,
      explain: "Xem xét đối tượng trong trạng thái cô lập, tách rời khỏi các mối liên hệ và quá trình vận động phát triển là biểu hiện đặc trưng của phương pháp tư duy siêu hình."
    },
    {
      id: "TH1-062",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO3",
      question: "Trong nghiên cứu tình trạng xâm nhập mặn ở Đồng bằng sông Cửu Long, nhóm khoa học khảo sát đồng thời dòng chảy thượng nguồn, khai thác nước ngầm, biến đổi khí hậu và quá trình diễn biến qua nhiều thập kỷ. Cách tiếp cận này vận dụng phương pháp nào?",
      options: [
        "Phương pháp siêu hình máy móc",
        "Phương pháp biện chứng",
        "Phương pháp trực giác duy tâm",
        "Phương pháp bất khả tri"
      ],
      answer: 1,
      explain: "Nghiên cứu sự vật trong tổng thể các mối liên hệ phổ biến và trong sự vận động, biến đổi qua thời gian là sự vận dụng trực tiếp phương pháp biện chứng."
    },
    {
      id: "TH1-063",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO3",
      question: "Một chủ cửa hàng tin rằng thành công hay phá sản đều do \"ý muốn của đấng siêu nhiên\" định đoạt từ trước, mọi nỗ lực cải tiến quản lý đều không thể làm thay đổi kết cục. Quan niệm này thể hiện lập trường triết học nào?",
      options: [
        "Chủ nghĩa duy vật chất phác",
        "Chủ nghĩa duy vật biện chứng",
        "Chủ nghĩa duy tâm khách quan",
        "Chủ nghĩa duy tâm chủ quan"
      ],
      answer: 2,
      explain: "Coi một lực lượng tinh thần khách quan siêu nhiên bên ngoài con người quyết định toàn bộ số phận và thực tại là biểu hiện đặc trưng của chủ nghĩa duy tâm khách quan."
    },
    {
      id: "TH1-064",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO3",
      question: "Trước một căn bệnh mới phát sinh chưa tìm ra cơ chế lây truyền, một ý kiến cho rằng bản chất thực sự của mầm bệnh là điều con người vĩnh viễn không thể biết được, chỉ thấy biểu hiện bên ngoài. Lập trường này tương đồng với học thuyết nào?",
      options: [
        "Phép biện chứng tự phát",
        "Thuyết khả tri duy vật",
        "Thuyết nhất nguyên duy vật",
        "Thuyết bất khả tri"
      ],
      answer: 3,
      explain: "Cho rằng con người chỉ nhận thức được hiện tượng bề ngoài mà bất lực hoàn toàn trước bản chất thực sự của sự vật là lập trường của thuyết bất khả tri."
    },
    {
      id: "TH1-065",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO3",
      question: "Trong cuộc hội thảo về trí tuệ nhân tạo, một diễn giả lập luận rằng bộ não vật chất và ý thức con người là hai thực thể hoàn toàn độc lập, tồn tại song song và không cái nào sinh ra cái nào. Lập trường này phản ánh khuynh hướng nào?",
      options: [
        "Nhị nguyên luận",
        "Nhất nguyên luận duy vật",
        "Nhất nguyên luận duy tâm",
        "Đa nguyên luận cổ đại"
      ],
      answer: 0,
      explain: "Thừa nhận vật chất và tinh thần là hai thực thể tồn tại độc lập song song, không cái nào quyết định cái nào là đặc trưng của trường phái nhị nguyên luận."
    },
    {
      id: "TH1-066",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO3",
      question: "Một sinh viên thuộc lòng các quy định và kiến thức về bảo vệ môi trường để đạt điểm cao, nhưng trong đời sống hằng ngày vẫn xả rác bừa bãi. Xét theo cấu trúc thế giới quan, hạn chế của sinh viên này nằm ở khâu nào?",
      options: [
        "Thiếu hoàn toàn thông tin lý thuyết về môi trường tự nhiên",
        "Tri thức chưa được chuyển hóa thành niềm tin và lý tưởng hành động",
        "Chưa được học các bộ môn khoa học tự nhiên ở bậc phổ thông",
        "Quá đề cao thế giới quan triết học so với các hoạt động thực tiễn"
      ],
      answer: 1,
      explain: "Theo cấu trúc thế giới quan, tri thức chỉ thực sự định hướng thái độ và hành vi khi được kiểm nghiệm, thấm nhuần thành niềm tin và nâng lên thành lý tưởng sống."
    },
    {
      id: "TH1-067",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO3",
      question: "Một nhà lý luận cho rằng triết học có thể trực tiếp giải quyết mọi bài toán thiết kế kỹ thuật cầu đường mà không cần đến chuyên môn của kỹ sư xây dựng. Quan điểm này lặp lại sai lầm nào trong lịch sử triết học?",
      options: [
        "Tuyệt đối hóa vai trò của kinh nghiệm cảm tính trong nghiên cứu",
        "Hạ thấp chức năng thế giới quan của triết học đối với thực tiễn",
        "Quan niệm sai lầm coi triết học là \"khoa học của các khoa học\"",
        "Thu hẹp triết học thành công cụ phân tích ngôn ngữ hình thức"
      ],
      answer: 2,
      explain: "Tư tưởng cho rằng triết học đứng trên và làm thay nhiệm vụ của các khoa học cụ thể chính là sự lặp lại tham vọng \"khoa học của các khoa học\" đã bị lịch sử bác bỏ."
    },
    {
      id: "TH1-068",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO3",
      question: "Khi điều hành dự án phần mềm phức tạp, trưởng nhóm dự liệu sự thay đổi yêu cầu của khách hàng và tính tương tác giữa các mô-đun để thiết kế kiến trúc linh hoạt. Tư duy quản trị này thể hiện tinh thần của phương pháp nào?",
      options: [
        "Thuyết hoài nghi cực đoan",
        "Phương pháp siêu hình",
        "Chủ nghĩa duy tâm chủ quan",
        "Phương pháp biện chứng"
      ],
      answer: 3,
      explain: "Nhìn nhận dự án trong sự vận động, biến đổi liên tục và mối liên hệ tác động qua lại giữa các bộ phận để chủ động thích ứng là vận dụng phương pháp biện chứng."
    },
    {
      id: "TH1-069",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO3",
      question: "Trong nghiên cứu vật lý thực nghiệm, một nhóm nhà khoa học liên tục đặt câu hỏi kiểm chứng lại các kết quả đo đạc cũ để tìm ra giới hạn chính xác hơn của lý thuyết hiện hành. Thái độ khoa học này khác với thuyết hoài nghi ở điểm nào?",
      options: [
        "Khẳng định mọi thành tựu thực nghiệm trước đây đều hoàn toàn sai lầm",
        "Dùng sự kiểm chứng có cơ sở để tiệm cận chân lý chứ không phủ nhận nhận thức",
        "Từ bỏ hoàn toàn phương pháp thực nghiệm để quay về suy đoán thuần túy",
        "Coi mọi giả thuyết khoa học đều có giá trị ngang bằng nhau không thể phân biệt"
      ],
      answer: 1,
      explain: "Hoài nghi khoa học là công cụ phương pháp luận nhằm kiểm tra, hoàn thiện tri thức để tiệm cận chân lý khách quan; ngược lại, thuyết hoài nghi phủ nhận khả năng đạt tới chân lý."
    },
    {
      id: "TH1-070",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO3",
      question: "Một học sinh cho rằng mọi vật chất trong tự nhiên chỉ được tạo nên từ sự pha trộn của bốn nguyên tố không biến đổi là đất, nước, lửa, khí theo cảm nhận trực quan. Nhận thức này gần gũi với hình thức triết học nào?",
      options: [
        "Chủ nghĩa duy vật biện chứng",
        "Chủ nghĩa duy tâm khách quan",
        "Chủ nghĩa nhị nguyên luận",
        "Chủ nghĩa duy vật chất phác"
      ],
      answer: 3,
      explain: "Đồng nhất bản chất vật chất với một số dạng vật thể cụ thể cảm tính (đất, nước, lửa, khí) là đặc trưng của chủ nghĩa duy vật chất phác thời cổ đại."
    },
    {
      id: "TH1-071",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO3",
      question: "Một nhà quản lý vận hành tổ chức hoàn toàn như một cỗ máy cơ khí bất biến: coi người lao động như những bánh răng cố định và loại bỏ mọi yếu tố tâm lý, sáng tạo. Tư duy quản trị này mang dấu ấn của khuynh hướng nào?",
      options: [
        "Triết học kinh viện thời Trung cổ",
        "Chủ nghĩa duy vật siêu hình thế kỷ XVII",
        "Chủ nghĩa duy vật siêu hình, máy móc",
        "Chủ nghĩa duy tâm chủ quan thời cận đại"
      ],
      answer: 2,
      explain: "Áp dụng mô hình máy móc cơ học giản đơn vào nhận thức con người và tổ chức xã hội là biểu hiện đặc trưng của chủ nghĩa duy vật siêu hình."
    },
    {
      id: "TH1-072",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO3",
      question: "Khi xây dựng quy hoạch phát triển kinh tế - xã hội địa phương, ban lãnh đạo khảo sát kỹ điều kiện tự nhiên, hạ tầng và nguồn lực dân cư thực tế trước khi đề ra chỉ tiêu tăng trưởng. Cách làm này quán triệt lập trường nào?",
      options: [
        "Xuất phát từ tồn tại khách quan trên lập trường nhất nguyên duy vật",
        "Đề cao ý chí chủ quan quyết định hiện thực trên lập trường duy tâm",
        "Tách rời mục tiêu kinh tế khỏi điều kiện vật chất theo nhị nguyên luận",
        "Phủ nhận khả năng dự báo quy luật phát triển theo thuyết bất khả tri"
      ],
      answer: 0,
      explain: "Căn cứ trước hết vào điều kiện vật chất khách quan để hoạch định chủ trương, mục tiêu phát triển là sự vận dụng đúng đắn lập trường nhất nguyên duy vật trong mặt thứ nhất vấn đề cơ bản."
    },
    {
      id: "TH1-073",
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
    {
      id: "TH1-074",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO5",
      question: "Có luận điệu cho rằng triết học Mác - Lênin tự coi mình là \"khoa học của các khoa học\", áp đặt và kìm hãm sự tự do nghiên cứu của các ngành khoa học cụ thể. Luận điểm phản biện nào sau đây là chuẩn xác?",
      options: [
        "Các ngành khoa học cụ thể phải dừng thí nghiệm để chờ kết luận sẵn có từ sách triết học",
        "Triết học Mác - Lênin quả thực bao trùm toàn bộ các định luật của vật lý và toán học hiện đại",
        "Triết học Mác - Lênin đoạn tuyệt với tham vọng đó, chỉ cung cấp phương pháp luận chung nhất",
        "Triết học Mác - Lênin hoàn toàn không có mối liên hệ hay vai trò gì đối với khoa học tự nhiên"
      ],
      answer: 2,
      explain: "Chính C. Mác và Ph. Ăngghen đã tuyên bố chấm dứt tham vọng \"khoa học của các khoa học\"; triết học Mác - Lênin cung cấp thế giới quan và phương pháp luận chung, tôn trọng tính độc lập của khoa học chuyên ngành."
    },
    {
      id: "TH1-075",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO5",
      question: "Một số trào lưu triết học phương Tây hiện đại tuyên bố việc phân chia duy vật - duy tâm trong vấn đề cơ bản của triết học là \"siêu hình lỗi thời\" và tự nhận đứng trên cả hai phe. Luận điểm phê phán nào sau đây là đúng đắn?",
      options: [
        "Quan hệ vật chất - ý thức là vấn đề phổ biến; né tránh thực chất là ngụy trang cho duy tâm",
        "Sự phân chia duy vật và duy tâm chỉ tồn tại ở Hy Lạp cổ đại chứ không còn ý nghĩa hiện nay",
        "Triết học hiện đại chỉ cần nghiên cứu ngữ pháp ngôn ngữ là giải quyết được mọi vấn đề xã hội",
        "Mọi trường phái tự nhận trung lập đều đạt tới chân lý tuyệt đối vượt lên trên thực tại vật chất"
      ],
      answer: 0,
      explain: "Như V.I. Lênin và Ph. Ăngghen đã chỉ rõ, mọi học thuyết triết học đều trực tiếp hoặc gián tiếp trả lời vấn đề cơ bản; tuyên bố \"đứng trên\" duy vật và duy tâm thực chất thường che giấu lập trường duy tâm hoặc bất khả tri."
    },
    {
      id: "TH1-076",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO5",
      question: "Có quan điểm cho rằng trong phát triển kinh tế hiện nay, chỉ cần ý chí quyết tâm và niềm tin tích cực là đủ tạo ra tăng trưởng đột phá bất chấp nguồn lực thực tế và quy luật thị trường. Luận điểm phản biện nào sau đây là đúng?",
      options: [
        "Niềm tin chủ quan có thể tự sáng tạo ra nguồn vốn và cơ sở vật chất mà không cần lao động",
        "Là biểu hiện duy ý chí; phát triển kinh tế phải tôn trọng quy luật và điều kiện vật chất",
        "Phải hạ thấp hoàn toàn vai trò của sáng tạo tinh thần và ý chí phấn đấu trong kinh doanh",
        "Các quy luật kinh tế khách quan chỉ tồn tại trong sách giáo khoa chứ không tác động thực tế"
      ],
      answer: 1,
      explain: "Quan điểm tuyệt đối hóa ý chí chủ quan rơi vào chủ nghĩa duy tâm, duy ý chí. Đường lối phát triển kinh tế thị trường định hướng XHCN ở Việt Nam luôn đòi hỏi kết hợp phát huy nhân tố con người với tôn trọng quy luật khách quan."
    },
    {
      id: "TH1-077",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO5",
      question: "Một số luận điệu xuyên tạc cho rằng mô hình kinh tế thị trường định hướng XHCN ở Việt Nam là \"mâu thuẫn phi lý\" vì đã hướng tới chủ nghĩa xã hội thì phải xóa bỏ hoàn toàn kinh tế thị trường theo khuôn mẫu cũ. Luận điểm phản biện nào phù hợp với tư duy biện chứng?",
      options: [
        "Kinh tế thị trường là sản phẩm riêng của chủ nghĩa tư bản nên không thể cải biến công cụ quản lý",
        "Việt Nam cần quay lại cơ chế kế hoạch hóa tập trung để giữ nguyên bản chất giáo điều cứng nhắc",
        "Đó là tư duy siêu hình; kinh tế thị trường là thành tựu chung cần vận dụng theo định hướng XHCN",
        "Thực chất nền kinh tế Việt Nam hoàn toàn không sử dụng bất kỳ công cụ điều tiết xã hội nào"
      ],
      answer: 2,
      explain: "Cách nhìn nhận máy móc coi mô hình cũ là bất biến là biểu hiện của tư duy siêu hình, giáo điều. Theo quan điểm biện chứng của Đảng ta, kinh tế thị trường là thành tựu chung của văn minh nhân loại được vận dụng sáng tạo phục vụ mục tiêu XHCN."
    },
    {
      id: "TH1-078",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO5",
      question: "Một quan điểm hoài nghi cực đoan cho rằng lịch sử xã hội vận động hoàn toàn hỗn loạn ngẫu nhiên, con người không thể nhận thức quy luật nên mọi chiến lược phát triển quốc gia đều vô nghĩa. Luận điểm phản biện nào sau đây là chuẩn xác?",
      options: [
        "Xã hội vận động theo quy luật khách quan mà con người nhận thức được qua thực tiễn và khoa học",
        "Quá trình phát triển đất nước chỉ phụ thuộc vào may rủi ngẫu nhiên chứ không thể hoạch định",
        "Chỉ có các lực lượng siêu nhiên ngoài lịch sử mới có thể điều khiển chiều hướng xã hội",
        "Mọi dự báo khoa học xã hội đều mang tính tuyệt đối bất biến ngay từ khi mới đề xuất"
      ],
      answer: 0,
      explain: "Phản bác thuyết bất khả tri và hoài nghi cực đoan, triết học Mác - Lênin khẳng định xã hội vận động theo quy luật khách quan; con người có khả năng nhận thức ngày càng sâu sắc quy luật đó để hoạch định đường lối phát triển đúng đắn."
    },
    {
      id: "TH1-079",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO5",
      question: "Có ý kiến cho rằng thế giới quan tôn giáo đã đủ đáp ứng nhu cầu tinh thần của sinh viên nên việc trang bị thế giới quan triết học khoa học ở đại học là thừa thãi. Luận điểm phản biện nào sau đây là đúng đắn?",
      options: [
        "Thế giới quan triết học Mác - Lênin có nhiệm vụ xóa bỏ mọi tự do tín ngưỡng của công dân",
        "Thế giới quan khoa học dựa trên tri thức lý tính và thực tiễn, giúp làm chủ tự nhiên, xã hội",
        "Triết học và tôn giáo hoàn toàn đồng nhất với nhau về cả phương pháp tiếp cận lẫn đối tượng",
        "Sinh viên đại học chỉ cần tiếp thu đức tin cảm tính thay cho năng lực tư duy phê phán khoa học"
      ],
      answer: 1,
      explain: "Trong khi tôn trọng quyền tự do tín ngưỡng của nhân dân, giáo dục đại học trang bị thế giới quan triết học duy vật biện chứng dựa trên cơ sở tri thức khoa học và thực tiễn để sinh viên có phương pháp luận đúng đắn cải tạo hiện thực."
    },
    {
      id: "TH1-080",
      chapter: 1,
      topic: "1.1. Triết học và vấn đề cơ bản của triết học",
      level: "CLO5",
      question: "Một quan điểm phiến diện cho rằng sự phát triển của Việt Nam hiện nay chỉ cần đo bằng tốc độ tăng trưởng GDP thuần túy mà không cần chú trọng công bằng xã hội, văn hóa và bảo vệ môi trường. Luận điểm phản biện nào là chuẩn xác theo triết học Mác - Lênin?",
      options: [
        "Tăng trưởng kinh tế và tiến bộ xã hội là hai lĩnh vực tách rời, cần ưu tiên tăng trưởng bất chấp môi trường",
        "Văn hóa và công bằng xã hội chỉ là kết quả phụ tự động nảy sinh mà không cần chính sách điều tiết",
        "Chỉ cần tập trung bảo tồn truyền thống tĩnh tại mà không cần đẩy mạnh tăng trưởng lực lượng sản xuất",
        "Phát triển xã hội là chỉnh thể biện chứng giữa kinh tế, văn hóa, con người và sinh thái theo định hướng XHCN"
      ],
      answer: 3,
      explain: "Đánh giá phát triển chỉ qua một chỉ số kinh tế đơn lẻ là cách tiếp cận siêu hình, phiến diện. Quan điểm Mác - Lênin và đường lối phát triển bền vững của Đảng khẳng định sự gắn kết biện chứng giữa tăng trưởng kinh tế với tiến bộ, công bằng xã hội, phát triển văn hóa và bảo vệ môi trường."
    },
    {
      id: "TH1-081",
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
      id: "TH1-082",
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
      id: "TH1-083",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Cơ sở thực tiễn chủ yếu nhất cho sự ra đời của triết học Mác vào những năm 40 của thế kỷ XIX là gì?",
      options: [
        "Sự xuất hiện và thực tiễn cách mạng của giai cấp vô sản với tư cách lực lượng chính trị - xã hội độc lập",
        "Sự ra đời của các trường đại học tổng hợp ở Đức",
        "Cuộc đấu tranh giành độc lập ở các thuộc địa châu Á",
        "Sự phát triển ổn định của chế độ phong kiến ở Tây Âu"
      ],
      answer: 0,
      explain: "Khi phương thức sản xuất tư bản chủ nghĩa phát triển, giai cấp vô sản xuất hiện trên vũ đài lịch sử như một lực lượng chính trị - xã hội độc lập. Thực tiễn cách mạng của giai cấp vô sản là cơ sở chủ yếu nhất cho sự ra đời triết học Mác."
    },
    {
      id: "TH1-084",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Triết học Mác - Lênin có hai chức năng cơ bản nào?",
      options: [
        "Chức năng lập pháp và chức năng phê bình nghệ thuật",
        "Chức năng giải thích và chức năng dự báo giá cả thị trường",
        "Chức năng giáo dục và chức năng quản lý hành chính",
        "Chức năng thế giới quan và chức năng phương pháp luận"
      ],
      answer: 3,
      explain: "Triết học Mác - Lênin thực hiện hai chức năng cơ bản là chức năng thế giới quan (thế giới quan duy vật biện chứng) và chức năng phương pháp luận (phương pháp luận duy vật biện chứng)."
    },
    {
      id: "TH1-085",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Đối tượng nghiên cứu của triết học Mác - Lênin là gì?",
      options: [
        "Giải quyết mối quan hệ giữa vật chất và ý thức trên lập trường duy vật biện chứng và nghiên cứu những quy luật chung nhất của tự nhiên, xã hội, tư duy",
        "Các quy luật kỹ thuật chuyên sâu trong sản xuất công nghiệp",
        "Lịch sử các triều đại phong kiến và tôn giáo cổ đại",
        "Chỉ nghiên cứu các hiện tượng tâm lý cá nhân"
      ],
      answer: 0,
      explain: "Đối tượng của triết học Mác - Lênin là giải quyết mối quan hệ giữa vật chất và ý thức trên lập trường duy vật biện chứng và nghiên cứu những quy luật vận động, phát triển chung nhất của tự nhiên, xã hội và tư duy."
    },
    {
      id: "TH1-086",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Theo giáo trình Triết học Mác – Lênin (2021), định nghĩa nào phản ánh đầy đủ nhất bản chất của triết học Mác – Lênin?",
      options: [
        "Hệ thống tri thức tổng hợp mọi ngành khoa học tự nhiên và xã hội nhằm thay thế các khoa học cụ thể trong nghiên cứu thế giới hiện thực",
        "Hệ thống quan điểm duy vật biện chứng về tự nhiên, xã hội và tư duy; thế giới quan, phương pháp luận khoa học của giai cấp công nhân",
        "Học thuyết kinh tế thuần túy chỉ nghiên cứu cơ chế vận hành giá trị thặng dư trong phương thức sản xuất tư bản chủ nghĩa ở Tây Âu",
        "Trào lưu tư tưởng nhân bản kế thừa nguyên vẹn chủ nghĩa duy vật siêu hình thế kỷ XVIII và phép biện chứng duy tâm cổ điển Đức"
      ],
      answer: 1,
      explain: "Triết học Mác – Lênin là hệ thống quan điểm duy vật biện chứng về tự nhiên, xã hội và tư duy, đóng vai trò là thế giới quan và phương pháp luận khoa học, cách mạng của giai cấp công nhân, nhân dân lao động và các lực lượng tiến bộ."
    },
    {
      id: "TH1-087",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Những phong trào đấu tranh nào của giai cấp công nhân châu Âu đầu thế kỷ XIX đánh dấu giai cấp vô sản đã trưởng thành thành lực lượng chính trị độc lập?",
      options: [
        "Cách mạng tư sản Pháp năm 1789, phong trào phá máy móc ở Luân Đôn năm 1795 và khởi nghĩa nông dân vùng Phổ năm 1806",
        "Cách mạng tháng Hai ở Pháp năm 1848, công xã Pari năm 1871 và phong trào bãi công của công nhân Nga năm 1905",
        "Khởi nghĩa thợ dệt ở Lion (Pháp) năm 1831 và 1834, phong trào Hiến chương ở Anh, khởi nghĩa thợ dệt Xilêdi (Đức) năm 1844",
        "Cuộc nổi dậy của thợ thủ công ở Viên năm 1815, phong trào hợp tác xã ở Tôlôdơ năm 1825 và khởi nghĩa Đêxambrít tại Nga"
      ],
      answer: 2,
      explain: "Ba phong trào tiêu biểu gồm khởi nghĩa của công nhân dệt ở Lion (Pháp) năm 1831 và 1834, phong trào Hiến chương ở Anh (cuối thập niên 1830–1840) và khởi nghĩa của thợ dệt Xilêdi (Đức) năm 1844 đã chứng tỏ giai cấp công nhân trở thành lực lượng chính trị độc lập."
    },
    {
      id: "TH1-088",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Trong triết học cổ điển Đức, C. Mác và Ph. Ăngghen đã trực tiếp kế thừa những giá trị tư tưởng cốt lõi nào từ hai nhà triết học tiêu biểu nhất?",
      options: [
        "Thuyết bất khả tri luận của I. Cantơ và chủ nghĩa duy vật máy móc của P. Hônbách thế kỷ XVIII",
        "Hệ thống lôgíc hình thức của Arixtốt và phép biện chứng duy tâm chủ quan của nhà triết học G. Phíchtơ",
        "Quan điểm nhị nguyên luận tâm – vật của R. Đềcáctơ và học thuyết đơn tử luận của G.W. Laibơnít",
        "\"Hạt nhân hợp lý\" trong phép biện chứng của G.W.F. Hêghen và chủ nghĩa duy vật của L. Phoiơbắc"
      ],
      answer: 3,
      explain: "Triết học cổ điển Đức là nguồn gốc lý luận trực tiếp nhất của triết học Mác, trong đó C. Mác và Ph. Ăngghen đã phê phán và kế thừa có chọn lọc \"hạt nhân hợp lý\" trong phép biện chứng của Hêghen cùng chủ nghĩa duy vật của Phoiơbắc."
    },
    {
      id: "TH1-089",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Hai nhà kinh tế chính trị học cổ điển Anh nào có đóng góp trực tiếp về lý luận giá trị lao động, trở thành tiền đề lý luận quan trọng cho sự ra đời chủ nghĩa Mác?",
      options: [
        "Ađam Xmít và Đavít Ricácđô",
        "Giăng Bátít Xây và Tômat Rôbơt Manthút",
        "Phrăngxoa Kênê và Pièrơ Giôdép Pruđông",
        "Giôn Mâyna Câynsơ và Phriđrích Phôn Haiếch"
      ],
      answer: 0,
      explain: "Kinh tế chính trị học cổ điển Anh với hai đại biểu xuất sắc là Ađam Xmít và Đavít Ricácđô đã xây dựng lý luận giá trị lao động và bước đầu phân tích bản chất giá trị, tạo cơ sở lý luận trực tiếp cho C. Mác phát triển học thuyết giá trị thặng dư và chủ nghĩa duy vật lịch sử."
    },
    {
      id: "TH1-090",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Những nhà tư tưởng nào được coi là đại biểu xuất sắc của chủ nghĩa xã hội không tưởng phê phán đầu thế kỷ XIX – một trong ba nguồn gốc lý luận của chủ nghĩa Mác?",
      options: [
        "Tômát Morơ, Tômadô Campanenla và Giăng Mêliê",
        "Hăngri đơ Xanh Ximông, Sáclơ Phuriê và Rôbớt Ôoen",
        "Grắcơ Babớp, Ôguýtxơ Blăngki và Phécnăng Látan",
        "Mikhain Bacunin, Piốt Crôpốtkin và Gioócgiơ Xôren"
      ],
      answer: 1,
      explain: "Chủ nghĩa xã hội không tưởng Pháp và Anh đầu thế kỷ XIX với ba đại biểu kiệt xuất là H. Xanh Ximông, Ch. Phuriê và R. Ôoen đã phê phán sâu sắc xã hội tư bản và dự báo nhiều nét về xã hội tương lai, trở thành nguồn gốc lý luận trực tiếp thứ ba của chủ nghĩa Mác."
    },
    {
      id: "TH1-091",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Ai là những nhà khoa học tự nhiên gắn với việc phát hiện Định luật bảo toàn và chuyển hóa năng lượng – một tiền đề khoa học cho sự ra đời triết học Mác?",
      options: [
        "M.J. Slâyđen và Th. Svannơ",
        "I. Niutơn và G. Galilê",
        "Ch. Đácuyn và G. Menđen",
        "J.R. Mayơ và J.P. Jun"
      ],
      answer: 3,
      explain: "Định luật bảo toàn và chuyển hóa năng lượng được J.R. Mayơ và J.P. Jun phát hiện vào những năm 40 thế kỷ XIX đã chứng minh các dạng vận động của vật chất không mất đi mà chuyển hóa lẫn nhau."
    },
    {
      id: "TH1-092",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Hai nhà bác học người Đức nào đã xây dựng Học thuyết tế bào (1838–1839), góp phần chứng minh sự thống nhất của thế giới sống?",
      options: [
        "Rôbớt Húc và Antôn van Lơvenhúc",
        "Lui Paxtơ và Rôbớt Côch",
        "Mátthiát Slâyđen và Thêôđo Svannơ",
        "Cac Vôn Linê và Giăng Bátít Lamác"
      ],
      answer: 2,
      explain: "M.J. Slâyđen (nghiên cứu tế bào thực vật, 1838) và Th. Svannơ (nghiên cứu tế bào động vật, 1839) đã xác lập Học thuyết tế bào, chứng tỏ mọi cơ thể sống phức tạp đều phát triển từ cấu trúc thống nhất là tế bào."
    },
    {
      id: "TH1-093",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Nhà khoa học nào đã công bố Học thuyết tiến hóa các loài thông qua tác phẩm \"Nguồn gốc các loài\" (1859), góp phần đập tan quan niệm siêu hình về tính bất biến của sinh vật?",
      options: [
        "Sáclơ Đácuyn",
        "Giăng Bátít Lamác",
        "Alếchxanđơ Phôn Humbolt",
        "Grêgo Menđen"
      ],
      answer: 0,
      explain: "Sáclơ Đácuyn đã xây dựng Học thuyết tiến hóa qua chọn lọc tự nhiên trong tác phẩm \"Nguồn gốc các loài\" (1859), bác bỏ quan niệm thần học và siêu hình về sự sáng tạo bất biến của các loài sinh vật."
    },
    {
      id: "TH1-094",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Nhân tố chủ quan nào giữ vai trò quyết định trực tiếp giúp C. Mác và Ph. Ăngghen sáng tạo nên triết học mới mang bản chất cách mạng và khoa học?",
      options: [
        "Xuất thân từ tầng lớp quý tộc giàu có và sự bảo trợ tài chính lâu dài của các nhà nước phong kiến châu Âu đương thời",
        "Thiên tài trí tuệ, hoạt động thực tiễn không mệt mỏi, lập trường giai cấp công nhân và tình bạn vĩ đại giữa hai ông",
        "Sự ủng hộ đồng thuận tuyệt đối của các trường phái triết học duy tâm và các giáo hội tôn giáo lớn tại Tây Âu",
        "Việc trực tiếp điều hành các tập đoàn công nghiệp lớn tại Anh để nắm giữ quyền lực chi phối thị trường lao động châu Âu"
      ],
      answer: 1,
      explain: "Ngoài điều kiện khách quan, nhân tố chủ quan quyết định sự ra đời của triết học Mác là thiên tài khoa học kết hợp hoạt động thực tiễn sâu rộng, lập trường giai cấp công nhân kiên định và tình bạn chiến đấu thủy chung giữa C. Mác và Ph. Ăngghen."
    },
    {
      id: "TH1-095",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Theo phân kỳ lịch sử trong giáo trình, quá trình hình thành và phát triển triết học Mác (do C. Mác và Ph. Ăngghen thực hiện) gồm ba thời kỳ chủ yếu nào?",
      options: [
        "Thời kỳ 1818–1835; thời kỳ 1835–1848; thời kỳ 1848–1883",
        "Thời kỳ 1842–1846; thời kỳ 1846–1871; thời kỳ 1871–1895",
        "Thời kỳ 1840–1845; thời kỳ 1845–1867; thời kỳ 1867–1917",
        "Thời kỳ 1841–1844; thời kỳ 1844–1848; thời kỳ 1848–1895"
      ],
      answer: 3,
      explain: "Triết học Mác trải qua ba thời kỳ chủ yếu: 1841–1844 (hình thành tư tưởng triết học với bước chuyển sang duy vật và cộng sản chủ nghĩa), 1844–1848 (đề xuất nguyên lý triết học duy vật biện chứng và duy vật lịch sử), 1848–1895 (bổ sung và phát triển toàn diện)."
    },
    {
      id: "TH1-096",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Đặc điểm nổi bật về mặt lập trường tư tưởng của C. Mác và Ph. Ăngghen trong thời kỳ 1841–1844 là gì?",
      options: [
        "Kiên trì bảo vệ toàn bộ hệ thống triết học pháp quyền duy tâm của Hêghen suốt thời kỳ làm báo ở Đức",
        "Chuyển từ chủ nghĩa thực chứng kinh nghiệm sang chủ nghĩa xã hội không tưởng kiểu Ôoen tại nước Anh",
        "Chuyển biến từ lập trường duy tâm và dân chủ cách mạng sang chủ nghĩa duy vật và chủ nghĩa cộng sản",
        "Chuyển từ lập trường vô chính phủ của Pruđông sang lập trường dân tộc chủ nghĩa Phổ bảo thủ"
      ],
      answer: 2,
      explain: "Trong những năm 1841–1844, qua thực tiễn hoạt động ở Báo sông Ranh và nghiên cứu khoa học, C. Mác và Ph. Ăngghen đã hoàn thành bước chuyển căn bản từ thế giới quan duy tâm, lập trường dân chủ cách mạng sang thế giới quan duy vật và lập trường cộng sản chủ nghĩa."
    },
    {
      id: "TH1-097",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Tác phẩm nào của C. Mác đăng trên \"Niên giám Pháp – Đức\" (đầu năm 1844) đánh dấu sự chuyển biến dứt khoát của ông sang lập trường duy vật và cộng sản chủ nghĩa?",
      options: [
        "Biện chứng của tự nhiên",
        "Sự khốn cùng của triết học",
        "Góp phần phê phán triết học pháp quyền của Hêghen – Lời nói đầu",
        "Nguồn gốc của gia đình, của chế độ tư hữu và của nhà nước"
      ],
      answer: 2,
      explain: "Trong \"Góp phần phê phán triết học pháp quyền của Hêghen – Lời nói đầu\" (1844), C. Mác đã phê phán triết học duy tâm Hêghen và lần đầu tiên chỉ rõ vai trò lịch sử của giai cấp vô sản như lực lượng vật chất thực hiện cuộc cách mạng giải phóng con người."
    },
    {
      id: "TH1-098",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Tác phẩm viết chung nào của C. Mác và Ph. Ăngghen (1845–1846) đã trình bày một cách có hệ thống những nguyên lý cơ bản của chủ nghĩa duy vật lịch sử?",
      options: [
        "Hệ tư tưởng Đức",
        "Bản thảo kinh tế – triết học năm 1844",
        "Phê phán Cương lĩnh Gôta",
        "Tình cảnh giai cấp công nhân Anh"
      ],
      answer: 0,
      explain: "Trong tác phẩm \"Hệ tư tưởng Đức\" (1845–1846), C. Mác và Ph. Ăngghen đã phê phán triệt để các đại biểu phái Hêghen trẻ cùng chủ nghĩa duy vật nửa vời của Phoiơbắc và trình bày hệ thống quan điểm duy vật về lịch sử."
    },
    {
      id: "TH1-099",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Tài liệu ngắn gồm 11 luận điểm do C. Mác viết năm 1845, được Ph. Ăngghen đánh giá là \"tài liệu đầu tiên chứa đựng mầm mống thiên tài của một thế giới quan mới\", có tên là gì?",
      options: [
        "Gia đình thần thánh",
        "Luận cương về Phoiơbắc",
        "Đấu tranh giai cấp ở Pháp",
        "Những nguyên lý của chủ nghĩa cộng sản"
      ],
      answer: 1,
      explain: "\"Luận cương về Phoiơbắc\" (11 luận điểm, viết mùa xuân 1845) đã khắc phục khiếm khuyết duy vật trực quan của Phoiơbắc và đặt nền tảng cho quan điểm thực tiễn trong triết học Mác."
    },
    {
      id: "TH1-100",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Tác phẩm nào công bố vào tháng 2 năm 1848 được coi là văn kiện cương lĩnh đầu tiên của chủ nghĩa Mác, đánh dấu sự chín muồi của thế giới quan mới?",
      options: [
        "Sự khốn cùng của triết học",
        "Bộ Tư bản (quyển I)",
        "Ngày 18 tháng Sương mù của Lui Bônapáctơ",
        "Tuyên ngôn của Đảng Cộng sản"
      ],
      answer: 3,
      explain: "\"Tuyên ngôn của Đảng Cộng sản\" (2/1848) do C. Mác và Ph. Ăngghen soạn thảo là cương lĩnh lý luận và hành động đầu tiên của phong trào cộng sản quốc tế, trình bày cô đọng toàn bộ thế giới quan duy vật biện chứng và duy vật lịch sử."
    },
    {
      id: "TH1-101",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Tác phẩm vĩ đại nhất của C. Mác xuất bản tập I năm 1867 không chỉ xây dựng kinh tế chính trị học vô sản mà còn chứng minh vững chắc chủ nghĩa duy vật lịch sử là tác phẩm nào?",
      options: [
        "Phê phán Cương lĩnh Gôta",
        "Nội chiến ở Pháp",
        "Chống Đuyrinh",
        "Bộ Tư bản"
      ],
      answer: 3,
      explain: "Trong \"Bộ Tư bản\" (tập I xuất bản năm 1867), C. Mác đã vận dụng mẫu mực phép biện chứng duy vật để vạch ra quy luật hình thành, vận động và diệt vong tất yếu của phương thức sản xuất tư bản chủ nghĩa."
    },
    {
      id: "TH1-102",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Hai tác phẩm kinh điển nào được Ph. Ăngghen viết trong giai đoạn 1848–1895 nhằm trình bày có hệ thống ba bộ phận của chủ nghĩa Mác và khái quát phép biện chứng trong tự nhiên?",
      options: [
        "\"Chống Đuyrinh\" và \"Biện chứng của tự nhiên\"",
        "\"Gia đình thần thánh\" và \"Hệ tư tưởng Đức\"",
        "\"Tuyên ngôn của Đảng Cộng sản\" và \"Làm gì?\"",
        "\"Góp phần phê phán kinh tế chính trị học\" và \"Bút ký triết học\""
      ],
      answer: 0,
      explain: "Trong giai đoạn 1848–1895, Ph. Ăngghen đã viết \"Chống Đuyrinh\" (trình bày hệ thống ba bộ phận cấu thành chủ nghĩa Mác) và \"Biện chứng của tự nhiên\" (khái quát các thành tựu khoa học tự nhiên dưới ánh sáng phép biện chứng duy vật)."
    },
    {
      id: "TH1-103",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Thời kỳ đầu trong hoạt động lý luận của V.I. Lênin nhằm bảo vệ chủ nghĩa Mác trước phái Dân túy và chuẩn bị đường lối cho cách mạng dân chủ tư sản kiểu mới ở Nga diễn ra vào khoảng thời gian nào?",
      options: [
        "Từ năm 1883 đến năm 1892",
        "Từ năm 1893 đến năm 1907",
        "Từ năm 1907 đến năm 1917",
        "Từ năm 1917 đến năm 1924"
      ],
      answer: 1,
      explain: "Thời kỳ 1893–1907 là giai đoạn V.I. Lênin bảo vệ và phát triển triết học Mác nhằm thành lập đảng mácxít ở Nga, đấu tranh chống chủ nghĩa duy tâm chủ quan của phái Dân túy và chuẩn bị lý luận cho cách mạng dân chủ tư sản kiểu mới."
    },
    {
      id: "TH1-104",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Tác phẩm nào của V.I. Lênin được viết trong những năm 1914–1916 tập trung nghiên cứu sâu sắc phép biện chứng duy vật và khẳng định quy luật mâu thuẫn là hạt nhân của phép biện chứng?",
      options: [
        "Những \"người bạn dân\" là thế nào và họ đấu tranh chống những người dân chủ – xã hội ra sao?",
        "Hai sách lược của Đảng Dân chủ – Xã hội trong cách mạng dân chủ",
        "Bút ký triết học",
        "Bệnh ấu trĩ \"tả khuynh\" trong phong trào cộng sản"
      ],
      answer: 2,
      explain: "Trong \"Bút ký triết học\" (1914–1916), V.I. Lênin đã phân tích 16 yếu tố của phép biện chứng, làm rõ quy luật thống nhất và đấu tranh của các mặt đối lập là hạt nhân của phép biện chứng và mối quan hệ thống nhất giữa phép biện chứng, lôgíc học và lý luận nhận thức."
    },
    {
      id: "TH1-105",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Tác phẩm nào của V.I. Lênin viết năm 1922 được xem như di chúc triết học bàn về liên minh chiến đấu giữa các nhà triết học duy vật và các nhà khoa học tự nhiên?",
      options: [
        "Sáng kiến vĩ đại",
        "Bàn về chế độ hợp tác xã",
        "Về tác dụng của chủ nghĩa duy vật chiến đấu",
        "Chủ nghĩa đế quốc, giai đoạn tột cùng của chủ nghĩa tư bản"
      ],
      answer: 2,
      explain: "\"Về tác dụng của chủ nghĩa duy vật chiến đấu\" (1922) là tác phẩm triết học cuối cùng của V.I. Lênin, nêu bật yêu cầu đoàn kết giữa những người cộng sản với các nhà khoa học tự nhiên chân chính nhằm chống chủ nghĩa duy tâm và bảo vệ thế giới quan khoa học."
    },
    {
      id: "TH1-106",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Tác phẩm nào của V.I. Lênin hoàn thành năm 1917 đã bảo vệ và phát triển học thuyết Mác về nguồn gốc, bản chất giai cấp của nhà nước và chuyên chính vô sản?",
      options: [
        "Làm gì?",
        "Nhà nước và cách mạng",
        "Một bước tiến, hai bước lùi",
        "Thà ít mà tốt"
      ],
      answer: 1,
      explain: "Trong tác phẩm \"Nhà nước và cách mạng\" (1917), V.I. Lênin bảo vệ học thuyết duy vật lịch sử về nhà nước trước sự xuyên tạc của chủ nghĩa cơ hội, làm rõ bản chất giai cấp của nhà nước và con đường đập tan bộ máy nhà nước tư sản để xây dựng nhà nước kiểu mới."
    },
    {
      id: "TH1-107",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Chức năng thế giới quan của triết học Mác – Lênin có nội dung cốt lõi là gì?",
      options: [
        "Cung cấp các phương pháp tính toán thống kê định lượng chuyên sâu cho mọi ngành kinh tế và kỹ thuật công nghiệp hiện đại",
        "Dự báo chính xác từng biến động ngắn hạn của giá cả hàng hóa và lãi suất trên thị trường tài chính quốc tế đương đại",
        "Thay thế hoàn toàn chức năng giáo dục đạo đức truyền thống cùng hệ thống quy phạm pháp luật trong hoạt động quản lý nhà nước",
        "Trang bị hệ thống quan điểm duy vật biện chứng giúp con người nhận thức đúng đắn thế giới và vị trí, vai trò của bản thân"
      ],
      answer: 3,
      explain: "Chức năng thế giới quan của triết học Mác – Lênin giúp con người hình thành cách nhìn nhận khoa học, duy vật biện chứng về tự nhiên, xã hội, bản thân con người và định hướng thái độ, mục tiêu hành động đúng đắn."
    },
    {
      id: "TH1-108",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO1",
      question: "Đặc điểm cơ bản của chức năng phương pháp luận trong triết học Mác – Lênin là gì?",
      options: [
        "Trang bị hệ thống nguyên tắc phương pháp luận chung nhất định hướng nhận thức và thực tiễn của con người",
        "Cung cấp bộ quy tắc lôgíc hình thức cố định nhằm thay thế hoàn toàn phương pháp thực nghiệm trong phòng thí nghiệm",
        "Cung cấp quy trình thao tác kỹ thuật cụ thể áp dụng trực tiếp vào dây chuyền sản xuất công nghiệp tự động hóa",
        "Cung cấp công cụ định lượng toán học chuyên biệt dùng để phân tích cấu trúc tế bào và phản ứng hóa học"
      ],
      answer: 0,
      explain: "Triết học Mác – Lênin thực hiện chức năng phương pháp luận chung nhất thông qua hệ thống các nguyên lý, quy luật và phạm trù phổ biến làm định hướng cho quá trình nhận thức và hoạt động cải tạo thực tiễn."
    },
    {
      id: "TH1-109",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Thực chất cuộc cách mạng trong triết học do C. Mác và Ph. Ăngghen thực hiện thể hiện ở điểm cốt lõi nào?",
      options: [
        "Sao chép nguyên vẹn phép biện chứng duy tâm của Hegel và chủ nghĩa duy vật của Feuerbach",
        "Chỉ nghiên cứu các quy luật tự nhiên mà không bàn đến lịch sử xã hội",
        "Khắc phục tính trực quan, siêu hình của duy vật cũ và tính duy tâm của phép biện chứng cũ, sáng tạo ra chủ nghĩa duy vật biện chứng và duy vật lịch sử",
        "Loại bỏ hoàn toàn triết học khỏi đời sống chính trị - xã hội"
      ],
      answer: 2,
      explain: "C. Mác và Ph. Ăngghen khắc phục tính trực quan, siêu hình của chủ nghĩa duy vật cũ và tính duy tâm, thần bí của phép biện chứng duy tâm, thống nhất chủ nghĩa duy vật với phép biện chứng và mở rộng sang nhận thức lịch sử xã hội."
    },
    {
      id: "TH1-110",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Ba phát minh khoa học tự nhiên (bảo toàn năng lượng, tế bào, tiến hóa) có ý nghĩa triết học gì đối với sự ra đời của triết học Mác?",
      options: [
        "Cung cấp cơ sở khoa học tự nhiên cho thấy tính thống nhất vật chất, mối liên hệ và sự phát triển biện chứng trong giới tự nhiên",
        "Khẳng định mọi hiện tượng sinh học đều do lực lượng siêu nhiên tạo ra",
        "Chứng minh giới tự nhiên tồn tại cô lập, bất biến vĩnh viễn",
        "Chứng minh nguyên tử là hạt nhỏ nhất không thể phân chia"
      ],
      answer: 0,
      explain: "Ba phát minh chứng minh giới tự nhiên có mối liên hệ phổ biến, vận động, chuyển hóa và phát triển từ thấp đến cao, qua đó bác bỏ quan điểm duy tâm và siêu hình, tạo tiền đề khoa học cho phép biện chứng duy vật."
    },
    {
      id: "TH1-111",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Trong giai đoạn V.I. Lênin phát triển triết học Mác, tác phẩm \"Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán\" (1909) giải quyết nhiệm vụ trọng tâm nào?",
      options: [
        "Tổng kết kinh nghiệm xây dựng chủ nghĩa xã hội sau năm 1917",
        "Bảo vệ và phát triển chủ nghĩa duy vật biện chứng trước cuộc khủng hoảng vật lý học đầu thế kỷ XX và sự tấn công của chủ nghĩa duy tâm mới",
        "Phân tích đặc điểm của chế độ phong kiến phương Đông",
        "Trình bày học thuyết giá trị thặng dư trong kinh tế học"
      ],
      answer: 1,
      explain: "Trong bối cảnh cuộc khủng hoảng vật lý học cuối thế kỷ XIX - đầu thế kỷ XX, V.I. Lênin viết \"Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán\" để phê phán chủ nghĩa duy tâm Makhơ, tổng kết thành tựu khoa học tự nhiên và nêu định nghĩa kinh điển về vật chất."
    },
    {
      id: "TH1-112",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Vì sao sự ra đời của triết học Mác đã chấm dứt tham vọng coi \"triết học là khoa học của các khoa học\"?",
      options: [
        "Vì triết học Mác phủ nhận giá trị của mọi môn khoa học cụ thể",
        "Vì triết học Mác hòa tan hoàn toàn vào vật lý học và toán học",
        "Vì triết học Mác chỉ còn nghiên cứu các vấn đề đạo đức học",
        "Vì triết học Mác xác định rõ ranh giới nghiên cứu những quy luật chung nhất, không làm thay nhiệm vụ của các khoa học chuyên ngành"
      ],
      answer: 3,
      explain: "Triết học Hegel là học thuyết cuối cùng mang tham vọng \"khoa học của các khoa học\". Triết học Mác đoạn tuyệt quan niệm đó, xác định đối tượng là các quy luật chung nhất của tự nhiên, xã hội và tư duy, đứng trên cơ sở liên minh bình đẳng với các khoa học cụ thể."
    },
    {
      id: "TH1-113",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Vì sao sự phát triển mạnh mẽ của đại công nghiệp tư bản chủ nghĩa ở Tây Âu những năm 40 thế kỷ XIX tạo ra đòi hỏi khách quan cho sự ra đời của triết học Mác?",
      options: [
        "Vì nó làm bộc lộ gay gắt mâu thuẫn nội tại của chủ nghĩa tư bản, đòi hỏi lý luận khoa học dẫn đường cho giai cấp công nhân",
        "Vì sự bùng nổ thương mại buộc các nhà nước phong kiến phải tài trợ trực tiếp cho việc xây dựng một học thuyết cộng sản khoa học",
        "Vì kinh tế thủ công nghiệp hoàn toàn biến mất làm triệt tiêu mọi cơ sở vật chất của các trào lưu triết học duy tâm cổ điển Đức",
        "Vì nền đại công nghiệp đã xóa bỏ hoàn toàn mọi mâu thuẫn xã hội nên cần triết học để ca ngợi trật tự tư bản vĩnh cửu mãi mãi"
      ],
      answer: 0,
      explain: "Đại công nghiệp tư bản chủ nghĩa làm cho phương thức sản xuất tư bản bộc lộ mâu thuẫn sâu sắc và đưa giai cấp công nhân lên vũ đài lịch sử; thực tiễn đấu tranh đó đòi hỏi phải có một lý luận khoa học cách mạng dẫn đường."
    },
    {
      id: "TH1-114",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "C. Mác và Ph. Ăngghen đã cải tạo căn bản triết học cổ điển Đức (Hêghen và Phoiơbắc) như thế nào để thực hiện bước chuyển cách mạng trong triết học?",
      options: [
        "Giữ nguyên ý niệm tuyệt đối của Hêghen làm điểm xuất phát và bổ sung thêm thuyết nhân bản tôn giáo của Phoiơbắc vào nghiên cứu lịch sử xã hội",
        "Gạt bỏ tính duy tâm thần bí của Hêghen và tính siêu hình, duy tâm lịch sử của Phoiơbắc để thống nhất chủ nghĩa duy vật và phép biện chứng",
        "Loại bỏ hoàn toàn phép biện chứng vì mang tính duy tâm và chỉ giữ lại phương pháp siêu hình trong nhận thức giới tự nhiên của L. Phoiơbắc",
        "Chuyển toàn bộ hệ thống phạm trù của Hêghen sang lĩnh vực sinh học tiến hóa và tách rời chủ nghĩa duy vật khỏi hoạt động thực tiễn xã hội"
      ],
      answer: 1,
      explain: "C. Mác và Ph. Ăngghen không tiếp thu thụ động mà cải tạo phép biện chứng của Hêghen trên nền tảng duy vật, đồng thời khắc phục tính siêu hình và duy tâm lịch sử của Phoiơbắc để sáng tạo ra chủ nghĩa duy vật biện chứng."
    },
    {
      id: "TH1-115",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Điểm khác biệt căn bản về mặt thế giới quan lịch sử giữa chủ nghĩa xã hội khoa học của C. Mác – Ph. Ăngghen với chủ nghĩa xã hội không tưởng Pháp – Anh là gì?",
      options: [
        "Chủ nghĩa Mác từ chối phê phán những bất công của chế độ tư bản để tập trung hoàn toàn vào việc tu dưỡng đạo đức cá nhân",
        "Chủ nghĩa Mác coi ý muốn chủ quan của các bậc minh quân sáng suốt là động lực trực tiếp xóa bỏ chế độ tư hữu tư bản chủ nghĩa",
        "Chủ nghĩa Mác chủ trương xây dựng các cộng đồng thí nghiệm biệt lập trong lòng chủ nghĩa tư bản bằng nguồn vốn từ thiện của giới chủ",
        "Chủ nghĩa Mác tìm ra quy luật kinh tế – xã hội khách quan và sứ mệnh giai cấp công nhân, thay vì trông chờ vào thuyết giáo đạo đức"
      ],
      answer: 3,
      explain: "Các nhà không tưởng dù phê phán sâu sắc chủ nghĩa tư bản nhưng không phát hiện được quy luật vận động nội tại của xã hội và sứ mệnh lịch sử của giai cấp công nhân; chủ nghĩa Mác khắc phục triệt để hạn chế đó."
    },
    {
      id: "TH1-116",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Việc đứng vững trên lập trường giai cấp công nhân có ý nghĩa gì đối với khả năng khám phá chân lý khách quan trong triết học của C. Mác và Ph. Ăngghen?",
      options: [
        "Khiến triết học chỉ phản ánh lợi ích hẹp hòi của một nhóm nghề nghiệp và tách rời khỏi các quy luật chung của giới tự nhiên",
        "Làm triết học trở thành công cụ tuyên truyền đơn thuần không cần đối chiếu với các dữ kiện khoa học cụ thể và thực tiễn sản xuất",
        "Giúp hai ông vượt qua giới hạn tư tưởng tư sản, thống nhất lợi ích giải phóng giai cấp công nhân với việc nhận thức chân lý lịch sử",
        "Cho phép thay thế toàn bộ quá trình nghiên cứu thực chứng khách quan bằng niềm tin đạo đức vào tương lai của một xã hội công bằng"
      ],
      answer: 2,
      explain: "Lợi ích căn bản của giai cấp công nhân phù hợp với xu hướng vận động khách quan của lịch sử; do đó đứng trên lập trường giai cấp công nhân giúp C. Mác và Ph. Ăngghen đạt tới sự thống nhất giữa tính cách mạng và tính khoa học."
    },
    {
      id: "TH1-117",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Luận điểm thứ 11 trong \"Luận cương về Phoiơbắc\": \"Các nhà triết học đã chỉ giải thích thế giới bằng nhiều cách khác nhau, song vấn đề là cải tạo thế giới\" khẳng định bản chất mới nào của triết học Mác?",
      options: [
        "Triết học Mác đặt thực tiễn cải tạo thế giới làm mục đích tối cao, thống nhất lý luận khoa học với thực tiễn cách mạng",
        "Triết học Mác coi việc chiêm nghiệm tư duy trừu tượng trong các trường đại học là hình thức biểu hiện cao nhất của tự do con người",
        "Triết học Mác khẳng định chỉ có thể cải tạo xã hội bằng hành động tự phát mà không cần hệ thống lý luận khoa học dẫn đường",
        "Triết học Mác bác bỏ hoàn toàn nhiệm vụ nhận thức lý luận trừu tượng để chỉ thực hiện các hoạt động sản xuất vật chất thuần túy"
      ],
      answer: 0,
      explain: "Luận điểm 11 đánh dấu bước ngoặt căn bản: triết học không dừng lại ở việc giải thích thế giới một cách thụ động mà phải trở thành vũ khí tinh thần định hướng thực tiễn cách mạng cải tạo tự nhiên và xã hội."
    },
    {
      id: "TH1-118",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Vì sao việc sáng tạo ra chủ nghĩa duy vật lịch sử được đánh giá là thành tựu vĩ đại nhất trong cuộc cách mạng triết học do C. Mác và Ph. Ăngghen thực hiện?",
      options: [
        "Vì nó chứng minh mọi biến cố lịch sử xã hội loài người đều do tác động cơ học trực tiếp của khí hậu, thổ nhưỡng và địa hình tự nhiên quy định",
        "Vì nó giải thích lịch sử xã hội từ tồn tại xã hội, đuổi chủ nghĩa duy tâm ra khỏi nơi ẩn náu cuối cùng và làm chủ nghĩa duy vật trở nên triệt để",
        "Vì nó tách rời hoàn toàn lịch sử xã hội loài người khỏi các quy luật vận động vật chất để nghiên cứu riêng lịch sử phát triển của tư tưởng",
        "Vì nó khẳng định ý thức chính trị và các học thuyết tôn giáo là nền tảng quyết định phương thức sản xuất vật chất của mỗi thời đại lịch sử"
      ],
      answer: 1,
      explain: "Trước Mác, ngay cả các nhà duy vật kiệt xuất cũng rơi vào duy tâm khi giải thích xã hội; chủ nghĩa duy vật lịch sử mở rộng chủ nghĩa duy vật biện chứng vào lĩnh vực xã hội, làm cho chủ nghĩa duy vật trở nên triệt để và hoàn bị."
    },
    {
      id: "TH1-119",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Mối quan hệ biện chứng giữa tính đảng và tính khoa học trong triết học Mác – Lênin được hiểu đúng nhất như thế nào?",
      options: [
        "Tính đảng và tính khoa học luôn loại trừ lẫn nhau nên cần giảm nhẹ tính khoa học để bảo đảm lập trường chính trị kiên định",
        "Tính khoa học chỉ tồn tại trong nghiên cứu giới tự nhiên, còn tính đảng chỉ tồn tại trong tuyên truyền đường lối chính trị xã hội",
        "Tính đảng vô sản dựa trên nhận thức đúng quy luật khách quan, và tính khoa học càng sâu sắc càng củng cố lập trường cách mạng",
        "Tính đảng cho phép áp đặt kết luận tư tưởng chủ quan lên hiện thực khách quan bất chấp kết quả kiểm chứng của thực tiễn lịch sử"
      ],
      answer: 2,
      explain: "Triết học Mác – Lênin thống nhất hữu cơ giữa tính đảng và tính khoa học: vì lợi ích giai cấp công nhân gắn liền với tiến bộ lịch sử nên càng tôn trọng quy luật khách quan, triết học càng có sức mạnh cách mạng chân chính."
    },
    {
      id: "TH1-120",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Vì sao khẳng định triết học Mác – Lênin là một học thuyết \"mở\", mang bản chất sáng tạo chứ không phải giáo điều khép kín?",
      options: [
        "Vì các nguyên lý cơ bản của triết học Mác – Lênin không có giá trị ổn định lâu dài và có thể bị thay thế tùy tiện theo từng sở thích cá nhân",
        "Vì triết học Mác – Lênin dung hợp mọi trường phái duy tâm hiện đại vào hệ thống lý luận của mình để mở rộng phạm vi ảnh hưởng xã hội",
        "Vì C. Mác và Ph. Ăngghen chưa hoàn thiện bất kỳ quy luật phổ biến nào nên các thế hệ sau phải tự viết lại toàn bộ hệ thống từ đầu",
        "Vì nó xuất phát từ thực tiễn luôn vận động và thành tựu khoa học mới, đòi hỏi liên tục được tổng kết, bổ sung và phát triển"
      ],
      answer: 3,
      explain: "Theo bản chất phép biện chứng duy vật, thế giới và thực tiễn xã hội luôn biến đổi; do đó triết học Mác – Lênin không bao giờ coi mình là chân lý tuyệt đỉnh đã khép kín mà luôn tự làm giàu qua tổng kết thực tiễn và khoa học mới."
    },
    {
      id: "TH1-121",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Giá trị triết học nổi bật của tác phẩm \"Bộ Tư bản\" trong thời kỳ 1848–1895 thể hiện ở điểm nào?",
      options: [
        "Chỉ cung cấp số liệu thống kê thương mại tại Anh thế kỷ XIX mà không đề cập đến các phạm trù và quy luật triết học phổ biến",
        "Vận dụng mẫu mực phép biện chứng duy vật phân tích chủ nghĩa tư bản, đưa chủ nghĩa duy vật lịch sử thành khoa học được chứng minh chặt chẽ",
        "Thay thế hoàn toàn chủ nghĩa duy vật lịch sử bằng học thuyết cân bằng cung – cầu của trường phái kinh tế học cổ điển nước Anh",
        "Chứng minh phép biện chứng duy vật chỉ áp dụng được cho lĩnh vực lưu thông tiền tệ chứ không phù hợp với phân tích lịch sử xã hội"
      ],
      answer: 1,
      explain: "Qua việc giải phẫu phương thức sản xuất tư bản chủ nghĩa trong \"Bộ Tư bản\", C. Mác đã áp dụng lôgíc biện chứng từ trừu tượng đến cụ thể và chứng minh đầy sức thuyết phục các quy luật của chủ nghĩa duy vật lịch sử."
    },
    {
      id: "TH1-122",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Trong \"Bút ký triết học\" (1914–1916), V.I. Lênin đã phát triển phép biện chứng duy vật ở luận điểm lý luận sâu sắc nào?",
      options: [
        "Chỉ ra quy luật mâu thuẫn là hạt nhân của phép biện chứng và sự thống nhất giữa phép biện chứng, lôgíc học, lý luận nhận thức",
        "Khẳng định phép biện chứng chỉ là công cụ tu từ dùng trong tranh luận nghị trường chứ không có giá trị nhận thức khoa học khách quan",
        "Đề nghị tách rời hoàn toàn lý luận nhận thức duy vật khỏi các quy luật phổ biến của phép biện chứng để dễ áp dụng vào thực tiễn",
        "Xem sự phủ định sạch trơn cái cũ là hình thức phát triển duy nhất giúp các sự vật, hiện tượng chuyển hóa căn bản về mặt chất"
      ],
      answer: 0,
      explain: "Trong \"Bút ký triết học\", V.I. Lênin đã nghiên cứu sâu 16 yếu tố của phép biện chứng, chỉ ra hạt nhân của phép biện chứng là quy luật mâu thuẫn và luận chứng sự thống nhất giữa phép biện chứng, lôgíc học và lý luận nhận thức."
    },
    {
      id: "TH1-123",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Việc V.I. Lênin đề xuất và chỉ đạo thực hiện Chính sách kinh tế mới (NEP) năm 1921 thể hiện ý nghĩa triết học sâu sắc nào?",
      options: [
        "Thể hiện sự thoái lui vĩnh viễn khỏi mục tiêu xây dựng chủ nghĩa xã hội để quay trở lại mô hình chủ nghĩa tư bản tự do cạnh tranh",
        "Chứng tỏ ý chí chủ quan của bộ máy nhà nước có thể bỏ qua hoàn toàn trình độ thấp của lực lượng sản xuất bằng mệnh lệnh hành chính",
        "Thể hiện tư duy biện chứng linh hoạt, tôn trọng quy luật khách quan của thời kỳ quá độ, sử dụng kinh tế hàng hóa xây dựng cơ sở vật chất CNXH",
        "Khẳng định mọi thành phần kinh tế tư nhân đều tự phát chuyển hóa thành kinh tế xã hội chủ nghĩa mà không cần vai trò điều tiết của nhà nước"
      ],
      answer: 2,
      explain: "Chính sách kinh tế mới (NEP) là mẫu mực vận dụng phép biện chứng duy vật vào thực tiễn xây dựng chủ nghĩa xã hội ở nước có nền kinh tế tiểu nông: phát triển lực lượng sản xuất thông qua kinh tế nhiều thành phần dưới sự điều tiết của nhà nước vô sản."
    },
    {
      id: "TH1-124",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Trong tác phẩm \"Về tác dụng của chủ nghĩa duy vật chiến đấu\" (1922), vì sao V.I. Lênin nhấn mạnh sự liên minh giữa triết học duy vật biện chứng với khoa học tự nhiên?",
      options: [
        "Vì các nhà khoa học tự nhiên cần chuyển toàn bộ sang nghiên cứu triết học để thay thế đội ngũ cán bộ lý luận chuyên trách của Đảng",
        "Vì triết học duy vật có thể trực tiếp suy diễn ra mọi định luật vật lý và sinh học mà không cần thông qua thực nghiệm khoa học",
        "Vì liên minh đó giúp nhà nước thống nhất mọi ngành khoa học tự nhiên thành một giáo trình triết học chung duy nhất trong hệ thống giáo dục",
        "Vì khoa học tự nhiên cần thế giới quan duy vật để chống duy tâm, còn triết học cần khái quát thành tựu khoa học tự nhiên để phát triển"
      ],
      answer: 3,
      explain: "V.I. Lênin chỉ rõ mối quan hệ hai chiều: khoa học tự nhiên cần cơ sở thế giới quan và phương pháp luận duy vật biện chứng vững chắc để chống lại sự xâm nhập của chủ nghĩa duy tâm, còn triết học duy vật phải luôn tổng kết phát minh khoa học mới."
    },
    {
      id: "TH1-125",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Điểm phân biệt cơ bản về đối tượng nghiên cứu giữa triết học Mác – Lênin và các khoa học cụ thể là gì?",
      options: [
        "Triết học Mác – Lênin nghiên cứu quy luật phổ biến nhất của tự nhiên, xã hội và tư duy; khoa học cụ thể nghiên cứu quy luật đặc thù từng lĩnh vực",
        "Triết học Mác – Lênin chỉ sử dụng suy luận chủ quan, còn các khoa học cụ thể chỉ sử dụng phương pháp lịch sử và khảo cổ học thực địa",
        "Triết học Mác – Lênin nghiên cứu những hiện tượng siêu nhiên phi vật chất, còn các khoa học cụ thể nghiên cứu thế giới vật chất hữu hình quanh ta",
        "Triết học Mác – Lênin chỉ nghiên cứu tư duy trừu tượng thuần túy, còn các khoa học cụ thể chỉ nghiên cứu lịch sử xã hội loài người qua từng thời kỳ"
      ],
      answer: 0,
      explain: "Triết học Mác – Lênin xác định rõ đối tượng của mình là giải quyết mối quan hệ giữa vật chất và ý thức trên lập trường duy vật biện chứng và nghiên cứu những quy luật phổ biến nhất, không làm thay nhiệm vụ nghiên cứu quy luật riêng của các khoa học cụ thể."
    },
    {
      id: "TH1-126",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Sự khác biệt giữa phương pháp luận chung nhất của triết học Mác – Lênin với phương pháp luận bộ môn (chuyên ngành) thể hiện ở điểm nào?",
      options: [
        "Phương pháp luận bộ môn có tính khái quát cao hơn và quy định ngược lại nội dung các quy luật phổ biến của triết học Mác – Lênin",
        "Phương pháp luận triết học chỉ áp dụng cho lĩnh vực văn hóa nghệ thuật; còn phương pháp luận bộ môn chỉ áp dụng cho toán học và tin học ứng dụng",
        "Phương pháp luận triết học có thể thay thế hoàn toàn các kỹ thuật đo đạc thí nghiệm và mô phỏng số của từng ngành khoa học chuyên sâu",
        "Phương pháp luận triết học cung cấp nguyên tắc định hướng phổ quát; còn phương pháp luận bộ môn cụ thể hóa quy trình đặc thù của từng ngành"
      ],
      answer: 3,
      explain: "Trong hệ thống phương pháp luận, phương pháp luận triết học Mác – Lênin giữ vai trò phương pháp luận chung nhất (định hướng thế giới quan và nguyên tắc tư duy phổ biến), làm nền tảng định hướng cho phương pháp luận liên ngành và bộ môn."
    },
    {
      id: "TH1-127",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Mối quan hệ thống nhất giữa chức năng thế giới quan và chức năng phương pháp luận trong triết học Mác – Lênin biểu hiện như thế nào?",
      options: [
        "Hai chức năng này tồn tại tách rời độc lập với nhau: thế giới quan chỉ phục vụ niềm tin tinh thần, còn phương pháp luận chỉ phục vụ sản xuất vật chất",
        "Thế giới quan duy vật biện chứng là cơ sở hình thành nguyên tắc phương pháp luận; ngược lại, phương pháp luận đúng góp phần củng cố thế giới quan",
        "Chức năng phương pháp luận đối lập với chức năng thế giới quan vì phương pháp luôn biến đổi theo thực tiễn còn thế giới quan hoàn toàn bất biến",
        "Chỉ có chức năng phương pháp luận giữ vai trò khoa học khách quan, còn chức năng thế giới quan mang tính chất niềm tin tôn giáo thuần túy"
      ],
      answer: 1,
      explain: "Trong triết học Mác – Lênin, thế giới quan và phương pháp luận thống nhất chặt chẽ: cách nhìn nhận bản chất thế giới như thế nào sẽ quy định phương pháp tiếp cận và cải tạo thế giới như thế ấy."
    },
    {
      id: "TH1-128",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Vì sao nói tính nhân đạo cộng sản là đặc trưng bản chất sâu sắc xuyên suốt toàn bộ triết học Mác – Lênin?",
      options: [
        "Vì học thuyết này kêu gọi lòng thương hại từ thiện tự nguyện của giai cấp thống trị nhằm xoa dịu xung đột xã hội đương thời",
        "Vì học thuyết này coi hạnh phúc cá nhân tách rời hoàn toàn sự phát triển của cộng đồng và các điều kiện kinh tế – xã hội lịch sử",
        "Vì mục tiêu cao nhất của toàn bộ lý luận và thực tiễn là xóa bỏ áp bức, bóc lột, tha hóa để giải phóng con người toàn diện",
        "Vì học thuyết này khẳng định mọi mâu thuẫn đối kháng giai cấp đều có thể giải quyết bằng lời khuyên đạo đức trừu tượng chung chung"
      ],
      answer: 2,
      explain: "Khác với chủ nghĩa nhân đạo trừu tượng, tính nhân đạo cộng sản của triết học Mác – Lênin chỉ ra con đường hiện thực là xóa bỏ chế độ người bóc lột người, tạo điều kiện cho sự phát triển tự do của mỗi người là điều kiện cho sự phát triển tự do của tất cả mọi người."
    },
    {
      id: "TH1-129",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO2",
      question: "Quá trình Đảng Cộng sản Việt Nam vận dụng và phát triển triết học Mác – Lênin trong giai đoạn từ năm 1924 đến nay mang ý nghĩa lý luận cốt lõi nào?",
      options: [
        "Sao chép máy móc nguyên bản mô hình xây dựng chủ nghĩa xã hội của nước ngoài vào điều kiện cụ thể của đất nước Việt Nam",
        "Tách rời hoàn toàn tư tưởng Hồ Chí Minh và truyền thống văn hóa dân tộc khỏi hệ thống nguyên lý phổ biến của triết học Mác – Lênin",
        "Thu hẹp phạm vi áp dụng triết học Mác – Lênin chỉ trong lĩnh vực văn hóa tư tưởng mà bỏ qua cải cách cơ chế quản lý kinh tế",
        "Bổ sung, làm phong phú lý luận mácxít qua thực tiễn cách mạng giải phóng dân tộc và công cuộc Đổi mới xây dựng CNXH"
      ],
      answer: 3,
      explain: "Qua thực tiễn lãnh đạo cách mạng Việt Nam và hơn 35 năm Đổi mới, Đảng Cộng sản Việt Nam đã vận dụng sáng tạo triết học Mác – Lênin, đóng góp những kinh nghiệm và nhận thức mới có giá trị lý luận vào kho tàng tư tưởng mácxít hiện đại."
    },
    {
      id: "TH1-130",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO3",
      question: "Sinh viên vận dụng tốt nhất chức năng phương pháp luận của triết học Mác - Lênin vào nghiên cứu khoa học chuyên ngành bằng cách nào?",
      options: [
        "Học thuộc lòng các khái niệm triết học để thay thế dữ liệu thí nghiệm chuyên ngành",
        "Áp đặt các khẩu hiệu chính trị vào kết quả đo đạc tự nhiên",
        "Sử dụng các nguyên lý, quy luật chung nhất làm định hướng tiếp cận khách quan, toàn diện và phát triển khi nghiên cứu chuyên môn",
        "Chỉ nghiên cứu lý thuyết thuần túy, tách rời thực tiễn nghề nghiệp"
      ],
      answer: 2,
      explain: "Phương pháp luận duy vật biện chứng không thay thế khoa học cụ thể mà trang bị phương pháp tư duy chung nhất (khách quan, toàn diện, lịch sử - cụ thể, phát triển) để tiếp cận và giải quyết đúng các vấn đề khoa học và thực tiễn."
    },
    {
      id: "TH1-131",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO3",
      question: "Trong bối cảnh cuộc Cách mạng công nghiệp lần thứ tư và chuyển đổi số hiện nay, triết học Mác - Lênin phát huy vai trò gì đối với định hướng phát triển xã hội?",
      options: [
        "Trực tiếp lập trình các thuật toán trí tuệ nhân tạo thay kỹ sư công nghệ",
        "Cung cấp cơ sở thế giới quan và phương pháp luận khoa học để phân tích xu hướng phát triển xã hội, đặt con người làm trung tâm",
        "Kêu gọi từ chối công nghệ mới để bảo toàn phương thức sản xuất cũ",
        "Chỉ có giá trị tư liệu lịch sử đối với thế kỷ XIX"
      ],
      answer: 1,
      explain: "Triết học Mác - Lênin là cơ sở thế giới quan, phương pháp luận khoa học và cách mạng giúp phân tích đúng xu hướng phát triển của xã hội trong điều kiện cách mạng khoa học - công nghệ hiện đại, gắn tiến bộ kỹ thuật với giải phóng và phát triển con người."
    },
    {
      id: "TH1-132",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO3",
      question: "Vận dụng bài học thống nhất giữa lý luận và thực tiễn của triết học Mác - Lênin, một sinh viên cần giải quyết tình trạng học lý thuyết suông như thế nào?",
      options: [
        "Gắn việc nắm vững nguyên lý lý luận với thực tập nghề nghiệp, nghiên cứu thực tế và tự kiểm nghiệm qua hành động",
        "Tách biệt hoàn toàn kiến thức nhà trường với đời sống xã hội",
        "Chỉ ghi chép đầy đủ bài giảng để đối phó kỳ thi",
        "Bỏ qua việc học lý thuyết nền tảng, chỉ làm theo kinh nghiệm cảm tính"
      ],
      answer: 0,
      explain: "Triết học Mác - Lênin thống nhất chặt chẽ giữa lý luận và thực tiễn: lý luận soi đường cho thực tiễn, còn thực tiễn là cơ sở, động lực và tiêu chuẩn kiểm nghiệm lý luận."
    },
    {
      id: "TH1-133",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO3",
      question: "Vận dụng chức năng thế giới quan duy vật biện chứng của triết học Mác – Lênin, một nhóm nghiên cứu y sinh khi đối diện với một dịch bệnh mới xuất hiện cần hành động như thế nào?",
      options: [
        "Giữ nguyên phác đồ điều trị của các bệnh cũ một cách cứng nhắc và bỏ qua các biến thể sinh học mới phát sinh trong thực tế lâm sàng",
        "Áp dụng các nghi lễ cầu an truyền thống trước khi tiến hành phân lập tác nhân gây bệnh vì yếu tố tinh thần quyết định dịch tễ học",
        "Khảo sát khách quan mầm bệnh, truy tìm cơ chế sinh học và điều kiện xã hội bằng thực nghiệm khoa học thay vì tin đồn mê tín",
        "Chờ đợi bệnh dịch tự suy giảm theo chu kỳ tự nhiên mà không cần can thiệp đồng bộ về y tế dự phòng và truyền thông cộng đồng"
      ],
      answer: 2,
      explain: "Thế giới quan duy vật biện chứng đòi hỏi tiếp cận hiện tượng trên cơ sở thực tại khách quan, phân tích nguyên nhân vật chất – sinh học và điều kiện xã hội cụ thể bằng phương pháp khoa học nghiêm ngặt."
    },
    {
      id: "TH1-134",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO3",
      question: "Khi triển khai hệ thống trí tuệ nhân tạo và tự động hóa tại một doanh nghiệp sản xuất, người quản trị vận dụng chức năng phương pháp luận của triết học Mác – Lênin bằng cách nào để tránh thất bại?",
      options: [
        "Chỉ tập trung mua phần mềm đắt tiền nhất mà không cần đào tạo lại kỹ năng nghề nghiệp cho đội ngũ công nhân vận hành trực tiếp",
        "Đặt việc đổi mới công nghệ trong mối liên hệ đồng bộ với trình độ nhân lực, quy trình quản trị và lợi ích người lao động",
        "Cắt giảm toàn bộ quy trình kiểm tra thực tế vì cho rằng thuật toán phần mềm tự động luôn bảo đảm hiệu quả vận hành tuyệt đối",
        "Sao chép nguyên xi mô hình vận hành của tập đoàn công nghệ nước ngoài bất chấp quy mô vốn và văn hóa tổ chức hiện có của công ty"
      ],
      answer: 1,
      explain: "Phương pháp luận duy vật biện chứng yêu cầu nhìn nhận chuyển đổi số như một quá trình đồng bộ giữa công nghệ, con người và thể chế quản trị, tránh tư duy phiến diện, nóng vội hay sao chép máy móc."
    },
    {
      id: "TH1-135",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO3",
      question: "Trong học tập các môn khoa học chuyên ngành như kỹ thuật hoặc kinh tế, việc nắm vững ranh giới giữa triết học Mác – Lênin và khoa học cụ thể giúp sinh viên tránh sai lầm nào?",
      options: [
        "Tránh lấy triết lý chung thay cho công thức chuyên ngành, đồng thời biết dùng tư duy biện chứng kết nối tri thức hệ thống",
        "Tránh việc sử dụng số liệu thực nghiệm do các nguyên lý triết học đủ sức giải quyết mọi bài toán định lượng chuyên sâu",
        "Tránh việc phải học các môn lý luận đại cương vì kiến thức chuyên ngành đã bao hàm toàn bộ thế giới quan khoa học",
        "Tránh việc cập nhật kiến thức mới của ngành vì hệ thống quy luật chuyên ngành hoàn toàn bất biến theo thời gian lịch sử"
      ],
      answer: 0,
      explain: "Triết học Mác – Lênin không làm thay khoa học cụ thể mà trang bị phương pháp tư duy chung nhất; hiểu đúng điều này giúp sinh viên vừa tôn trọng tri thức chuyên sâu vừa có tầm nhìn hệ thống khi học tập và nghiên cứu."
    },
    {
      id: "TH1-136",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO3",
      question: "Vận dụng tinh thần \"cải tạo thế giới\" trong \"Luận cương về Phoiơbắc\", một nhóm sinh viên khởi nghiệp giải pháp công nghệ cho nông nghiệp cần ưu tiên bước đi nào?",
      options: [
        "Chỉ tập trung hoàn thiện bản trình chiếu gọi vốn thật bắt mắt trước khi tìm hiểu quy trình canh tác thực tế của người trồng trọt",
        "Thiết kế ứng dụng hoàn toàn theo giả định chủ quan của lập trình viên mà không cần khảo sát tập quán sản xuất tại địa phương",
        "Tránh tiếp xúc với điều kiện thời tiết, thổ nhưỡng phức tạp để giữ mô hình kỹ thuật được tinh giản tối đa trên bản vẽ lý thuyết",
        "Khảo sát thực địa cùng nông dân để xác định đúng bài toán sản xuất, thử nghiệm và hiệu chỉnh giải pháp theo hiệu quả thực tế"
      ],
      answer: 3,
      explain: "Quan điểm thực tiễn trong triết học Mác nhấn mạnh tri thức chỉ có giá trị khi gắn liền và được kiểm chứng, hoàn thiện qua thực tiễn cải tạo đời sống sản xuất của con người."
    },
    {
      id: "TH1-137",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO3",
      question: "Vận dụng bài học tư duy biện chứng từ Chính sách kinh tế mới (NEP) của V.I. Lênin, chính quyền một địa phương khi thúc đẩy kinh tế số và kinh tế tư nhân cần thực hiện giải pháp nào?",
      options: [
        "Thả nổi hoàn toàn mọi hoạt động kinh doanh số mà không cần quy định về thuế, an ninh dữ liệu hay quyền lợi hợp pháp của người tiêu dùng",
        "Ban hành mệnh lệnh hành chính cấm các doanh nghiệp tư nhân tham gia cung ứng dịch vụ công nghệ nhằm bảo vệ tuyệt đối khu vực công",
        "Linh hoạt tháo gỡ rào cản cơ chế giải phóng nguồn lực thị trường, đồng thời quản lý bằng pháp luật bảo đảm công bằng xã hội",
        "Áp dụng đồng loạt một mô hình quản lý tập trung cứng nhắc cho mọi loại hình doanh nghiệp khởi nghiệp sáng tạo ở mọi quy mô"
      ],
      answer: 2,
      explain: "Tinh thần biện chứng của NEP gợi mở việc kết hợp linh hoạt cơ chế thị trường, phát huy mọi thành phần kinh tế phù hợp trình độ thực tế gắn với vai trò điều tiết, định hướng xã hội của Nhà nước."
    },
    {
      id: "TH1-138",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO3",
      question: "Trong bối cảnh tin giả và các luồng thông tin sai lệch lan truyền nhanh trên mạng xã hội, thế giới quan duy vật biện chứng giúp người học ứng xử đúng đắn bằng cách nào?",
      options: [
        "Chia sẻ ngay lập tức các bài đăng gây xúc động mạnh nhằm cảnh báo cộng đồng trước khi mất thời gian kiểm tra độ xác thực",
        "Kiểm chứng nguồn dữ liệu khách quan, đặt sự việc trong bối cảnh lịch sử – xã hội cụ thể và đối chiếu nhiều góc nhìn",
        "Tin tưởng tuyệt đối vào các tài khoản có lượng người theo dõi lớn vì số đông trên mạng luôn đồng nghĩa với chân lý khách quan",
        "Phủ nhận toàn bộ thông tin trên môi trường số để quay về tiếp nhận tin tức xã hội chỉ thông qua truyền miệng cá nhân"
      ],
      answer: 1,
      explain: "Thế giới quan và phương pháp luận duy vật biện chứng rèn luyện thái độ tôn trọng sự thật khách quan, tư duy phản biện dựa trên bằng chứng và tránh tiếp nhận cảm tính theo tâm lý đám đông."
    },
    {
      id: "TH1-139",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO3",
      question: "Vận dụng vai trò định hướng nhân văn của triết học Mác – Lênin trong cuộc Cách mạng khoa học và công nghệ hiện đại, một kỹ sư thiết kế thuật toán AI cần quán triệt nguyên tắc nào?",
      options: [
        "Gắn hiệu quả kỹ thuật với đạo đức xã hội, bảo vệ quyền riêng tư, chống thiên lệch thuật toán và phục vụ lợi ích con người",
        "Loại bỏ hoàn toàn sự giám sát của con người đối với các quyết định tự động hóa liên quan đến tuyển dụng và cấp tín dụng ngân hàng",
        "Tối đa hóa thời gian người dùng bị giữ chân trên nền tảng bằng mọi cách nhằm tăng doanh thu quảng cáo thương mại ngắn hạn",
        "Ưu tiên tốc độ tung sản phẩm ra thị trường bằng cách bỏ qua bước đánh giá tác động xã hội và các rủi ro an ninh mạng tiềm ẩn"
      ],
      answer: 0,
      explain: "Triết học Mác – Lênin định hướng sự phát triển khoa học – công nghệ phải phục vụ sự giải phóng và phát triển toàn diện của con người, tránh để công nghệ trở thành lực lượng tha hóa hoặc gây bất bình đẳng mới."
    },
    {
      id: "TH1-140",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO3",
      question: "Một sinh viên ngành công nghệ thông tin cho rằng học Triết học Mác – Lênin không giúp viết mã nguồn tốt hơn nên không cần thiết. Lập luận tư vấn nào giải thích đúng nhất vai trò của môn học này?",
      options: [
        "Học triết học giúp sinh viên thuộc lòng các câu lệnh lập trình phổ biến thay cho việc thực hành viết mã trực tiếp trên máy tính",
        "Triết học cung cấp trực tiếp các thuật toán tối ưu hóa cơ sở dữ liệu mà các môn chuyên ngành tin học chưa kịp giảng dạy",
        "Sinh viên chỉ cần học triết học nếu muốn chuyển hướng sang làm công tác hành chính chứ không liên quan đến lĩnh vực nghề kỹ thuật",
        "Triết học không viết mã thay chuyên ngành, nhưng rèn luyện tư duy hệ thống và năng lực nhìn nhận toàn diện bài toán phức tạp"
      ],
      answer: 3,
      explain: "Với chức năng phương pháp luận chung nhất, triết học Mác – Lênin nâng cao trình độ tư duy trừu tượng, tư duy biện chứng và phương pháp giải quyết vấn đề phức tạp – năng lực nền tảng cho mọi ngành nghề."
    },
    {
      id: "TH1-141",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO3",
      question: "Vận dụng tư tưởng liên minh giữa triết học duy vật và khoa học tự nhiên của V.I. Lênin, một nhà khoa học dữ liệu khi xây dựng mô hình dự báo xu hướng xã hội cần chú ý điều gì?",
      options: [
        "Thay thế toàn bộ dữ liệu định lượng bằng suy luận triết học chung vì các con số thống kê luôn gây sai lệch nhận thức bản chất",
        "Chỉ dựa vào mối tương quan bề mặt giữa các biến số trong tập dữ liệu lớn mà bỏ qua bối cảnh lịch sử – văn hóa của cộng đồng dân cư",
        "Kết hợp mô hình toán học – thống kê chính xác với lý luận khoa học xã hội để diễn giải đúng bản chất quy luật con người",
        "Coi mọi xu hướng tìm thấy từ thuật toán máy học là quy luật xã hội vĩnh viễn không chịu tác động bởi chính sách điều chỉnh của con người"
      ],
      answer: 2,
      explain: "Sự kết hợp giữa công cụ định lượng khoa học cụ thể và thế giới quan, phương pháp luận duy vật biện chứng giúp nhà nghiên cứu không rơi vào chủ nghĩa thực chứng phiến diện khi phân tích các hiện tượng xã hội."
    },
    {
      id: "TH1-142",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO3",
      question: "Trong quản trị nhân lực tại một tổ chức hiện đại ở Việt Nam, tính nhân đạo cộng sản của triết học Mác – Lênin được vận dụng thiết thực nhất qua chính sách nào?",
      options: [
        "Tôn trọng nhân phẩm, trả công công bằng gắn với năng suất và tạo điều kiện đào tạo phát triển toàn diện cho người lao động",
        "Phân phối thu nhập cào bằng cho mọi nhân viên bất kể mức độ cống hiến, trình độ chuyên môn và hiệu quả công việc thực tế hàng tháng",
        "Chỉ chú trọng tăng cường độ lao động và kéo dài giờ làm thêm để tối đa hóa lợi nhuận kinh doanh trước mắt cho ban lãnh đạo công ty",
        "Giao toàn bộ quyền phúc lợi cho sự tự nguyện cá nhân mà không xây dựng quy chế bảo hộ lao động và an sinh xã hội minh bạch"
      ],
      answer: 0,
      explain: "Tính nhân đạo cộng sản hướng tới giải phóng tiềm năng sáng tạo và bảo đảm điều kiện phát triển toàn diện cho người lao động trên cơ sở công bằng xã hội và tôn trọng giá trị con người."
    },
    {
      id: "TH1-143",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO3",
      question: "Vận dụng nguyên tắc thống nhất giữa tính đảng và tính khoa học vào công tác tham mưu chính sách phát triển bền vững tại địa phương, người cán bộ cần thực hiện yêu cầu nào?",
      options: [
        "Chỉ báo cáo những số liệu tích cực đẹp mắt nhằm bảo đảm thành tích thi đua mà bỏ qua các điểm nghẽn môi trường đang phát sinh",
        "Kiên định mục tiêu phục vụ nhân dân trên cơ sở khảo sát thực trạng trung thực và đánh giá khoa học các tác động đa chiều",
        "Đưa ra đề xuất hoàn toàn dựa vào ý chí chủ quan của nhóm chuyên gia mà không cần lấy ý kiến phản hồi từ nhân dân địa phương",
        "Ưu tiên thu hút mọi dự án đầu tư ngắn hạn bất chấp nguy cơ gây ô nhiễm nguồn nước và xáo trộn đời sống sinh kế của dân cư"
      ],
      answer: 1,
      explain: "Sự thống nhất giữa tính đảng và tính khoa học đòi hỏi chính sách phải vừa hướng tới lợi ích căn bản của nhân dân vừa dựa trên điều tra, dự báo khoa học khách quan, trung thực."
    },
    {
      id: "TH1-144",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO5",
      question: "Trước quan điểm cho rằng \"Triết học Mác - Lênin ra đời từ thế kỷ XIX nên đã lỗi thời, không còn phù hợp với công cuộc Đổi mới ở Việt Nam hiện nay\", lập luận bảo vệ nào sau đây là đúng đắn nhất?",
      options: [
        "Triết học Mác - Lênin là một hệ thống giáo điều đóng kín, bất biến nên chỉ cần giữ nguyên từng câu chữ của thế kỷ XIX",
        "Không cần dựa vào cơ sở lý luận triết học nào khi hoạch định đường lối phát triển đất nước",
        "Việt Nam chỉ áp dụng triết học Mác - Lênin trong lĩnh vực văn hóa nghệ thuật chứ không liên quan đến kinh tế",
        "Triết học Mác - Lênin mang bản chất khoa học, sáng tạo và tự đổi mới cùng thực tiễn; nó là cơ sở lý luận khoa học cho đường lối đổi mới và xây dựng kinh tế thị trường định hướng XHCN ở Việt Nam"
      ],
      answer: 3,
      explain: "Tính sáng tạo và phát triển không ngừng là đặc trưng bản chất của triết học Mác - Lênin. Ở Việt Nam, việc vận dụng và phát triển sáng tạo thế giới quan, phương pháp luận duy vật biện chứng và duy vật lịch sử là cơ sở lý luận khoa học của công cuộc Đổi mới và phát triển kinh tế thị trường định hướng XHCN."
    },
    {
      id: "TH1-145",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO5",
      question: "Nếu có ý kiến cho rằng \"Phát triển kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam là sự từ bỏ hoàn toàn nền tảng triết học Mác - Lênin\", bạn phản biện như thế nào cho chuẩn xác?",
      options: [
        "Khẳng định kinh tế thị trường là thành tựu chung của văn minh nhân loại; việc phát triển kinh tế thị trường định hướng XHCN chính là sự vận dụng sáng tạo phép biện chứng và quy luật quan hệ sản xuất phù hợp lực lượng sản xuất vào điều kiện cụ thể của Việt Nam",
        "Khẳng định mọi mô hình kinh tế đều giống nhau, không phụ thuộc vào định hướng chính trị - xã hội",
        "Cho rằng triết học Mác - Lênin chỉ bàn về kinh tế kế hoạch hóa tập trung cứng nhắc",
        "Thừa nhận kinh tế thị trường đồng nghĩa với chủ nghĩa tư bản nên không còn liên quan đến chủ nghĩa Mác - Lênin"
      ],
      answer: 0,
      explain: "Kinh tế thị trường là sản phẩm của văn minh nhân loại, không phải sở hữu riêng của chủ nghĩa tư bản. Phát triển kinh tế thị trường định hướng XHCN ở Việt Nam thể hiện sự tôn trọng quy luật khách quan của sản xuất hàng hóa kết hợp vai trò quản lý của Nhà nước pháp quyền XHCN vì mục tiêu dân giàu, nước mạnh, dân chủ, công bằng, văn minh."
    },
    {
      id: "TH1-146",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO5",
      question: "Trước luận điệu cho rằng \"Triết học Mác chỉ là sự chắp vá cơ học từ tư tưởng của Hêghen, Phoiơbắc, Ađam Xmít và Xanh Ximông chứ không hề có sáng tạo riêng\", quan điểm phản biện nào sau đây là chuẩn xác nhất?",
      options: [
        "C. Mác và Ph. Ăngghen hoàn toàn không đọc các tác phẩm của những học giả tiền bối đó mà tự nghĩ ra toàn bộ học thuyết từ con số không tuyệt đối",
        "Sự kế thừa của C. Mác chủ yếu chỉ nằm ở việc trích dẫn nguyên văn các đoạn văn kinh tế học Anh để bổ sung vào hệ thống triết học của Hêghen",
        "Triết học Mác chỉ thay đổi thuật ngữ diễn đạt cho dễ hiểu hơn đối với công nhân chứ giữ nguyên toàn bộ nội dung triết học cổ điển Đức",
        "Hai ông đã phê phán, cải tạo tiền đề lý luận trên lập trường giai cấp công nhân, thống nhất chủ nghĩa duy vật biện chứng và chủ nghĩa duy vật lịch sử"
      ],
      answer: 3,
      explain: "Kế thừa trong triết học Mác là kế thừa có phê phán và cải tạo mang tính cách mạng: khắc phục tính duy tâm của Hêghen, tính siêu hình của Phoiơbắc, hạn chế lịch sử của kinh tế chính trị cổ điển và tính không tưởng của CNXH trước Mác để tạo bước nhảy vọt về chất."
    },
    {
      id: "TH1-147",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO5",
      question: "Khi có quan điểm xuyên tạc rằng \"Chủ nghĩa Lênin chỉ là sản phẩm cục bộ của hoàn cảnh nước Nga lạc hậu, đối lập với tư tưởng nhân văn của C. Mác\", lập luận bảo vệ nào sau đây là đúng đắn nhất?",
      options: [
        "Chủ nghĩa Lênin chỉ là tập hợp các văn kiện tổ chức đảng tại Nga nên hoàn toàn không đề cập tới các vấn đề triết học mang tính phổ biến",
        "V.I. Lênin chủ động loại bỏ phép biện chứng của C. Mác để xây dựng một học thuyết thuần túy phục vụ riêng cho nông dân Nga đầu thế kỷ XX",
        "V.I. Lênin đã bảo vệ bản chất khoa học của triết học Mác và tổng kết khoa học, thực tiễn thời đại mới để phát triển học thuyết",
        "Tư tưởng của C. Mác chỉ đúng ở Tây Âu thế kỷ XIX còn tư tưởng của Lênin chỉ áp dụng cho châu Á nên hai giai đoạn này tách biệt hoàn toàn"
      ],
      answer: 2,
      explain: "V.I. Lênin không tách rời hay đối lập với C. Mác mà bảo vệ và phát triển toàn diện chủ nghĩa Mác trong điều kiện lịch sử mới của thời đại đế quốc chủ nghĩa và cách mạng vô sản, tạo nên sự thống nhất của chủ nghĩa Mác – Lênin."
    },
    {
      id: "TH1-148",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO5",
      question: "Trước nhận định phiến diện cho rằng \"Trong kỷ nguyên khoa học dữ liệu và trí tuệ nhân tạo, các khoa học chuyên ngành đã tự giải quyết mọi vấn đề nên triết học Mác – Lênin không còn vai trò gì\", phản biện nào là thuyết phục nhất?",
      options: [
        "Các khoa học chuyên ngành ngày nay không sử dụng phương pháp thực nghiệm mà phải dùng hoàn toàn triết học để tính toán dữ liệu số",
        "Khoa học cụ thể chỉ giải quyết quy luật hẹp; càng chuyên sâu càng cần thế giới quan, phương pháp luận chung nhất để định hướng nhân văn",
        "Triết học Mác – Lênin giữ vai trò \"khoa học của các khoa học\" nên có quyền bác bỏ mọi kết quả thí nghiệm mới của vật lý và sinh học hiện đại",
        "Sự phát triển của trí tuệ nhân tạo chứng minh ý thức nhân tạo có thể xóa bỏ hoàn toàn vai trò chủ thể nhận thức của con người trong xã hội"
      ],
      answer: 1,
      explain: "Không khoa học cụ thể nào có thể tự thay thế thế giới quan và phương pháp luận phổ biến; trong kỷ nguyên công nghệ cao, triết học Mác – Lênin càng cần thiết để tích hợp tri thức liên ngành và định hướng đạo đức, nhân văn."
    },
    {
      id: "TH1-149",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO5",
      question: "Khi có luận điệu cho rằng \"Đảng Cộng sản Việt Nam vẫn lấy chủ nghĩa Mác – Lênin làm nền tảng tư tưởng chứng tỏ tư duy bảo thủ, giáo điều trước xu thế toàn cầu hóa\", lập luận bác bỏ chuẩn xác nhất là gì?",
      options: [
        "Đảng Cộng sản Việt Nam giữ nguyên mọi mô hình quản lý kinh tế trước năm 1986 để bảo toàn trọn vẹn các câu chữ trong sách kinh điển mácxít",
        "Việc lấy chủ nghĩa Mác – Lênin làm nền tảng tư tưởng chỉ mang tính hình thức nghi lễ còn thực chất điều hành hoàn toàn theo chủ nghĩa thực dụng",
        "Đảng kiên định nguyên lý khoa học cốt lõi đồng thời chống giáo điều, vận dụng sáng tạo phù hợp điều kiện Việt Nam và hội nhập",
        "Chủ nghĩa Mác – Lênin tự thân quy định mọi chính sách kinh tế – xã hội giống hệt nhau cho tất cả các quốc gia trên thế giới hiện nay"
      ],
      answer: 2,
      explain: "Chủ nghĩa Mác – Lênin tự thân là kim chỉ nam cho hành động chứ không phải giáo điều; đường lối Đổi mới của Đảng Cộng sản Việt Nam là minh chứng sinh động cho việc kiên định nền tảng gắn liền với đổi mới sáng tạo."
    },
    {
      id: "TH1-150",
      chapter: 1,
      topic: "1.2. Triết học Mác – Lênin và vai trò của nó trong đời sống xã hội",
      level: "CLO5",
      question: "Trước ý kiến sai trái rằng \"Chủ trương phát triển nhiều thành phần kinh tế, khuyến khích kinh tế tư nhân ở Việt Nam hiện nay là đi ngược lại mục tiêu nhân đạo giải phóng con người của triết học Mác – Lênin\", luận điểm bảo vệ đúng nhất là gì?",
      options: [
        "Phát triển đa dạng thành phần kinh tế dưới quản lý Nhà nước pháp quyền XHCN nhằm giải phóng lực lượng sản xuất và bảo đảm công bằng xã hội",
        "Triết học Mác – Lênin chủ trương duy trì vĩnh viễn chế độ chiếm hữu tư nhân tư bản chủ nghĩa làm nền tảng phân phối chủ yếu trong xã hội",
        "Thực chất chính sách kinh tế nhiều thành phần chỉ áp dụng tạm thời trong nông nghiệp truyền thống chứ không liên quan tới công nghiệp hiện đại",
        "Kinh tế tư nhân không chịu sự quản lý của pháp luật Việt Nam vì mục tiêu duy nhất của công cuộc Đổi mới là tăng trưởng GDP bằng mọi giá"
      ],
      answer: 0,
      explain: "Phát triển lực lượng sản xuất là tiền đề vật chất căn bản của chủ nghĩa duy vật lịch sử để giải phóng con người; việc phát huy các thành phần kinh tế đi đôi với giữ vững định hướng XHCN và tiến bộ, công bằng xã hội chính là vận dụng đúng đắn triết học Mác – Lênin."
    },
    {
      id: "TH2-001",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Chủ nghĩa duy vật thời cổ đại có đặc điểm gì khi quan niệm về phạm trù vật chất?",
      options: [
        "Xác định vật chất là thực tại khách quan mang lại cảm giác",
        "Phủ nhận hoàn toàn tính tồn tại khách quan của giới tự nhiên",
        "Đồng nhất vật chất với năng lượng điện từ",
        "Đồng nhất vật chất với các dạng cụ thể cảm tính như nước, lửa, không khí, ngũ hành, nguyên tử"
      ],
      answer: 3,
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
        "Là thực tại khách quan, tồn tại không lệ thuộc vào cảm giác",
        "Tồn tại ở trạng thái đứng im tuyệt đối",
        "Chỉ tồn tại dưới dạng chất rắn, lỏng hoặc khí"
      ],
      answer: 1,
      explain: "V.I. Lênin định nghĩa: \"Vật chất là một phạm trù triết học dùng để chỉ thực tại khách quan được đem lại cho con người trong cảm giác, được cảm giác của chúng ta chép lại, chụp lại, phản ánh, và tồn tại không lệ thuộc vào cảm giác\"."
    },
    {
      id: "TH2-003",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Theo triết học Mác - Lênin, năm hình thức vận động cơ bản của vật chất từ thấp đến cao gồm những hình thức nào?",
      options: [
        "Vật lý, hóa học, thiên văn học, địa chất và kinh tế",
        "Cơ học, nhiệt học, quang học, điện học và tâm lý",
        "Cơ học, vật lý, hóa học, sinh học và xã hội",
        "Tự nhiên, tư duy, ngôn ngữ, văn hóa và chính trị"
      ],
      answer: 2,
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
        "Bộ óc người và sự phản ánh thế giới khách quan vào bộ óc người",
        "Lao động và ngôn ngữ của con người",
        "Máy móc tính toán và hệ thống thông tin số"
      ],
      answer: 1,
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
        "Chiến tranh và thương mại",
        "Tôn giáo và nghệ thuật",
        "Lao động và ngôn ngữ"
      ],
      answer: 3,
      explain: "Theo Ph. Ăngghen và giáo trình, lao động và ngôn ngữ là hai sức kích thích chủ yếu có nguồn gốc xã hội trực tiếp hình thành và phát triển ý thức con người."
    },
    {
      id: "TH2-006",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Theo chủ nghĩa duy vật biện chứng, bản chất của ý thức là gì?",
      options: [
        "Hình ảnh chủ quan của thế giới khách quan, là quá trình phản ánh tích cực, sáng tạo hiện thực khách quan của óc người",
        "Sự sao chép máy móc, thụ động mọi kích thích bên ngoài",
        "Bản thể tinh thần có trước và sinh ra thế giới tự nhiên",
        "Một thực thể vật chất đặc biệt tiết ra từ bộ óc như mật từ gan"
      ],
      answer: 0,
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
        "Tri thức, tình cảm, niềm tin, ý chí",
        "Cảm giác, tri giác, biểu tượng",
        "Cơ học, sinh học, xã hội"
      ],
      answer: 1,
      explain: "Theo các lớp cấu trúc, ý thức gồm tri thức (yếu tố cốt lõi, phương thức tồn tại của ý thức), tình cảm, niềm tin và ý chí; còn theo các cấp độ gồm tự ý thức, tiềm thức và vô thức."
    },
    {
      id: "TH2-008",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Theo quan điểm chung của chủ nghĩa duy tâm trong lịch sử triết học, thực thể có trước và quyết định sự tồn tại của thế giới vật chất là gì?",
      options: [
        "Các phần tử vật chất cực nhỏ có khối lượng bất biến trong không gian",
        "Sự kết hợp ngẫu nhiên giữa các nguyên tử và khoảng không trống rỗng",
        "Các yếu tố tự nhiên trực quan như đất, nước, lửa, không khí",
        "Thực thể tinh thần, ý thức hoặc cảm giác chủ quan của con người"
      ],
      answer: 3,
      explain: "Theo Giáo trình Triết học Mác - Lênin (2021), chủ nghĩa duy tâm (cả khách quan và chủ quan) đều thừa nhận tinh thần, ý thức (ý niệm tuyệt đối, tinh thần thế giới hoặc cảm giác chủ quan) có trước, sản sinh và quyết định thế giới vật chất."
    },
    {
      id: "TH2-009",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Trong triết học Ấn Độ cổ đại, học thuyết \"Tứ đại\" quan niệm bốn yếu tố cơ bản hợp thành vạn vật trong vũ trụ là những yếu tố nào?",
      options: [
        "Kim, Mộc, Thủy, Hỏa vận động tương sinh và tương khắc",
        "Nguyên tử, khoảng không, ánh sáng và lực hút đẩy cơ học",
        "Đất, nước, lửa, gió tồn tại dưới dạng chất liệu trực quan",
        "Nước, không khí, lửa và thực thể vô định Apeiron"
      ],
      answer: 2,
      explain: "Trong triết học Ấn Độ cổ đại (như phái Lokayata/Charvaka hay quan niệm Tứ đại nói chung), vật chất được đồng nhất với bốn yếu tố tự nhiên cụ thể, trực quan là đất, nước, lửa và gió."
    },
    {
      id: "TH2-010",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Học thuyết triết học nào ở Trung Quốc cổ đại giải thích nguồn gốc và sự biến hóa của vạn vật thông qua tương tác giữa năm yếu tố Kim, Mộc, Thủy, Hỏa, Thổ?",
      options: [
        "Học thuyết Âm dương - Ngũ hành trong triết học phương Đông cổ đại",
        "Học thuyết Tứ đại của các trường phái duy vật Ấn Độ cổ đại",
        "Học thuyết nguyên tử luận của trường phái duy vật Hy Lạp",
        "Học thuyết về các đơn tử tinh thần của triết học cận đại"
      ],
      answer: 0,
      explain: "Triết học Trung Quốc cổ đại xây dựng học thuyết Âm dương - Ngũ hành, coi sự tương tác giữa hai mặt đối lập Âm - Dương cùng năm yếu tố Kim, Mộc, Thủy, Hỏa, Thổ là cơ sở khởi nguyên và vận động của thế giới."
    },
    {
      id: "TH2-011",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Nhà triết học Hy Lạp cổ đại nào cho rằng bản nguyên đầu tiên của mọi vật là \"Apeiron\" — một dạng vật chất vô định, vô hạn và không thể quan sát trực tiếp?",
      options: [
        "Thales với quan niệm nước là khởi nguyên của mọi sự vật",
        "Heraclitus với quan niệm lửa là bản nguyên luôn biến đổi",
        "Anaximenes với quan niệm không khí là nguồn gốc vạn vật",
        "Anaximander với quan niệm thực thể vật chất sơ khai vô định"
      ],
      answer: 3,
      explain: "Anaximander (thuộc trường phái Milet, Hy Lạp cổ đại) đã vượt qua sự đồng nhất vật chất với một chất cụ thể như nước hay lửa khi đề xuất khái niệm \"Apeiron\" — thực thể vật chất đơn nhất, vô định, vô hạn."
    },
    {
      id: "TH2-012",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Bước tiến cao nhất của chủ nghĩa duy vật thời cổ đại phương Tây là học thuyết của Leucippus và Democritus khi quy mọi sự vật về yếu tố nào?",
      options: [
        "Khối lượng cơ học và trọng lực tuyệt đối của vật thể",
        "Thực tại khách quan tồn tại độc lập với cảm giác của con người",
        "Các nguyên tử cực nhỏ không thể phân chia và không cảm nhận trực tiếp",
        "Các hạt cơ bản mang điện tích âm và trường điện từ"
      ],
      answer: 2,
      explain: "Leucippus và Democritus đã xây dựng thuyết nguyên tử, coi vật chất được cấu thành từ những hạt cực nhỏ không thể phân chia gọi là nguyên tử, đánh dấu bước phát triển đỉnh cao của chủ nghĩa duy vật thời cổ đại."
    },
    {
      id: "TH2-013",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Chịu ảnh hưởng mạnh mẽ của cơ học cổ điển Newton, chủ nghĩa duy vật siêu hình thế kỷ XV - XVIII thường đồng nhất vật chất với thuộc tính nào?",
      options: [
        "Khối lượng bất biến và các vật thể cơ học tách rời vận động",
        "Sự kết hợp giữa trường lượng tử và năng lượng bức xạ",
        "Thực tại khách quan được phản ánh vào ý thức con người",
        "Khả năng tự thân vận động thông qua mâu thuẫn nội tại"
      ],
      answer: 0,
      explain: "Chủ nghĩa duy vật siêu hình thế kỷ XV - XVIII đồng nhất vật chất với khối lượng, coi vật chất là những vật thể hay nguyên tử bất biến và giải thích mọi hiện tượng thế giới bằng các quy luật cơ học thuần túy."
    },
    {
      id: "TH2-014",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Các phát minh tia X của W. Röntgen (1895), hiện tượng phóng xạ của H. Becquerel (1896) và điện tử của J.J. Thomson (1897) đã chứng minh điều gì về nguyên tử?",
      options: [
        "Nguyên tử hoàn toàn không có thực tại khách quan mà chỉ là quy ước toán học",
        "Nguyên tử không bất biến mà có cấu trúc phức tạp và biến đổi được",
        "Vật chất đã chuyển hóa hoàn toàn thành tinh thần thuần túy trong thế giới vi mô",
        "Mọi vật thể tự nhiên đều đứng im tuyệt đối nếu không có tác động cơ học bên ngoài"
      ],
      answer: 1,
      explain: "Các phát minh vật lý học cuối thế kỷ XIX đã chứng minh nguyên tử có thể bị phân chia, chuyển hóa và chứa các hạt nhỏ hơn như điện tử, qua đó bác bỏ quan niệm siêu hình về nguyên tử bất biến."
    },
    {
      id: "TH2-015",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Phát hiện khoa học nào đầu thế kỷ XX đã bác bỏ trực tiếp quan niệm siêu hình coi khối lượng là thuộc tính cố định, bất biến của vật thể?",
      options: [
        "Khám phá của W. Kaufmann (1901) về khối lượng điện tử biến đổi theo vận tốc",
        "Phát hiện ra định luật bảo toàn năng lượng trong nhiệt động lực học",
        "Phát hiện ra định luật vạn vật hấp dẫn trong cơ học cổ điển",
        "Phát hiện ra hiện tượng cảm ứng điện từ trong cuộn dây dẫn"
      ],
      answer: 0,
      explain: "Năm 1901, W. Kaufmann đã chứng minh thực nghiệm rằng khối lượng của điện tử không bất biến mà thay đổi theo vận tốc chuyển động, sau đó được củng cố bởi thuyết tương đối của A. Einstein (1905, 1916)."
    },
    {
      id: "TH2-016",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "V.I. Lênin đã trình bày định nghĩa kinh điển về phạm trù vật chất nhằm bảo vệ chủ nghĩa duy vật biện chứng trong tác phẩm nào?",
      options: [
        "Biện chứng của tự nhiên và các quy luật phát triển",
        "Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán",
        "Chống Đuyrinh: Cuộc đảo lộn khoa học của ông Ơghen Đuyrinh",
        "Bút ký triết học về phép biện chứng duy vật"
      ],
      answer: 1,
      explain: "Trong tác phẩm \"Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán\" (1909), V.I. Lênin đã tổng kết các thành tựu khoa học tự nhiên cuối thế kỷ XIX - đầu thế kỷ XX và đưa ra định nghĩa hoàn chỉnh về vật chất."
    },
    {
      id: "TH2-017",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Theo định nghĩa vật chất của V.I. Lênin, mối quan hệ nhận thức luận giữa vật chất và cảm giác của con người được xác định như thế nào?",
      options: [
        "Cảm giác của con người là cơ sở tạo ra các dạng vật chất khách quan",
        "Vật chất và cảm giác tồn tại song song, độc lập và không tác động lẫn nhau",
        "Vật chất chỉ là tên gọi khác của phức hợp các cảm giác chủ quan",
        "Vật chất đem lại cảm giác cho con người và tồn tại không lệ thuộc cảm giác"
      ],
      answer: 3,
      explain: "Định nghĩa của V.I. Lênin khẳng định vật chất là thực tại khách quan được đem lại cho con người trong cảm giác, được cảm giác chép lại, chụp lại, phản ánh, và tồn tại hoàn toàn không lệ thuộc vào cảm giác."
    },
    {
      id: "TH2-018",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Theo Ph. Ăngghen, phạm trù \"vận động\" hiểu theo nghĩa chung nhất là gì?",
      options: [
        "Sự dịch chuyển vị trí cơ học của các vật thể trong không gian ba chiều",
        "Trạng thái mất cân bằng tạm thời dưới tác động của lực đẩy từ bên ngoài",
        "Mọi sự thay đổi và mọi quá trình diễn ra trong vũ trụ, từ vị trí đến tư duy",
        "Quá trình phát triển đi lên theo đường xoáy ốc trong xã hội loài người"
      ],
      answer: 2,
      explain: "Ph. Ăngghen định nghĩa vận động hiểu theo nghĩa chung nhất — tức được hiểu là một phương thức tồn tại của vật chất — bao gồm tất cả mọi sự thay đổi và mọi quá trình diễn ra trong vũ trụ, kể từ sự thay đổi vị trí đơn giản cho đến tư duy."
    },
    {
      id: "TH2-019",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Theo quan điểm của chủ nghĩa duy vật biện chứng, nguồn gốc sâu xa của mọi sự vận động trong thế giới vật chất bắt nguồn từ đâu?",
      options: [
        "Từ lực đẩy ban đầu của một thực thể tinh thần siêu nhiên bên ngoài thế giới",
        "Từ ý muốn chủ quan và hoạt động nhận thức lý tính của con người",
        "Từ sự tự thân vận động do mâu thuẫn nội tại bên trong sự vật, hiện tượng",
        "Từ sự sắp xếp ngẫu nhiên của các nguyên tử trong khoảng không trống rỗng"
      ],
      answer: 2,
      explain: "Chủ nghĩa duy vật biện chứng khẳng định vận động là thuộc tính cố hữu của vật chất, mang tính tự thân vận động do sự đấu tranh và chuyển hóa của các mặt đối lập, mâu thuẫn bên trong bản thân sự vật tạo nên."
    },
    {
      id: "TH2-020",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Trong hệ thống năm hình thức vận động cơ bản của vật chất, hình thức nào có trình độ cao nhất, phức tạp nhất và đặc trưng cho đời sống con người?",
      options: [
        "Vận động sinh học của các cơ thể sống bậc cao",
        "Vận động hóa học của các hợp chất hữu cơ phức tạp",
        "Vận động vật lý của các trường năng lượng và hạt cơ bản",
        "Vận động xã hội trong sự biến đổi các quan hệ xã hội"
      ],
      answer: 3,
      explain: "Vận động xã hội là hình thức vận động cao nhất của vật chất, bao gồm sự thay đổi, thay thế các quá trình xã hội, các hình thái kinh tế - xã hội thông qua hoạt động thực tiễn có ý thức của con người."
    },
    {
      id: "TH2-021",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Theo triết học Mác - Lênin, cấu trúc chiều của không gian và thời gian với tư cách là những hình thức tồn tại của vật chất được xác định như thế nào?",
      options: [
        "Không gian có ba chiều và thời gian có một chiều không thể đảo ngược",
        "Không gian có một chiều và thời gian có ba chiều chuyển hóa lẫn nhau",
        "Cả không gian và thời gian đều có ba chiều tồn tại độc lập với vật chất",
        "Không gian và thời gian đều không có chiều xác định vì phụ thuộc cảm giác"
      ],
      answer: 0,
      explain: "Không gian biểu thị quảng tính (vị trí, kích thước, kết cấu) của vật chất nên có ba chiều (dài, rộng, cao); thời gian biểu thị độ dài diễn biến và sự kế tiếp của các quá trình vật chất nên có một chiều (từ quá khứ qua hiện tại đến tương lai)."
    },
    {
      id: "TH2-022",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Trong tác phẩm \"Chống Đuyrinh\", Ph. Ăngghen khẳng định tính thống nhất thực sự của thế giới nằm ở yếu tố nào?",
      options: [
        "Ở sự tồn tại trừu tượng thuần túy không phân biệt vật chất hay tinh thần",
        "Ở tính vật chất của thế giới được chứng minh bằng triết học và khoa học",
        "Ở ý niệm tuyệt đối tự tha hóa thành tự nhiên rồi quay trở về chính mình",
        "Ở cấu trúc đồng nhất tuyệt đối của các nguyên tử cơ học không biến đổi"
      ],
      answer: 1,
      explain: "Ph. Ăngghen nêu luận điểm nổi tiếng trong \"Chống Đuyrinh\": \"Tính thống nhất thực sự của thế giới là ở tính vật chất của nó, và tính vật chất này được chứng minh không phải bằng vài ba lời lẽ khéo léo của kẻ làm trò ảo thuật, mà bằng sự phát triển lâu dài và khó khăn của triết học và khoa học tự nhiên\"."
    },
    {
      id: "TH2-023",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Các nhà triết học thuộc chủ nghĩa duy vật tầm thường thế kỷ XIX (Ph. Vôgtơ, J. Môlésôt, L. Buýchne) đã quan niệm sai lầm như thế nào về nguồn gốc và bản chất của ý thức?",
      options: [
        "Coi ý thức là thuộc tính siêu nhiên tách rời thế giới vật chất",
        "Đồng nhất ý thức với vật chất khi coi óc tiết ra tư tưởng như gan tiết ra mật",
        "Khẳng định ý thức chỉ là sản phẩm của ngôn ngữ giao tiếp",
        "Cho rằng ý thức là cảm giác thuần túy không phản ánh sự vật nào"
      ],
      answer: 1,
      explain: "Chủ nghĩa duy vật tầm thường thế kỷ XIX (Vogt, Moleschott, Büchner) hạ thấp ý thức xuống ngang bằng vật chất sinh lý thông thường, coi óc tiết ra tư tưởng như gan tiết ra mật, bỏ qua bản chất xã hội của ý thức."
    },
    {
      id: "TH2-024",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Theo quan điểm của chủ nghĩa duy tâm khách quan về mối quan hệ giữa vật chất và ý thức, yếu tố nào giữ vai trò có trước và quyết định?",
      options: [
        "Thực thể tinh thần khách quan siêu nhiên như ý niệm tuyệt đối",
        "Hoạt động lao động chế tạo công cụ và ngôn ngữ",
        "Thuộc tính phản ánh lý hóa trong giới tự nhiên",
        "Cảm giác và trải nghiệm tâm lý của từng chủ thể"
      ],
      answer: 0,
      explain: "Chủ nghĩa duy tâm khách quan (tiêu biểu là Platôn, Hêghen) tuyệt đối hóa yếu tố tinh thần khách quan như 'ý niệm' hay 'ý niệm tuyệt đối', coi đó là cái có trước, sáng tạo ra tự nhiên và chi phối ý thức con người."
    },
    {
      id: "TH2-025",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Theo Giáo trình Triết học Mác - Lênin, bộ óc người - cơ quan vật chất đặc biệt sản sinh ra ý thức - có cấu trúc phức tạp với khoảng bao nhiêu tế bào thần kinh?",
      options: [
        "Khoảng từ 1 đến 2 tỷ tế bào thần kinh phân bố ở vỏ não",
        "Khoảng từ 5 đến 6 tỷ tế bào thần kinh tách biệt với giác quan",
        "Khoảng từ 14 đến 15 tỷ tế bào thần kinh liên hệ mật thiết với nhau",
        "Khoảng từ 80 đến 90 triệu tế bào thần kinh chỉ hoạt động khi lao động"
      ],
      answer: 2,
      explain: "Giáo trình Triết học Mác - Lênin (K-2021) nêu rõ bộ óc người là dạng vật chất có tổ chức cao nhất, gồm khoảng 14 - 15 tỷ tế bào thần kinh liên hệ chằng chịt với nhau và với các giác quan để thu nhận, xử lý thông tin."
    },
    {
      id: "TH2-026",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Trong giới tự nhiên vô sinh, thuộc tính phản ánh của vật chất biểu hiện ở trình độ nào và mang đặc điểm gì?",
      options: [
        "Phản ánh năng động thông qua khái niệm và phán đoán",
        "Phản ánh sinh học có định hướng để duy trì sự sống cơ thể",
        "Phản ánh tâm lý gắn liền với hệ thần kinh và bản năng",
        "Phản ánh vật lý, hóa học mang tính thụ động, chưa có lựa chọn"
      ],
      answer: 3,
      explain: "Ở giới tự nhiên vô sinh, phản ánh chỉ tồn tại dưới hình thức phản ánh vật lý, hóa học (biến dạng cơ học, trao đổi nhiệt, phản ứng hóa học), mang tính thụ động và chưa có sự định hướng lựa chọn."
    },
    {
      id: "TH2-027",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Trong lịch sử tiến hóa của giới tự nhiên hữu sinh, hình thức phản ánh sinh học phát triển qua các trình độ từ thấp đến cao theo thứ tự nào?",
      options: [
        "Tính cảm ứng, tính kích thích rồi đến tâm lý động vật bậc cao",
        "Phản ánh hóa học, tâm lý động vật rồi đến tính cảm ứng",
        "Tính kích thích, tính cảm ứng rồi đến tâm lý động vật",
        "Tâm lý động vật, tính cảm ứng rồi đến phản ánh tự ý thức"
      ],
      answer: 2,
      explain: "Phản ánh sinh học ở giới hữu sinh phát triển qua các nấc thang từ thấp đến cao: tính kích thích (ở thực vật, động vật bậc thấp) -> tính cảm ứng hay phản xạ (ở động vật có hệ thần kinh) -> tâm lý động vật (ở động vật bậc cao)."
    },
    {
      id: "TH2-028",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Trong tác phẩm 'Tác dụng của lao động trong sự chuyển biến từ vượn thành người', Ph. Ăngghen khẳng định nhân tố nào có ý nghĩa quyết định trực tiếp tạo nên con người và ý thức?",
      options: [
        "Hoạt động lao động sản xuất chế tạo công cụ và cải biến tự nhiên",
        "Nhu cầu tìm kiếm thức ăn tự phát theo bản năng sinh tồn bầy đàn",
        "Sự thay đổi khí hậu địa chất làm thu hẹp diện tích rừng nguyên sinh",
        "Sự đột biến ngẫu nhiên của bộ gen sinh học không cần tác động xã hội"
      ],
      answer: 0,
      explain: "Ph. Ăngghen chỉ ra lao động là điều kiện cơ bản đầu tiên của toàn bộ đời sống loài người, giữ vai trò quyết định trực tiếp biến vượn thành người, hoàn thiện bàn tay, bộ óc và hình thành ý thức."
    },
    {
      id: "TH2-029",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Trong triết học Mác - Lênin, C. Mác đã sử dụng hình ảnh 'cái vỏ vật chất của tư duy' để chỉ yếu tố nào trong nguồn gốc xã hội của ý thức?",
      options: [
        "Công cụ lao động bằng kim loại được chế tác qua nhiều thế hệ",
        "Hệ thống các giác quan sinh học tiếp nhận kích thích từ môi trường",
        "Các công trình kiến trúc và di sản vật thể do con người xây dựng",
        "Ngôn ngữ với tư cách hệ thống tín hiệu vật chất mang nội dung ý thức"
      ],
      answer: 3,
      explain: "C. Mác coi ngôn ngữ là 'cái vỏ vật chất của tư duy', là hiện thực trực tiếp của tư tưởng, vừa giúp con người giao tiếp, truyền đạt kinh nghiệm, vừa khái quát hóa và trừu tượng hóa đối tượng nhận thức."
    },
    {
      id: "TH2-030",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Tính tích cực, năng động, sáng tạo của ý thức thể hiện ở quá trình chuyển hóa mô hình từ tư duy ra hiện thực khách quan thông qua hoạt động nào?",
      options: [
        "Hoạt động chiêm nghiệm nội tâm tách rời thế giới bên ngoài",
        "Hoạt động thực tiễn có mục đích cải tạo thế giới vật chất",
        "Quá trình kích thích sinh lý tự phát ở tầng vô thức",
        "Sự trao đổi tín hiệu bản năng giữa các cá thể bầy đàn"
      ],
      answer: 1,
      explain: "Bản chất sáng tạo của ý thức thể hiện qua ba mặt thống nhất: trao đổi thông tin có chọn lọc, mô hình hóa đối tượng trong tư duy, và chuyển hóa mô hình tư duy ra hiện thực khách quan thông qua hoạt động thực tiễn."
    },
    {
      id: "TH2-031",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Xét theo các lớp cấu trúc (chiều ngang) của ý thức, yếu tố nào đóng vai trò là nhân tố cơ bản, cốt lõi nhất và là phương thức tồn tại của ý thức?",
      options: [
        "Tình cảm nảy sinh trong quá trình giao tiếp giữa người với người",
        "Ý chí giúp cá nhân chịu đựng áp lực trước hoàn cảnh khó khăn",
        "Niềm tin được hình thành từ sự lặp lại của thói quen sinh hoạt",
        "Tri thức phản ánh bản chất và quy luật của sự vật, hiện tượng"
      ],
      answer: 3,
      explain: "Trong các lớp cấu trúc của ý thức (tri thức, tình cảm, niềm tin, ý chí), tri thức là nhân tố cơ bản, cốt lõi nhất và là phương thức tồn tại của ý thức vì ý thức trước hết là sự hiểu biết về thế giới."
    },
    {
      id: "TH2-032",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Khi phân tích kết cấu của ý thức theo chiều dọc (các cấp độ của ý thức), triết học Mác - Lênin phân chia thành những cấp độ nào?",
      options: [
        "Cảm giác, tri giác, biểu tượng và tư duy trừu tượng lý luận",
        "Tự ý thức, tiềm thức và vô thức trong đời sống tâm lý người",
        "Tri thức, tình cảm, niềm tin và ý chí hành động thực tiễn",
        "Tính kích thích, tính cảm ứng và tâm lý phản xạ có điều kiện"
      ],
      answer: 1,
      explain: "Theo chiều dọc (các cấp độ của ý thức), kết cấu của ý thức bao gồm ba cấp độ là tự ý thức, tiềm thức và vô thức; còn tri thức, tình cảm, niềm tin, ý chí thuộc kết cấu theo chiều ngang (các lớp cấu trúc)."
    },
    {
      id: "TH2-033",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Trong các cấp độ kết cấu của ý thức, khái niệm 'tiềm thức' dùng để chỉ hiện tượng tâm lý nào sau đây?",
      options: [
        "Những tri thức đã ăn sâu vào tâm lý, chuyển hóa thành kỹ năng, thói quen",
        "Sự tự đánh giá, kiểm điểm có chủ đích của chủ thể về năng lực bản thân mình",
        "Các học thuyết khoa học mới đang được xây dựng bằng tư duy logic chặt chẽ",
        "Những xung đột bản năng hoàn toàn không bao giờ chịu sự chi phối của lý trí"
      ],
      answer: 0,
      explain: "Tiềm thức là những hoạt động tâm lý diễn ra bên dưới sự kiểm soát trực tiếp của ý thức, về thực chất là những tri thức chủ thể đã có từ trước nhưng đã chuyển hóa thành kỹ năng, thói quen tự động."
    },
    {
      id: "TH2-034",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Trong kết cấu của ý thức theo chiều dọc, 'tự ý thức' được hiểu là cấp độ nào của đời sống tinh thần con người?",
      options: [
        "Phản xạ sinh học bẩm sinh xuất hiện ngay khi mới sinh ra",
        "Trạng thái tâm lý mộng du hoặc nói lỡ lời không qua lý trí",
        "Ý thức hướng về nhận thức bản thân trong quan hệ với thế giới",
        "Thói quen thao tác lặp lại không cần suy nghĩ nhiều"
      ],
      answer: 2,
      explain: "Tự ý thức là ý thức hướng về nhận thức chính bản thân mình trong mối quan hệ với thế giới bên ngoài, qua đó chủ thể tự đánh giá năng lực, vị thế, tình cảm và điều chỉnh hành vi cho phù hợp."
    },
    {
      id: "TH2-035",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Theo Giáo trình Triết học Mác - Lênin, vai trò quyết định của vật chất đối với ý thức được thể hiện trên những phương diện cơ bản nào?",
      options: [
        "Quyết định hoàn toàn tốc độ tư duy tức thời mà không phụ thuộc lịch sử xã hội",
        "Quyết định chỉ ở mặt hình thức ngôn ngữ còn nội dung do chủ thể tự tạo ra",
        "Quyết định nguồn gốc, nội dung, bản chất và sự phát triển của ý thức",
        "Quyết định trực tiếp mọi sản phẩm tưởng tượng tách rời hiện thực khách quan"
      ],
      answer: 2,
      explain: "Chủ nghĩa duy vật biện chứng khẳng định vật chất quyết định ý thức trên bốn phương diện: nguồn gốc của ý thức, nội dung của ý thức, bản chất của ý thức và sự vận động, phát triển của ý thức."
    },
    {
      id: "TH2-036",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO1",
      question: "Từ mối quan hệ biện chứng giữa vật chất và ý thức, triết học Mác - Lênin rút ra nguyên tắc phương pháp luận chung nhất nào cho nhận thức và thực tiễn?",
      options: [
        "Tuyệt đối hóa vai trò của ý chí và niềm tin tinh thần trong mọi hoàn cảnh",
        "Chờ đợi điều kiện vật chất tự chín muồi mà không cần can thiệp chủ quan",
        "Ưu tiên cải tạo tư tưởng thuần túy trước khi xem xét thực trạng kinh tế",
        "Tôn trọng tính khách quan kết hợp phát huy tính năng động chủ quan"
      ],
      answer: 3,
      explain: "Vì vật chất quyết định ý thức nhưng ý thức có tính độc lập tương đối và tác động trở lại vật chất qua thực tiễn, nên nguyên tắc phương pháp luận là phải tôn trọng tính khách quan kết hợp phát huy tính năng động chủ quan."
    },
    {
      id: "TH2-037",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Cuộc cách mạng trong khoa học tự nhiên cuối thế kỷ XIX - đầu thế kỷ XX (tia X 1895, phóng xạ 1896, điện tử 1897...) đã làm phá sản quan điểm nào?",
      options: [
        "Quan điểm duy vật siêu hình đồng nhất vật chất với nguyên tử bất biến hoặc khối lượng",
        "Quan điểm của chủ nghĩa duy vật biện chứng",
        "Quan điểm của thuyết khả tri về khả năng nhận thức thế giới",
        "Quan điểm cho rằng thế giới thống nhất ở tính vật chất"
      ],
      answer: 0,
      explain: "Các phát minh tia X, phóng xạ, điện tử và thuyết tương đối chứng minh nguyên tử không phải là phần tử nhỏ nhất, khối lượng thay đổi theo vận tốc, qua đó làm phá sản quan điểm duy vật siêu hình về vật chất."
    },
    {
      id: "TH2-038",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Trong mối quan hệ giữa vận động và đứng im, triết học Mác - Lênin khẳng định điều gì?",
      options: [
        "Đứng im là tuyệt đối, vận động chỉ là tạm thời",
        "Vận động là tuyệt đối, vĩnh viễn; đứng im chỉ mang tính tương đối, tạm thời",
        "Vật chất có thể tách rời hoàn toàn khỏi vận động",
        "Chỉ các sinh vật sống mới vận động, còn vật vô cơ luôn đứng im"
      ],
      answer: 1,
      explain: "Vận động là thuộc tính cố hữu, phương thức tồn tại của vật chất nên mang tính tuyệt đối; đứng im là một trạng thái đặc biệt của vận động (cân bằng tạm thời trong một mối quan hệ xác định) nên mang tính tương đối."
    },
    {
      id: "TH2-039",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Quan điểm của chủ nghĩa duy vật biện chứng về không gian và thời gian là gì?",
      options: [
        "Là sản phẩm thuần túy của cảm giác chủ quan, không có tính khách quan",
        "Là hai thực thể trống rỗng tách rời hoàn toàn với vật chất",
        "Là hình thức tồn tại của vật chất vận động, mang tính khách quan và thống nhất với nhau",
        "Chỉ tồn tại trong phạm vi tư duy toán học thuần túy"
      ],
      answer: 2,
      explain: "Không gian và thời gian là những hình thức tồn tại tất yếu của vật chất vận động, mang tính khách quan, vô tận và thống nhất chặt chẽ với nhau."
    },
    {
      id: "TH2-040",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Trong mối quan hệ biện chứng giữa vật chất và ý thức, vai trò quyết định của vật chất đối với ý thức thể hiện ở điểm nào?",
      options: [
        "Vật chất quyết định nguồn gốc, nội dung, bản chất, sự vận động và phát triển của ý thức",
        "Vật chất chỉ tạo ra nguồn gốc ý thức, còn nội dung ý thức hoàn toàn tự sinh ra",
        "Ý thức quyết định sự tồn tại khách quan của giới tự nhiên",
        "Vật chất và ý thức hoàn toàn tách biệt, không tác động qua lại"
      ],
      answer: 0,
      explain: "Chủ nghĩa duy vật biện chứng khẳng định vật chất là cái có trước và quyết định cả nguồn gốc, nội dung, bản chất cũng như sự vận động, biến đổi của ý thức."
    },
    {
      id: "TH2-041",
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
      id: "TH2-042",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Vì sao V.I. Lênin không định nghĩa phạm trù vật chất bằng phương pháp thông thường là quy nó về một khái niệm rộng hơn?",
      options: [
        "Vì vật chất chỉ tồn tại ở dạng vi mô nên ngôn ngữ thông thường không thể mô tả chính xác",
        "Vì khoa học tự nhiên đầu thế kỷ XX chưa phát hiện ra đầy đủ các hạt cơ bản của nguyên tử",
        "Vì khái niệm vật chất chỉ có ý nghĩa trong vật lý học thực nghiệm chứ không thuộc triết học",
        "Vì vật chất là phạm trù rộng lớn nhất nên phải định nghĩa bằng cách đối lập với ý thức"
      ],
      answer: 3,
      explain: "Theo quy tắc logic thông thường, muốn định nghĩa một khái niệm phải quy nó vào khái niệm rộng hơn. Nhưng vật chất là phạm trù triết học rộng lớn tột cùng, không có phạm trù nào rộng hơn nó, nên V.I. Lênin phải định nghĩa bằng phương pháp đặc biệt: đặt vật chất đối lập với ý thức trên phương diện nhận thức luận."
    },
    {
      id: "TH2-043",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Trước hiện tượng một số nhà vật lý cuối thế kỷ XIX - đầu thế kỷ XX tuyên bố \"vật chất tiêu tan mất rồi\", V.I. Lênin đã lý giải bản chất sự việc đó như thế nào?",
      options: [
        "Các phát minh mới chứng minh vật chất vi mô thực chất chỉ là sản phẩm của tư duy toán học",
        "Khối lượng cơ học đã biến mất hoàn toàn nên thế giới chỉ còn tồn tại các trường phi vật chất",
        "Không phải vật chất tiêu tan mà chỉ là giới hạn nhận thức cũ của con người về vật chất bị phá vỡ",
        "Vật chất chỉ tiêu tan ở cấp độ hạt hạ nguyên tử, còn ở cấp độ vĩ mô vẫn giữ nguyên bản chất cũ"
      ],
      answer: 2,
      explain: "V.I. Lênin chỉ rõ sự phát hiện ra điện tử và biến đổi khối lượng không làm \"vật chất tiêu tan\", mà chỉ làm tiêu tan giới hạn hiểu biết trước đây của con người (vốn đồng nhất vật chất với nguyên tử bất biến hay khối lượng)."
    },
    {
      id: "TH2-044",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Vì sao định nghĩa vật chất của V.I. Lênin được xem là cơ sở khoa học để liên kết chủ nghĩa duy vật tự nhiên với chủ nghĩa duy vật lịch sử?",
      options: [
        "Tồn tại xã hội cũng là thực tại khách quan quyết định ý thức xã hội",
        "Vì định nghĩa quy mọi quy luật phát triển kinh tế - xã hội về các quy luật cơ học và vật lý tự nhiên",
        "Vì định nghĩa chứng minh xã hội loài người chỉ xuất hiện sau khi khoa học tự nhiên hoàn chỉnh",
        "Vì định nghĩa khẳng định ý thức xã hội có thể thay thế hoàn toàn điều kiện vật chất trong lịch sử"
      ],
      answer: 0,
      explain: "Bằng việc khái quát thuộc tính chung nhất của vật chất là \"thực tại khách quan\" (chứ không bó hẹp vào vật thể hữu hình tự nhiên), định nghĩa của Lênin mở đường cho việc xem xét tồn tại xã hội như một dạng vật chất khách quan quyết định ý thức xã hội."
    },
    {
      id: "TH2-045",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Điểm vượt trội căn bản của định nghĩa vật chất của V.I. Lênin so với quan niệm của chủ nghĩa duy vật siêu hình thế kỷ XVII - XVIII là gì?",
      options: [
        "Chứng minh mọi vật thể vĩ mô đều cấu tạo từ các hạt nguyên tử không thể phân chia nhỏ hơn",
        "Thừa nhận cảm giác của con người có khả năng tạo ra một phần thực tại khách quan mới",
        "Tách rời hoàn toàn các phạm trù triết học khỏi những phát hiện thực nghiệm của khoa học tự nhiên",
        "Khắc phục sự đồng nhất vật chất với vật thể cụ thể và bảo vệ nhận thức"
      ],
      answer: 3,
      explain: "Chủ nghĩa duy vật cũ đồng nhất vật chất với dạng tồn tại cụ thể (như khối lượng, nguyên tử bất biến), dẫn đến bế tắc trước vật lý hiện đại. Lênin khắc phục triệt để hạn chế này bằng thuộc tính \"thực tại khách quan\" và bác bỏ thuyết bất khả tri."
    },
    {
      id: "TH2-046",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Nguyên tắc biện chứng nào chi phối mối quan hệ giữa năm hình thức vận động cơ bản của vật chất?",
      options: [
        "Mỗi hình thức vận động tồn tại biệt lập, không chuyển hóa sang hình thức vận động khác",
        "Hình thức cao bao hàm hình thức thấp làm tiền đề nhưng không thể quy giản về hình thức thấp",
        "Hình thức vận động thấp luôn bao hàm và quyết định trực tiếp mọi quy luật của hình thức cao",
        "Các hình thức vận động cao hoàn toàn đồng nhất về bản chất với tổng số các hình thức thấp"
      ],
      answer: 1,
      explain: "Theo triết học Mác - Lênin, hình thức vận động cao hơn xuất hiện trên cơ sở và bao hàm các hình thức vận động thấp hơn, nhưng có chất lượng mới và quy luật đặc thù nên không thể quy giản hình thức cao về hình thức thấp."
    },
    {
      id: "TH2-047",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Theo chủ nghĩa duy vật biện chứng, trạng thái đứng im tuy mang tính tương đối và tạm thời nhưng lại đóng vai trò tất yếu nào đối với thế giới vật chất?",
      options: [
        "Là trạng thái phổ biến tuyệt đối giữ cho mọi sự vật không bao giờ bị biến đổi hay diệt vong",
        "Là trạng thái ngừng vận động hoàn toàn giúp vật chất tích lũy năng lượng từ bên ngoài",
        "Là điều kiện để sự vật phân hóa, giữ được tính ổn định tương đối về chất và tồn tại cụ thể",
        "Là hiện tượng tâm lý chủ quan của con người khi không quan sát được chuyển động vi mô"
      ],
      answer: 2,
      explain: "Đứng im là một dạng vận động đặc biệt (vận động trong thăng bằng ổn định tương đối). Nhờ có đứng im tương đối mà sự vật mới giữ được sự phân hóa, xác định chất lượng riêng để tồn tại trước khi chuyển hóa sang chất mới."
    },
    {
      id: "TH2-048",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Trong triết học Mác - Lênin, việc xác định một sự vật đang ở trạng thái \"đứng im\" chỉ đúng khi đặt trong giới hạn nào?",
      options: [
        "Trong mọi hệ quy chiếu vũ trụ nhưng chỉ giới hạn ở các vật thể vô sinh có khối lượng lớn",
        "Trong trạng thái cô lập tuyệt đối khỏi mọi tác động của môi trường tự nhiên xung quanh",
        "Trong điều kiện loại bỏ hoàn toàn các quá trình trao đổi chất, biến đổi hóa học và vật lý",
        "Trong một quan hệ xác định và đối với một hình thức vận động nhất định tại thời điểm cụ thể"
      ],
      answer: 3,
      explain: "Đứng im mang tính tương đối vì nó chỉ xảy ra trong một quan hệ nhất định (chứ không phải mọi quan hệ) và với một hình thức vận động nhất định (ví dụ đứng im cơ học so với mặt đất nhưng vẫn vận động nhiệt, hóa, sinh học bên trong)."
    },
    {
      id: "TH2-049",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Luận điểm \"vận động là phương thức tồn tại của vật chất\" phê phán trực tiếp sai lầm nào của cơ học siêu hình thế kỷ XVII - XVIII?",
      options: [
        "Sai lầm coi vận động chỉ là ảo giác chủ quan do giác quan con người tự tạo ra",
        "Tách rời vật chất khỏi vận động, dễ dẫn tới giả định \"cái hích ban đầu\" bên ngoài",
        "Sai lầm thừa nhận sự chuyển hóa không ngừng giữa năm hình thức vận động của vật chất",
        "Sai lầm phóng đại vai trò của mâu thuẫn nội tại bên trong cấu trúc các hạt nguyên tử"
      ],
      answer: 1,
      explain: "Cơ học siêu hình coi vật chất có thể tồn tại trơ ì, đứng im thuần túy và chỉ vận động khi có lực tác động từ ngoài, từ đó dễ rơi vào quan niệm thần học về \"cái hích ban đầu\" của Thượng đế."
    },
    {
      id: "TH2-050",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Quan điểm duy vật biện chứng về không gian và thời gian bác bỏ hai khuynh hướng sai lầm đối lập nào trong lịch sử triết học và khoa học?",
      options: [
        "Không gian - thời gian trống rỗng tách rời vật chất và hình thức tiên nghiệm chủ quan",
        "Bác bỏ cả tính ba chiều của không gian lẫn tính kế tiếp một chiều của quá trình thời gian",
        "Bác bỏ cả tính khách quan của thế giới tự nhiên lẫn khả năng đo lường của vật lý học",
        "Bác bỏ cả thuyết tương đối hẹp của A. Einstein lẫn quan niệm về sự giãn nở của vũ trụ"
      ],
      answer: 0,
      explain: "Chủ nghĩa duy vật biện chứng bác bỏ quan niệm siêu hình của Newton (coi không gian và thời gian như cái hộp trống rỗng, tuyệt đối tách rời vật chất) và quan niệm duy tâm của Kant (coi không gian, thời gian là hình thức trực quan tiên nghiệm chủ quan)."
    },
    {
      id: "TH2-051",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Vì sao Ph. Ăngghen khẳng định \"tồn tại của thế giới là tiền đề của sự thống nhất của nó\", nhưng bản thân sự tồn tại chưa đủ tạo nên tính thống nhất thực sự?",
      options: [
        "Vì mọi sự vật tồn tại trong vũ trụ đều đứng im biệt lập nên không thể liên hệ thống nhất với nhau",
        "Vì khái niệm tồn tại chỉ áp dụng cho giới tự nhiên vô sinh mà không bao gồm xã hội loài người",
        "Vì tồn tại là phạm trù nhận thức luận mang tính chủ quan nên không có giá trị chứng minh khoa học",
        "Cả chủ nghĩa duy tâm và tôn giáo đều thừa nhận tồn tại nhưng quy về tinh thần"
      ],
      answer: 3,
      explain: "Thế giới phải tồn tại thì mới bàn đến việc nó thống nhất ra sao, nên tồn tại là tiền đề. Tuy nhiên, nếu chỉ nói \"tồn tại\" chung chung thì chưa giải quyết được bản chất của sự thống nhất là vật chất hay tinh thần (như Đuyrinh đã lẫn lộn)."
    },
    {
      id: "TH2-052",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Tính thống nhất vật chất của thế giới từ giới tự nhiên vô sinh, hữu sinh đến xã hội loài người được thể hiện qua mối liên hệ bản chất nào?",
      options: [
        "Giới vô sinh, hữu sinh và xã hội đều vận động theo cùng một hệ quy luật cơ học đơn giản",
        "Sự phát triển của xã hội loài người tách rời hoàn toàn khỏi các điều kiện vật chất của giới tự nhiên",
        "Mọi bộ phận đều là dạng tồn tại cụ thể của thế giới vật chất và chuyển hóa lẫn nhau",
        "Thế giới hữu sinh và xã hội được sinh ra từ lực lượng tinh thần bên ngoài thế giới vô sinh"
      ],
      answer: 2,
      explain: "Tính thống nhất vật chất của thế giới biểu hiện ở chỗ chỉ có một thế giới duy nhất là thế giới vật chất; mọi bộ phận từ vô sinh, hữu sinh đến xã hội đều là dạng tồn tại cụ thể của vật chất, có nguồn gốc từ nhau và chuyển hóa theo quy luật khách quan."
    },
    {
      id: "TH2-053",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Vì sao luận điểm của chủ nghĩa duy vật tầm thường 'óc tiết ra tư tưởng như gan tiết ra mật' bị triết học Mác - Lênin phê phán là sai lầm về bản chất?",
      options: [
        "Vì bộ óc không tham gia vào bất kỳ quá trình hình thành ý thức nào",
        "Vì đã đồng nhất phản ánh tinh thần xã hội với quá trình tiết chất sinh lý",
        "Vì tư tưởng được sinh ra từ lực lượng siêu nhiên ngoài não bộ",
        "Vì hoạt động của gan và mật cũng mang bản chất tâm lý xã hội"
      ],
      answer: 1,
      explain: "Mật là sản phẩm vật chất sinh lý thuần túy; còn ý thức là hình ảnh tinh thần, phi vật chất được phản ánh trong bộ óc trên cơ sở thực tiễn xã hội và ngôn ngữ. Đồng nhất hai quá trình đó là rơi vào chủ nghĩa duy vật máy móc, tầm thường."
    },
    {
      id: "TH2-054",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Sự khác biệt căn bản về chất giữa tâm lý của động vật bậc cao với ý thức của con người thể hiện ở điểm nào?",
      options: [
        "Tâm lý động vật chỉ là bản năng thích nghi thụ động, thiếu lao động",
        "Động vật bậc cao hoàn toàn không có phản xạ hay ghi nhớ",
        "Ý thức người hình thành tự nhiên không cần giao tiếp xã hội",
        "Tâm lý động vật có thể xây dựng lý luận nhưng thiếu cảm xúc"
      ],
      answer: 0,
      explain: "Tâm lý động vật dù ở bậc cao vẫn dừng lại ở phản xạ bản năng theo hệ thống tín hiệu thứ nhất nhằm thích nghi thụ động với môi trường; chỉ con người thông qua lao động và ngôn ngữ mới có ý thức sáng tạo, cải tạo tự nhiên."
    },
    {
      id: "TH2-055",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Tại sao nguồn gốc tự nhiên chỉ là điều kiện cần, còn nguồn gốc xã hội mới là điều kiện đủ quyết định trực tiếp sự ra đời của ý thức?",
      options: [
        "Vì bộ óc người chỉ xuất hiện sau khi đã xây dựng nhà nước",
        "Vì thuộc tính phản ánh của thế giới không góp phần tạo nhận thức",
        "Vì tách khỏi lao động và ngôn ngữ, bộ óc sinh học không tự có ý thức",
        "Vì ngôn ngữ và lao động tồn tại độc lập không cần bộ óc"
      ],
      answer: 2,
      explain: "Bộ óc người và thế giới khách quan là điều kiện vật chất cần thiết, nhưng thiếu lao động và ngôn ngữ trong quan hệ xã hội (minh chứng qua các trường hợp trẻ em lớn lên tách biệt xã hội loài người), ý thức người không thể hình thành."
    },
    {
      id: "TH2-056",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Trong nguồn gốc xã hội của ý thức, lao động thực hiện vai trò kép đối với sự phát triển nhận thức của con người như thế nào?",
      options: [
        "Vừa thay thế nhu cầu ngôn ngữ, vừa xóa bỏ thuộc tính sinh học",
        "Vừa buộc sự vật bộc lộ thuộc tính, vừa hoàn thiện bàn tay và bộ óc",
        "Vừa tạo ra quy luật tự nhiên mới, vừa loại bỏ công cụ hỗ trợ",
        "Vừa tách người khỏi vật chất, vừa loại bỏ toàn bộ cảm xúc"
      ],
      answer: 1,
      explain: "Thông qua lao động chế tạo công cụ và tác động vào tự nhiên, con người buộc đối tượng bộc lộ thuộc tính, quy luật để nhận thức; đồng thời chính lao động rèn luyện dáng đứng thẳng, giải phóng bàn tay, phát triển giác quan và bộ óc."
    },
    {
      id: "TH2-057",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Vì sao triết học Mác - Lênin khẳng định ý thức là 'hình ảnh chủ quan của thế giới khách quan' chứ không phải bản sao chép máy móc sự vật?",
      options: [
        "Vì nội dung ý thức do chủ thể tưởng tượng không cần đối tượng",
        "Vì hình ảnh tinh thần luôn tồn tại độc lập với thế giới vật chất",
        "Vì thế giới khách quan biến mất sau khi thu nhận cảm giác",
        "Vì cách phản ánh chịu chi phối bởi trình độ, nhu cầu của từng chủ thể"
      ],
      answer: 3,
      explain: "Nội dung phản ánh của ý thức mang tính khách quan (do thế giới bên ngoài quy định), nhưng hình thức thể hiện lại mang tính chủ quan vì bị lọc qua lăng kính tri thức, kinh nghiệm, tâm lý, mục đích của từng chủ thể."
    },
    {
      id: "TH2-058",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Phân tích mối quan hệ biện chứng giữa tri thức, tình cảm, niềm tin và ý chí trong kết cấu chiều ngang của ý thức cho thấy điều gì?",
      options: [
        "Tri thức gắn với tình cảm tạo niềm tin và cần ý chí để thành hành động",
        "Tình cảm và ý chí luôn đối lập loại trừ tri thức khoa học trong mọi hành động",
        "Niềm tin hình thành hoàn toàn ngẫu nhiên không cần dựa trên bất kỳ tri thức nào",
        "Ý chí có thể thay thế hoàn toàn tri thức khi giải quyết các bài toán kỹ thuật phức tạp"
      ],
      answer: 0,
      explain: "Tri thức định hướng nhận thức; khi tri thức gắn với tình cảm chân thực sẽ kết tinh thành niềm tin thôi thúc hành động; còn ý chí là sức mạnh giúp chủ thể vượt qua trở ngại để hiện thực hóa tri thức và niềm tin."
    },
    {
      id: "TH2-059",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Xét về bản chất triết học, sự khác biệt cốt lõi giữa cơ chế xử lý thông tin của trí tuệ nhân tạo (AI) và ý thức con người nằm ở đâu?",
      options: [
        "AI chạy theo thuật toán lập trình, thiếu thực tiễn xã hội và tự ý thức",
        "Ý thức con người không dùng cơ chế tín hiệu nào của não bộ",
        "AI có cảm xúc và nhu cầu tự thân nhưng bị giới hạn phần cứng",
        "AI có tốc độ tính toán chậm hơn bộ não người ở dữ liệu lớn"
      ],
      answer: 0,
      explain: "Dù mô phỏng một số thao tác tư duy logic, AI vẫn là thiết bị vật chất kỹ thuật hoạt động theo chương trình do con người tạo ra; nó không có cơ thể sống, không tham gia thực tiễn xã hội, không có cảm xúc hay tự ý thức."
    },
    {
      id: "TH2-060",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Tính độc lập tương đối của ý thức so với vật chất thể hiện rõ nhất ở đặc điểm vận động nào của đời sống tinh thần?",
      options: [
        "Ý thức không bao giờ chịu ảnh hưởng của điều kiện kinh tế và cơ sở vật chất xã hội",
        "Ý thức có quy luật riêng, có thể biến đổi chậm hoặc vượt trước vật chất",
        "Ý thức luôn tự sản sinh ra những giá trị mới tách rời hoàn toàn lịch sử kế thừa",
        "Mỗi khi hoàn cảnh vật chất thay đổi thì mọi tư tưởng cũ lập tức biến mất ngay tức khắc"
      ],
      answer: 1,
      explain: "Ý thức có đời sống và tính kế thừa riêng, không biến đổi máy móc cùng nhịp với vật chất: tập quán, thói quen thường lạc hậu hơn thực tại, trong khi tư tưởng khoa học tiên tiến có thể dự báo, đi trước thực tiễn."
    },
    {
      id: "TH2-061",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Tại sao sự tác động trở lại của ý thức đối với vật chất lại có thể diễn ra theo hai chiều hướng trái ngược nhau là thúc đẩy hoặc kìm hãm?",
      options: [
        "Tùy thuộc vào việc chủ thể có sử dụng ngôn ngữ viết hay chỉ dùng ngôn ngữ nói",
        "Vì ý thức tự thân có sức mạnh vật chất trực tiếp làm thay đổi tự nhiên không cần thực tiễn",
        "Vì mọi ý thức cá nhân luôn đối lập với sự phát triển chung của xã hội loài người",
        "Tùy thuộc vào việc ý thức phản ánh đúng quy luật hay sai lệch, ảo tưởng"
      ],
      answer: 3,
      explain: "Khi ý thức (nhất là tri thức khoa học, đường lối đúng) phản ánh chính xác thực tại và quy luật khách quan, nó chỉ đạo thực tiễn đạt hiệu quả cao; ngược lại, tư tưởng sai lầm, bảo thủ sẽ dẫn dắt hành động sai lệch và kìm hãm phát triển."
    },
    {
      id: "TH2-062",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "So sánh sai lầm phương pháp luận giữa 'bệnh chủ quan duy ý chí' và 'bệnh bảo thủ, thụ động, ỷ lại' cho thấy điểm đối lập nào?",
      options: [
        "Một bên coi nhẹ thực tiễn xã hội, bên kia lại tuyệt đối hóa vai trò của ngôn ngữ",
        "Cả hai đều xuất phát từ việc đánh giá quá cao vai trò của tri thức khoa học hiện đại",
        "Một bên tuyệt đối hóa ý chí, bên kia hạ thấp tính năng động chủ quan",
        "Một bên xuất phát từ chủ nghĩa duy vật biện chứng, bên kia từ phép biện chứng duy vật"
      ],
      answer: 2,
      explain: "Bệnh chủ quan duy ý chí thổi phồng ý thức, lấy ý muốn chủ quan thay cho điều kiện khách quan; trái lại, bệnh bảo thủ, ỷ lại xem nhẹ tính năng động chủ quan của ý thức, thụ động chờ đợi hoàn cảnh tự thay đổi."
    },
    {
      id: "TH2-063",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO2",
      question: "Việc quán triệt nguyên lý 'vật chất quyết định ý thức' mang lại ý nghĩa phương pháp luận trực tiếp nào khi xác định mục tiêu và giải pháp hành động?",
      options: [
        "Giữ nguyên kế hoạch cũ bất chấp điều kiện kinh tế đổi thay",
        "Đặt mục tiêu càng cao càng tốt để tạo áp lực vượt giới hạn",
        "Mọi chủ trương, kế hoạch phải xuất phát từ thực tế và quy luật khách quan",
        "Đặt niềm tin tinh thần lên trên mọi số liệu khảo sát thực tế"
      ],
      answer: 2,
      explain: "Vì vật chất có trước và quyết định nội dung, sự vận động của ý thức, nên mọi chủ trương, kế hoạch hành động phải bắt nguồn từ thực tế khách quan, xuất phát từ điều kiện vật chất hiện có và quy luật khách quan."
    },
    {
      id: "TH2-064",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO3",
      question: "Định nghĩa vật chất của V.I. Lênin mang lại ý nghĩa phương pháp luận gì cho các nhà khoa học tự nhiên khi nghiên cứu thế giới vi mô và vũ trụ?",
      options: [
        "Mở đường cổ vũ khoa học tự nhiên khám phá những dạng tồn tại và cấu trúc mới của vật chất mà không rơi vào khủng hoảng duy tâm",
        "Quy mọi quy luật sinh học và xã hội về quy luật cơ học cổ điển",
        "Bác bỏ mọi thành tựu của vật lý lượng tử và thuyết tương đối",
        "Giới hạn vật chất ở một dạng hạt cố định để tránh phải tìm tòi thêm"
      ],
      answer: 0,
      explain: "Bằng việc xác định thuộc tính chung nhất của vật chất là thực tại khách quan chứ không quy về một dạng cụ thể như nguyên tử, định nghĩa của V.I. Lênin giúp các khoa học cụ thể tự tin khám phá cấu trúc vô tận của thế giới vật chất."
    },
    {
      id: "TH2-065",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO3",
      question: "Khi nghiên cứu các hiện tượng sinh học hay xã hội phức tạp, việc vận dụng học thuyết về các hình thức vận động của vật chất đòi hỏi điều gì?",
      options: [
        "Quy toàn bộ hành vi xã hội về phản ứng hóa học hoặc chuyển động cơ học",
        "Tôn trọng tính đặc thù của hình thức vận động bậc cao, không quy giản thô thiển hình thức cao về hình thức thấp",
        "Cho rằng hình thức vận động xã hội tồn tại hoàn toàn độc lập, không liên quan đến tự nhiên",
        "Chỉ dùng phương pháp đo đạc cơ học để nghiên cứu tâm lý xã hội"
      ],
      answer: 1,
      explain: "Các hình thức vận động cao bao hàm hình thức thấp hơn nhưng có chất lượng và quy luật đặc thù riêng; do đó trong nghiên cứu khoa học không được quy giản cơ học hình thức cao về hình thức thấp."
    },
    {
      id: "TH2-066",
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
      id: "TH2-067",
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
      id: "TH2-068",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO3",
      question: "Trong vật lý thiên văn hiện đại, khi nghiên cứu \"vật chất tối\" hay \"năng lượng tối\" không phát sáng và không thể quan sát trực tiếp bằng mắt thường, nhà khoa học cần vận dụng định nghĩa vật chất của V.I. Lênin như thế nào?",
      options: [
        "Thừa nhận chúng là dạng vật chất mới vì tồn tại khách quan và tác động đo lường được qua hiệu ứng hấp dẫn",
        "Xem chúng chỉ là giả thuyết toán học thuần túy do tư duy con người đặt ra chứ không tồn tại thực",
        "Loại bỏ chúng khỏi phạm trù vật chất vì chúng không có cấu tạo nguyên tử hay khối lượng nghỉ quen thuộc",
        "Khẳng định con người không bao giờ có thể nhận thức được vì chúng vượt ngoài phạm vi giác quan sinh học"
      ],
      answer: 0,
      explain: "Vận dụng định nghĩa vật chất của V.I. Lênin, nhà khoa học không đồng nhất vật chất với dạng vật thể hữu hình hay khối lượng nghỉ thông thường; bất kỳ thực tại nào tồn tại khách quan và tác động qua thiết bị quan trắc đều là vật chất và có thể từng bước nhận thức được."
    },
    {
      id: "TH2-069",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO3",
      question: "Khi điều trị một bệnh nhân trầm cảm phát sinh từ sang chấn tâm lý và áp lực gia đình, bác sĩ chỉ kê thuốc điều chỉnh chất dẫn truyền thần kinh mà bỏ qua trị liệu tâm lý và môi trường xã hội. Cách làm này mắc sai lầm gì theo học thuyết về các hình thức vận động?",
      options: [
        "Tuyệt đối hóa tính độc lập của đời sống xã hội mà phủ nhận nền tảng vật chất của cơ thể sinh học",
        "Quy giản hình thức vận động tâm lý - xã hội bậc cao về thuần túy vận động sinh lý và hóa học cấp thấp",
        "Đồng nhất trạng thái bệnh lý ổn định tạm thời với sự đứng im vĩnh viễn không thể can thiệp điều trị",
        "Tách rời không gian sinh hoạt của bệnh nhân khỏi tiến trình thời gian diễn biến của triệu chứng lâm sàng"
      ],
      answer: 1,
      explain: "Con người vừa chịu chi phối của vận động hóa - sinh học (cơ sở thần kinh), vừa chịu chi phối của vận động xã hội (quan hệ gia đình, lao động, tâm lý). Chỉ dùng thuốc hóa chất mà bỏ qua yếu tố xã hội là lỗi quy giản hình thức vận động cao về hình thức thấp."
    },
    {
      id: "TH2-070",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO3",
      question: "Một doanh nghiệp phần mềm giữ nguyên mô hình sản phẩm và quy trình vận hành suốt một thập kỷ vì từng đạt lợi nhuận cao, dẫn tới tụt hậu khi thị trường chuyển sang trí tuệ nhân tạo. Bài học phương pháp luận rút ra từ mối quan hệ vận động và đứng im là gì?",
      options: [
        "Loại bỏ mọi quy trình ổn định để thay đổi chiến lược kinh doanh mỗi ngày nhằm chạy theo xu hướng mới",
        "Xem sự thành công của doanh nghiệp chỉ phụ thuộc vào cảm nhận chủ quan chứ không theo quy luật thị trường",
        "Khẳng định doanh nghiệp lớn có thể đứng ngoài sự vận động chung của công nghệ nếu giữ được vốn đầu tư",
        "Nhận thức tính tương đối của sự ổn định mô hình cũ để chủ động đổi mới thích ứng với vận động khách quan"
      ],
      answer: 3,
      explain: "Sự ổn định (đứng im) của một mô hình kinh doanh chỉ có tính tương đối, tạm thời trong những điều kiện công nghệ và thị trường nhất định. Nếu tuyệt đối hóa sự đứng im đó mà không đổi mới theo vận động khách quan của thị trường, doanh nghiệp sẽ thất bại."
    },
    {
      id: "TH2-071",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO3",
      question: "Trong quản lý dự án kỹ thuật, việc kỹ sư tính toán mặt bằng bố trí dây chuyền sản xuất hợp lý đồng thời sắp xếp tiến độ thi công theo trình tự các bước không thể đảo ngược thể hiện sự vận dụng trực tiếp nguyên lý nào?",
      options: [
        "Nguyên lý về tính vô định của thực thể Apeiron trong triết học Hy Lạp cổ đại",
        "Nguyên lý coi không gian và thời gian là những quy ước linh hoạt tùy thuộc ý muốn của người quản lý",
        "Nguyên lý phủ nhận ranh giới giữa không gian và thời gian trong tư duy trừu tượng thuần túy",
        "Nguyên lý về tính khách quan, ba chiều của không gian và một chiều của thời gian gắn với vật chất"
      ],
      answer: 3,
      explain: "Mặt bằng dây chuyền gắn với quảng tính ba chiều của không gian, còn tiến độ thi công tuần tự gắn với tính một chiều bất khả nghịch của thời gian; cả hai đều khách quan và gắn liền với quá trình vận động vật chất của dự án."
    },
    {
      id: "TH2-072",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO3",
      question: "Khi nghiên cứu hiện tượng dịch chuyển lao động từ nông thôn ra đô thị, một nhóm nghiên cứu tập trung khảo sát phân bố công nghiệp, thu nhập thực tế và hạ tầng sinh sống thay vì chỉ hỏi nguyện vọng cá nhân. Cách tiếp cận này vận dụng ý nghĩa nào của định nghĩa vật chất của V.I. Lênin?",
      options: [
        "Xem xét điều kiện sinh hoạt vật chất xã hội như thực tại khách quan quy định xu hướng biến đổi xã hội",
        "Phủ nhận hoàn toàn vai trò của tâm lý và lựa chọn cá nhân trong các quyết định dịch chuyển lao động",
        "Quy mọi hiện tượng di cư xã hội về quy luật cơ học của sự dịch chuyển vị trí trong không gian",
        "Đồng nhất trình độ phát triển kinh tế đô thị với kết cấu các thành phần tự nhiên vô sinh"
      ],
      answer: 0,
      explain: "Đây là sự vận dụng ý nghĩa liên kết chủ nghĩa duy vật tự nhiên với chủ nghĩa duy vật lịch sử từ định nghĩa vật chất của V.I. Lênin: coi tồn tại xã hội (việc làm, hạ tầng, điều kiện vật chất) là thực tại khách quan chi phối ý thức và hành vi xã hội."
    },
    {
      id: "TH2-073",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO3",
      question: "Trong hoạch định chiến lược phát triển kinh tế xanh, việc đánh giá đồng bộ tác động qua lại giữa khai thác khoáng sản, bảo vệ hệ sinh thái tự nhiên và sinh kế cộng đồng dân cư vận dụng trực tiếp quan điểm nào?",
      options: [
        "Học thuyết tách biệt hoàn toàn các quy luật sinh thái tự nhiên khỏi hoạt động sản xuất của con người",
        "Quan điểm siêu hình coi tài nguyên thiên nhiên là kho dự trữ bất biến không bị cạn kiệt",
        "Tính thống nhất vật chất của thế giới giữa tự nhiên vô sinh, hữu sinh và đời sống xã hội",
        "Quan điểm cho rằng mục tiêu tăng trưởng kinh tế có thể đạt được bất chấp cân bằng vật chất tự nhiên"
      ],
      answer: 2,
      explain: "Khoáng sản (vô sinh), hệ sinh thái (hữu sinh) và sinh kế cộng đồng (xã hội) là những bộ phận cấu thành của một thế giới vật chất thống nhất, luôn liên hệ và chuyển hóa lẫn nhau theo quy luật khách quan."
    },
    {
      id: "TH2-074",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO3",
      question: "Khi đối mặt với một hiện tượng vật lý mới chưa từng có trong sách vở, thay vì kết luận con người mãi mãi bất lực không thể hiểu nổi, nhà nghiên cứu chế tạo cảm biến đo đạc để tìm ra quy luật. Thái độ khoa học này dựa trên luận điểm nào của định nghĩa vật chất của V.I. Lênin?",
      options: [
        "Mọi vật thể tự nhiên đều đứng im tuyệt đối nên chỉ cần đo đạc một lần là thu được chân lý cuối cùng",
        "Vật chất tác động vào giác quan con người (qua công cụ mở rộng) để tạo nên nhận thức phản ánh thực tại",
        "Vật chất chỉ tồn tại trong phạm vi những gì mắt thường con người có thể trực tiếp nhìn thấy được",
        "Mọi hiện tượng tự nhiên đều có thể giải thích bằng suy luận thuần túy mà không cần kiểm chứng thực nghiệm"
      ],
      answer: 1,
      explain: "Định nghĩa của V.I. Lênin khẳng định vật chất là thực tại khách quan được đem lại cho con người trong cảm giác và được cảm giác phản ánh, qua đó cổ vũ khoa học tin vào khả năng nhận thức thế giới và bác bỏ thuyết bất khả tri."
    },
    {
      id: "TH2-075",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO3",
      question: "Một nhóm sinh viên khởi nghiệp mở chuỗi cửa hàng công nghệ cao ở vùng nông thôn thu nhập thấp chỉ dựa trên nhiệt huyết và mô hình thành công tại đô thị lớn, bỏ qua khảo sát sức mua và hạ tầng mạng. Sai lầm của nhóm này là biểu hiện của căn bệnh nào?",
      options: [
        "Bệnh chủ quan duy ý chí vì tách rời kế hoạch khỏi điều kiện khách quan",
        "Sự vận dụng sáng tạo tính độc lập tương đối của ý thức để vượt trước thực tại",
        "Cách tiếp cận duy vật biện chứng khi đặt trọng tâm vào phát triển thương hiệu",
        "Bệnh bảo thủ, trì trệ vì thiếu dám nghĩ dám làm trước xu thế công nghệ mới"
      ],
      answer: 0,
      explain: "Nhóm khởi nghiệp đã lấy ý muốn chủ quan và mô hình bên ngoài áp đặt lên địa bàn thiếu điều kiện vật chất tương ứng (sức mua, hạ tầng), vi phạm nguyên tắc tôn trọng tính khách quan và rơi vào bệnh chủ quan duy ý chí."
    },
    {
      id: "TH2-076",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO3",
      question: "Trong quá trình học lập trình hoặc ngoại ngữ, việc người học luyện tập lặp đi lặp lại các cấu trúc cơ bản để biến chúng thành phản xạ nhanh, giúp tập trung trí óc vào bài toán phức tạp hơn là sự vận dụng quy luật nào trong kết cấu ý thức?",
      options: [
        "Loại bỏ hoàn toàn vai trò của tri thức lý thuyết để hành động theo vô thức",
        "Chuyển hóa tri thức từ trạng thái tập trung có ý thức sang tiềm thức",
        "Thay thế tự ý thức bằng phản xạ sinh học bẩm sinh của động vật bậc cao",
        "Tách rời hoàn toàn kỹ năng thực hành khỏi quá trình trao đổi ngôn ngữ"
      ],
      answer: 1,
      explain: "Khi tri thức và thao tác được rèn luyện lặp lại đủ sâu, chúng chuyển sang tầng tiềm thức dưới dạng kỹ năng, thói quen tự động hóa, giúp giải phóng năng lực tư duy ý thức cho các nhiệm vụ sáng tạo cao hơn."
    },
    {
      id: "TH2-077",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO3",
      question: "Một nhóm kỹ sư xây dựng mô hình mô phỏng vật liệu mới trên máy tính dựa trên các giả thuyết khoa học, sau đó tiến hành chế tạo và thử nghiệm trong phòng thí nghiệm để tạo ra sản phẩm thực tế. Quy trình này thể hiện rõ mặt nào trong bản chất ý thức?",
      options: [
        "Sự phản ánh thụ động nguyên xi cấu trúc bề mặt của vật thể vô sinh",
        "Quá trình hoạt động tâm lý diễn ra hoàn toàn ngẫu nhiên ở tầng vô thức",
        "Mô hình hóa đối tượng trong tư duy và hiện thực hóa qua thực tiễn",
        "Khả năng tự sản sinh vật chất trực tiếp của tư duy không cần thực nghiệm"
      ],
      answer: 2,
      explain: "Đây là minh họa trực tiếp cho hai mặt đỉnh cao của tính năng động sáng tạo của ý thức: mô hình hóa đối tượng dưới dạng hình ảnh tinh thần trong tư duy và chuyển hóa mô hình đó thành hiện thực qua hoạt động thực tiễn."
    },
    {
      id: "TH2-078",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO3",
      question: "Một giảng viên đại học không chỉ truyền thụ kiến thức chuyên môn chuẩn xác mà còn khơi gợi tình yêu nghề, xây dựng niềm tin vào giá trị xã hội của ngành học và rèn luyện bản lĩnh vượt khó cho sinh viên. Cách làm này vận dụng hiệu quả yếu tố nào?",
      options: [
        "Việc hạ thấp vai trò cốt lõi của tri thức khoa học so với cảm xúc nhất thời",
        "Cơ chế kích thích bản năng sinh học nhằm đồng nhất người học với tự nhiên",
        "Xu hướng duy tâm coi tình cảm cá nhân quyết định toàn bộ kết quả nghiên cứu",
        "Sự phối hợp thống nhất giữa tri thức, tình cảm, niềm tin và ý chí"
      ],
      answer: 3,
      explain: "Trong kết cấu chiều ngang của ý thức, tri thức là cốt lõi nhưng để biến tri thức thành hành động bền bỉ đòi hỏi phải nuôi dưỡng tình cảm, củng cố niềm tin và rèn luyện ý chí cho người học."
    },
    {
      id: "TH2-079",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO3",
      question: "Nhận thấy thị trường lao động đòi hỏi kỹ năng phân tích dữ liệu mà chương trình chính khóa chưa dạy sâu, một sinh viên vẫn không tự học bổ sung hay tham gia dự án thực tế mà chỉ chờ nhà trường sửa đổi giáo trình. Thái độ này mắc sai lầm nào?",
      options: [
        "Bệnh chủ quan duy ý chí do đặt mục tiêu nghề nghiệp quá xa vời thực tế",
        "Thái độ thụ động, ỷ lại, không phát huy tính năng động chủ quan",
        "Biểu hiện của sự chuyển hóa thành công từ tự ý thức sang tầng tiềm thức",
        "Sự tôn trọng triệt để quy luật khách quan của quá trình đào tạo đại học"
      ],
      answer: 1,
      explain: "Sinh viên này nhận biết được yêu cầu khách quan nhưng lại thụ động chờ hoàn cảnh thay đổi, không chủ động học tập và tổ chức hành động cải thiện năng lực bản thân, rơi vào bệnh thụ động, ỷ lại."
    },
    {
      id: "TH2-080",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO3",
      question: "Khi sử dụng trí tuệ nhân tạo tạo sinh (AI) để hỗ trợ tổng hợp tài liệu và viết báo cáo học thuật, cách ứng xử nào của sinh viên thể hiện đúng tinh thần duy vật biện chứng?",
      options: [
        "Dùng AI làm công cụ hỗ trợ, chủ động kiểm chứng và sáng tạo nội dung",
        "Cấm tuyệt đối việc dùng AI trong học tập để bảo vệ tính thuần túy của tư duy",
        "Sao chép nguyên văn kết quả của AI vì AI xử lý dữ liệu khách quan hơn con người",
        "Coi AI là một chủ thể đồng tác giả có tự ý thức và trách nhiệm học thuật độc lập"
      ],
      answer: 0,
      explain: "Theo quan điểm Mác - Lênin, AI chỉ là sản phẩm công cụ vật chất do con người chế tạo để mở rộng năng lực lao động trí óc; con người mới là chủ thể có ý thức, phải kiểm chứng tính đúng đắn và chịu trách nhiệm sáng tạo."
    },
    {
      id: "TH2-081",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO3",
      question: "Khi triển khai chuyển đổi số tại một địa phương, lãnh đạo vừa cân đối ngân sách đầu tư hạ tầng công nghệ phù hợp điều kiện thực tế, vừa đào tạo kỹ năng và đổi mới tư duy làm việc cho cán bộ. Giải pháp này vận dụng nguyên tắc nào?",
      options: [
        "Tách rời việc xây dựng cơ sở hạ tầng vật chất khỏi đào tạo nguồn nhân lực",
        "Tuyệt đối hóa quyết tâm chính trị của cán bộ để thay thế hoàn toàn thiết bị số",
        "Kết hợp tôn trọng điều kiện khách quan với phát huy nhân tố con người",
        "Trì hoãn cải cách tư duy hành chính cho đến khi hoàn thiện 100% hạ tầng mạng"
      ],
      answer: 2,
      explain: "Việc cân đối đầu tư hạ tầng theo ngân sách thực tế thể hiện tôn trọng tính khách quan; đồng thời đào tạo, đổi mới tư duy cán bộ thể hiện phát huy tính năng động chủ quan của ý thức trong thực tiễn."
    },
    {
      id: "TH2-082",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO5",
      question: "Trước nhận định \"Trí tuệ nhân tạo (AI) hiện đại xử lý dữ liệu nhanh hơn con người nên sẽ sớm có ý thức tự thân và thay thế hoàn toàn tư duy con người\", lập luận phản biện nào đúng theo triết học Mác - Lênin?",
      options: [
        "Đúng, vì bộ vi xử lý silicon hoạt động hoàn toàn giống bộ óc sinh học và đời sống xã hội của con người",
        "Sai, vì máy móc không có khả năng thực hiện bất kỳ phép tính logic nào",
        "Đúng, vì khối lượng dữ liệu lớn tự động sinh ra tình cảm, niềm tin và ý chí như con người",
        "Sai, vì ý thức mang bản chất xã hội, gắn với bộ óc người sống, hoạt động lao động cải tạo thế giới và ngôn ngữ; AI chỉ là công cụ mô phỏng xử lý thông tin theo chương trình do con người tạo ra"
      ],
      answer: 3,
      explain: "Theo chủ nghĩa duy vật biện chứng, ý thức là sản phẩm lịch sử - xã hội gắn liền với bộ óc người sống, thực tiễn lao động và ngôn ngữ. AI dù mạnh mẽ vẫn là công cụ vật chất kỹ thuật do con người chế tạo, không có ý thức xã hội và nhu cầu tự thân."
    },
    {
      id: "TH2-083",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO5",
      question: "Có quan điểm phản bác đường lối phát triển kinh tế Việt Nam cho rằng: \"Chỉ cần đổi mới tư duy và ý chí quyết tâm chính trị là đủ đưa đất nước phát triển nhanh, không cần bận tâm đến trình độ cơ sở vật chất - kỹ thuật\". Bạn bảo vệ quan điểm đúng đắn như thế nào?",
      options: [
        "Cho rằng tăng trưởng kinh tế chỉ phụ thuộc vào yếu tố địa lý tự nhiên",
        "Đồng tình, vì ý thức và quyết tâm chính trị luôn quyết định tuyệt đối mọi kết quả kinh tế",
        "Phản bác bằng cách khẳng định con người hoàn toàn thụ động trước điều kiện vật chất, không cần đổi mới tư duy",
        "Phản bác bệnh chủ quan duy ý chí: theo mối quan hệ biện chứng vật chất - ý thức, phát huy ý chí đổi mới tư duy phải đi đôi với xuất phát từ thực tế khách quan về nguồn lực, cơ sở vật chất - kỹ thuật và quy luật kinh tế"
      ],
      answer: 3,
      explain: "Đảng Cộng sản Việt Nam rút ra bài học sâu sắc từ công cuộc Đổi mới là mọi đường lối phải xuất phát từ thực tế khách quan, tôn trọng quy luật khách quan, đồng thời phát huy cao độ tính năng động chủ quan, trí tuệ và nguồn lực con người; tránh cả chủ quan duy ý chí lẫn thụ động trông chờ."
    },
    {
      id: "TH2-084",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO5",
      question: "Một quan điểm dựa vào cơ học lượng tử cho rằng: \"Ở tầng vi mô, hạt cơ bản chỉ là hàm sóng xác suất và bit thông tin, nên vật chất không tồn tại mà thế giới chỉ là sản phẩm của ý thức vũ trụ\". Lập luận phản biện nào đúng theo triết học Mác - Lênin?",
      options: [
        "Vật lý lượng tử đã chứng minh thuyết duy tâm là đúng ở cấp vi mô, còn chủ nghĩa duy vật chỉ đúng ở cấp vĩ mô",
        "Hàm sóng hay thông tin là công cụ phản ánh, còn trường và hạt vẫn tồn tại khách quan",
        "Hạt cơ bản không phải là vật chất vì chúng không có khối lượng ổn định và kích thước hình học cố định",
        "Các công thức toán học trong cơ học lượng tử tồn tại có trước và quyết định sự hình thành của các hạt tự nhiên"
      ],
      answer: 1,
      explain: "Lập luận trên lặp lại sai lầm của \"chủ nghĩa duy tâm vật lý học\" đầu thế kỷ XX. Mô hình toán học hay khái niệm thông tin là sản phẩm phản ánh của tư duy khoa học; còn đối tượng được phản ánh (các trường, hạt lượng tử) vẫn là thực tại khách quan tồn tại độc lập với ý thức con người."
    },
    {
      id: "TH2-085",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO5",
      question: "Có ý kiến cho rằng cạnh tranh kinh tế thị trường thực chất chỉ là sự kéo dài quy luật \"chọn lọc tự nhiên, cá lớn nuốt cá bé\" của giới sinh vật, nên Nhà nước Việt Nam không nên can thiệp để thực hiện công bằng xã hội. Bạn phản biện quan điểm sai trái này như thế nào?",
      options: [
        "Quy luật sinh học chỉ áp dụng cho thực vật, còn con người chỉ chịu tác động của các quy luật cơ học và vật lý",
        "Nền kinh tế thị trường hoàn toàn tách rời khỏi điều kiện tự nhiên nên không chịu bất kỳ quy luật khách quan nào",
        "Quy giản vận động xã hội về sinh học, phủ nhận quy luật xã hội và vai trò định hướng XHCN",
        "Nhà nước chỉ cần ban hành mệnh lệnh hành chính để xóa bỏ hoàn toàn cạnh tranh thị trường trong nền kinh tế"
      ],
      answer: 2,
      explain: "Quan điểm \"chủ nghĩa Đác-uyn xã hội\" mắc sai lầm quy giản hình thức vận động xã hội cao nhất về hình thức vận động sinh học cấp thấp. Kinh tế thị trường định hướng XHCN ở Việt Nam tôn trọng quy luật thị trường nhưng phát huy vai trò điều tiết tự giác của Nhà nước nhằm kết hợp tăng trưởng với tiến bộ, công bằng xã hội."
    },
    {
      id: "TH2-086",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO5",
      question: "Trước luận điệu xuyên tạc rằng mô hình kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam là \"sự áp đặt chủ quan trái quy luật vật chất\", hoặc đòi hỏi phải giữ nguyên cơ chế cũ không đổi mới, lập luận nào bảo vệ đúng quan điểm triết học Mác - Lênin?",
      options: [
        "Xuất phát từ thực tại khách quan đất nước và liên tục đổi mới theo vận động của tồn tại xã hội",
        "Thể chế kinh tế phải giữ nguyên bất biến như một mô hình lý tưởng để tránh làm xáo trộn trật tự xã hội",
        "Kinh tế thị trường là sản phẩm riêng của chủ nghĩa tư bản nên không thể gắn với định hướng xã hội chủ nghĩa",
        "Đường lối kinh tế xuất phát từ ý chí chính trị thuần túy nên không cần căn cứ vào trình độ lực lượng sản xuất"
      ],
      answer: 0,
      explain: "Vận dụng chủ nghĩa duy vật biện chứng và duy vật lịch sử, đường lối phát triển kinh tế thị trường định hướng XHCN ở Việt Nam bắt nguồn từ thực tại khách quan của lực lượng sản xuất nhiều trình độ, đồng thời luôn đổi mới thích ứng với sự vận động, phát triển của thực tiễn chứ không bảo thủ, giáo điều."
    },
    {
      id: "TH2-087",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO5",
      question: "Có quan điểm xuyên tạc cho rằng công cuộc Đổi mới năm 1986 ở Việt Nam chỉ bắt nguồn từ 'sự thay đổi ý thích chủ quan' của lãnh đạo chứ không liên quan đến thực trạng kinh tế - xã hội. Luận điểm nào phản bác đúng đắn theo phép biện chứng vật chất - ý thức?",
      options: [
        "Đổi mới tư duy hoàn toàn là sản phẩm của ý chí chính trị không cần căn cứ thực tiễn",
        "Đổi mới bắt nguồn từ thực trạng khủng hoảng và yêu cầu giải phóng sức sản xuất",
        "Việt Nam buộc phải đổi mới chỉ vì sao chép nguyên mẫu tư tưởng từ bên ngoài",
        "Sự thay đổi tư duy kinh tế chỉ diễn ra ngẫu nhiên do tác động tâm lý cá nhân"
      ],
      answer: 1,
      explain: "Vật chất quyết định ý thức: chủ trương Đổi mới tại Đại hội VI (1986) hình thành trên cơ sở tổng kết thực tiễn khủng hoảng kinh tế - xã hội cuối thập niên 1970 - đầu 1980 và nhận thức đúng quy luật khách quan phát triển lực lượng sản xuất."
    },
    {
      id: "TH2-088",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO5",
      question: "Trước luận điểm phiến diện: 'Vì vật chất quyết định ý thức nên xây dựng kinh tế thị trường định hướng XHCN chỉ cần chờ máy móc tự phát triển, không cần đầu tư đổi mới tư duy quản lý hay giáo dục con người', cách phản biện nào là đúng?",
      options: [
        "Phủ nhận vai trò cơ sở vật chất để chỉ tập trung vào tuyên truyền",
        "Đồng tình rằng giáo dục và thể chế không tác động tới tăng trưởng",
        "Phê phán sai lầm siêu hình khi phủ nhận vai trò tác động của ý thức và con người",
        "Khẳng định lực lượng sản xuất vận động độc lập với người lao động"
      ],
      answer: 2,
      explain: "Quan điểm trên rơi vào chủ nghĩa duy vật siêu hình, máy móc. Triết học Mác - Lênin khẳng định ý thức tiên tiến, tri thức khoa học, thể chế đúng đắn và nguồn nhân lực chất lượng cao tác động mạnh mẽ thúc đẩy cơ sở vật chất phát triển."
    },
    {
      id: "TH2-089",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO5",
      question: "Có luận điệu cực đoan khẳng định: 'Trí tuệ và ý thức con người hoàn toàn do bộ gen di truyền quyết định sẵn từ khi sinh ra, lao động và môi trường giáo dục xã hội không có vai trò đáng kể'. Lập luận phản biện nào chuẩn xác nhất?",
      options: [
        "Di truyền sinh học không tồn tại nên không ảnh hưởng gì tới cấu tạo hệ thần kinh",
        "Chỉ có ngôn ngữ tự nhiên đóng vai trò, còn hoạt động lao động không tạo ra tri thức mới",
        "Ý thức con người hình thành sẵn từ trước khi có bộ não và quá trình tiến hóa tự nhiên",
        "Bộ óc chỉ là tiền đề tự nhiên, lao động và ngôn ngữ quyết định bản chất ý thức"
      ],
      answer: 3,
      explain: "Luận điệu trên tuyệt đối hóa yếu tố sinh học, phủ nhận nguồn gốc xã hội của ý thức. Theo triết học Mác - Lênin, bộ óc và gen chỉ là tiền đề tự nhiên; lao động, ngôn ngữ và giao tiếp xã hội mới quyết định nội dung, trình độ ý thức."
    },
    {
      id: "TH2-090",
      chapter: 2,
      topic: "2.1. Vật chất và ý thức",
      level: "CLO5",
      question: "Nhằm bảo vệ đường lối kinh tế thị trường định hướng XHCN ở Việt Nam trước hai thái cực sai lầm là sao chép rập khuôn mô hình phương Tây hoặc bảo thủ quay lại cơ chế bao cấp, lập luận phương pháp luận nào là vững chắc nhất?",
      options: [
        "Tuân thủ quy luật thị trường khách quan kết hợp vận dụng sáng tạo theo thực tiễn Việt Nam",
        "Sao chép nguyên vẹn thể chế kinh tế nước phát triển để rút ngắn thời gian thử nghiệm thực tế",
        "Chỉ áp dụng các quy luật kinh tế đặc thù của riêng Việt Nam và gạt bỏ quy luật thị trường chung",
        "Duy trì cơ chế kế hoạch hóa tập trung thuần túy để tránh mọi biến động khách quan của thị trường"
      ],
      answer: 0,
      explain: "Vận dụng đúng nguyên tắc tôn trọng tính khách quan kết hợp tính năng động chủ quan đòi hỏi phải tuân thủ quy luật khách quan chung của kinh tế thị trường, đồng thời phát huy sáng tạo xây dựng thể chế phù hợp điều kiện lịch sử và mục tiêu XHCN của Việt Nam."
    },
    {
      id: "TH2-091",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong phép biện chứng duy vật, khái niệm \"biện chứng khách quan\" dùng để chỉ điều gì?",
      options: [
        "Sự phản ánh biện chứng vào trong đầu óc con người",
        "Biện chứng của bản thân thế giới tồn tại khách quan, độc lập với ý thức con người",
        "Nghệ thuật tranh luận logic trong ngôn ngữ học",
        "Phương pháp tách rời các sự vật để quan sát riêng lẻ"
      ],
      answer: 1,
      explain: "Biện chứng khách quan là biện chứng của bản thân thế giới vật chất tồn tại khách quan, độc lập với ý thức con người; còn biện chứng chủ quan (phép biện chứng) là sự phản ánh biện chứng khách quan vào tư duy."
    },
    {
      id: "TH2-092",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Nguyên lý về mối liên hệ phổ biến khẳng định mối liên hệ có ba tính chất cơ bản nào?",
      options: [
        "Tính chủ quan, tính ngẫu nhiên, tính bất biến",
        "Tính tạm thời, tính cá biệt, tính siêu hình",
        "Tính trừu tượng, tính khép kín, tính đồng nhất",
        "Tính khách quan, tính phổ biến, tính đa dạng phong phú"
      ],
      answer: 3,
      explain: "Theo giáo trình, mối liên hệ phổ biến có ba tính chất cơ bản: tính khách quan, tính phổ biến (diễn ra ở cả tự nhiên, xã hội và tư duy) và tính đa dạng, phong phú."
    },
    {
      id: "TH2-093",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Theo nguyên lý về sự phát triển của phép biện chứng duy vật, \"phát triển\" được hiểu đúng nhất là gì?",
      options: [
        "Mọi sự tăng lên hoặc giảm đi thuần túy về mặt số lượng",
        "Sự lặp lại nguyên xi một chu trình cũ khép kín",
        "Quá trình vận động từ thấp đến cao, từ kém hoàn thiện đến hoàn thiện hơn, từ chất cũ đến chất mới ở trình độ cao hơn",
        "Trạng thái đứng im ổn định lâu dài của sự vật"
      ],
      answer: 2,
      explain: "Phát triển là quá trình vận động tiến lên từ thấp đến cao, từ đơn giản đến phức tạp, từ kém hoàn thiện đến hoàn thiện hơn, tạo ra cái mới thay thế cái cũ."
    },
    {
      id: "TH2-094",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong các cặp phạm trù của phép biện chứng duy vật, \"cái chung\" là phạm trù triết học dùng để chỉ điều gì?",
      options: [
        "Những mặt, những thuộc tính không những có ở một sự vật, hiện tượng nào đó mà còn lặp lại trong nhiều sự vật, hiện tượng khác",
        "Những nét, thuộc tính chỉ có ở một sự vật, hiện tượng đơn lẻ mà không lặp lại ở sự vật khác",
        "Một sự vật, một hiện tượng nhất định tồn tại tách biệt",
        "Tổng hợp ngẫu nhiên các hình thức bên ngoài của sự vật"
      ],
      answer: 0,
      explain: "Cái chung chỉ những mặt, những thuộc tính lặp lại trong nhiều sự vật, hiện tượng (nhiều cái riêng); cái riêng chỉ một sự vật, hiện tượng nhất định; cái đơn nhất chỉ những thuộc tính chỉ có ở một cái riêng."
    },
    {
      id: "TH2-095",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Phạm trù \"nguyên nhân\" trong phép biện chứng duy vật dùng để chỉ điều gì?",
      options: [
        "Mọi hiện tượng xuất hiện trước một hiện tượng khác theo trình tự thời gian",
        "Sự tương tác giữa các mặt trong một sự vật hoặc giữa các sự vật với nhau gây nên những biến đổi nhất định",
        "Những biến đổi xuất hiện do tác động tương tác",
        "Hoàn cảnh bên ngoài ngẫu nhiên đi kèm sự vật"
      ],
      answer: 1,
      explain: "Nguyên nhân là phạm trù chỉ sự tương tác giữa các mặt trong một sự vật hoặc giữa các sự vật với nhau gây nên những biến đổi nhất định (kết quả)."
    },
    {
      id: "TH2-096",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong cặp phạm trù \"nội dung và hình thức\", khái niệm \"nội dung\" dùng để chỉ điều gì?",
      options: [
        "Tổng thể tất cả các mặt, yếu tố tạo nên sự vật, hiện tượng",
        "Những đặc điểm ngẫu nhiên không ổn định",
        "Phương thức tồn tại và biểu hiện của sự vật trong không gian",
        "Vỏ bọc bên ngoài có thể nhìn thấy bằng mắt thường"
      ],
      answer: 0,
      explain: "Nội dung là tổng thể tất cả các mặt, yếu tố tạo nên sự vật, hiện tượng; còn hình thức là phương thức tồn tại, biểu hiện và phát triển của sự vật, là hệ thống các mối liên hệ tương đối bền vững giữa các yếu tố cấu thành nội dung."
    },
    {
      id: "TH2-097",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong quy luật lượng - chất, khái niệm \"độ\" dùng để chỉ điều gì?",
      options: [
        "Thời điểm sự vật thực hiện bước nhảy chuyển sang chất mới",
        "Toàn bộ các thuộc tính cơ bản quy định sự vật là nó",
        "Khoảng giới hạn mà trong đó sự thay đổi về lượng chưa làm thay đổi căn bản về chất của sự vật",
        "Số lượng các bộ phận cấu thành sự vật"
      ],
      answer: 2,
      explain: "Độ là khái niệm dùng để chỉ mối liên hệ thống nhất và quy định lẫn nhau giữa chất với lượng; là giới hạn tồn tại của sự vật mà trong đó sự thay đổi về lượng chưa dẫn đến sự thay đổi về chất."
    },
    {
      id: "TH2-098",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Quy luật nào được V.I. Lênin xác định là \"hạt nhân của phép biện chứng\"?",
      options: [
        "Quy luật quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất",
        "Quy luật chuyển hóa từ những thay đổi về lượng dẫn đến những thay đổi về chất và ngược lại",
        "Quy luật phủ định của phủ định",
        "Quy luật thống nhất và đấu tranh của các mặt đối lập"
      ],
      answer: 3,
      explain: "Quy luật thống nhất và đấu tranh của các mặt đối lập (quy luật mâu thuẫn) là hạt nhân của phép biện chứng vì nó vạch ra nguồn gốc, động lực bên trong của mọi sự vận động và phát triển."
    },
    {
      id: "TH2-099",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Hai đặc trưng cơ bản của \"phủ định biện chứng\" là gì?",
      options: [
        "Tính chủ quan và tính xóa bỏ sạch trơn",
        "Tính khách quan và tính kế thừa",
        "Tính ngẫu nhiên và tính tuần hoàn khép kín",
        "Tính áp đặt từ bên ngoài và tính bất biến"
      ],
      answer: 1,
      explain: "Phủ định biện chứng là sự tự phủ định làm tiền đề cho sự phát triển tiếp theo, mang hai đặc trưng cơ bản là tính khách quan (do mâu thuẫn bên trong) và tính kế thừa (giữ lại nhân tố tích cực của cái cũ)."
    },
    {
      id: "TH2-100",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Hình thức vận động tiến lên của sự phát triển được quy luật phủ định của phủ định khái quát theo mô hình nào?",
      options: [
        "Đường xoáy ốc",
        "Đường thẳng tắp không có quanh co",
        "Đường tròn khép kín lặp lại nguyên vẹn cái ban đầu",
        "Đường gấp khúc ngẫu nhiên vô hướng"
      ],
      answer: 0,
      explain: "Quy luật phủ định của phủ định khái quát khuynh hướng phát triển theo đường xoáy ốc: dường như quay lại điểm xuất phát nhưng trên cơ sở mới, ở trình độ cao hơn, hàm chứa tính kế thừa, lặp lại và tiến lên."
    },
    {
      id: "TH2-101",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong tác phẩm Chống Đuyrinh, Ph. Ăngghen đã định nghĩa phép biện chứng là khoa học về đối tượng nào sau đây?",
      options: [
        "Khoa học chuyên khảo sát các hình thái ý thức xã hội và mối quan hệ của chúng với tâm lý cá nhân trong lịch sử",
        "Khoa học nghiên cứu các nguyên tắc tư duy hình thức và cách thức lập luận đúng đắn trong khoa học tự nhiên hiện đại",
        "Khoa học về những quy luật phổ biến của sự vận động và phát triển của tự nhiên, xã hội loài người và tư duy",
        "Khoa học về cấu trúc vật lý của vũ trụ và các quy luật bảo toàn chuyển hóa năng lượng trong thế giới vô cơ"
      ],
      answer: 2,
      explain: "Trong tác phẩm Chống Đuyrinh, Ph. Ăngghen khẳng định phép biện chứng là khoa học về những quy luật phổ biến của sự vận động và sự phát triển của tự nhiên, của xã hội loài người và của tư duy."
    },
    {
      id: "TH2-102",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Theo phép biện chứng duy vật, khái niệm 'biện chứng chủ quan' được hiểu là gì?",
      options: [
        "Sự vận động tự thân của các sự vật vật chất tồn tại độc lập hoàn toàn với nhận thức con người",
        "Hệ thống các quy luật sinh học chi phối hoạt động phản xạ của bộ não trong quá trình tiến hóa",
        "Cách nhìn nhận sự vật một cách tùy tiện dựa trên cảm xúc và ý muốn chủ quan của từng cá nhân",
        "Sự phản ánh biện chứng khách quan vào đầu óc con người, tức là biện chứng của tư duy"
      ],
      answer: 3,
      explain: "Phép biện chứng duy vật phân biệt biện chứng khách quan (biện chứng của bản thân thế giới vật chất) và biện chứng chủ quan (sự phản ánh biện chứng khách quan vào đầu óc con người, tức biện chứng của tư duy)."
    },
    {
      id: "TH2-103",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Khái niệm 'mối liên hệ' trong phép biện chứng duy vật dùng để chỉ điều gì?",
      options: [
        "Sự sắp xếp ngẫu nhiên các sự vật cạnh nhau trong không gian mà không tạo ra tác động thực chất nào",
        "Sự giống nhau bề ngoài về hình dạng hoặc màu sắc giữa các đối tượng thuộc cùng một lĩnh vực nghiên cứu",
        "Sự kết nối đơn thuần về mặt cơ học giữa các bộ phận tách rời do bàn tay con người lắp ghép với nhau",
        "Sự quy định, tác động qua lại và chuyển hóa lẫn nhau giữa các mặt trong sự vật hoặc giữa các sự vật"
      ],
      answer: 3,
      explain: "Trong phép biện chứng duy vật, mối liên hệ là phạm trù triết học dùng để chỉ các mối ràng buộc tương hỗ, quy định và ảnh hưởng lẫn nhau giữa các yếu tố, bộ phận trong một đối tượng hoặc giữa các đối tượng với nhau."
    },
    {
      id: "TH2-104",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Phạm trù 'mối liên hệ phổ biến' trong phép biện chứng duy vật phản ánh điều gì?",
      options: [
        "Tính phổ biến của các mối liên hệ tồn tại ở mọi sự vật, hiện tượng trong tự nhiên, xã hội và tư duy",
        "Mối liên hệ đặc thù chỉ xuất hiện ở các hệ thống sống có khả năng tự điều chỉnh và trao đổi chất",
        "Mối liên hệ giả định do tư duy con người đặt ra nhằm phân loại các dữ liệu khoa học rời rạc",
        "Mối liên hệ chỉ tồn tại giới hạn trong phạm vi các hiện tượng xã hội và hoạt động giao tiếp của con người"
      ],
      answer: 0,
      explain: "Mối liên hệ phổ biến chỉ tính phổ biến của các mối liên hệ của các sự vật, hiện tượng trong thế giới, đồng thời chỉ những mối liên hệ tồn tại ở nhiều sự vật, hiện tượng của thế giới (mà phổ biến nhất là đối tượng của phép biện chứng)."
    },
    {
      id: "TH2-105",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Theo quan điểm của chủ nghĩa duy vật biện chứng, cơ sở của mối liên hệ phổ biến giữa các sự vật, hiện tượng là gì?",
      options: [
        "Năng lực tổng hợp của giác quan con người",
        "Ý niệm tuyệt đối sáng tạo ra muôn loài",
        "Tính thống nhất vật chất của thế giới",
        "Quy ước ngôn ngữ chung của cộng đồng"
      ],
      answer: 2,
      explain: "Cơ sở của mối liên hệ qua lại giữa các sự vật, hiện tượng chính là tính thống nhất vật chất của thế giới; mọi sự vật đều là những dạng tồn tại cụ thể của vật chất đang vận động."
    },
    {
      id: "TH2-106",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong phép biện chứng duy vật, loại mối liên hệ nào giữ vai trò quy định trực tiếp sự tồn tại, vận động và phát triển của bản thân sự vật?",
      options: [
        "Mối liên hệ ngẫu nhiên và gián tiếp",
        "Mối liên hệ bên trong và chủ yếu",
        "Mối liên hệ bên ngoài và thứ yếu",
        "Mối liên hệ không cơ bản và tạm thời"
      ],
      answer: 1,
      explain: "Các mối liên hệ rất đa dạng; trong đó, mối liên hệ bên trong, cơ bản, chủ yếu là sự tác động qua lại giữa các yếu tố cấu thành bên trong sự vật, giữ vai trò quyết định sự tồn tại và phát triển của nó."
    },
    {
      id: "TH2-107",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Theo Giáo trình Triết học Mác - Lênin (2021), nguyên lý về sự phát triển khẳng định sự phát triển có bốn tính chất cơ bản nào?",
      options: [
        "Tính tuần hoàn, tính bất biến, tính ngẫu nhiên và tính chủ quan thuần túy",
        "Tính đồng nhất, tính cân bằng, tính đơn giản và tính biệt lập không đổi",
        "Tính trừu tượng, tính bất định, tính chu kỳ khép kín và tính tự phát hoàn toàn",
        "Tính khách quan, tính phổ biến, tính kế thừa và tính đa dạng, phong phú"
      ],
      answer: 3,
      explain: "Giáo trình Triết học Mác - Lênin (2021) xác định sự phát triển có 4 tính chất cơ bản: tính khách quan, tính phổ biến, tính kế thừa và tính đa dạng, phong phú."
    },
    {
      id: "TH2-108",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong nguyên lý về sự phát triển, 'tính kế thừa' của sự phát triển được hiểu như thế nào?",
      options: [
        "Sự lặp lại nguyên vẹn hoàn toàn trạng thái ban đầu của sự vật sau mỗi chu kỳ vận động tự nhiên",
        "Sự xóa bỏ toàn bộ mọi yếu tố của sự vật cũ để xây dựng cái mới từ hư không tuyệt đối",
        "Cái mới ra đời trên cơ sở giữ lại, lọc bỏ và cải biến những nhân tố tích cực của cái cũ",
        "Sự sao chép máy móc mô hình từ các sự vật bên ngoài mà không cần cải biến cho phù hợp"
      ],
      answer: 2,
      explain: "Tính kế thừa của sự phát triển thể hiện ở chỗ cái mới ra đời không phủ định sạch trơn cái cũ mà giữ lại, cải biến những nhân tố hợp lý, tích cực của cái cũ và vượt qua những mặt lỗi thời."
    },
    {
      id: "TH2-109",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Theo nguyên lý về sự phát triển, vì sao nói nguồn gốc của sự phát triển mang 'tính khách quan'?",
      options: [
        "Nguồn gốc phát triển nằm trong bản thân sự vật, do giải quyết mâu thuẫn nội tại chứ không do lực lượng siêu nhiên",
        "Sự phát triển luôn diễn ra theo mong muốn và kế hoạch chủ quan của các nhà hoạch định chính sách xã hội hiện đại",
        "Mọi sự vật đều phát triển nhờ sự tác động áp đặt từ một ý chí tối cao đứng bên ngoài thế giới vật chất tự nhiên",
        "Sự phát triển chỉ xảy ra khi có sự can thiệp trực tiếp của hoạt động thực tiễn và nhận thức từ phía con người"
      ],
      answer: 0,
      explain: "Tính khách quan của sự phát triển thể hiện ở chỗ nguồn gốc của nó nằm ngay trong chính bản thân sự vật, hiện tượng (do việc giải quyết mâu thuẫn bên trong), không phụ thuộc vào ý muốn chủ quan hay lực lượng thần bí."
    },
    {
      id: "TH2-110",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong cặp phạm trù 'cái riêng và cái chung', khái niệm 'cái riêng' dùng để chỉ điều gì?",
      options: [
        "Những mặt, những thuộc tính giống nhau được lặp lại ở nhiều sự vật khác nhau trong tự nhiên",
        "Một sự vật, hiện tượng hay một quá trình riêng lẻ, tồn tại độc lập tương đối",
        "Những đặc điểm cá biệt chỉ tồn tại ở một cá thể duy nhất mà không nơi nào khác có được",
        "Tổng hợp những quy luật chung nhất chi phối toàn bộ thế giới tự nhiên, xã hội và tư duy"
      ],
      answer: 1,
      explain: "Cái riêng là phạm trù triết học dùng để chỉ một sự vật, một hiện tượng, một quá trình nhất định tồn tại với tư cách là một chỉnh thể độc lập tương đối."
    },
    {
      id: "TH2-111",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Phạm trù 'cái đơn nhất' trong phép biện chứng duy vật dùng để chỉ đối tượng nào?",
      options: [
        "Các mặt, đặc điểm chỉ có ở một sự vật mà không lặp lại ở sự vật khác",
        "Những yếu tố cốt lõi được lặp đi lặp lại ở hầu hết các sự vật thuộc cùng một loại",
        "Toàn bộ một sự vật cụ thể bao gồm cả mặt chung lẫn mặt đặc thù của chính nó",
        "Những khái niệm khoa học có phạm vi bao quát rộng nhất trong nhận thức lý luận chung"
      ],
      answer: 0,
      explain: "Cái đơn nhất là phạm trù triết học dùng để chỉ các mặt, các đặc điểm chỉ vốn có ở một sự vật, hiện tượng (một cái riêng) nào đó mà không lặp lại ở sự vật, hiện tượng nào khác."
    },
    {
      id: "TH2-112",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong phép biện chứng duy vật, 'phạm trù triết học' được định nghĩa như thế nào?",
      options: [
        "Những quy ước ngôn ngữ chuyên ngành hẹp chỉ áp dụng riêng cho một bộ môn khoa học thực nghiệm cụ thể",
        "Những cảm giác trực quan đơn lẻ do các giác quan con người thu nhận được khi tiếp xúc vật thể bên ngoài",
        "Những khái niệm rộng nhất phản ánh các mặt, thuộc tính và mối liên hệ cơ bản nhất của hiện thực",
        "Những giả thuyết tạm thời chưa được thực tiễn kiểm chứng trong quá trình nghiên cứu khoa học tự nhiên"
      ],
      answer: 2,
      explain: "Phạm trù triết học là hình thức hoạt động trí óc phổ biến của con người, là những khái niệm rộng nhất phản ánh những mặt, những thuộc tính, những mối liên hệ chung, cơ bản nhất của các sự vật và hiện tượng."
    },
    {
      id: "TH2-113",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong cặp phạm trù 'nguyên nhân và kết quả', phạm trù 'kết quả' dùng để chỉ điều gì?",
      options: [
        "Mọi hiện tượng xuất hiện sau một sự kiện khác về mặt trình tự thời gian trong thế giới tự nhiên",
        "Những biến đổi xuất hiện do sự tương tác giữa các mặt trong sự vật hoặc giữa các sự vật gây ra",
        "Môi trường và hoàn cảnh bên ngoài hỗ trợ gián tiếp cho quá trình tương tác giữa các vật thể",
        "Lý do bề ngoài thường được viện dẫn nhằm hợp thức hóa một hành động chính trị hoặc xã hội"
      ],
      answer: 1,
      explain: "Kết quả là phạm trù dùng để chỉ những biến đổi xuất hiện do tác động lẫn nhau giữa các mặt trong một sự vật hoặc giữa các sự vật với nhau gây ra (tức do nguyên nhân sinh ra)."
    },
    {
      id: "TH2-114",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Theo phép biện chứng duy vật, sự khác biệt cơ bản giữa 'nguyên nhân' và 'nguyên cớ' là gì?",
      options: [
        "Nguyên nhân luôn có tính chủ quan nội tại, còn nguyên cớ luôn tồn tại hoàn toàn khách quan bên ngoài",
        "Nguyên nhân chỉ tồn tại trong tự nhiên vô sinh, còn nguyên cớ chỉ xuất hiện trong đời sống xã hội",
        "Nguyên nhân luôn xuất hiện sau kết quả, còn nguyên cớ bao giờ cũng xuất hiện trước kết quả thực tế",
        "Nguyên nhân trực tiếp sản sinh kết quả, còn nguyên cớ chỉ là sự kiện bề ngoài không sinh ra kết quả"
      ],
      answer: 3,
      explain: "Nguyên nhân là cái trực tiếp gây ra kết quả; còn nguyên cớ là một sự kiện xảy ra trước kết quả nhưng không có mối liên hệ bản chất sinh ra kết quả, thường chỉ làm cái cớ che đậy nguyên nhân thực sự."
    },
    {
      id: "TH2-115",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong cặp phạm trù nhân quả, vai trò của 'điều kiện' đối với quá trình hình thành kết quả là gì?",
      options: [
        "Tự bản thân điều kiện trực tiếp sản sinh ra kết quả mới mà không cần đến sự có mặt của nguyên nhân",
        "Điều kiện là yếu tố hoàn toàn tách rời, không liên quan gì đến quá trình phát sinh kết quả thực tế",
        "Điều kiện không tự sinh ra kết quả nhưng cần thiết để nguyên nhân phát huy tác dụng",
        "Điều kiện luôn đóng vai trò cản trở, triệt tiêu hoàn toàn khả năng xuất hiện của kết quả mới"
      ],
      answer: 2,
      explain: "Điều kiện là những yếu tố giúp nguyên nhân sinh ra kết quả, nhưng bản thân điều kiện không trực tiếp sinh ra kết quả; thiếu điều kiện thích hợp, nguyên nhân không thể chuyển hóa thành kết quả."
    },
    {
      id: "TH2-116",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong phép biện chứng duy vật, phạm trù 'tất nhiên' được định nghĩa như thế nào?",
      options: [
        "Mối liên hệ do hoàn cảnh ngẫu hợp bên ngoài đưa lại nên có thể xảy ra hoặc không xảy ra trong thực tế",
        "Mối liên hệ bản chất, do nguyên nhân bên trong quy định và trong điều kiện nhất định phải xảy ra như thế",
        "Những hiện tượng bất ngờ vượt ra ngoài mọi quy luật vận động khách quan của thế giới vật chất xung quanh",
        "Mọi sự kiện chỉ lặp lại một lần trong lịch sử do ý muốn chủ quan của các nhân vật lịch sử kiệt xuất"
      ],
      answer: 1,
      explain: "Tất nhiên là phạm trù chỉ mối liên hệ bản chất, do nguyên nhân cơ bản bên trong sự vật, hiện tượng quy định và trong điều kiện nhất định phải xảy ra đúng như thế chứ không thể khác."
    },
    {
      id: "TH2-117",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Phạm trù 'ngẫu nhiên' trong phép biện chứng duy vật dùng để chỉ loại mối liên hệ nào?",
      options: [
        "Mối liên hệ không bản chất, do nguyên nhân bên ngoài quy định nên có thể xuất hiện thế này hoặc thế khác",
        "Mối liên hệ tất yếu nội tại quyết định phương hướng phát triển chủ đạo và lâu dài của toàn bộ sự vật",
        "Mối liên hệ tuyệt đối không bao giờ chịu bất kỳ sự tác động hay chi phối nào từ các quy luật khách quan",
        "Những sự kiện hoàn toàn vô nguyên nhân xuất hiện một cách thần bí trong thế giới tự nhiên và xã hội"
      ],
      answer: 0,
      explain: "Ngẫu nhiên là phạm trù chỉ mối liên hệ không bản chất, do nguyên nhân, hoàn cảnh bên ngoài quy định nên có thể xuất hiện, có thể không xuất hiện; có thể xuất hiện thế này hoặc có thể xuất hiện thế khác."
    },
    {
      id: "TH2-118",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong cặp phạm trù 'nội dung và hình thức', khái niệm 'hình thức' được hiểu là gì?",
      options: [
        "Tổng thể tất cả các mặt, các yếu tố vật chất và tinh thần tạo nên bản thân đối tượng cụ thể",
        "Ý niệm trừu tượng có trước làm khuôn mẫu bất biến cho các vật thể vật chất bên ngoài sao chép theo",
        "Lớp vỏ trang trí bề ngoài hoàn toàn tách biệt với cấu trúc và tính chất vận động bên trong sự vật",
        "Phương thức tồn tại và phát triển của sự vật, là hệ thống liên hệ bền vững giữa các yếu tố nội dung"
      ],
      answer: 3,
      explain: "Hình thức là phạm trù chỉ phương thức tồn tại, biểu hiện và phát triển của sự vật, hiện tượng ấy; là hệ thống các mối liên hệ tương đối bền vững giữa các yếu tố cấu thành nội dung của sự vật."
    },
    {
      id: "TH2-119",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Xét về tốc độ vận động và biến đổi giữa nội dung và hình thức, phép biện chứng duy vật khẳng định điều gì?",
      options: [
        "Hình thức luôn biến đổi nhanh hơn nội dung và tự mình kéo nội dung phát triển theo một cách thụ động",
        "Cả nội dung và hình thức đều giữ nguyên trạng thái bất biến tuyệt đối trong suốt vòng đời của sự vật",
        "Hình thức biến đổi liên tục từng giờ trong khi nội dung bên trong giữ nguyên không bao giờ thay đổi",
        "Nội dung năng động, thường xuyên biến đổi, còn hình thức tương đối ổn định và biến đổi chậm hơn"
      ],
      answer: 3,
      explain: "Trong mối quan hệ giữa nội dung và hình thức, nội dung là mặt dễ biến đổi, năng động hơn, còn hình thức tương đối ổn định, biến đổi chậm hơn nội dung."
    },
    {
      id: "TH2-120",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong cặp phạm trù 'bản chất và hiện tượng', phạm trù 'bản chất' dùng để chỉ điều gì?",
      options: [
        "Những biểu hiện bề ngoài dễ thay đổi mà các giác quan con người trực tiếp tiếp xúc trong đời sống hàng ngày",
        "Tổng thể các mối liên hệ khách quan, tất nhiên, tương đối ổn định bên trong quy định sự vận động của đối tượng",
        "Cấu tạo vật lý hay hóa học thuần túy của vật thể tách rời khỏi mọi mối liên hệ tác động với môi trường",
        "Tổng hợp tất cả các chi tiết ngẫu nhiên, vụn vặt xảy ra đồng thời tại một thời điểm và không gian cụ thể"
      ],
      answer: 1,
      explain: "Bản chất là phạm trù chỉ tổng thể các mối liên hệ khách quan, tất nhiên, tương đối ổn định bên trong, quy định sự vận động, phát triển của đối tượng và thể hiện mình qua các hiện tượng tương ứng."
    },
    {
      id: "TH2-121",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Theo phép biện chứng duy vật, 'hiện tượng' là phạm trù phản ánh khía cạnh nào của đối tượng?",
      options: [
        "Những biểu hiện bên ngoài của các mặt, mối liên hệ tất nhiên tương đối ổn định và dễ biến đổi hơn bản chất",
        "Những ảo giác chủ quan do tâm lý con người tự tưởng tượng ra mà hoàn toàn không có cơ sở thực tế nào",
        "Những quy luật sâu kín nhất nằm ẩn bên trong sự vật và không bao giờ bộc lộ ra thành dấu hiệu bên ngoài",
        "Tình trạng đứng im tuyệt đối của các sự vật khi chưa có sự tác động hay va chạm cơ học từ bên ngoài"
      ],
      answer: 0,
      explain: "Hiện tượng là phạm trù chỉ những biểu hiện của các mặt, mối liên hệ tất nhiên tương đối ổn định ở bên ngoài; là mặt dễ biến đổi hơn và là hình thức thể hiện của bản chất đối tượng."
    },
    {
      id: "TH2-122",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Phạm trù 'khả năng' trong phép biện chứng duy vật phản ánh điều gì?",
      options: [
        "Những sự vật, hiện tượng đang tồn tại một cách hiển nhiên trong tự nhiên và xã hội tại thời điểm hiện tại",
        "Những ước mơ viển vông hoàn toàn không có bất kỳ tiền đề vật chất nào trong hiện tại thực tế",
        "Cái hiện chưa xảy ra nhưng sẽ xảy ra trong tương lai khi có những điều kiện thích hợp",
        "Những sự kiện đã kết thúc hoàn toàn trong quá khứ lịch sử và không để lại dấu vết tác động nào"
      ],
      answer: 2,
      explain: "Khả năng là phạm trù phản ánh tổng thể các tiền đề của sự biến đổi, sự hình thành của hiện thực mới; là cái có thể có, nhưng ngay lúc này chưa có và sẽ trở thành hiện thực khi có điều kiện thích hợp."
    },
    {
      id: "TH2-123",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong cặp phạm trù 'khả năng và hiện thực', phạm trù 'hiện thực' bao gồm những gì?",
      options: [
        "Những gì đang tồn tại thực sự, gồm cả hiện thực khách quan và hiện thực chủ quan",
        "Chỉ bao gồm những tư tưởng, kế hoạch đang nằm trong nhận thức chủ quan thuần túy của con người",
        "Chỉ bao gồm những vật thể vô sinh có thể cân đo đong đếm được bằng dụng cụ đo lường vật lý",
        "Chỉ bao gồm những xu hướng tương lai chưa xuất hiện nhưng có xác suất xảy ra cao trong thực tế"
      ],
      answer: 0,
      explain: "Hiện thực là phạm trù chỉ cái đang có, đang tồn tại thực sự, bao gồm cả những sự vật, hiện tượng vật chất đang tồn tại khách quan và những hiện tượng tinh thần đang tồn tại trong ý thức con người."
    },
    {
      id: "TH2-124",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Căn cứ vào mức độ chín muồi của điều kiện chuyển hóa, phép biện chứng duy vật phân chia khả năng thành cặp nào sau đây?",
      options: [
        "Khả năng vật chất và khả năng siêu hình",
        "Khả năng tuyệt đối và khả năng bất biến",
        "Khả năng gần và khả năng xa",
        "Khả năng chủ quan và khả năng định mệnh"
      ],
      answer: 2,
      explain: "Xét theo mức độ sẵn có của các điều kiện chuyển hóa thành hiện thực, khả năng được phân thành khả năng gần (đã có đủ hoặc gần đủ điều kiện) và khả năng xa (còn phải trải qua nhiều khâu trung gian mới đủ điều kiện)."
    },
    {
      id: "TH2-125",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Theo Giáo trình Triết học Mác - Lênin (2021), khái niệm \"quy luật\" phản ánh mối liên hệ có những đặc điểm cơ bản nào?",
      options: [
        "Đơn nhất, ngẫu phát ở từng sự vật và không lặp lại trong điều kiện tương tự",
        "Ngẫu nhiên, tạm thời giữa các hiện tượng riêng lẻ do con người thiết lập",
        "Chủ quan, bất biến trong tư duy và tách rời khỏi thế giới vật chất",
        "Phổ biến, khách quan, bản chất, bền vững, tất yếu giữa các đối tượng khi đủ điều kiện"
      ],
      answer: 3,
      explain: "Theo Giáo trình Triết học Mác - Lênin (2021), quy luật là mối liên hệ phổ biến, khách quan, bản chất, bền vững, tất yếu giữa các đối tượng và nhất định tác động khi có các điều kiện phù hợp."
    },
    {
      id: "TH2-126",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Căn cứ vào mức độ tính phổ biến (phạm vi tác động), các quy luật được phân loại thành những nhóm nào?",
      options: [
        "Quy luật tự nhiên, quy luật xã hội và quy luật tâm lý",
        "Quy luật riêng, quy luật chung và quy luật phổ biến",
        "Quy luật tất yếu, quy luật ngẫu nhiên và quy luật khả năng",
        "Quy luật đơn giản, quy luật phức tạp và quy luật đặc thù"
      ],
      answer: 1,
      explain: "Căn cứ vào mức độ tính phổ biến, Giáo trình Triết học Mác - Lênin (2021) phân chia quy luật thành ba loại: quy luật riêng, quy luật chung và quy luật phổ biến."
    },
    {
      id: "TH2-127",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Nếu phân loại căn cứ vào lĩnh vực tác động của quy luật, phép biện chứng duy vật chia các quy luật thành những nhóm nào?",
      options: [
        "Quy luật tự nhiên, quy luật xã hội và quy luật của tư duy",
        "Quy luật kinh tế, quy luật chính trị và quy luật văn hóa",
        "Quy luật vật lý, quy luật hóa học và quy luật sinh học",
        "Quy luật cơ bản, quy luật không cơ bản và quy luật bộ phận"
      ],
      answer: 0,
      explain: "Căn cứ vào lĩnh vực tác động, các quy luật được chia thành ba nhóm lớn: quy luật tự nhiên, quy luật xã hội và quy luật của tư duy."
    },
    {
      id: "TH2-128",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Phát biểu nào sau đây thể hiện đúng nhất quan điểm của chủ nghĩa duy vật biện chứng về tính khách quan của quy luật?",
      options: [
        "Con người hoàn toàn có thể sáng tạo ra quy luật mới nếu đạt tới trình độ khoa học hiện đại",
        "Quy luật chỉ bắt đầu tồn tại trong tư duy khi con người phát hiện và đặt tên gọi cho nó",
        "Quy luật tồn tại độc lập với ý thức, con người chỉ có thể nhận thức và vận dụng chúng",
        "Con người có quyền xóa bỏ những quy luật tự nhiên gây bất lợi cho hoạt động sản xuất"
      ],
      answer: 2,
      explain: "Mọi quy luật đều mang tính khách quan, tồn tại độc lập với ý thức con người. Con người không thể tạo ra hay xóa bỏ quy luật mà chỉ có thể nhận thức và vận dụng chúng vào thực tiễn."
    },
    {
      id: "TH2-129",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong quy luật lượng - chất, phạm trù \"chất\" của sự vật, hiện tượng được xác định như thế nào?",
      options: [
        "Tính quy định về quy mô, trình độ phát triển, số lượng các bộ phận và tốc độ vận động biến đổi",
        "Tính quy định khách quan vốn có, là sự thống nhất hữu cơ của các thuộc tính làm nó là nó",
        "Tổng hợp những thuộc tính không cơ bản do cảm giác chủ quan của con người gán cho",
        "Hình thức biểu hiện bên ngoài thay đổi liên tục qua từng khoảnh khắc vận động"
      ],
      answer: 1,
      explain: "Chất là tính quy định khách quan vốn có của sự vật, hiện tượng; là sự thống nhất hữu cơ của các thuộc tính, yếu tố tạo nên sự vật, hiện tượng làm cho nó là nó mà không phải là cái khác."
    },
    {
      id: "TH2-130",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Theo phép biện chứng duy vật, chất của sự vật, hiện tượng được quy định bởi những nhân tố nào?",
      options: [
        "Chỉ bởi tổng số nguyên tử cấu tạo nên sự vật mà hoàn toàn không phụ thuộc cấu trúc bên trong",
        "Bởi tên gọi và hệ thống quy ước phân loại mang tính chủ quan của cộng đồng khoa học hiện đại",
        "Chỉ bởi các thuộc tính không cơ bản xuất hiện ngẫu nhiên trong quan hệ tác động với bên ngoài",
        "Bởi chất của các yếu tố tạo thành và phương thức liên kết giữa các yếu tố đó"
      ],
      answer: 3,
      explain: "Giáo trình Triết học Mác - Lênin (2021) chỉ rõ chất của sự vật không những được quy định bởi chất của những yếu tố tạo thành mà còn bởi phương thức liên kết giữa các yếu tố tạo thành (kết cấu của sự vật)."
    },
    {
      id: "TH2-131",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong quy luật lượng - chất, phạm trù \"lượng\" phản ánh tính quy định nào của sự vật, hiện tượng?",
      options: [
        "Bản chất bất biến bên trong phân biệt sự vật này với các sự vật khác",
        "Mối liên hệ nhân quả tất yếu quyết định chiều hướng tiến bộ của phát triển",
        "Quy mô, trình độ, số lượng thuộc tính, bộ phận, đại lượng, tốc độ và nhịp điệu vận động",
        "Kết cấu ổn định tương đối của các thuộc tính cơ bản tạo nên sự vật"
      ],
      answer: 2,
      explain: "Lượng là khái niệm dùng để chỉ tính quy định vốn có của sự vật, hiện tượng về mặt quy mô, trình độ phát triển, số lượng các thuộc tính, tổng số các bộ phận, đại lượng, tốc độ và nhịp điệu vận động."
    },
    {
      id: "TH2-132",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong quy luật chuyển hóa từ những thay đổi về lượng dẫn đến những thay đổi về chất, khái niệm \"điểm nút\" được hiểu là gì?",
      options: [
        "Khoảng giới hạn mà sự thay đổi lượng chưa làm biến đổi căn bản về chất",
        "Giới hạn mà tại đó biến đổi về lượng phá vỡ độ cũ, bắt đầu chuyển hóa sang chất mới",
        "Quá trình tích lũy đều đặn các thuộc tính không cơ bản trong sự vật cũ",
        "Giai đoạn sự vật đứng im và không có biến đổi nào về lượng lẫn chất"
      ],
      answer: 1,
      explain: "Điểm nút là điểm giới hạn mà tại đó sự thay đổi về lượng đạt tới chỗ phá vỡ độ cũ, làm cho chất của sự vật, hiện tượng thay đổi, chuyển thành chất mới; đó là thời điểm bắt đầu xảy ra bước nhảy."
    },
    {
      id: "TH2-133",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Khái niệm \"bước nhảy\" trong quy luật chuyển hóa từ những thay đổi về lượng dẫn đến những thay đổi về chất phản ánh giai đoạn nào?",
      options: [
        "Sự chuyển hóa cơ bản về chất của sự vật do những thay đổi về lượng trước đó gây ra",
        "Sự tăng thêm thuần túy về mặt số lượng các bộ phận nhưng vẫn giữ nguyên chất cũ vốn có",
        "Trạng thái ổn định tạm thời của chất trong giới hạn độ trước khi chạm tới ngưỡng điểm nút",
        "Sự biến đổi tức thì về hình thức mà không cần bất kỳ quá trình tích lũy lượng nào trước đó"
      ],
      answer: 0,
      explain: "Bước nhảy là khái niệm dùng để chỉ giai đoạn chuyển hóa cơ bản về chất của sự vật, hiện tượng do những thay đổi về lượng trước đó gây ra, là bước ngoặt cơ bản trong sự biến đổi về lượng."
    },
    {
      id: "TH2-134",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Căn cứ vào quy mô và nhịp độ của sự thay đổi về chất, bước nhảy được phân chia thành những cặp hình thức nào?",
      options: [
        "Bước nhảy khách quan với bước nhảy chủ quan; bước nhảy tự nhiên với bước nhảy trong xã hội",
        "Bước nhảy nội tại với bước nhảy bên ngoài; bước nhảy cơ bản với bước nhảy mang tính thứ yếu",
        "Bước nhảy tiến bộ với bước nhảy thoái bộ; bước nhảy đơn nhất với bước nhảy mang tính phổ biến",
        "Bước nhảy toàn bộ với bước nhảy cục bộ; bước nhảy tức thời (đột biến) với bước nhảy dần dần"
      ],
      answer: 3,
      explain: "Căn cứ vào quy mô và nhịp độ (thời gian và cơ chế thay đổi về chất), bước nhảy được chia thành bước nhảy toàn bộ và bước nhảy cục bộ; bước nhảy tức thời (đột biến) và bước nhảy dần dần."
    },
    {
      id: "TH2-135",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Theo quy luật thống nhất và đấu tranh của các mặt đối lập, thuật ngữ \"mặt đối lập\" chỉ những yếu tố như thế nào?",
      options: [
        "Hai sự vật tách rời nhau trong không gian và không có liên hệ với nhau",
        "Những yếu tố giống nhau về bản chất nhưng khác vị trí sắp xếp bên ngoài",
        "Những mặt, thuộc tính, khuynh hướng trái ngược nhau nhưng là điều kiện tồn tại của nhau",
        "Những ý kiến bất đồng nhất thời phát sinh do hiểu lầm giữa các cá nhân"
      ],
      answer: 2,
      explain: "Mặt đối lập là những đặc điểm, thuộc tính, khuynh hướng vận động trái ngược nhau, tồn tại khách quan nhưng là điều kiện, tiền đề tồn tại của nhau trong cùng một sự vật, hiện tượng."
    },
    {
      id: "TH2-136",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong phép biện chứng duy vật, \"mâu thuẫn biện chứng\" được định nghĩa chuẩn xác nhất là gì?",
      options: [
        "Sự liên hệ, tác động vừa thống nhất vừa đấu tranh, vừa đòi hỏi vừa loại trừ, chuyển hóa nhau",
        "Lỗi sai phạm về mặt hình thức trong suy luận logic khi khẳng định đồng thời hai mệnh đề đối lập",
        "Tình trạng xung đột thuần túy mang tính hủy diệt lẫn nhau không có bất kỳ sự nương tựa nào",
        "Sự phủ định sạch trơn mọi yếu tố cũ để tạo ra một chỉnh thể hoàn toàn mới mẻ từ hư không"
      ],
      answer: 0,
      explain: "Mâu thuẫn biện chứng dùng để chỉ sự liên hệ, tác động theo cách vừa thống nhất, vừa đấu tranh; vừa đòi hỏi, vừa loại trừ, vừa chuyển hóa lẫn nhau giữa các mặt đối lập."
    },
    {
      id: "TH2-137",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong quy luật mâu thuẫn, nội dung nào phản ánh đúng khái niệm \"sự thống nhất giữa các mặt đối lập\"?",
      options: [
        "Các mặt đối lập hòa tan hoàn toàn làm mất mọi khác biệt đối lập",
        "Các mặt đối lập nương tựa nhau, làm tiền đề cho nhau, tác động ngang nhau và có điểm tương đồng",
        "Một mặt đối lập áp đảo và tiêu diệt mặt đối lập kia khi mới xuất hiện",
        "Các mặt đối lập ngừng tác động qua lại để giữ trạng thái bất biến của sự vật"
      ],
      answer: 1,
      explain: "Sự thống nhất giữa các mặt đối lập thể hiện ở việc các mặt đối lập cần đến nhau, nương tựa vào nhau làm tiền đề tồn tại cho nhau; tác động ngang nhau, cân bằng nhau và có những yếu tố tương đồng."
    },
    {
      id: "TH2-138",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Biểu hiện cốt lõi của \"sự đấu tranh giữa các mặt đối lập\" trong một chỉnh thể mâu thuẫn là gì?",
      options: [
        "Sự thỏa hiệp, điều hòa để giữ nguyên trạng thái cân bằng vĩnh viễn giữa các thuộc tính",
        "Hành động bạo lực vũ trang diễn ra duy nhất trong lĩnh vực chính trị - giai cấp",
        "Quá trình kết hợp ngẫu nhiên những yếu tố rời rạc bên ngoài để tạo thành tổng thể mới",
        "Sự tác động qua lại theo hướng bài trừ, phủ định lẫn nhau giữa các mặt đối lập"
      ],
      answer: 3,
      explain: "Đấu tranh giữa các mặt đối lập dùng để chỉ sự tác động qua lại theo hướng bài trừ, phủ định lẫn nhau giữa chúng, gắn liền với sự thống nhất trong một mâu thuẫn."
    },
    {
      id: "TH2-139",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Theo Giáo trình Triết học Mác - Lênin (2021), mâu thuẫn biện chứng có ba tính chất cơ bản nào?",
      options: [
        "Tính chủ quan, tính ngẫu nhiên và tính cục bộ riêng lẻ",
        "Tính khách quan, tính phổ biến và tính đa dạng, phong phú",
        "Tính bất biến, tính đơn nhất và tính điều hòa cân bằng",
        "Tính tạm thời, tính hình thức và tính đối kháng tuyệt đối"
      ],
      answer: 1,
      explain: "Mâu thuẫn biện chứng có ba tính chất cơ bản là tính khách quan (tồn tại vốn có trong sự vật), tính phổ biến (có ở mọi lĩnh vực) và tính đa dạng, phong phú."
    },
    {
      id: "TH2-140",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Căn cứ vào tính chất của lợi ích cơ bản giữa các giai cấp trong một giai đoạn lịch sử nhất định, mâu thuẫn xã hội được chia thành hai loại nào?",
      options: [
        "Mâu thuẫn bên trong và mâu thuẫn bên ngoài sự vật",
        "Mâu thuẫn cơ bản và mâu thuẫn không cơ bản vốn có",
        "Mâu thuẫn chủ yếu và mâu thuẫn thứ yếu từng giai đoạn",
        "Mâu thuẫn đối kháng và mâu thuẫn không đối kháng"
      ],
      answer: 3,
      explain: "Căn cứ vào tính chất của lợi ích cơ bản giữa các giai cấp ở một giai đoạn lịch sử nhất định, mâu thuẫn được chia thành mâu thuẫn đối kháng và mâu thuẫn không đối kháng."
    },
    {
      id: "TH2-141",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Phạm trù \"phủ định biện chứng\" phản ánh loại hình phủ định có đặc điểm cốt lõi nào?",
      options: [
        "Làm tiền đề, tạo điều kiện cho sự phát triển và là mắt khâu liên hệ cái cũ với cái mới",
        "Xóa bỏ hoàn toàn sự vật cũ từ bên ngoài làm chấm dứt quá trình phát triển",
        "Bác bỏ thuần túy về ngôn từ của chủ thể đối với một quan điểm sai lầm cũ",
        "Lặp lại nguyên trạng sự vật ban đầu mà không tạo ra thuộc tính mới nào"
      ],
      answer: 0,
      explain: "Phủ định biện chứng là sự phủ định làm tiền đề, tạo điều kiện cho sự phát triển; làm cho sự vật, hiện tượng mới ra đời thay thế sự vật cũ và là yếu tố liên hệ giữa cái cũ với cái mới."
    },
    {
      id: "TH2-142",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Theo quan điểm triết học Mác - Lênin, \"phủ định siêu hình\" được hiểu là gì?",
      options: [
        "Sự tự thân phủ định xuất phát trực tiếp từ việc giải quyết các mâu thuẫn nội tại bên trong sự vật",
        "Sự kế thừa có chọn lọc những nhân tố hợp quy luật của sự vật cũ đưa vào cấu trúc sự vật mới",
        "Sự phủ định do nguyên nhân bên ngoài, xóa bỏ sạch trơn cái cũ và chấm dứt phát triển",
        "Giai đoạn thứ hai trong chu kỳ phát triển giúp sự vật vượt qua hạn chế để đạt trình độ cao hơn"
      ],
      answer: 2,
      explain: "Phủ định siêu hình là sự phủ định do nguyên nhân bên ngoài hoặc sự can thiệp thô bạo làm xóa bỏ hoàn toàn sự vật cũ, cắt đứt sự liên hệ kế thừa và chấm dứt sự phát triển."
    },
    {
      id: "TH2-143",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Theo Giáo trình Triết học Mác - Lênin (2021), phủ định biện chứng mang bốn đặc trưng đầy đủ nào?",
      options: [
        "Tính chủ quan, tính đột biến, tính tuần hoàn và tính bảo tồn nguyên vẹn",
        "Tính tất yếu, tính trừu tượng, tính bất biến và tính khép kín tuần hoàn",
        "Tính ngẫu nhiên, tính cục bộ, tính phá hủy và tính lặp lại cơ học",
        "Tính khách quan, tính phổ biến, tính đa dạng phong phú và tính kế thừa"
      ],
      answer: 3,
      explain: "Giáo trình Triết học Mác - Lênin (2021) xác định phủ định biện chứng có bốn đặc trưng: tính khách quan, tính phổ biến, tính đa dạng phong phú và tính kế thừa."
    },
    {
      id: "TH2-144",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Đặc trưng \"tính kế thừa\" của phủ định biện chứng thể hiện trực tiếp ở nội dung nào?",
      options: [
        "Sao chép nguyên xi toàn bộ cơ cấu cũ của sự vật tiền nhiệm đưa vào sự vật mới ra đời",
        "Phủ nhận sạch trơn quá khứ để xây dựng sự vật mới hoàn toàn tách rời, không liên hệ cái cũ",
        "Lọc bỏ yếu tố không phù hợp, giữ lại và cải biến yếu tố tích cực của cái cũ vào cái mới",
        "Chỉ giữ lại những yếu tố lạc hậu nhất của cái cũ nhằm bảo đảm sự ổn định tuyệt đối lâu dài"
      ],
      answer: 2,
      explain: "Tính kế thừa biện chứng là việc sự vật mới không xóa bỏ sạch trơn sự vật cũ mà giữ lại, cải tạo những yếu tố còn thích hợp của sự vật cũ để làm tiền đề cho sự phát triển của mình."
    },
    {
      id: "TH2-145",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Theo quy luật phủ định của phủ định, một chu kỳ phát triển cơ bản của sự vật thường diễn ra qua tối thiểu mấy lần phủ định?",
      options: [
        "Ít nhất hai lần phủ định biện chứng (khẳng định, phủ định lần một, phủ định của phủ định)",
        "Chỉ một lần phủ định duy nhất là đủ hoàn thành chu kỳ phát triển",
        "Bắt buộc trải qua đúng bốn lần phủ định liên tiếp trong mọi trường hợp",
        "Không cần lần phủ định nào vì sự vật chỉ tăng trưởng tuyến tính liên tục"
      ],
      answer: 0,
      explain: "Một chu kỳ phát triển theo quy luật phủ định của phủ định thường trải qua ít nhất hai lần phủ định biện chứng: cái khẳng định bị phủ định lần một thành cái đối lập, rồi bị phủ định lần hai tạo nên sự tổng hợp mới."
    },
    {
      id: "TH2-146",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO1",
      question: "Trong phép biện chứng duy vật, quy luật phủ định của phủ định giữ vai trò vạch rõ phương diện nào của sự vận động, phát triển?",
      options: [
        "Nguồn gốc và động lực bên trong của mọi sự vận động, phát triển trong tự nhiên và xã hội",
        "Khuynh hướng phát triển tiến lên theo tính chất quanh co, phức tạp của sự vật",
        "Cách thức chuyển hóa qua lại giữa quy mô số lượng và tính quy định về chất của đối tượng",
        "Mối liên hệ nhân quả đơn tuyến giữa hai hiện tượng xuất hiện đồng thời trong không gian"
      ],
      answer: 1,
      explain: "Nếu quy luật mâu thuẫn chỉ ra nguồn gốc động lực, quy luật lượng - chất chỉ ra cách thức, thì quy luật phủ định của phủ định chỉ ra khuynh hướng phát triển tiến lên quanh co, phức tạp của sự vật."
    },
    {
      id: "TH2-147",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Từ nguyên lý về mối liên hệ phổ biến, phép biện chứng duy vật rút ra những nguyên tắc phương pháp luận nào?",
      options: [
        "Nguyên tắc toàn diện và nguyên tắc lịch sử - cụ thể",
        "Nguyên tắc chủ quan và nguyên tắc giáo điều",
        "Nguyên tắc cô lập và nguyên tắc bảo thủ",
        "Nguyên tắc phiến diện và nguyên tắc chiết trung"
      ],
      answer: 0,
      explain: "Vì mọi sự vật tồn tại trong các mối liên hệ ràng buộc, quy định lẫn nhau và mang tính đa dạng trong từng điều kiện hoàn cảnh cụ thể, nên cần tuân thủ nguyên tắc toàn diện và nguyên tắc lịch sử - cụ thể."
    },
    {
      id: "TH2-148",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Vì sao nguyên tắc phát triển yêu cầu khắc phục tư tưởng bảo thủ, trì trệ và định kiến?",
      options: [
        "Vì mọi sự vật luôn đứng im vĩnh viễn trong trạng thái ban đầu",
        "Vì khuynh hướng chung của thế giới là vận động đi lên, cái mới hợp quy luật tất yếu chiến thắng cái cũ lỗi thời",
        "Vì mọi sự biến đổi đều chỉ là sự lặp lại tuần hoàn khép kín",
        "Vì phát triển chỉ diễn ra nhờ tác động ngẫu nhiên từ bên ngoài"
      ],
      answer: 1,
      explain: "Nguyên lý về sự phát triển chỉ rõ cái mới hợp quy luật sẽ ra đời thay thế cái cũ dù quá trình đó có quanh co, phức tạp; do đó phải ủng hộ cái mới, khắc phục bảo thủ, trì trệ và định kiến."
    },
    {
      id: "TH2-149",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Phân tích mối quan hệ biện chứng giữa \"cái riêng\" và \"cái chung\", nhận định nào sau đây đúng?",
      options: [
        "Cái chung tồn tại độc lập bên ngoài và sinh ra cái riêng",
        "Cái chung phong phú hơn cái riêng vì bao hàm tất cả thuộc tính",
        "Cái chung chỉ tồn tại trong cái riêng, thông qua cái riêng để biểu hiện sự tồn tại của mình",
        "Cái riêng hoàn toàn không chứa đựng cái chung nào"
      ],
      answer: 2,
      explain: "Cái chung chỉ tồn tại trong cái riêng, thông qua cái riêng; cái riêng phong phú hơn cái chung (vì ngoài cái chung còn có cái đơn nhất), còn cái chung sâu sắc hơn cái riêng vì phản ánh bản chất lặp lại."
    },
    {
      id: "TH2-150",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Trong cặp phạm trù \"tất nhiên và ngẫu nhiên\", vì sao trong nhận thức và thực tiễn cần căn cứ vào cái tất nhiên nhưng không được bỏ qua cái ngẫu nhiên?",
      options: [
        "Vì chỉ cần nắm được một vài hiện tượng ngẫu nhiên là đủ thay thế quy luật",
        "Vì cái tất nhiên và cái ngẫu nhiên hoàn toàn tách rời nhau",
        "Vì cái ngẫu nhiên hoàn toàn không tuân theo quy luật nào và luôn quyết định bản chất sự vật",
        "Vì cái tất nhiên quyết định xu hướng phát triển cơ bản, nhưng nó tự vạch đường đi qua vô số cái ngẫu nhiên và có thể chuyển hóa với cái ngẫu nhiên"
      ],
      answer: 3,
      explain: "Tất nhiên và ngẫu nhiên thống nhất biện chứng: cái tất nhiên bộc lộ thông qua cái ngẫu nhiên, còn cái ngẫu nhiên là hình thức biểu hiện và bổ sung cho cái tất nhiên; đồng thời chúng có thể chuyển hóa cho nhau trong những điều kiện nhất định."
    },
    {
      id: "TH2-151",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Phân tích mối quan hệ giữa \"bản chất\" và \"hiện tượng\", câu nào sau đây diễn đạt chính xác nhất?",
      options: [
        "Hiện tượng luôn phản ánh nguyên xi, đồng nhất hoàn toàn với bản chất",
        "Bản chất bao giờ cũng bộc lộ ra qua hiện tượng, còn hiện tượng là biểu hiện của bản chất nhưng có thể cải biến hoặc xuyên tạc bản chất",
        "Bản chất tồn tại tách rời khỏi mọi hiện tượng bên ngoài",
        "Hiện tượng quyết định hoàn toàn sự biến đổi của bản chất"
      ],
      answer: 1,
      explain: "Bản chất và hiện tượng thống nhất nhưng có mâu thuẫn: bản chất sâu sắc, ổn định hơn và luôn bộc lộ qua hiện tượng; còn hiện tượng phong phú, biến đổi nhanh hơn và đôi khi phản ánh bản chất một cách không đầy đủ hoặc xuyên tạc (hiện tượng giả)."
    },
    {
      id: "TH2-152",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Trong cặp phạm trù \"khả năng và hiện thực\", điều kiện để biến một khả năng thành hiện thực trong đời sống xã hội là gì?",
      options: [
        "Ngoài các điều kiện khách quan cần thiết còn phải có vai trò quyết định trực tiếp của hoạt động thực tiễn có ý thức của con người",
        "Chỉ cần sự xuất hiện của các điều kiện tự nhiên thuần túy",
        "Mọi khả năng đều tự động biến thành hiện thực cùng một lúc",
        "Chỉ cần mong muốn chủ quan của một cá nhân"
      ],
      answer: 0,
      explain: "Trong tự nhiên, khả năng chuyển hóa thành hiện thực chủ yếu qua các quá trình tự phát; còn trong xã hội, bên cạnh điều kiện khách quan thì hoạt động thực tiễn có mục đích của con người giữ vai trò quyết định biến khả năng thành hiện thực."
    },
    {
      id: "TH2-153",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Theo quy luật lượng - chất, quy luật chuyển hóa từ thay đổi về lượng thành thay đổi về chất chỉ ra điều gì về cách thức vận động và phát triển?",
      options: [
        "Sự phát triển chỉ là phép cộng cơ học về số lượng mà không bao giờ đổi chất",
        "Chất thay đổi trước hoàn toàn ngẫu nhiên rồi mới cần có lượng",
        "Sự phát triển diễn ra bằng cách tích lũy dần dần về lượng vượt quá độ, đạt tới điểm nút và thực hiện bước nhảy để chuyển sang chất mới; chất mới lại tạo điều kiện cho lượng mới biến đổi",
        "Chỉ có bước nhảy đột biến mới tạo nên phát triển"
      ],
      answer: 2,
      explain: "Quy luật lượng - chất chỉ ra cách thức phổ biến của sự phát triển: biến đổi từ dần dần về lượng đến nhảy vọt về chất tại điểm nút, và chất mới ra đời lại quy định quy mô, tốc độ biến đổi mới của lượng."
    },
    {
      id: "TH2-154",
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
      id: "TH2-155",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Khi phân tích mối quan hệ giữa biện chứng khách quan và biện chứng chủ quan, nhận định nào sau đây phản ánh đúng bản chất nhất?",
      options: [
        "Hai loại hình biện chứng hoàn toàn độc lập với nhau, không có sự thống nhất hay tương tác qua lại nào trong nhận thức",
        "Biện chứng chủ quan quyết định biện chứng khách quan bằng cách áp đặt các quy luật tư duy lên thế giới tự nhiên",
        "Biện chứng khách quan giữ vai trò quyết định, còn biện chứng chủ quan phản ánh và tác động lại qua thực tiễn",
        "Biện chứng chủ quan chỉ xuất hiện ở các nhà triết học còn biện chứng khách quan chỉ tồn tại trong phòng thí nghiệm"
      ],
      answer: 2,
      explain: "Biện chứng khách quan (của thế giới vật chất) có trước và quyết định biện chứng chủ quan (của tư duy); ngược lại, biện chứng chủ quan có tính độc lập tương đối, giúp con người nhận thức đúng và cải tạo hiện thực qua thực tiễn."
    },
    {
      id: "TH2-156",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Điểm khác biệt căn bản giữa quan điểm siêu hình và quan điểm biện chứng về mối liên hệ của sự vật là gì?",
      options: [
        "Quan điểm siêu hình thừa nhận mọi sự vật đều chuyển hóa lẫn nhau, còn quan điểm biện chứng phủ nhận hoàn toàn điều đó",
        "Cả hai quan điểm đều thừa nhận nguồn gốc liên hệ là do lực lượng tinh thần tối cao sắp đặt sẵn từ ban đầu",
        "Quan điểm siêu hình chỉ nghiên cứu xã hội loài người, còn quan điểm biện chứng chỉ nghiên cứu các hiện tượng giới tự nhiên",
        "Siêu hình xem sự vật cô lập, chỉ liên hệ bề ngoài; biện chứng xem xét trong sự quy định và chuyển hóa nội tại"
      ],
      answer: 3,
      explain: "Phương pháp siêu hình xem xét sự vật trong trạng thái cô lập, tách rời hoặc chỉ thừa nhận những liên hệ cơ học bề ngoài; phương pháp biện chứng thừa nhận mối liên hệ phổ biến, tác động qua lại và chuyển hóa lẫn nhau."
    },
    {
      id: "TH2-157",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Vì sao nguyên lý về mối liên hệ phổ biến đòi hỏi phải kết hợp 'nguyên tắc toàn diện' với 'nguyên tắc lịch sử - cụ thể'?",
      options: [
        "Vì mỗi sự vật chỉ có một mối liên hệ duy nhất bất biến trong mọi hoàn cảnh lịch sử và không gian khác nhau",
        "Vì các mối liên hệ luôn gắn với không gian, thời gian và điều kiện nhất định nên không thể đánh giá chung chung",
        "Vì nguyên tắc lịch sử - cụ thể cho phép bỏ qua các mối liên hệ bên trong để chỉ nhìn vào diễn biến quá khứ",
        "Vì nguyên tắc toàn diện không có khả năng phân biệt đâu là mối liên hệ chủ yếu và đâu là mối liên hệ thứ yếu"
      ],
      answer: 1,
      explain: "Mỗi sự vật tồn tại và vận động trong một không gian, thời gian, điều kiện lịch sử cụ thể nhất định; do đó, khi xem xét toàn diện các mối liên hệ, bắt buộc phải đặt chúng vào đúng bối cảnh lịch sử - cụ thể của đối tượng."
    },
    {
      id: "TH2-158",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Điểm khác biệt về bản chất giữa 'nguyên tắc toàn diện' với 'chủ nghĩa chiết trung' và 'thuật ngụy biện' nằm ở đâu?",
      options: [
        "Toàn diện phân biệt đúng vai trò từng mối liên hệ; chiết trung lắp ghép vô nguyên tắc còn ngụy biện đánh tráo vai trò",
        "Chủ nghĩa chiết trung luôn tìm ra đúng mặt chủ yếu, còn nguyên tắc toàn diện lại đánh đồng mọi mặt ngang bằng như nhau",
        "Thuật ngụy biện dựa trên sự thật khách quan, còn nguyên tắc toàn diện lại dựa trên những suy diễn tâm lý tùy tiện",
        "Nguyên tắc toàn diện chỉ nhìn vào một mặt duy nhất, còn chiết trung và ngụy biện xem xét đầy đủ mọi mặt của sự vật"
      ],
      answer: 0,
      explain: "Nguyên tắc toàn diện đòi hỏi xem xét nhiều mặt nhưng có trọng tâm, trọng điểm (phân biệt chủ yếu - thứ yếu); khác hẳn với chủ nghĩa chiết trung (kết hợp vô nguyên tắc các mặt đối lập) và thuật ngụy biện (cố tình biến cái thứ yếu thành chủ yếu)."
    },
    {
      id: "TH2-159",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "So sánh khái niệm 'vận động' và khái niệm 'phát triển', nhận định nào sau đây là chính xác?",
      options: [
        "Phát triển là khái niệm rộng hơn, bao trùm cả sự thụt lùi, tuần hoàn và đứng im tương đối của vật chất",
        "Vận động chỉ mọi biến đổi nói chung, còn phát triển là khuynh hướng vận động đi lên từ thấp đến cao",
        "Vận động và phát triển hoàn toàn đồng nhất với nhau ở mọi quá trình biến đổi trong tự nhiên và xã hội",
        "Vận động chỉ diễn ra trong giới vô cơ, còn phát triển chỉ là thuộc tính riêng của hoạt động tư duy"
      ],
      answer: 1,
      explain: "Vận động là mọi sự biến đổi nói chung (bao gồm cả đi lên, đi xuống, tuần hoàn); phát triển là một trường hợp đặc biệt của vận động, phản ánh quá trình vận động tiến lên theo xu hướng cái mới thay thế cái cũ."
    },
    {
      id: "TH2-160",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Theo nguyên tắc phát triển, vì sao trong nhận thức và thực tiễn cần dự báo được những bước quanh co, thậm chí thụt lùi tạm thời của sự vật?",
      options: [
        "Vì quá trình cái mới vượt qua cái cũ diễn ra phức tạp, có thể bị cản trở tạm thời trước khi tiến lên",
        "Vì sự phát triển thực chất là một vòng tròn khép kín luôn quay trở lại đúng điểm xuất phát ban đầu",
        "Vì cái cũ bao giờ cũng mạnh hơn cái mới một cách vĩnh viễn và không thể bị thay thế trong lịch sử",
        "Vì sự phát triển hoàn toàn phụ thuộc vào yếu tố ngẫu nhiên bên ngoài mà không có quy luật nội tại"
      ],
      answer: 0,
      explain: "Sự phát triển không diễn ra theo đường thẳng tắp mà phức tạp, quanh co, thậm chí có bước thụt lùi tạm thời do sự đấu tranh giữa cái mới và cái cũ, nhưng khuynh hướng chung vẫn là đi lên."
    },
    {
      id: "TH2-161",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Trong mối quan hệ giữa 'cái đơn nhất' và 'cái chung', sự chuyển hóa qua lại giữa chúng diễn ra theo xu hướng nào?",
      options: [
        "Cái đơn nhất và cái chung không bao giờ chuyển hóa cho nhau vì bản chất của chúng hoàn toàn tách biệt",
        "Chỉ có cái chung mới biến thành cái đơn nhất, còn cái đơn nhất không bao giờ chuyển hóa thành cái chung",
        "Cái đơn nhất luôn giữ nguyên trạng thái cá biệt trong suốt lịch sử tồn tại của mọi sự vật, hiện tượng",
        "Cái đơn nhất tiến bộ thành cái chung; ngược lại, cái chung lỗi thời dần thu hẹp thành cái đơn nhất"
      ],
      answer: 3,
      explain: "Trong quá trình phát triển, cái mới tiến bộ xuất hiện ban đầu dưới dạng cái đơn nhất rồi phát triển, phổ biến thành cái chung; ngược lại, cái cũ lỗi thời từ cái chung dần thu hẹp thành cái đơn nhất rồi mất đi."
    },
    {
      id: "TH2-162",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Khi so sánh hàm lượng phản ánh giữa 'cái riêng' và 'cái chung', vì sao phép biện chứng duy vật khẳng định 'cái chung sâu sắc hơn cái riêng, còn cái riêng phong phú hơn cái chung'?",
      options: [
        "Vì cái chung chỉ là tên gọi chủ quan do con người đặt ra còn cái riêng mới tồn tại thực sự khách quan",
        "Vì cái chung chứa đựng mọi chi tiết ngẫu nhiên bên ngoài, còn cái riêng chỉ giữ lại thuộc tính ổn định",
        "Vì cái chung phản ánh thuộc tính bản chất lặp lại, còn cái riêng ngoài cái chung còn chứa cái đơn nhất",
        "Vì cái riêng không bao hàm bất kỳ cái chung nào nên luôn tồn tại độc lập với bản chất của sự vật"
      ],
      answer: 2,
      explain: "Cái chung sâu sắc hơn cái riêng vì nó phản ánh những thuộc tính, mối liên hệ ổn định, tất nhiên, lặp lại ở nhiều cái riêng; cái riêng phong phú hơn cái chung vì ngoài cái chung nó còn bao gồm nhiều cái đơn nhất khác."
    },
    {
      id: "TH2-163",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Ý nghĩa phương pháp luận quan trọng nhất khi vận dụng 'cái chung' vào giải quyết vấn đề ở từng 'cái riêng' cụ thể là gì?",
      options: [
        "Phải tách rời cái riêng ra khỏi mọi mối liên hệ với cái chung để bảo toàn tính độc đáo tuyệt đối",
        "Phải áp đặt nguyên xi cái chung lên mọi cái riêng bất chấp điều kiện địa phương và hoàn cảnh thực tế",
        "Phải phủ nhận hoàn toàn vai trò của cái chung để chỉ hành động theo kinh nghiệm cá biệt riêng lẻ",
        "Cần cá biệt hóa cái chung cho phù hợp với đặc điểm từng cái riêng, tránh rập khuôn máy móc"
      ],
      answer: 3,
      explain: "Vì cái chung chỉ tồn tại trong cái riêng và gắn liền với cái đơn nhất, khi áp dụng cái chung vào thực tiễn cần cá biệt hóa cho phù hợp với từng hoàn cảnh cụ thể để tránh bệnh giáo điều hoặc kinh nghiệm chủ nghĩa."
    },
    {
      id: "TH2-164",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Phân tích mối quan hệ tác động qua lại giữa 'nguyên nhân' và 'kết quả', nhận định nào sau đây là đúng?",
      options: [
        "Nguyên nhân sinh ra kết quả nhưng kết quả luôn thụ động, không có khả năng tác động trở lại nguyên nhân",
        "Nguyên nhân sinh ra kết quả, kết quả tác động lại nguyên nhân và trở thành nguyên nhân của hiện tượng khác",
        "Mỗi cặp nguyên nhân - kết quả luôn dừng lại ở một điểm kết thúc tuyệt đối trong chuỗi vận động thế giới",
        "Kết quả xuất hiện trước nguyên nhân trong nhận thức khoa học nhưng lại đứng sau nguyên nhân trong tự nhiên"
      ],
      answer: 1,
      explain: "Mối liên hệ nhân quả là chuỗi vô tận: nguyên nhân sinh ra kết quả, nhưng kết quả không thụ động mà tác động trở lại nguyên nhân (thúc đẩy hoặc kìm hãm) và bản thân kết quả lại làm nguyên nhân cho kết quả khác."
    },
    {
      id: "TH2-165",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Khi nhiều nguyên nhân cùng tác động để dẫn tới một kết quả nhất định, chiều hướng tác động của chúng có đặc điểm gì?",
      options: [
        "Mọi nguyên nhân luôn luôn cộng hưởng cùng chiều để làm tăng cường mức độ của kết quả thực tế",
        "Chỉ có một nguyên nhân duy nhất tác động, các yếu tố khác không có vai trò gì trong quá trình đó",
        "Các nguyên nhân có thể tác động cùng chiều làm tăng kết quả hoặc ngược chiều làm suy yếu, triệt tiêu nhau",
        "Kết quả sẽ tự động biến mất hoàn toàn nếu có từ hai nguyên nhân trở lên cùng xuất hiện đồng thời"
      ],
      answer: 2,
      explain: "Một kết quả có thể do nhiều nguyên nhân sinh ra. Nếu các nguyên nhân tác động cùng chiều thì kết quả được tăng cường; nếu tác động ngược chiều thì chúng hạn chế hoặc triệt tiêu tác dụng của nhau."
    },
    {
      id: "TH2-166",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Vì sao phép biện chứng duy vật khẳng định ranh giới giữa 'tất nhiên' và 'ngẫu nhiên' chỉ mang tính tương đối?",
      options: [
        "Vì trong quan hệ này là tất nhiên nhưng ở quan hệ khác là ngẫu nhiên và chúng có thể chuyển hóa lẫn nhau",
        "Vì con người không bao giờ có đủ năng lực khoa học để phân biệt được hiện tượng tất nhiên hay ngẫu nhiên",
        "Vì trong tự nhiên không tồn tại quy luật tất yếu nào ngoài các va chạm cơ học tình cờ giữa các vật thể",
        "Vì thực chất thế giới hoàn toàn chỉ có cái ngẫu nhiên, còn cái tất nhiên chỉ là thói quen tâm lý con người"
      ],
      answer: 0,
      explain: "Tất nhiên và ngẫu nhiên thống nhất với nhau và có ranh giới tương đối: cái là tất nhiên trong mối liên hệ này có thể trở thành ngẫu nhiên trong mối liên hệ khác và ngược lại khi điều kiện thay đổi."
    },
    {
      id: "TH2-167",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Trong cặp phạm trù 'nội dung và hình thức', sự tác động trở lại của hình thức đối với nội dung diễn ra theo hai chiều hướng nào?",
      options: [
        "Hình thức phù hợp sẽ thúc đẩy nội dung phát triển; hình thức không phù hợp sẽ kìm hãm nội dung",
        "Hình thức luôn luôn thúc đẩy nội dung phát triển mạnh mẽ bất kể nội dung đó đã lỗi thời hay còn mới",
        "Hình thức luôn luôn kìm hãm sự phát triển của nội dung cho đến khi nội dung bị hủy diệt hoàn toàn",
        "Hình thức hoàn toàn không có tác động nào đối với nội dung vì nội dung tự vận động một cách độc lập"
      ],
      answer: 0,
      explain: "Nội dung quyết định hình thức, nhưng hình thức có tính độc lập tương đối và tác động trở lại nội dung theo hai chiều: phù hợp thì thúc đẩy, không phù hợp (lạc hậu hoặc vượt quá xa) thì kìm hãm nội dung."
    },
    {
      id: "TH2-168",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Nhận định nào giải thích đúng nhất tính đa dạng trong mối quan hệ giữa 'nội dung' và 'hình thức'?",
      options: [
        "Mỗi nội dung nhất định chỉ có thể tồn tại duy nhất dưới một hình thức cố định không thể thay đổi",
        "Sự thay đổi của hình thức không bao giờ đòi hỏi sự biến đổi tương ứng từ phía nội dung bên trong",
        "Nội dung và hình thức có thể tách rời nhau hoàn toàn để tồn tại độc lập trong không gian riêng biệt",
        "Một nội dung có thể biểu hiện qua nhiều hình thức, và một hình thức có thể chứa nhiều nội dung khác nhau"
      ],
      answer: 3,
      explain: "Mối quan hệ giữa nội dung và hình thức rất phong phú: một nội dung trong quá trình phát triển có thể có nhiều hình thức thể hiện khác nhau, ngược lại một hình thức có thể chứa đựng nhiều nội dung khác nhau."
    },
    {
      id: "TH2-169",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Trong cặp phạm trù 'bản chất và hiện tượng', vì sao lại xuất hiện những 'hiện tượng giả' xuyên tạc bản chất?",
      options: [
        "Vì bản chất và hiện tượng là hai thế giới tách rời nhau hoàn toàn, không hề có mối liên hệ nội tại nào",
        "Vì bản chất thay đổi nhanh hơn hiện tượng nên hiện tượng không bao giờ kịp phản ánh đúng bản chất",
        "Vì hiện tượng còn chịu tác động của nhiều điều kiện bên ngoài làm khúc xạ sự biểu hiện của bản chất",
        "Vì bản chất vốn là cái trừu tượng nằm trong đầu óc con người còn hiện tượng chỉ là ảo ảnh giác quan"
      ],
      answer: 2,
      explain: "Bản chất bao giờ cũng bộc lộ qua hiện tượng, nhưng hiện tượng không đồng nhất hoàn toàn với bản chất; do chịu ảnh hưởng của nhiều yếu tố bên ngoài và mối liên hệ đan xen, hiện tượng có thể phản ánh sai lệch (hiện tượng giả) bản chất."
    },
    {
      id: "TH2-170",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Từ mối quan hệ biện chứng giữa bản chất và hiện tượng, nhận thức khoa học cần tuân thủ yêu cầu phương pháp luận nào?",
      options: [
        "Chỉ cần quan sát một vài hiện tượng bề ngoài nổi bật là có thể kết luận ngay về bản chất sự vật",
        "Không dừng lại ở bề ngoài mà phải đi sâu vào bản chất qua phân tích nhiều hiện tượng điển hình",
        "Phải đồng nhất bản chất với hiện tượng bề ngoài để đơn giản hóa quá trình phân tích thực nghiệm",
        "Phải gạt bỏ hoàn toàn việc nghiên cứu các hiện tượng vì hiện tượng luôn đánh lừa nhận thức con người"
      ],
      answer: 1,
      explain: "Vì bản chất không bộc lộ trực tiếp trọn vẹn ở một hiện tượng đơn lẻ mà đôi khi bị khúc xạ qua hiện tượng giả, nhận thức phải đi từ hiện tượng vào bản chất bằng cách khảo sát nhiều hiện tượng trong các hoàn cảnh khác nhau."
    },
    {
      id: "TH2-171",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Phân biệt 'khả năng tất nhiên' và 'khả năng ngẫu nhiên' có ý nghĩa phương pháp luận gì đối với việc xây dựng kế hoạch hành động?",
      options: [
        "Giúp chủ thể loại bỏ hoàn toàn khả năng tất nhiên để tập trung đầu tư mọi nguồn lực vào khả năng ngẫu nhiên",
        "Giúp chủ thể căn cứ khả năng tất nhiên làm trọng tâm, đồng thời dự phòng cho khả năng ngẫu nhiên",
        "Khẳng định mọi khả năng đều có giá trị chuyển hóa thành hiện thực ngang bằng nhau trong hoạt động thực tiễn",
        "Cho phép con người chỉ cần chờ đợi khả năng tự chuyển hóa thành hiện thực mà không cần tác động chủ quan"
      ],
      answer: 1,
      explain: "Trong hoạt động thực tiễn, việc phân loại khả năng tất nhiên (gắn với quy luật vận động nội tại) và khả năng ngẫu nhiên giúp xác định đúng mục tiêu chiến lược chủ đạo đồng thời chủ động dự phòng các tình huống bất ngờ."
    },
    {
      id: "TH2-172",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "So sánh quy luật tự nhiên và quy luật xã hội, điểm khác biệt cơ bản trong cơ chế tác động của hai loại quy luật này là gì?",
      options: [
        "Quy luật tự nhiên diễn ra tự phát, còn quy luật xã hội tác động qua hoạt động có ý thức của con người",
        "Quy luật xã hội luôn bất biến vĩnh viễn qua mọi thời đại còn quy luật tự nhiên chỉ tồn tại tạm thời",
        "Quy luật tự nhiên mang tính khách quan tuyệt đối còn quy luật xã hội hoàn toàn mang tính chủ quan",
        "Quy luật tự nhiên có thể nhận thức bằng khoa học còn quy luật xã hội hoàn toàn không thể nhận thức"
      ],
      answer: 0,
      explain: "Cả hai loại quy luật đều mang tính khách quan, nhưng quy luật tự nhiên diễn ra một cách tự phát, còn quy luật xã hội hình thành và tác động thông qua hoạt động có ý thức của con người."
    },
    {
      id: "TH2-173",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Vì sao phép biện chứng duy vật khẳng định sự phân biệt giữa \"chất\" và \"lượng\" chỉ mang tính tương đối?",
      options: [
        "Vì chất và lượng hoàn toàn đồng nhất với nhau trong mọi mối quan hệ và điều kiện hiện thực",
        "Vì chất của sự vật biến đổi liên tục từng giây còn lượng thì luôn giữ nguyên trạng thái đứng yên",
        "Vì ranh giới giữa chất và lượng phụ thuộc hoàn toàn vào góc nhìn cảm tính của từng người quan sát",
        "Vì cùng một tính quy định có thể là chất trong quan hệ này nhưng là lượng trong quan hệ khác"
      ],
      answer: 3,
      explain: "Tính tương đối thể hiện ở chỗ một tính quy định trong mối quan hệ này là chất (xác định bản chất riêng của đối tượng) nhưng đặt trong mối quan hệ rộng hơn hoặc khác đi lại biểu hiện là lượng."
    },
    {
      id: "TH2-174",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Phân tích trường hợp kim cương và than chì đều cấu tạo từ nguyên tử cacbon nhưng có tính chất vật lý trái ngược nhau, điều này chứng minh luận điểm nào của quy luật lượng - chất?",
      options: [
        "Chất của sự vật hoàn toàn tách rời khỏi thành phần cấu tạo vật chất bên trong của nó",
        "Sự thay đổi về chất chỉ diễn ra khi số lượng nguyên tử tăng lên đạt tới một ngưỡng nhất định",
        "Phương thức liên kết giữa các yếu tố (kết cấu) cũng tạo nên sự thay đổi về chất của sự vật",
        "Mọi bước nhảy về chất đều phải diễn ra dưới hình thức bước nhảy dần dần qua nhiều thế kỷ"
      ],
      answer: 2,
      explain: "Trong một số trường hợp, lượng các yếu tố cấu thành không đổi nhưng phương thức liên kết giữa các yếu tố thay đổi vẫn làm xuất hiện chất mới, như kim cương và than chì đều từ cacbon nhưng khác kết cấu mạng tinh thể."
    },
    {
      id: "TH2-175",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Theo chiều tác động ngược lại trong quy luật lượng - chất, khi chất mới ra đời sẽ tác động trở lại lượng của sự vật như thế nào?",
      options: [
        "Chất mới làm cho lượng ngừng biến đổi nhằm duy trì giới hạn của độ cũ",
        "Chất mới xóa bỏ mọi yếu tố lượng đã tích lũy và bắt đầu lại từ đầu",
        "Chất mới quy định lượng mới, làm thay đổi quy mô, kết cấu, trình độ và nhịp điệu phát triển",
        "Chất mới không có ảnh hưởng nào tới tốc độ hay quy mô biến đổi của lượng"
      ],
      answer: 2,
      explain: "Sự chuyển hóa lượng - chất mang tính hai chiều: không chỉ lượng đổi dẫn đến chất đổi, mà chất mới ra đời còn tác động trở lại, quy định quy mô, kết cấu, trình độ, tốc độ và nhịp điệu vận động mới của lượng."
    },
    {
      id: "TH2-176",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Điểm khác biệt chủ yếu giữa \"bước nhảy đột biến\" (tức thời) và \"bước nhảy dần dần\" nằm ở phương diện nào?",
      options: [
        "Bước nhảy đột biến không cần tích lũy về lượng trước đó còn bước nhảy dần dần thì bắt buộc cần",
        "Bước nhảy đột biến chỉ xảy ra trong đời sống xã hội còn bước nhảy dần dần chỉ có trong giới tự nhiên",
        "Bước nhảy dần dần không làm thay đổi căn bản chất của sự vật như bước nhảy đột biến",
        "Ở thời gian và cơ chế chuyển hóa: diễn ra nhanh đồng loạt hay từng bộ phận kéo dài"
      ],
      answer: 3,
      explain: "Cả hai đều là bước nhảy chuyển hóa về chất sau khi tích lũy đủ lượng; nhưng bước nhảy đột biến diễn ra nhanh chóng ở toàn bộ các bộ phận, còn bước nhảy dần dần diễn ra qua nhiều bước cục bộ kéo dài."
    },
    {
      id: "TH2-177",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Phân tích sự khác nhau giữa \"bước nhảy toàn bộ\" và \"bước nhảy cục bộ\", nhận định nào sau đây đúng?",
      options: [
        "Bước nhảy toàn bộ chỉ làm biến đổi hình thức bên ngoài, không chạm tới bản chất cốt lõi của sự vật",
        "Bước nhảy toàn bộ biến đổi mọi mặt sự vật; bước nhảy cục bộ chỉ biến đổi từng bộ phận",
        "Bước nhảy cục bộ luôn dẫn tới sự suy thoái còn bước nhảy toàn bộ luôn mang lại tiến bộ xã hội",
        "Bước nhảy cục bộ diễn ra hoàn toàn độc lập và không bao giờ góp phần tạo ra bước nhảy toàn bộ"
      ],
      answer: 1,
      explain: "Bước nhảy toàn bộ làm thay đổi về chất trên tất cả các mặt, các bộ phận của sự vật; còn bước nhảy cục bộ chỉ làm biến đổi về chất ở từng mặt, từng yếu tố riêng lẻ, thường là tiền đề cho bước nhảy toàn bộ."
    },
    {
      id: "TH2-178",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Từ quy luật lượng - chất, vì sao trong hoạt động thực tiễn phải chống đồng thời cả khuynh hướng \"tả khuynh\" và khuynh hướng \"hữu khuynh\"?",
      options: [
        "Vì tả khuynh nóng vội khi chưa đủ lượng, còn hữu khuynh bảo thủ không dám nhảy khi đã đủ lượng",
        "Vì tả khuynh phủ nhận vai trò của chất mới, còn hữu khuynh lại phủ nhận sự tồn tại của lượng cũ",
        "Vì cả hai khuynh hướng đều chỉ quan tâm đến bước nhảy cục bộ mà bỏ qua hoàn toàn bước nhảy dần dần",
        "Vì quy luật lượng - chất đòi hỏi phải tuyệt đối hóa tích lũy lượng và tránh thực hiện mọi bước nhảy"
      ],
      answer: 0,
      explain: "Tả khuynh là tư tưởng nóng vội, chủ quan muốn thực hiện bước nhảy khi lượng chưa tích lũy đủ; hữu khuynh là tư tưởng bảo thủ, trì trệ, không dám thực hiện bước nhảy dù đã đạt tới điểm nút."
    },
    {
      id: "TH2-179",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Trong phép biện chứng duy vật, điều kiện nào giúp phân biệt hai thuộc tính \"khác biệt thông thường\" với hai \"mặt đối lập\" tạo thành mâu thuẫn biện chứng?",
      options: [
        "Chúng phải cùng tồn tại ngẫu nhiên trong một khoảng không gian địa lý gần gũi nhau về mặt vật lý",
        "Chúng phải cùng tồn tại trong chỉnh thể, khuynh hướng trái ngược và làm tiền đề cho nhau",
        "Chúng phải hoàn toàn xa lạ về nguồn gốc và không tác động gì tới sự vận động biến đổi của nhau",
        "Chúng phải đối lập nhau về mặt hình thức bề ngoài theo cảm nhận trực giác chủ quan của con người"
      ],
      answer: 1,
      explain: "Không phải hai thứ khác nhau nào cũng tạo thành mâu thuẫn biện chứng; các mặt đối lập phải nằm trong cùng một sự vật thống nhất, có khuynh hướng trái ngược nhưng nương tựa làm tiền đề tồn tại cho nhau."
    },
    {
      id: "TH2-180",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Vì sao trong quá trình giải quyết mâu thuẫn, sự chuyển hóa giữa các mặt đối lập được xem là kết quả tất yếu của sự đấu tranh?",
      options: [
        "Vì sự đấu tranh làm cho cả hai mặt đối lập mất đi hoàn toàn tính chất vật chất vốn có ban đầu",
        "Vì các mặt đối lập tự động hoán đổi vị trí cho nhau một cách ngẫu nhiên không cần tác động",
        "Vì đấu tranh chín muồi sẽ phá vỡ thống nhất cũ, lập thống nhất mới ở trình độ cao hơn",
        "Vì mọi mặt đối lập ngay từ đầu đã đồng nhất hoàn toàn về chức năng và xu hướng vận động riêng"
      ],
      answer: 2,
      explain: "Đấu tranh giữa các mặt đối lập làm biến đổi tương quan lực lượng; đến lúc điều kiện chín muồi sẽ phá vỡ thể thống nhất cũ, dẫn đến sự chuyển hóa các mặt đối lập và hình thành thể thống nhất mới."
    },
    {
      id: "TH2-181",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Phân tích mối quan hệ giữa mâu thuẫn bên trong và mâu thuẫn bên ngoài, phép biện chứng duy vật xác định vai trò của chúng như thế nào?",
      options: [
        "Mâu thuẫn bên trong quyết định phát triển; mâu thuẫn bên ngoài tác động qua mâu thuẫn bên trong",
        "Cả hai loại mâu thuẫn luôn giữ vai trò ngang bằng nhau tuyệt đối trong mọi giai đoạn của sự vật",
        "Chỉ có mâu thuẫn bên trong tồn tại thực tế khách quan, còn mâu thuẫn bên ngoài chỉ là giả định chủ quan",
        "Mâu thuẫn bên ngoài quyết định trực tiếp bản chất sự vật, còn mâu thuẫn bên trong chỉ có vai trò phụ trợ"
      ],
      answer: 0,
      explain: "Mâu thuẫn bên trong quy định trực tiếp nguồn gốc, động lực và chiều hướng phát triển của sự vật; mâu thuẫn bên ngoài giữ vai trò quan trọng nhưng thường phát huy tác dụng thông qua mâu thuẫn bên trong."
    },
    {
      id: "TH2-182",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Vì sao phương pháp giải quyết \"mâu thuẫn đối kháng\" và \"mâu thuẫn không đối kháng\" trong đời sống xã hội phải khác nhau về căn bản?",
      options: [
        "Vì mâu thuẫn đối kháng có thể giải quyết triệt để chỉ bằng biện pháp khuyên nhủ giáo dục đạo đức",
        "Vì mâu thuẫn đối kháng chỉ tồn tại trong tự nhiên còn mâu thuẫn không đối kháng chỉ có trong tư duy",
        "Vì mâu thuẫn không đối kháng không cần giải quyết vẫn tự động biến mất hoàn toàn theo thời gian",
        "Vì đối kháng gắn với lợi ích căn bản đối lập, còn không đối kháng có lợi ích cơ bản thống nhất"
      ],
      answer: 3,
      explain: "Mâu thuẫn đối kháng phản ánh lợi ích căn bản đối lập nhau giữa các lực lượng xã hội nên phải giải quyết bằng đấu tranh triệt để (cách mạng); còn mâu thuẫn không đối kháng có lợi ích cơ bản thống nhất nên giải quyết bằng giáo dục, thuyết phục, phê bình và tự phê bình."
    },
    {
      id: "TH2-183",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Từ quy luật thống nhất và đấu tranh của các mặt đối lập, yêu cầu \"phân tích mâu thuẫn cụ thể\" có ý nghĩa phương pháp luận gì?",
      options: [
        "Gộp chung mọi mâu thuẫn lớn nhỏ lại với nhau để áp dụng một công thức giải quyết đồng nhất",
        "Chủ động che giấu hoặc điều hòa các mâu thuẫn cơ bản nhằm tránh mọi sự biến đổi trong tổ chức",
        "Xác định đúng tính chất, vị trí từng mâu thuẫn để chọn phương pháp giải quyết phù hợp",
        "Ưu tiên giải quyết các mâu thuẫn thứ yếu bên ngoài trước khi xem xét mâu thuẫn cơ bản bên trong"
      ],
      answer: 2,
      explain: "Vì mâu thuẫn mang tính đa dạng, phong phú, nên trong nhận thức và thực tiễn phải phân tích cụ thể từng loại mâu thuẫn (cơ bản, chủ yếu, bên trong, đối kháng hay không đối kháng) để chọn cách giải quyết thích hợp."
    },
    {
      id: "TH2-184",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "So sánh \"phủ định biện chứng\" với \"phủ định siêu hình\", điểm khác biệt căn bản nhất về nguồn gốc và kết quả là gì?",
      options: [
        "Phủ định biện chứng diễn ra chậm chạp còn phủ định siêu hình luôn tạo ra bước nhảy vọt tiến bộ",
        "Phủ định siêu hình bảo tồn yếu tố cũ có chọn lọc còn phủ định biện chứng xóa bỏ hoàn toàn cái cũ",
        "Cả hai đều là sự tự thân vận động của sự vật nhưng chỉ khác nhau ở tên gọi trong từng lĩnh vực",
        "Phủ định biện chứng tự thân có kế thừa phát triển; phủ định siêu hình xóa bỏ từ bên ngoài"
      ],
      answer: 3,
      explain: "Phủ định biện chứng bắt nguồn từ mâu thuẫn bên trong (tự thân phủ định), có kế thừa chọn lọc và mở đường cho sự phát triển; ngược lại, phủ định siêu hình do lực lượng bên ngoài xóa bỏ sạch trơn và chấm dứt phát triển."
    },
    {
      id: "TH2-185",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Trong phép biện chứng duy vật, \"kế thừa biện chứng\" khác với \"kế thừa siêu hình\" ở điểm mấu chốt nào?",
      options: [
        "Kế thừa biện chứng chỉ tiếp nhận yếu tố ngoại lai, còn kế thừa siêu hình chỉ giữ yếu tố bản địa",
        "Kế thừa biện chứng lọc bỏ lỗi thời, cải biến tinh hoa; kế thừa siêu hình giữ nguyên xi máy móc",
        "Kế thừa biện chứng xóa sạch cái cũ để làm lại, còn kế thừa siêu hình cải biến cái cũ cho phù hợp",
        "Kế thừa siêu hình biết chọn lọc tinh hoa, còn kế thừa biện chứng giữ nguyên cấu trúc truyền thống"
      ],
      answer: 1,
      explain: "Kế thừa biện chứng giữ lại những yếu tố tích cực, hợp quy luật của cái cũ đồng thời cải biến chúng cho phù hợp với điều kiện mới; còn kế thừa siêu hình giữ nguyên xi cái cũ một cách rập khuôn máy móc hoặc phủ nhận sạch trơn."
    },
    {
      id: "TH2-186",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Vì sao ở cuối một chu kỳ phủ định của phủ định, sự vật mới dường như quay lại trạng thái ban đầu nhưng thực chất lại ở trình độ cao hơn?",
      options: [
        "Vì lần phủ định thứ hai kế thừa tinh hoa cái ban đầu và thành quả của lần phủ định thứ nhất",
        "Vì sự vật vận động theo một vòng tròn khép kín nên buộc phải lặp lại y nguyên điểm xuất phát",
        "Vì quá trình phát triển chỉ là sự lặp lại ngẫu nhiên các hiện tượng bề ngoài của giới tự nhiên",
        "Vì phủ định lần thứ hai xóa bỏ hoàn toàn mọi dấu vết của lần phủ định thứ nhất để quay về quá khứ"
      ],
      answer: 0,
      explain: "Phủ định lần một đối lập với cái khẳng định ban đầu; phủ định lần hai phủ định cái đối lập đó nên khôi phục một số nét của cái ban đầu nhưng trên cơ sở tổng hợp cao hơn, tích hợp cả thành tựu của giai đoạn trung gian."
    },
    {
      id: "TH2-187",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Quy luật phủ định của phủ định rút ra bài học phương pháp luận gì về thái độ của con người đối với \"cái mới\"?",
      options: [
        "Chỉ ủng hộ cái mới khi nó đã trở nên phổ biến và hoàn toàn không còn gặp bất kỳ trở lực nào",
        "Giữ nguyên mô hình cũ cho đến khi cái mới tự động thay thế mà không cần tác động thực tiễn",
        "Luôn đặt cái mới đối lập tuyệt đối với mọi giá trị của cái cũ nhằm chứng minh tính ưu việt",
        "Tin cái mới hợp quy luật tất thắng, chủ động phát hiện và tạo điều kiện cho nó phát triển"
      ],
      answer: 3,
      explain: "Cái mới hợp quy luật khi mới ra đời thường còn non yếu, chưa hoàn thiện, nhưng có triển vọng và tất thắng; do đó cần nhạy bén phát hiện, nâng đỡ và tạo điều kiện cho cái mới phát triển."
    },
    {
      id: "TH2-188",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO2",
      question: "Vì sao hình tượng \"đường xoáy ốc\" phản ánh chính xác bản chất của sự phát triển hơn mô hình đường thẳng tắp hoặc vòng tròn khép kín?",
      options: [
        "Vì đường xoáy ốc thể hiện sự phát triển chỉ diễn ra theo chu kỳ lặp lại bất tận không tiến bộ",
        "Vì nó thể hiện tính kế thừa, lặp lại chu kỳ và khuynh hướng tiến lên vô tận của sự phát triển",
        "Vì đường xoáy ốc chứng minh mọi bước phát triển đều đi thẳng tới đích không có bước thụt lùi",
        "Vì đường xoáy ốc chỉ áp dụng cho chuyển động cơ học của các hành tinh trong vũ trụ học"
      ],
      answer: 1,
      explain: "Đường xoáy ốc vừa phản ánh tính chu kỳ (lặp lại ở mức độ cao hơn), tính kế thừa và tính quanh co phức tạp của quá trình phát triển, vừa khẳng định xu hướng vận động tiến lên vô tận."
    },
    {
      id: "TH2-189",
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
      id: "TH2-190",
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
      id: "TH2-191",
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
      id: "TH2-192",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Khi thiết kế một công trình phần mềm hay kỹ thuật theo cặp phạm trù \"nội dung và hình thức\", giải pháp nào hợp lý nhất?",
      options: [
        "Xây dựng kiến trúc chức năng và dữ liệu vững chắc (nội dung), đồng thời chọn giao diện, quy chuẩn tổ chức phù hợp (hình thức) để thúc đẩy hiệu quả sử dụng",
        "Thay đổi liên tục giao diện mỗi ngày mà không nâng cấp thuật toán bên trong",
        "Giữ nguyên quy trình quản lý lỗi thời dù quy mô người dùng đã tăng gấp trăm lần",
        "Chỉ chăm chút giao diện bắt mắt dù chức năng cốt lõi bên trong bị lỗi nặng"
      ],
      answer: 0,
      explain: "Nội dung quyết định hình thức, nhưng hình thức có tính độc lập tương đối và tác động trở lại nội dung: hình thức phù hợp sẽ thúc đẩy nội dung phát triển, còn hình thức lạc hậu sẽ kìm hãm nội dung."
    },
    {
      id: "TH2-193",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Một doanh nghiệp sản xuất nhận thấy mâu thuẫn giữa công nghệ thủ công năng suất thấp với nhu cầu đơn hàng ngày càng tăng. Vận dụng quy luật mâu thuẫn, doanh nghiệp cần làm gì?",
      options: [
        "Điều hòa mâu thuẫn bằng khẩu hiệu thi đua mà không đổi mới kỹ thuật",
        "Che giấu, né tránh mâu thuẫn để giữ sự yên ổn tạm thời",
        "Cắt giảm toàn bộ khách hàng để quay lại quy mô nhỏ như cũ",
        "Phát hiện đúng bản chất mâu thuẫn và từng bước giải quyết bằng cách cải tiến quy trình, đầu tư công nghệ mới để tạo động lực phát triển"
      ],
      answer: 3,
      explain: "Mâu thuẫn khách quan chỉ được giải quyết bằng đấu tranh, cải biến thực chất giữa các mặt đối lập chứ không phải điều hòa hay né tránh; giải quyết đúng mâu thuẫn là động lực để sự vật vươn lên trình độ mới."
    },
    {
      id: "TH2-194",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Một doanh nghiệp sản xuất quyết định chuyển đổi số bằng cách mua phần mềm quản trị đắt tiền nhưng vẫn giữ nguyên quy trình làm việc thủ công, phân tán và thiếu đào tạo nhân sự. Vận dụng nguyên tắc toàn diện, sai lầm cốt lõi của doanh nghiệp này là gì?",
      options: [
        "Đã quá chú trọng đầu tư vào nguồn nhân lực mà bỏ qua việc mua sắm thiết bị công nghệ thông tin hiện đại",
        "Đã áp dụng quá nhiều mô hình quản trị hiện đại cùng một lúc gây quá tải cho đội ngũ kỹ sư công nghệ",
        "Chỉ nhìn phiến diện vào công nghệ đơn lẻ mà tách rời mối liên hệ đồng bộ với con người và quy trình",
        "Đã đặt yếu tố truyền thống văn hóa doanh nghiệp lên trên hiệu quả kinh tế và lợi nhuận trước mắt"
      ],
      answer: 2,
      explain: "Theo nguyên tắc toàn diện, chuyển đổi số phải xem xét sự tác động qua lại giữa công nghệ, quy trình tổ chức, năng lực nhân sự và văn hóa doanh nghiệp; chỉ thay đổi phần mềm đơn lẻ là cái nhìn phiến diện."
    },
    {
      id: "TH2-195",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Vận dụng nguyên tắc lịch sử - cụ thể, sinh viên nên lựa chọn phương pháp học tập như thế nào khi chuyển từ bậc phổ thông lên đại học?",
      options: [
        "Giữ nguyên cách học thuộc lòng từng câu chữ từ sách giáo khoa phổ thông cho tất cả các học phần đại học",
        "Áp dụng duy nhất một phương pháp học nhóm cho mọi môn học bất kể tính chất lý thuyết hay thực hành chuyên sâu",
        "Chờ đợi giảng viên cung cấp đầy đủ bài giảng chi tiết rồi mới bắt đầu ôn tập gấp rút ngay trước ngày thi",
        "Chuyển sang tự nghiên cứu, đọc tài liệu gốc phù hợp đặc thù từng học phần và bối cảnh mới"
      ],
      answer: 3,
      explain: "Nguyên tắc lịch sử - cụ thể yêu cầu xem xét đối tượng trong điều kiện, môi trường và giai đoạn cụ thể; môi trường đại học có yêu cầu tự học và nghiên cứu cao hơn nên cần thay đổi phương pháp tương ứng."
    },
    {
      id: "TH2-196",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Một dự án công nghệ xanh giai đoạn đầu còn gặp nhiều lỗi kỹ thuật và chi phí cao hơn công nghệ hóa thạch truyền thống. Vận dụng nguyên lý về sự phát triển, thái độ của nhà quản lý nên như thế nào?",
      options: [
        "Nhận diện tính tiến bộ và triển vọng của cái mới để kiên trì hỗ trợ, hoàn thiện qua từng giai đoạn",
        "Áp đặt công nghệ xanh thay thế ngay lập tức toàn bộ dây chuyền cũ mà không cần lộ trình thử nghiệm",
        "Đứng ngoài quan sát thụ động, không hỗ trợ nguồn lực cho đến khi công nghệ mới tự hoàn thiện hẳn",
        "Lập tức khai tử dự án công nghệ xanh vì hiệu quả trước mắt chưa thể sánh bằng công nghệ truyền thống"
      ],
      answer: 0,
      explain: "Nguyên tắc phát triển đòi hỏi phải nhìn thấy khuynh hướng tương lai, phát hiện và ủng hộ cái mới hợp quy luật dù ban đầu cái mới còn non yếu, chưa hoàn thiện, chống thái độ bảo thủ, định kiến."
    },
    {
      id: "TH2-197",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Khi triển khai chính sách chuyển đổi cây trồng của Bộ Nông nghiệp vào một tỉnh miền núi có địa hình chia cắt và tập quán canh tác riêng, chính quyền địa phương vận dụng cặp phạm trù cái riêng - cái chung như thế nào cho đúng?",
      options: [
        "Sao chép nguyên văn bản kế hoạch của các tỉnh đồng bằng sông Hồng để triển khai đồng loạt ở các xã vùng cao",
        "Giữ định hướng chung nhưng điều chỉnh giống cây, thời vụ cho phù hợp điều kiện địa phương",
        "Từ chối tiếp thu mọi chủ trương chung từ Trung ương để tự phát triển hoàn toàn theo thói quen canh tác cũ",
        "Chia tách các vùng sinh thái hoàn toàn biệt lập và áp dụng mỗi hộ dân một chính sách không có điểm chung nào"
      ],
      answer: 1,
      explain: "Vận dụng mối quan hệ cái chung - cái riêng đòi hỏi khi áp dụng đường lối, chính sách chung phải biết cá biệt hóa, điều chỉnh hình thức và biện pháp cho phù hợp với đặc điểm riêng của từng địa phương."
    },
    {
      id: "TH2-198",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Tại một nhà máy cơ khí, một kỹ sư trẻ tìm ra quy trình thao tác mới giúp giảm 25% phế phẩm nhưng ban đầu chưa ai áp dụng. Vận dụng sự chuyển hóa giữa cái đơn nhất và cái chung, ban lãnh đạo nhà máy cần làm gì?",
      options: [
        "Yêu cầu kỹ sư trẻ quay lại quy trình chuẩn cũ để đảm bảo sự đồng bộ chung của toàn bộ phân xưởng sản xuất",
        "Giữ bí mật tuyệt đối quy trình mới chỉ cho riêng một tổ sản xuất sử dụng để tạo cạnh tranh nội bộ",
        "Thẩm định hiệu quả, chuẩn hóa và nhân rộng sáng kiến đơn nhất đó thành quy trình chung của nhà máy",
        "Trì hoãn việc đánh giá sáng kiến vì cho rằng kinh nghiệm số đông hiện tại luôn ưu việt hơn cái đơn lẻ"
      ],
      answer: 2,
      explain: "Cái mới tiến bộ ban đầu thường xuất hiện dưới dạng cái đơn nhất. Trong quản trị, cần biết phát hiện và tạo điều kiện cho cái đơn nhất tích cực chuyển hóa thành cái chung để thúc đẩy năng suất toàn hệ thống."
    },
    {
      id: "TH2-199",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Khi xảy ra sự cố sập giàn giáo tại công trình xây dựng, thanh tra kỹ thuật không chỉ dừng ở việc xử phạt một công nhân thao tác lỗi cuối cùng mà còn rà soát thiết kế kết cấu, quy trình giám sát và chất lượng vật liệu. Cách làm này vận dụng nội dung nào của cặp phạm trù nhân quả?",
      options: [
        "Xem nhẹ nguyên nhân chủ yếu bên trong để tập trung hoàn toàn vào nguyên cớ tức thời bên ngoài công trường",
        "Đồng nhất điều kiện thời tiết tự nhiên với nguyên nhân kỹ thuật trực tiếp gây ra tai nạn lao động nghiêm trọng",
        "Khẳng định mọi tai nạn kỹ thuật đều do yếu tố ngẫu nhiên bất khả kháng nên không thể chủ động phòng ngừa",
        "Nhận thức chuỗi nhân quả đa tầng, phân biệt nguyên nhân trực tiếp với nguyên nhân sâu xa và điều kiện"
      ],
      answer: 3,
      explain: "Mỗi kết quả thường do nhiều nguyên nhân và nằm trong chuỗi nhân quả phức tạp; việc truy tìm nguyên nhân gốc rễ (Root Cause Analysis) đòi hỏi phân biệt nguyên nhân trực tiếp, nguyên nhân cơ bản sâu xa và các điều kiện tác động."
    },
    {
      id: "TH2-200",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Trong quản trị chuỗi cung ứng toàn cầu, doanh nghiệp vừa tối ưu hóa dây chuyền theo quy luật cung - cầu dài hạn của thị trường, vừa thiết lập quỹ dự phòng và nhà cung cấp thay thế để ứng phó thiên tai hay đứt gãy bất ngờ. Cách làm này vận dụng cặp phạm trù nào?",
      options: [
        "Cặp phạm trù tất nhiên và ngẫu nhiên",
        "Cặp phạm trù bản chất và hiện tượng",
        "Cặp phạm trù cái riêng và cái chung",
        "Cặp phạm trù nội dung và hình thức"
      ],
      answer: 0,
      explain: "Việc bám sát quy luật cung - cầu (cái tất nhiên) làm nền tảng chiến lược, đồng thời chuẩn bị phương án dự phòng cho thiên tai, biến động bất ngờ (cái ngẫu nhiên) là sự vận dụng chuẩn xác cặp phạm trù tất nhiên - ngẫu nhiên."
    },
    {
      id: "TH2-201",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Một trường đại học mở rộng quy mô đào tạo liên ngành và quốc tế hóa nhưng vẫn duy trì bộ máy hành chính cồng kềnh, thủ tục giấy tờ thủ công khiến tiến độ xử lý hồ sơ sinh viên bị chậm trễ. Vận dụng cặp phạm trù nội dung - hình thức, giải pháp căn bản là gì?",
      options: [
        "Thu hẹp quy mô đào tạo quốc tế trở về mức cũ để không làm xáo trộn bộ máy hành chính hiện tại của trường",
        "Cải cách bộ máy và số hóa quy trình hành chính để hình thức mới phù hợp, thúc đẩy nội dung đào tạo",
        "Thay đổi màu sắc đồng phục và thiết kế lại biểu trưng nhà trường để tạo ấn tượng đổi mới ở bên ngoài",
        "Giữ nguyên quy trình giấy tờ thủ công nhưng tăng cường yêu cầu sinh viên nộp hồ sơ sớm hơn nhiều tháng"
      ],
      answer: 1,
      explain: "Khi nội dung (quy mô, tính chất đào tạo) đã phát triển mà hình thức (bộ máy, quy trình hành chính) lạc hậu sẽ kìm hãm nội dung; giải pháp đúng là đổi mới hình thức quản trị cho phù hợp với nội dung mới."
    },
    {
      id: "TH2-202",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Trước làn sóng các bài đánh giá năm sao đồng loạt cho một sản phẩm kém chất lượng trên sàn thương mại điện tử, người tiêu dùng thông minh kiểm tra lịch sử người bán, đánh giá chi tiết có ảnh thật và thông số kiểm định. Cách tiếp cận này vận dụng cặp phạm trù nào?",
      options: [
        "Cặp phạm trù nguyên nhân và kết quả, truy tìm nguồn gốc quy trình sản xuất của sản phẩm",
        "Cặp phạm trù khả năng và hiện thực, dự báo xu hướng tiêu dùng hàng hóa trong tương lai gần",
        "Bản chất và hiện tượng, không để hiện tượng giả che lấp bản chất thực của sản phẩm",
        "Cặp phạm trù tất nhiên và ngẫu nhiên, lựa chọn sản phẩm dựa trên xác suất may rủi thị trường"
      ],
      answer: 2,
      explain: "Điểm đánh giá ảo là hiện tượng giả xuyên tạc chất lượng thực (bản chất). Việc đối chiếu đa nguồn dữ liệu thực chất giúp nhận thức đi sâu từ hiện tượng vào bản chất."
    },
    {
      id: "TH2-203",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Trong chẩn đoán y khoa, bác sĩ không chỉ dựa vào triệu chứng sốt đơn lẻ để kê thuốc hạ sốt ngay mà kết hợp xét nghiệm máu, chẩn đoán hình ảnh và tiền sử bệnh để xác định đúng tác nhân gây bệnh. Phương pháp này vận dụng trực tiếp bài học nào?",
      options: [
        "Đồng nhất mọi triệu chứng lâm sàng bên ngoài với nguyên nhân sinh học sâu xa của bệnh lý",
        "Chỉ tập trung vào việc làm dịu cảm giác chủ quan của bệnh nhân mà bỏ qua quá trình tiến triển bệnh",
        "Xem nhẹ các triệu chứng ban đầu vì cho rằng bệnh tật hoàn toàn diễn biến một cách ngẫu nhiên",
        "Tổng hợp nhiều hiện tượng lâm sàng và cận lâm sàng để tìm ra bản chất bệnh lý bên trong"
      ],
      answer: 3,
      explain: "Triệu chứng là hiện tượng biểu hiện ra bên ngoài (có thể giống nhau ở nhiều bệnh khác nhau), còn tác nhân và cơ chế bệnh sinh là bản chất; bác sĩ cần tổng hợp nhiều hiện tượng để đi sâu vào bản chất bệnh."
    },
    {
      id: "TH2-204",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Một sinh viên năm nhất có năng lực tư duy logic tốt và mong muốn trở thành kỹ sư trí tuệ nhân tạo sau khi tốt nghiệp. Vận dụng cặp phạm trù khả năng và hiện thực, sinh viên này cần làm gì để đạt được mục tiêu?",
      options: [
        "Chỉ cần tin tưởng vào năng lực bẩm sinh sẵn có vì khả năng sớm muộn cũng tự biến thành hiện thực",
        "Tạm dừng việc học toán và lập trình cơ sở để chỉ tập trung tìm hiểu các công cụ tạo ảnh giải trí",
        "Chủ động học tập, thực hành dự án và rèn kỹ năng để tạo điều kiện biến khả năng thành hiện thực",
        "Chờ đợi đến năm cuối đại học mới bắt đầu tìm hiểu kỹ năng nghề nghiệp và ngoại ngữ chuyên ngành"
      ],
      answer: 2,
      explain: "Trong đời sống xã hội, khả năng không tự động trở thành hiện thực mà đòi hỏi vai trò của hoạt động thực tiễn có ý thức của con người nhằm tạo ra các điều kiện cần thiết."
    },
    {
      id: "TH2-205",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Khi sử dụng công cụ AI tạo sinh hỗ trợ học tập đại học, sinh viên nào vận dụng đúng quan điểm biện chứng về vai trò quyết định của mối liên hệ bên trong?",
      options: [
        "Giao toàn bộ bài tiểu luận cho AI viết sẵn rồi nộp nguyên văn vì xem công cụ bên ngoài quyết định chất lượng học tập",
        "Coi AI là công cụ gợi mở, còn tự đọc hiểu và tư duy phản biện của bản thân mới là yếu tố quyết định",
        "Tuyệt đối cấm bản thân tiếp xúc với mọi công nghệ mới để tránh làm xáo trộn phương pháp học tập truyền thống trước đây",
        "Chỉ sử dụng AI để tóm tắt nhanh mọi tài liệu thay cho việc tự rèn luyện kỹ năng đọc hiểu và phân tích chuyên môn"
      ],
      answer: 1,
      explain: "Theo phân loại mối liên hệ, nhân tố bên trong (năng lực tư duy, tự học của sinh viên) giữ vai trò quyết định sự phát triển; công cụ AI là điều kiện bên ngoài chỉ phát huy tác dụng tích cực thông qua nội lực chủ thể."
    },
    {
      id: "TH2-206",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Trong dự báo thiên tai và quản trị rủi ro khí hậu, việc nhận thức sâu sắc tính khách quan của quy luật tự nhiên định hướng cho nhà quản lý hành động như thế nào?",
      options: [
        "Chủ động nghiên cứu quy luật và điều chỉnh các điều kiện liên quan để phòng tránh, giảm thiệt hại",
        "Tìm cách ban hành quy định hành chính nhằm ngăn chặn các quy luật tự nhiên tiếp tục vận động",
        "Thụ động chấp nhận mọi hậu quả thiên tai vì quy luật khách quan làm con người hoàn toàn bất lực",
        "Chỉ tập trung xử lý sự cố sau khi thiên tai xảy ra mà không cần dự báo các điều kiện tác động"
      ],
      answer: 0,
      explain: "Không thể xóa bỏ quy luật khách quan, nhưng bằng cách nhận thức quy luật và điều kiện tác động của nó, con người có thể chủ động dự báo, điều chỉnh các điều kiện thực tiễn để phòng ngừa và giảm nhẹ rủi ro."
    },
    {
      id: "TH2-207",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Trong công nghệ vật liệu, các kỹ sư giữ nguyên thành phần nguyên liệu hóa học nhưng thay đổi cấu trúc sắp xếp nano để tạo ra vật liệu siêu bền mới. Điều này vận dụng khía cạnh nào của quy luật lượng - chất?",
      options: [
        "Sự gia tăng thuần túy về khối lượng nguyên liệu đầu vào luôn tự động sinh ra chất mới vượt trội",
        "Thay đổi phương thức liên kết các yếu tố tạo thành có thể làm xuất hiện chất mới",
        "Chất của vật liệu mới hoàn toàn độc lập với cấu trúc sắp xếp các hạt vật chất ở bên trong nó",
        "Mọi vật liệu công nghiệp đều phải tăng kích thước vật lý mới cải thiện được tính năng kỹ thuật"
      ],
      answer: 1,
      explain: "Quy luật lượng - chất chỉ rõ ngoài sự thay đổi số lượng các yếu tố, sự thay đổi về phương thức liên kết (kết cấu) giữa các yếu tố cấu thành cũng tạo nên chất mới."
    },
    {
      id: "TH2-208",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Khi triển khai chuyển đổi số tại một hệ thống hành chính lớn, ban chỉ đạo chọn thí điểm tại vài đơn vị trọng điểm rồi mới nhân rộng toàn quốc. Xét theo quy luật lượng - chất, cách làm này là sự vận dụng hình thức nào?",
      options: [
        "Thực hiện bước nhảy đột biến đồng loạt xóa bỏ quy trình cũ trong một ngày",
        "Trì hoãn vô thời hạn việc thực hiện bước nhảy để giữ ổn định độ cũ",
        "Thực hiện bước nhảy cục bộ, dần dần để tích lũy điều kiện tiến tới bước nhảy toàn bộ",
        "Chỉ thay đổi giao diện phần mềm mà không cải thiện quy trình quản lý"
      ],
      answer: 2,
      explain: "Thí điểm ở từng đơn vị hoặc từng phân hệ nghiệp vụ là bước nhảy cục bộ, giúp kiểm chứng và tích lũy thêm điều kiện về lượng (kinh nghiệm, hạ tầng, nhân lực) trước khi thực hiện bước nhảy toàn bộ trên toàn hệ thống."
    },
    {
      id: "TH2-209",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Một doanh nghiệp khởi nghiệp đã mở rộng quy mô thành công ty lớn (chất mới) nhưng vẫn duy trì cách điều hành cảm tính kiểu nhóm nhỏ gia đình nên rơi vào ách tắc. Vận dụng quy luật lượng - chất, giải pháp phù hợp là gì?",
      options: [
        "Đổi mới phương thức quản trị, quy mô bộ máy và nhịp độ vận hành tương xứng với chất mới",
        "Giữ nguyên cách quản trị cảm tính vì đây là văn hóa nội bộ không thể đổi",
        "Chờ đợi quy mô lượng tự thu nhỏ mà không can thiệp vào quy trình tổ chức",
        "Thu hẹp thị phần và cắt giảm nhân sự để quay về cách quản trị thủ công cũ"
      ],
      answer: 0,
      explain: "Theo chiều ngược lại của quy luật lượng - chất, khi chất mới (doanh nghiệp quy mô lớn) đã hình thành thì cần điều chỉnh quy mô tổ chức, kết cấu và nhịp độ vận hành của lượng mới cho tương xứng."
    },
    {
      id: "TH2-210",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Trong nghiên cứu thí nghiệm hóa - sinh, khi các thông số như nhiệt độ hay nồng độ tiến sát ngưỡng tới hạn chuyển pha (điểm nút), nhà nghiên cứu cần làm gì để kiểm soát kết quả?",
      options: [
        "Giữ cố định mãi thông số dưới điểm nút để không xảy ra chuyển hóa chất",
        "Ngừng quá trình đo đạc thông số lượng vì chất mới sắp tự hình thành",
        "Tăng nhiệt độ đột ngột vượt ngưỡng thiết kế để rút ngắn thời gian tích lũy",
        "Theo dõi sát biến thiên thông số cận điểm nút và chủ động tạo điều kiện cho bước nhảy an toàn"
      ],
      answer: 3,
      explain: "Nhận thức rõ điểm nút giúp nhà khoa học kiểm soát chính xác thời điểm và điều kiện diễn ra bước nhảy, bảo đảm sự chuyển hóa về chất diễn ra đúng mục tiêu, an toàn và hiệu quả."
    },
    {
      id: "TH2-211",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Trong phát triển phần mềm thường nảy sinh yêu cầu trái ngược giữa \"phát hành tính năng nhanh\" và \"bảo đảm độ ổn định, bảo mật cao\". Vận dụng quy luật mâu thuẫn, đội ngũ kỹ thuật nên xử lý thế nào?",
      options: [
        "Né tránh bài toán bảo mật để ưu tiên phát hành nhanh bằng mọi giá nhằm chiếm lĩnh thị trường sớm",
        "Thừa nhận mâu thuẫn, áp dụng kiểm thử tự động và CI/CD để chuyển hóa thành năng lực phát triển",
        "Đình chỉ hoàn toàn việc cập nhật tính năng mới để bảo đảm hệ thống giữ nguyên trạng thái tĩnh mãi",
        "Chia nhóm kỹ thuật thành hai bộ phận tách biệt hoàn toàn không cần phối hợp quy trình với nhau"
      ],
      answer: 1,
      explain: "Vận dụng quy luật mâu thuẫn đòi hỏi không né tránh hay phiến diện một vế, mà giải quyết mâu thuẫn bằng biện pháp kỹ thuật và tổ chức (như tự động hóa kiểm thử, CI/CD) để vừa đảm bảo tốc độ vừa nâng cao chất lượng."
    },
    {
      id: "TH2-212",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Khi xử lý bất đồng quan điểm chuyên môn giữa các thành viên trong cùng một cơ quan (mâu thuẫn không đối kháng), người lãnh đạo nên áp dụng phương pháp nào?",
      options: [
        "Áp dụng ngay biện pháp kỷ luật nặng hoặc sa thải để triệt tiêu ý kiến khác biệt",
        "Làm ngơ mọi bất đồng theo kiểu dĩ hòa vi quý để tránh xáo trộn không khí làm việc",
        "Tổ chức đối thoại thẳng thắn, phê bình và tự phê bình trên cơ sở lợi ích chung và quy chế",
        "Chia tách các nhóm ý kiến thành đơn vị đối lập để cạnh tranh triệt tiêu nhau"
      ],
      answer: 2,
      explain: "Bất đồng chuyên môn trong tập thể là mâu thuẫn không đối kháng trên nền tảng mục tiêu chung, do đó cần giải quyết bằng dân chủ, đối thoại, phê bình và tự phê bình thay vì né tránh hay đàn áp."
    },
    {
      id: "TH2-213",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Một địa phương đứng trước mâu thuẫn giữa nhu cầu mở rộng sản xuất công nghiệp nhanh với nguy cơ suy thoái môi trường nước. Vận dụng quy luật mâu thuẫn vào hoạch định chính sách, phương án nào đúng đắn nhất?",
      options: [
        "Đóng cửa toàn bộ nhà máy công nghiệp hiện có để bảo vệ tuyệt đối hiện trạng tự nhiên của dòng sông",
        "Cho phép xả thải tự do trong giai đoạn đầu nhằm thu hút tối đa nguồn vốn đầu tư trước mắt vào tỉnh",
        "Tách biệt hoàn toàn chính sách kinh tế khỏi chính sách môi trường trong quy hoạch phát triển vùng",
        "Thúc đẩy công nghệ xanh, quy hoạch lại khu công nghiệp và siết chặt tiêu chuẩn xử lý thải"
      ],
      answer: 3,
      explain: "Giải quyết mâu thuẫn giữa tăng trưởng công nghiệp và bảo vệ môi trường đòi hỏi tác động vào phương thức sản xuất thông qua công nghệ xanh và thể chế quản lý chặt chẽ, tạo động lực phát triển bền vững."
    },
    {
      id: "TH2-214",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Khi cải tiến chương trình đào tạo đại học, hội đồng khoa học loại bỏ các nội dung lỗi thời, đồng thời giữ lại và nâng cấp những môn nền tảng kinh điển để tích hợp tri thức số. Cách làm này vận dụng nguyên tắc nào của quy luật phủ định của phủ định?",
      options: [
        "Tính kế thừa biện chứng: lọc bỏ cái lạc hậu, giữ lại và cải biến giá trị cốt lõi cho phù hợp",
        "Kế thừa máy móc: giữ nguyên cấu trúc môn học cũ và chỉ thêm vài bài phụ",
        "Sự phát triển tuyến tính không cần điều chỉnh nội dung cốt lõi của ngành",
        "Phủ định siêu hình: xóa bỏ hoàn toàn chương trình cũ để làm lại mới từ đầu"
      ],
      answer: 0,
      explain: "Việc giữ lại những môn nền tảng kinh điển đồng thời cải biến, tích hợp tri thức hiện đại và loại bỏ nội dung lạc hậu chính là sự vận dụng nguyên tắc kế thừa biện chứng."
    },
    {
      id: "TH2-215",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Trong lịch sử khoa học, khi thuyết tương đối ra đời vượt qua giới hạn của cơ học cổ điển Newton ở vận tốc tiệm cận ánh sáng, thái độ nghiên cứu khoa học nào phù hợp với quy luật phủ định của phủ định?",
      options: [
        "Coi toàn bộ cơ học cổ điển đã hoàn toàn vô giá trị và cấm giảng dạy trong các trường kỹ thuật",
        "Tiếp tục dùng cơ học cổ điển như trường hợp giới hạn hợp lý trong kỹ thuật thông thường",
        "Phủ nhận thuyết tương đối mới vì nó mâu thuẫn với trực giác kinh nghiệm quen thuộc từ lâu đời",
        "Kết hợp tùy tiện các công thức của hai hệ thống lý thuyết mà không xác định rõ phạm vi áp dụng"
      ],
      answer: 1,
      explain: "Phủ định biện chứng trong khoa học không xóa bỏ sạch trơn lý thuyết cũ mà xác định rõ phạm vi giới hạn đúng đắn của nó và tích hợp hạt nhân hợp lý vào hệ thống tri thức tổng quát hơn."
    },
    {
      id: "TH2-216",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO3",
      question: "Một sinh viên áp dụng phương pháp học đại học chủ động thay cho thói quen học thụ động phổ thông nên điểm số học kỳ đầu tạm thời giảm, dẫn đến tâm lý muốn bỏ cuộc. Vận dụng quy luật phủ định của phủ định, lời khuyên nào đúng đắn nhất?",
      options: [
        "Quay lại ngay phương pháp học thuộc lòng thụ động trước đây vì nó đem lại cảm giác an toàn ngay",
        "Thay đổi liên tục sang một phương pháp mới mỗi tuần mà không cần kiên trì thực hành theo lộ trình",
        "Chấp nhận kết quả thấp lâu dài vì phương pháp mới không bao giờ cải thiện được năng lực học tập",
        "Hiểu tính quanh co đường xoáy ốc, kiên trì điều chỉnh phương pháp để vượt khó khăn bước đầu"
      ],
      answer: 3,
      explain: "Theo quy luật phủ định của phủ định, sự phát triển diễn ra quanh co, phức tạp theo đường xoáy ốc; cái mới khi mới hình thành có thể gặp khó khăn tạm thời nhưng nếu hợp quy luật và được kiên trì rèn luyện sẽ vươn lên trình độ cao hơn."
    },
    {
      id: "TH2-217",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO5",
      question: "Có ý kiến cực đoan cho rằng: \"Đổi mới căn bản giáo dục hay cải cách văn hóa là phải xóa bỏ sạch trơn toàn bộ truyền thống cũ để làm lại từ đầu\". Quan điểm phản biện nào phù hợp với quy luật phủ định của phủ định?",
      options: [
        "Phản bác lối phủ định siêu hình: đổi mới thực chất là phủ định biện chứng, vừa kiên quyết loại bỏ yếu tố lỗi thời, vừa kế thừa có chọn lọc những giá trị tích cực của truyền thống",
        "Khẳng định không cần đổi mới bất cứ điều gì vì truyền thống luôn hoàn hảo",
        "Đồng tình, vì muốn có cái mới bắt buộc phải đập bỏ hoàn toàn mọi giá trị quá khứ",
        "Cho rằng mọi sự thay đổi chỉ là quay vòng về đúng trạng thái ban đầu"
      ],
      answer: 0,
      explain: "Phép biện chứng duy vật phê phán cả thái độ phủ định sạch trơn (siêu hình) lẫn thái độ bảo thủ kế thừa nguyên xi cái cũ; phủ định biện chứng đòi hỏi kế thừa có chọn lọc, cải biến những hạt nhân hợp lý vào cái mới."
    },
    {
      id: "TH2-218",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO5",
      question: "Một lập luận cho rằng: \"Kinh tế thị trường định hướng xã hội chủ nghĩa kết hợp cơ chế thị trường với vai trò quản lý của Nhà nước là sự ghép nối chiết trung, mâu thuẫn không thể dung hòa\". Bạn phản biện quan điểm này dựa trên phép biện chứng duy vật như thế nào?",
      options: [
        "Thừa nhận đó là hai mặt đối lập hoàn toàn triệt tiêu nhau nên không thể cùng tồn tại",
        "Khẳng định kinh tế thị trường không chịu sự tác động của thể chế nhà nước",
        "Khẳng định trong phép biện chứng duy vật, thống nhất của các mặt đối lập là điều kiện tồn tại và phát triển; Việt Nam giải quyết biện chứng mối quan hệ giữa quy luật thị trường (tính năng động, hiệu quả) và định hướng XHCN (công bằng, an sinh xã hội) để tạo động lực phát triển bền vững",
        "Cho rằng nguyên tắc toàn diện cho phép ghép mọi yếu tố bất kỳ lại với nhau không cần chọn lọc"
      ],
      answer: 2,
      explain: "Sự kết hợp giữa bàn tay thị trường và vai trò điều tiết của Nhà nước pháp quyền XHCN không phải phép cộng chiết trung mà là sự vận dụng thống nhất biện chứng giữa phát triển lực lượng sản xuất (hiệu quả thị trường) và thực hiện tiến bộ, công bằng xã hội ngay trong từng bước phát triển."
    },
    {
      id: "TH2-219",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO5",
      question: "Trước ý kiến hoài nghi rằng: \"Quá trình xây dựng chủ nghĩa xã hội trên thế giới từng trải qua khủng hoảng, thoái trào nên con đường đi lên CNXH là không tất yếu\", bạn vận dụng quy luật phủ định của phủ định để phản biện ra sao?",
      options: [
        "Phát triển xã hội diễn ra theo đường xoáy ốc phức tạp, có bước quanh co, thụt lùi tạm thời nhưng xu hướng chung tiến lên xã hội công bằng, giải phóng con người vẫn mang tính tất yếu lịch sử",
        "Lịch sử chỉ lặp lại nguyên xi chế độ tư bản chủ nghĩa theo vòng tròn khép kín",
        "Phát triển lịch sử phải luôn đi theo đường thẳng tắp, nếu có khủng hoảng nghĩa là mục tiêu sai hoàn toàn",
        "Con người không thể tác động gì vào tiến trình lịch sử"
      ],
      answer: 0,
      explain: "Quy luật phủ định của phủ định khẳng định con đường phát triển của sự vật không thẳng tắp mà quanh co, phức tạp theo đường xoáy ốc; những vấp váp tạm thời không phủ nhận xu hướng tất yếu tiến lên hình thái xã hội cao hơn nếu con người nhận thức và cải tạo đúng quy luật."
    },
    {
      id: "TH2-220",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO5",
      question: "Có quan điểm duy tâm định mệnh cho rằng: 'Sự giàu nghèo hay thành bại của mỗi quốc gia và cá nhân đều đã an bài theo số phận, mọi nỗ lực cải tạo thực tiễn đều vô nghĩa'. Vận dụng cặp phạm trù khả năng và hiện thực, luận điểm nào sau đây phản biện sắc bén nhất?",
      options: [
        "Mọi khả năng trong xã hội đều là khả năng hình thức không bao giờ có cơ hội trở thành hiện thực khách quan",
        "Chỉ cần thay đổi ý chí chủ quan trong tư tưởng là đủ biến mọi ước mơ viển vông thành hiện thực vật chất ngay",
        "Số phận là một phạm trù khoa học khách quan chi phối toàn bộ các quy luật kinh tế - xã hội của nhân loại",
        "Hiện thực mở ra nhiều khả năng và hoạt động thực tiễn sáng tạo quyết định khả năng nào thành hiện thực"
      ],
      answer: 3,
      explain: "Phép biện chứng duy vật bác bỏ thuyết định mệnh: hiện thực luôn hàm chứa nhiều khả năng phát triển khác nhau, và trong xã hội, hoạt động thực tiễn tự giác của con người là nhân tố quyết định chuyển hóa khả năng tích cực thành hiện thực."
    },
    {
      id: "TH2-221",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO5",
      question: "Một số ý kiến giáo điều cho rằng: 'Để hội nhập quốc tế thành công, Việt Nam phải sao chép nguyên xi mô hình kinh tế thị trường tự do phương Tây thay vì xây dựng kinh tế thị trường định hướng xã hội chủ nghĩa'. Phản biện nào sau đây đúng với phép biện chứng duy vật?",
      options: [
        "Kinh tế thị trường ở Việt Nam hoàn toàn không có bất kỳ quy luật chung nào giống với kinh tế thị trường thế giới",
        "Kinh tế thị trường có quy luật chung nhưng phải vận dụng gắn với điều kiện lịch sử - cụ thể và mục tiêu của Việt Nam",
        "Cần xóa bỏ hoàn toàn các quy luật giá trị và cạnh tranh để quay về cơ chế bao cấp khép kín tuyệt đối như trước",
        "Mô hình kinh tế của một quốc gia bất kỳ có thể áp dụng máy móc cho mọi dân tộc mà không cần điều chỉnh gì thêm"
      ],
      answer: 1,
      explain: "Vận dụng cặp phạm trù cái chung - cái riêng và nguyên tắc lịch sử - cụ thể: Việt Nam tiếp thu các quy luật chung của kinh tế thị trường nhân loại nhưng gắn kết chặt chẽ với đặc thù lịch sử, văn hóa và định hướng XHCN vì tiến bộ, công bằng xã hội."
    },
    {
      id: "TH2-222",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO5",
      question: "Trước luận điệu lợi dụng một số vụ việc vi phạm kỷ luật của cá nhân cán bộ thoái hóa để quy kết rằng 'tham nhũng là bản chất cố hữu không thể khắc phục của chế độ xã hội chủ nghĩa ở Việt Nam', lập luận phản biện nào sau đây chuẩn xác nhất?",
      options: [
        "Tham nhũng chỉ là hiện tượng tâm lý bình thường cần chấp nhận chung sống hòa bình trong bộ máy công quyền",
        "Mọi hiện tượng tiêu cực xuất hiện trong xã hội đều đồng nhất hoàn toàn với bản chất tốt đẹp của chế độ mới",
        "Đó là ngụy biện đánh tráo hiện tượng cá biệt thành bản chất chế độ, phủ nhận công cuộc chỉnh đốn Đảng",
        "Không cần đấu tranh phòng chống tham nhũng vì theo quy luật tự nhiên các hành vi sai trái sẽ tự tiêu biến"
      ],
      answer: 2,
      explain: "Vận dụng cặp phạm trù bản chất - hiện tượng và phê phán thuật ngụy biện: các hành vi thoái hóa là hiện tượng tiêu cực đi ngược lại bản chất của chế độ XHCN (của dân, do dân, vì dân), và chính cuộc đấu tranh phòng chống tham nhũng kiên quyết khẳng định bản chất lành mạnh đó."
    },
    {
      id: "TH2-223",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO5",
      question: "Đối diện với tư tưởng bảo thủ cho rằng 'cơ chế quản lý cũ từng giúp duy trì trật tự ổn định thì không cần cải cách bộ máy hay đổi mới thể chế làm gì cho phức tạp', bạn vận dụng nguyên lý về sự phát triển và cặp phạm trù nội dung - hình thức để phản biện ra sao?",
      options: [
        "Ổn định tuyệt đối mới là mục tiêu tối thượng của xã hội, còn mọi sự phát triển đều tất yếu gây ra hỗn loạn",
        "Mọi hình thức tổ chức nhà nước một khi đã được thiết lập thì phải giữ nguyên bất biến qua nhiều thế kỷ lịch sử",
        "Đổi mới thể chế chỉ là việc thay đổi tên gọi cơ quan bên ngoài mà không cần chạm đến phương thức vận hành bên trong",
        "Nhiệm vụ phát triển đã đổi thay nên hình thức, thể chế cũ nếu không cải cách đồng bộ sẽ kìm hãm đất nước"
      ],
      answer: 3,
      explain: "Theo nguyên lý phát triển và quan hệ nội dung - hình thức, khi nội dung kinh tế - xã hội đã phát triển lên trình độ mới, việc bảo thủ giữ nguyên hình thức tổ chức, thể chế cũ sẽ cản trở sự phát triển; do đó Đảng ta chủ trương tiếp tục tinh gọn bộ máy, hoàn thiện thể chế."
    },
    {
      id: "TH2-224",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO5",
      question: "Có luận điệu xuyên tạc rằng: 'Những khó khăn kinh tế cục bộ hay tác động bất lợi từ biến động địa chính trị thế giới cho thấy con đường đổi mới đi lên chủ nghĩa xã hội ở Việt Nam là sai lầm'. Quan điểm phản biện nào phù hợp với phép biện chứng duy vật?",
      options: [
        "Các biến động bất ngờ từ bên ngoài hoàn toàn không có khả năng tác động đến tiến trình phát triển kinh tế trong nước",
        "Công cuộc đổi mới ở Việt Nam chỉ diễn ra theo đường thẳng tuyệt đối và chưa bao giờ gặp bất kỳ trở ngại nào",
        "Đó là sự lẫn lộn giữa khó khăn ngẫu nhiên, bước quanh co tạm thời với xu hướng tất yếu và thành tựu đổi mới",
        "Mọi khó khăn trong quá trình xây dựng chủ nghĩa xã hội đều chứng minh sự tất yếu phải từ bỏ định hướng xã hội chủ nghĩa"
      ],
      answer: 2,
      explain: "Vận dụng cặp phạm trù tất nhiên - ngẫu nhiên và nguyên lý về sự phát triển: con đường phát triển luôn có những bước quanh co, chịu tác động của các yếu tố ngẫu nhiên bất lợi từ bên ngoài, nhưng không thể phủ nhận khuynh hướng tất yếu đi lên và thành tựu có ý nghĩa lịch sử của Việt Nam."
    },
    {
      id: "TH2-225",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO5",
      question: "Có quan điểm duy ý chí cho rằng một quốc gia đi sau chỉ cần ban hành mệnh lệnh hành chính quyết liệt là có thể nhảy vọt ngay lên trình độ công nghiệp hiện đại mà không cần tích lũy hạ tầng và nhân lực. Bạn phản biện thế nào theo quy luật lượng - chất?",
      options: [
        "Quan điểm này hợp lý vì ý chí chính trị luôn thay thế được điều kiện vật chất",
        "Quan điểm này sai vì mắc bệnh tả khuynh, muốn nhảy vọt khi chưa tích lũy đủ điều kiện lượng",
        "Quan điểm này sai vì mọi quốc gia phải phát triển tuần tự không có bước nhảy",
        "Quan điểm này đúng nếu áp dụng cho các nước nhỏ có quyết tâm cải cách cao"
      ],
      answer: 1,
      explain: "Theo quy luật lượng - chất, mọi bước nhảy về chất chỉ có thể thực hiện thành công trên cơ sở tích lũy đầy đủ những thay đổi về lượng (hạ tầng, khoa học - công nghệ, nhân lực). Mệnh lệnh chủ quan bất chấp điều kiện thực tế là biểu hiện của bệnh tả khuynh, duy ý chí."
    },
    {
      id: "TH2-226",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO5",
      question: "Trước luận điệu cho rằng đường lối Đổi mới năm 1986 ở Việt Nam chỉ là giải pháp tình thế chủ quan chứ không bắt nguồn từ quy luật khách quan, bạn vận dụng phép biện chứng duy vật để phản biện ra sao?",
      options: [
        "Khẳng định Đổi mới xuất phát từ nhận thức quy luật khách quan, giải quyết mâu thuẫn thực tiễn",
        "Thừa nhận Đổi mới chỉ là quyết định chủ quan ngẫu nhiên của cá nhân lãnh đạo trong hoàn cảnh đặc biệt",
        "Cho rằng Đảng Cộng sản đã tự sáng tạo ra các quy luật kinh tế mới nhằm thay thế quy luật khách quan",
        "Phủ nhận sự tồn tại của bất kỳ mâu thuẫn kinh tế - xã hội nào trong giai đoạn lịch sử trước năm 1986"
      ],
      answer: 0,
      explain: "Đường lối Đổi mới năm 1986 là kết quả tất yếu của quá trình nhận thức và vận dụng đúng đắn quy luật khách quan về sự phù hợp giữa quan hệ sản xuất với trình độ lực lượng sản xuất, giải quyết kịp thời mâu thuẫn kinh tế - xã hội và thực hiện bước chuyển chất lượng mới."
    },
    {
      id: "TH2-227",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO5",
      question: "Có lập luận cho rằng trong một xã hội phát triển ổn định hoặc trong chủ nghĩa xã hội thì mọi mâu thuẫn phải biến mất hoàn toàn, nếu còn mâu thuẫn tức là chế độ thất bại. Quan điểm phản biện nào phù hợp với quy luật mâu thuẫn?",
      options: [
        "Phản bác vì mâu thuẫn khách quan, phổ biến; giải quyết mâu thuẫn là động lực phát triển",
        "Cho rằng mâu thuẫn chỉ tồn tại trong xã hội tư bản chứ không có trong xã hội mới",
        "Đồng tình rằng xã hội càng tiến bộ thì mâu thuẫn phải giảm dần về bằng không",
        "Khẳng định mọi mâu thuẫn trong chủ nghĩa xã hội luôn là đối kháng không thể giải quyết"
      ],
      answer: 0,
      explain: "Theo quy luật thống nhất và đấu tranh của các mặt đối lập, mâu thuẫn tồn tại khách quan, phổ biến trong mọi xã hội; sự phát triển của chủ nghĩa xã hội cũng diễn ra thông qua việc phát hiện và giải quyết đúng đắn các mâu thuẫn (chủ yếu là mâu thuẫn không đối kháng)."
    },
    {
      id: "TH2-228",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO5",
      question: "Có ý kiến xuyên tạc rằng vai trò quản lý của Nhà nước trong nền kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam là đi ngược hoàn toàn quy luật khách quan của thị trường. Luận cứ phản biện nào chuẩn xác nhất?",
      options: [
        "Nhà nước Việt Nam sử dụng quyền lực hành chính để xóa bỏ hoàn toàn quy luật giá trị và cạnh tranh",
        "Nhà nước không cần can thiệp bất cứ lĩnh vực nào mà chỉ để cho thị trường tự điều tiết tuyệt đối",
        "Kinh tế thị trường định hướng xã hội chủ nghĩa vận hành tách rời hoàn toàn khỏi quy luật cung - cầu",
        "Nhà nước vận dụng quy luật thị trường để điều tiết, hạn chế khuyết tật, bảo đảm công bằng"
      ],
      answer: 3,
      explain: "Con người không tạo ra hay xóa bỏ quy luật thị trường, nhưng Nhà nước pháp quyền XHCN có thể nhận thức và vận dụng quy luật khách quan ấy thông qua thể chế, chính sách để phát huy hiệu quả kinh tế, khắc phục khuyết tật tự phát và thực hiện tiến bộ, công bằng xã hội."
    },
    {
      id: "TH2-229",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO5",
      question: "Trong xây dựng văn hóa Việt Nam hiện nay, một phía chủ trương giữ nguyên xi mọi tập tục cũ và đóng cửa với bên ngoài; phía khác lại đòi sao chép nguyên mẫu văn hóa phương Tây. Bạn phản biện cả hai khuynh hướng này dựa trên quy luật phủ định của phủ định như thế nào?",
      options: [
        "Phải phủ định sạch trơn truyền thống cũ mới hội nhập nhanh với chuẩn quốc tế",
        "Chỉ cần bảo tồn tuyệt đối truyền thống cũ vì tiếp thu bên ngoài sẽ mất bản sắc",
        "Cả hai đều siêu hình; cần kế thừa chọn lọc truyền thống kết hợp tiếp biến tinh hoa nhân loại",
        "Hai khuynh hướng đó không liên quan phép biện chứng vì văn hóa do thị hiếu cá nhân"
      ],
      answer: 2,
      explain: "Cả bảo thủ khép kín (kế thừa siêu hình, giữ nguyên xi cái cũ) lẫn sùng bái sao chép ngoại lai (phủ định sạch trơn truyền thống) đều trái với phủ định biện chứng. Đường lối văn hóa đúng đắn là kế thừa chọn lọc, phát huy bản sắc dân tộc gắn với tiếp thu tinh hoa nhân loại."
    },
    {
      id: "TH2-230",
      chapter: 2,
      topic: "2.2. Phép biện chứng duy vật",
      level: "CLO5",
      question: "Trước quan điểm phiến diện cho rằng phát triển kinh tế chỉ cần dồn lực tăng tốc độ GDP (lượng) bằng mọi giá, còn chất lượng tăng trưởng, môi trường và công bằng xã hội có thể bỏ qua. Bạn phản biện ra sao theo quy luật lượng - chất?",
      options: [
        "Đồng ý rằng tăng trưởng GDP sẽ tự động giải quyết vấn đề môi trường và bất bình đẳng",
        "Phản bác vì tăng lượng bất chấp chất sẽ gây mất cân đối, cản trở phát triển bền vững",
        "Nhấn mạnh chỉ cần giữ nguyên quy mô GDP hiện tại nhằm bảo vệ môi trường sinh thái",
        "Cho rằng chất lượng tăng trưởng và công bằng xã hội chỉ là yếu tố tinh thần"
      ],
      answer: 1,
      explain: "Quy luật lượng - chất đòi hỏi sự thống nhất biện chứng giữa lượng và chất. Nếu chỉ chạy theo tăng trưởng lượng (quy mô GDP) mà bỏ qua chất lượng tăng trưởng, môi trường và công bằng xã hội, nền kinh tế sẽ tích tụ mất cân đối, cản trở bước phát triển bền vững lên chất mới."
    },
    {
      id: "TH2-231",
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
      id: "TH2-232",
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
      id: "TH2-233",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Hình thức thực tiễn nào giữ vai trò cơ bản nhất và quyết định các hình thức thực tiễn khác?",
      options: [
        "Hoạt động thực nghiệm khoa học",
        "Hoạt động chính trị - xã hội",
        "Hoạt động sản xuất vật chất",
        "Hoạt động sáng tác nghệ thuật"
      ],
      answer: 2,
      explain: "Hoạt động sản xuất vật chất là hình thức thực tiễn sớm nhất, cơ bản nhất và quan trọng nhất vì nó tạo ra của cải vật chất duy trì sự tồn tại của con người và làm cơ sở cho mọi hoạt động khác."
    },
    {
      id: "TH2-234",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Theo V.I. Lênin, con đường biện chứng của sự nhận thức chân lý diễn ra theo trình tự nào?",
      options: [
        "Từ tư duy trừu tượng đến trực quan sinh động, rồi dừng lại ở tư duy",
        "Từ niềm tin tôn giáo đến tưởng tượng cá nhân",
        "Chỉ dừng lại ở cảm giác trực tiếp không cần khái quát",
        "Từ trực quan sinh động đến tư duy trừu tượng, và từ tư duy trừu tượng đến thực tiễn"
      ],
      answer: 3,
      explain: "V.I. Lênin khái quát con đường biện chứng của nhận thức: \"Từ trực quan sinh động đến tư duy trừu tượng, và từ tư duy trừu tượng đến thực tiễn - đó là con đường biện chứng của sự nhận thức chân lý, của sự nhận thức thực tại khách quan\"."
    },
    {
      id: "TH2-235",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Giai đoạn nhận thức cảm tính (trực quan sinh động) bao gồm ba hình thức kế tiếp nhau nào?",
      options: [
        "Cảm giác, tri giác, biểu tượng",
        "Tư duy, tưởng tượng, trực giác",
        "Khái niệm, phán đoán, suy lý",
        "Quan sát, giả thuyết, chứng minh"
      ],
      answer: 0,
      explain: "Nhận thức cảm tính gồm ba hình thức: cảm giác (phản ánh thuộc tính riêng lẻ), tri giác (tổng hợp nhiều cảm giác tạo hình ảnh trọn vẹn) và biểu tượng (hình ảnh tái hiện trong óc khi sự vật không còn tác động trực tiếp)."
    },
    {
      id: "TH2-236",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Giai đoạn nhận thức lý tính (tư duy trừu tượng) bao gồm ba hình thức cơ bản nào?",
      options: [
        "Cảm giác, tri giác, biểu tượng",
        "Khái niệm, phán đoán, suy lý",
        "Phân tích, tổng hợp, tưởng tượng",
        "Ghi nhớ, liên tưởng, cảm xúc"
      ],
      answer: 1,
      explain: "Nhận thức lý tính phản ánh gián tiếp, trừu tượng và khái quát bản chất, quy luật của sự vật thông qua ba hình thức: khái niệm, phán đoán và suy lý (suy luận)."
    },
    {
      id: "TH2-237",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Theo lý luận nhận thức duy vật biện chứng, \"chân lý\" là gì?",
      options: [
        "Niềm tin chủ quan mang lại cảm giác yên tâm cho cá nhân",
        "Ý kiến được đa số người cùng đồng thuận bất kể đúng sai thực tế",
        "Mọi nhận định của các học giả nổi tiếng trong sách vở",
        "Tri thức phù hợp với hiện thực khách quan mà con người phản ánh và được thực tiễn kiểm nghiệm"
      ],
      answer: 3,
      explain: "Chân lý là tri thức phù hợp với hiện thực khách quan và được thực tiễn kiểm nghiệm; chân lý có tính khách quan, tính tương đối - tuyệt đối và tính cụ thể."
    },
    {
      id: "TH2-238",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Các nhà triết học theo chủ nghĩa duy tâm chủ quan (như G. Béc-cơ-li, E. Ma-khơ) quan niệm nhận thức là gì?",
      options: [
        "Là sự tự nhận thức của 'ý niệm tuyệt đối' tồn tại bên ngoài",
        "Là quá trình hồi tưởng của linh hồn về thế giới các ý niệm",
        "Là sự phản ánh trạng thái chủ quan, phức hợp các cảm giác cá nhân",
        "Là sự phản ánh nguyên xi, thụ động thế giới vật chất vào não bộ"
      ],
      answer: 2,
      explain: "Theo Giáo trình Triết học Mác - Lênin (2021), chủ nghĩa duy tâm chủ quan phủ nhận sự tồn tại khách quan của sự vật, coi nhận thức chỉ là sự phản ánh trạng thái chủ quan, phức hợp các cảm giác của con người."
    },
    {
      id: "TH2-239",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Theo quan điểm của chủ nghĩa duy tâm khách quan (như Pla-tôn, Hê-ghen), bản chất của quá trình nhận thức được hiểu như thế nào?",
      options: [
        "Là sự hồi tưởng về ý niệm hoặc tự ý thức của tinh thần tuyệt đối",
        "Là sự tổng hợp ngẫu nhiên các cảm giác cá nhân tách rời thực tại",
        "Là kết quả hoạt động sản xuất vật chất cải tạo giới tự nhiên",
        "Là sự sao chép cơ học các thuộc tính vật lý của sự vật"
      ],
      answer: 0,
      explain: "Chủ nghĩa duy tâm khách quan không phủ nhận khả năng nhận thức nhưng giải thích sai lệch rằng nhận thức là sự hồi tưởng của linh hồn về thế giới ý niệm (Pla-tôn) hoặc là quá trình tự nhận thức của 'ý niệm tuyệt đối' (Hê-ghen)."
    },
    {
      id: "TH2-240",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Đại biểu của thuyết hoài nghi (hoài nghi luận) trong lịch sử triết học nêu lên quan điểm nào về khả năng nhận thức của con người?",
      options: [
        "Khẳng định con người nhận thức được bản chất thế giới thông qua thực nghiệm",
        "Cho rằng tri thức của con người chỉ bắt nguồn từ kinh nghiệm giác quan đáng tin cậy",
        "Nghi ngờ khả năng đạt tới chân lý khách quan chắc chắn của con người",
        "Thừa nhận 'ý niệm tuyệt đối' là nguồn gốc duy nhất của mọi tri thức chân thực"
      ],
      answer: 2,
      explain: "Thuyết hoài nghi (như Đ. Hium) nâng sự hoài nghi lên thành nguyên tắc, nghi ngờ khả năng nhận thức của con người và cho rằng con người không thể đạt đến chân lý khách quan xác thực."
    },
    {
      id: "TH2-241",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Trong thuyết không thể biết (bất khả tri luận), nhà triết học I. Cantơ đã đưa ra khái niệm nào để chỉ bản chất của sự vật mà con người không thể nhận thức được?",
      options: [
        "Ý niệm tuyệt đối tối cao",
        "Vật tự nó (Ding an sich)",
        "Động lực tinh thần bẩm sinh",
        "Phức hợp cảm giác thuần túy"
      ],
      answer: 1,
      explain: "I. Cantơ chia thế giới thành 'hiện tượng' và 'vật tự nó'. Theo ông, con người chỉ nhận thức được hiện tượng bên ngoài chứ không thể nhận thức được bản chất của 'vật tự nó'."
    },
    {
      id: "TH2-242",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Hạn chế lớn nhất trong quan niệm về nhận thức của chủ nghĩa duy vật trước Mác là gì?",
      options: [
        "Phủ nhận sự tồn tại khách quan của thế giới vật chất bên ngoài",
        "Tuyệt đối hóa vai trò của suy luận logic tách rời kinh nghiệm",
        "Cho rằng cảm giác không có mối liên hệ nào với sự vật hiện tượng",
        "Coi nhận thức chỉ là phản ánh trực quan, thụ động, thiếu vai trò thực tiễn"
      ],
      answer: 3,
      explain: "Chủ nghĩa duy vật trước Mác thừa nhận thế giới vật chất khách quan và khả năng nhận thức của con người, nhưng hiểu sự phản ánh mang tính trực quan, giản đơn, thụ động như soi gương, chưa thấy vai trò của thực tiễn."
    },
    {
      id: "TH2-243",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Nguyên tắc nền tảng đầu tiên của lý luận nhận thức duy vật biện chứng khẳng định điều gì?",
      options: [
        "Chân lý chỉ là sự thỏa ước chủ quan giữa các nhà khoa học trong từng thời kỳ",
        "Ý thức con người sáng tạo ra trật tự và quy luật của thế giới tự nhiên",
        "Mọi tri thức đều là bẩm sinh có sẵn trong lý trí trước khi tiếp xúc sự vật",
        "Thế giới vật chất tồn tại khách quan, độc lập với ý thức của con người"
      ],
      answer: 3,
      explain: "Nguyên tắc thứ nhất của lý luận nhận thức duy vật biện chứng là thừa nhận thế giới vật chất tồn tại khách quan bên ngoài và độc lập với ý thức của con người."
    },
    {
      id: "TH2-244",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Theo bốn nguyên tắc của lý luận nhận thức duy vật biện chứng, cảm giác, tri giác và ý thức nói chung có bản chất là gì?",
      options: [
        "Là các yếu tố tinh thần thuần túy không phụ thuộc vào đối tượng vật chất",
        "Là hình ảnh chủ quan của thế giới khách quan trong bộ óc con người",
        "Là bản sao cơ học giống hệt từng chi tiết vật lý của thế giới tự nhiên",
        "Là sản phẩm của sự hồi tưởng về thế giới ý niệm siêu nhiên"
      ],
      answer: 1,
      explain: "Nguyên tắc thứ hai của lý luận nhận thức duy vật biện chứng khẳng định cảm giác, tri giác, ý thức nói chung là hình ảnh chủ quan của thế giới khách quan."
    },
    {
      id: "TH2-245",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Theo nguyên tắc nền tảng của lý luận nhận thức duy vật biện chứng, tiêu chuẩn để kiểm tra tính đúng đắn của hình ảnh tinh thần về sự vật là gì?",
      options: [
        "Sự đồng thuận của đa số các học giả đương thời",
        "Tính mạch lạc nội tại của hệ thống suy luận logic",
        "Thực tiễn lịch sử - xã hội của con người",
        "Cường độ của trực giác cá nhân khi quan sát sự vật"
      ],
      answer: 2,
      explain: "Nguyên tắc thứ ba của lý luận nhận thức duy vật biện chứng khẳng định lấy thực tiễn làm tiêu chuẩn để kiểm tra hình ảnh đúng, hình ảnh sai của cảm giác, ý thức nói chung."
    },
    {
      id: "TH2-246",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Chủ nghĩa duy vật biện chứng quan niệm như thế nào về 'chủ thể nhận thức'?",
      options: [
        "Là con người hiện thực đang hoạt động thực tiễn trong điều kiện lịch sử - xã hội",
        "Là lực lượng siêu nhiên điều khiển hoạt động tư duy nhân loại",
        "Là toàn bộ các vật thể tự nhiên tương tác cơ học với nhau",
        "Là cá nhân tách rời xã hội, chỉ dùng tư duy chiêm nghiệm"
      ],
      answer: 0,
      explain: "Chủ thể nhận thức không phải là con người trừu tượng cô lập, mà là con người hiện thực, con người xã hội đang hoạt động thực tiễn cải tạo thế giới trong những điều kiện lịch sử - xã hội cụ thể."
    },
    {
      id: "TH2-247",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Khái niệm 'khách thể nhận thức' trong triết học Mác - Lênin dùng để chỉ đối tượng nào?",
      options: [
        "Các thiết bị kỹ thuật và công cụ thí nghiệm do con người chế tạo",
        "Toàn bộ vũ trụ vật chất vô tận kể cả miền chưa liên hệ con người",
        "Những ý tưởng trừu tượng chỉ tồn tại bên trong ý thức cá nhân",
        "Bộ phận hiện thực khách quan nằm trong phạm vi hoạt động của chủ thể"
      ],
      answer: 3,
      explain: "Khách thể nhận thức không đồng nhất với toàn bộ hiện thực khách quan, mà là một bộ phận của hiện thực khách quan được chủ thể hướng hoạt động nhận thức và thực tiễn vào để phản ánh, cải tạo."
    },
    {
      id: "TH2-248",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Ba đặc trưng cơ bản của phạm trù thực tiễn theo Giáo trình Triết học Mác - Lênin (2021) là gì?",
      options: [
        "Tính trừu tượng tư duy, tính cá nhân biệt lập và tính ngẫu nhiên tự phát",
        "Tính tinh thần thuần túy, tính bất biến vĩnh viễn và tính thụ động thích nghi",
        "Hoạt động vật chất - cảm tính, tính lịch sử - xã hội và mục đích cải tạo",
        "Hoạt động tâm lý nội tâm, tính bản năng sinh học và tính phi lịch sử cụ thể"
      ],
      answer: 2,
      explain: "Thực tiễn có 3 đặc trưng cơ bản: là hoạt động vật chất - cảm tính của con người; mang tính lịch sử - xã hội; và là hoạt động có tính mục đích tự giác nhằm cải tạo tự nhiên và xã hội phục vụ con người."
    },
    {
      id: "TH2-249",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Trong ba hình thức cơ bản của thực tiễn, hoạt động chính trị - xã hội là gì?",
      options: [
        "Hoạt động diễn ra trong phòng thí nghiệm với các điều kiện nhân tạo",
        "Hoạt động nhằm biến đổi các quan hệ xã hội và thiết chế chính trị",
        "Quá trình tác động vào tự nhiên để tạo ra của cải tiêu dùng",
        "Quá trình nghiên cứu lý thuyết thuần túy trên sách vở"
      ],
      answer: 1,
      explain: "Hoạt động chính trị - xã hội là hình thức thực tiễn của các cộng đồng người, các tổ chức nhằm cải biến các quan hệ chính trị - xã hội, chế độ xã hội để thúc đẩy xã hội phát triển."
    },
    {
      id: "TH2-250",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Đặc điểm nổi bật của hình thức thực nghiệm khoa học trong hoạt động thực tiễn là gì?",
      options: [
        "Chủ động tạo ra điều kiện nhân tạo để kiểm chứng giả thuyết, quy luật",
        "Là hoạt động bản năng giúp con người thích nghi một cách thụ động với môi trường",
        "Không có sự tham gia của công cụ kỹ thuật hay đối tượng vật chất cụ thể nào cả",
        "Hoàn toàn diễn ra trong trí tưởng tượng của nhà nghiên cứu mà không cần vật chất"
      ],
      answer: 0,
      explain: "Thực nghiệm khoa học là hình thức đặc biệt của thực tiễn, trong đó con người chủ động tạo ra những điều kiện không có sẵn trong tự nhiên (hoặc gần giống tự nhiên, xã hội) để tiến hành thí nghiệm, kiểm chứng tri thức."
    },
    {
      id: "TH2-251",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Nội dung nào thể hiện đúng vai trò 'thực tiễn là động lực của nhận thức'?",
      options: [
        "Quy định mọi tri thức khoa học phải trở thành chân lý bất biến",
        "Đề ra nhu cầu mới và tạo công cụ mở rộng khả năng nhận thức",
        "Thay thế hoàn toàn vai trò của tư duy trừu tượng trong nghiên cứu",
        "Chỉ xuất hiện sau khi đã hoàn thành mọi quá trình suy luận"
      ],
      answer: 1,
      explain: "Thực tiễn là động lực của nhận thức vì nó luôn đặt ra những nhu cầu, nhiệm vụ và phương hướng mới thúc đẩy nhận thức phát triển, đồng thời tạo ra các phương tiện, công cụ nối dài giác quan và trí tuệ con người."
    },
    {
      id: "TH2-252",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Hình thức 'cảm giác' trong giai đoạn nhận thức cảm tính phản ánh sự vật ở mức độ nào?",
      options: [
        "Phản ánh từng thuộc tính riêng lẻ bên ngoài khi tác động vào giác quan",
        "Tái hiện lại toàn bộ hình dáng sự vật khi sự vật không còn ở trước mặt",
        "Phản ánh bản chất bên trong và quy luật vận động tất yếu của sự vật",
        "Liên kết các khái niệm trừu tượng để đưa ra một khẳng định mang tính phổ quát"
      ],
      answer: 0,
      explain: "Cảm giác là hình thức đầu tiên, đơn giản nhất của nhận thức cảm tính, nảy sinh do sự tác động trực tiếp của khách thể lên giác quan, đem lại tri thức về từng thuộc tính riêng lẻ bề ngoài của sự vật."
    },
    {
      id: "TH2-253",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Khi đề cập đến 'tri giác', lý luận nhận thức duy vật biện chứng xác định đây là hình thức nào?",
      options: [
        "Là ký ức mơ hồ về hiện tượng tự nhiên xảy ra trong quá khứ",
        "Là hình thức tư duy gián tiếp tách rời hoàn toàn thế giới vật chất",
        "Là khái niệm tổng quát phản ánh những mối liên hệ bản chất sâu xa",
        "Là sự tổng hợp nhiều cảm giác tạo hình ảnh toàn vẹn bề ngoài sự vật"
      ],
      answer: 3,
      explain: "Tri giác là kết quả của sự tác động trực tiếp của sự vật lên nhiều giác quan, tổng hợp nhiều cảm giác để đem lại hình ảnh hoàn chỉnh, toàn vẹn hơn về hình thức bề ngoài của sự vật."
    },
    {
      id: "TH2-254",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Trong giai đoạn nhận thức cảm tính, 'biểu tượng' được định nghĩa như thế nào?",
      options: [
        "Là sự suy luận logic rút ra kết luận mới từ hai tiền đề đã biết trước",
        "Là kết quả tiếp xúc trực tiếp tức thời giữa một giác quan và thuộc tính đơn lẻ",
        "Là hình ảnh sự vật tái hiện qua trí nhớ khi không còn tác động trực tiếp",
        "Là một định nghĩa khoa học trình bày bản chất phổ biến của một lớp sự vật"
      ],
      answer: 2,
      explain: "Biểu tượng là hình thức cao nhất và phức tạp nhất của nhận thức cảm tính, là hình ảnh sự vật được giữ lại trong trí nhớ và tái hiện trong óc khi sự vật không còn trực tiếp tác động vào giác quan."
    },
    {
      id: "TH2-255",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Hình thức 'khái niệm' trong giai đoạn nhận thức lý tính có đặc điểm nào sau đây?",
      options: [
        "Phản ánh khái quát, gián tiếp những thuộc tính chung, bản chất của sự vật",
        "Ghi nhận hình ảnh bề ngoài của một cá thể sự vật đơn nhất đang hiện diện",
        "Phản ánh từng thuộc tính riêng lẻ trực tiếp kích thích lên mắt hoặc tai",
        "Thể hiện cảm xúc chủ quan nhất thời của cá nhân trước một biến cố xã hội"
      ],
      answer: 0,
      explain: "Khái niệm là hình thức cơ bản của tư duy trừu tượng, phản ánh một cách khái quát, gián tiếp một hoặc một số thuộc tính chung, có tính bản chất nào đó của một nhóm sự vật, hiện tượng."
    },
    {
      id: "TH2-256",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Trong nhận thức lý tính, 'phán đoán' thực hiện chức năng cơ bản nào?",
      options: [
        "Lưu giữ hình ảnh trực quan của sự vật sau khi rời tầm mắt",
        "Thu nhận thông tin đơn lẻ từ giác quan khi tiếp xúc trực tiếp",
        "Kiểm nghiệm ngay tính hiệu quả của công cụ trong sản xuất",
        "Liên kết khái niệm để khẳng định hay phủ định thuộc tính của sự vật"
      ],
      answer: 3,
      explain: "Phán đoán là hình thức liên hệ các khái niệm lại với nhau nhằm khẳng định hay phủ định một thuộc tính hay một mối liên hệ nào đó của sự vật, hiện tượng."
    },
    {
      id: "TH2-257",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Theo giai đoạn tư duy trừu tượng, 'suy lý' (suy luận) được hiểu là gì?",
      options: [
        "Hình thức tiếp nhận trực tiếp các kích thích vật lý thông qua hệ thống giác quan",
        "Hình thức tư duy liên kết các phán đoán đã biết để rút ra tri thức mới",
        "Quá trình ghi nhớ máy móc hình dáng bên ngoài của các đối tượng quen thuộc",
        "Hoạt động cải tạo vật chất trực tiếp làm thay đổi cấu trúc tự nhiên của sự vật"
      ],
      answer: 1,
      explain: "Suy lý (suy luận) là hình thức cao nhất của nhận thức lý tính, được hình thành trên cơ sở liên kết các phán đoán với nhau theo quy tắc logic để rút ra phán đoán mới, tri thức mới một cách gián tiếp."
    },
    {
      id: "TH2-258",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO1",
      question: "Ba tính chất cơ bản của chân lý theo quan điểm của chủ nghĩa duy vật biện chứng là gì?",
      options: [
        "Tính chủ quan, tính bất biến vĩnh viễn và tính trừu tượng thuần túy",
        "Tính phổ biến, tính ước lệ quy ước và tính tương đối hoàn toàn",
        "Tính khách quan, tính tương đối - tuyệt đối và tính cụ thể",
        "Tính cá biệt, tính ngẫu nhiên tự phát và tính tiên nghiệm bẩm sinh"
      ],
      answer: 2,
      explain: "Theo triết học Mác - Lênin, mọi chân lý đều có ba tính chất cơ bản: tính khách quan, tính tương đối và tính tuyệt đối, và tính cụ thể."
    },
    {
      id: "TH2-259",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Chủ nghĩa duy vật biện chứng giải thích nguồn gốc và bản chất của nhận thức khác với chủ nghĩa duy vật siêu hình trước Mác ở điểm cốt lõi nào?",
      options: [
        "Coi nhận thức là sự phản ánh thụ động như tấm gương soi",
        "Coi nhận thức là sự hồi tưởng lại tri thức có sẵn của linh hồn",
        "Phủ nhận hoàn toàn vai trò của các giác quan trong nhận thức",
        "Coi nhận thức là quá trình phản ánh tích cực, tự giác và sáng tạo thế giới khách quan vào bộ óc người trên cơ sở thực tiễn"
      ],
      answer: 3,
      explain: "Khác với chủ nghĩa duy vật cũ xem nhận thức như sự soi gương thụ động, chủ nghĩa duy vật biện chứng chỉ rõ nhận thức là quá trình biện chứng năng động, sáng tạo, gắn chặt với hoạt động thực tiễn cải tạo thế giới."
    },
    {
      id: "TH2-260",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Vai trò của thực tiễn đối với nhận thức thể hiện ở những phương diện cơ bản nào?",
      options: [
        "Thực tiễn là sản phẩm phụ của tư duy trừu tượng thuần túy",
        "Thực tiễn là cơ sở, động lực, mục đích của nhận thức và là tiêu chuẩn để kiểm tra chân lý",
        "Thực tiễn chỉ cần thiết cho khoa học kỹ thuật, không liên quan đến khoa học xã hội",
        "Thực tiễn chỉ là công cụ phụ trợ sau khi lý thuyết đã hoàn tất"
      ],
      answer: 1,
      explain: "Thực tiễn đóng bốn vai trò quyết định đối với nhận thức: (1) cơ sở của nhận thức; (2) động lực của nhận thức; (3) mục đích của nhận thức; (4) tiêu chuẩn duy nhất kiểm tra chân lý."
    },
    {
      id: "TH2-261",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Trong mối quan hệ biện chứng giữa nhận thức cảm tính và nhận thức lý tính, vì sao không được tuyệt đối hóa một giai đoạn nào?",
      options: [
        "Vì cả hai giai đoạn đều không phản ánh được hiện thực khách quan",
        "Vì nhận thức lý tính có thể tự sinh ra tri thức đúng mà không cần kinh nghiệm cảm giác",
        "Vì nhận thức cảm tính cung cấp chất liệu trực tiếp sinh động, còn nhận thức lý tính giúp nắm bắt bản chất quy luật; tách rời sẽ rơi vào chủ nghĩa duy cảm hoặc chủ nghĩa duy lý",
        "Vì nhận thức cảm tính luôn sai lầm hoàn toàn"
      ],
      answer: 2,
      explain: "Nhận thức cảm tính là cơ sở cung cấp tài liệu trực quan nhưng chưa vạch ra bản chất; nhận thức lý tính khái quát bản chất nhưng nếu xa rời cảm tính và thực tiễn sẽ rơi vào duy lý trừu tượng, giáo điều."
    },
    {
      id: "TH2-262",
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
      id: "TH2-263",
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
      id: "TH2-264",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Điểm khác biệt căn bản giữa chủ nghĩa duy tâm chủ quan và chủ nghĩa duy tâm khách quan trong việc giải thích nguồn gốc nhận thức nằm ở đâu?",
      options: [
        "Một bên coi từ cảm giác cá nhân, bên kia coi từ tinh thần khách quan",
        "Một bên thừa nhận thực tiễn, bên kia phủ nhận thực tiễn xã hội",
        "Một bên khẳng định nhận thức vô hạn, bên kia theo thuyết bất khả tri",
        "Một bên coi trọng suy luận logic, bên kia phủ nhận tư duy trừu tượng"
      ],
      answer: 0,
      explain: "Cả hai đều có chung bản chất duy tâm (coi tinh thần có trước vật chất), nhưng duy tâm chủ quan quy nguồn gốc tri thức về cảm giác, ý thức cá nhân; còn duy tâm khách quan quy về 'ý niệm' hay tinh thần tồn tại độc lập bên ngoài con người."
    },
    {
      id: "TH2-265",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Vì sao triết học Mác - Lênin cho rằng thuyết không thể biết (như học thuyết về 'vật tự nó' của Cantơ) cuối cùng rơi vào bế tắc và thỏa hiệp với chủ nghĩa duy tâm?",
      options: [
        "Vì thuyết này quá đề cao vai trò của thực nghiệm khoa học trong nhận thức",
        "Vì thuyết này đồng nhất hoàn toàn giữa tư duy logic và cảm giác trực tiếp",
        "Vì cắt đứt hiện tượng khỏi bản chất và phủ nhận thực tiễn biến 'vật tự nó' thành 'vật cho ta'",
        "Vì đã thừa nhận thế giới vật chất vận động theo những quy luật khách quan phổ biến trong tự nhiên"
      ],
      answer: 2,
      explain: "Khi dựng lên bức tường ngăn cách giữa 'hiện tượng' và 'vật tự nó', thuyết bất khả tri phủ nhận khả năng nhận thức bản chất sự vật qua thực tiễn, từ đó để lại mảnh đất cho niềm tin tôn giáo và chủ nghĩa duy tâm."
    },
    {
      id: "TH2-266",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Khẳng định 'tri thức là hình ảnh chủ quan của thế giới khách quan' cần được hiểu đúng về mặt bản chất như thế nào?",
      options: [
        "Cả nội dung lẫn hình thức của tri thức đều do ý chí chủ quan của chủ thể tự đặt ra",
        "Nội dung do thế giới khách quan quy định, còn hình thức phụ thuộc vào chủ thể",
        "Thế giới khách quan chỉ là bản sao mờ nhạt của hình ảnh tinh thần trong não bộ",
        "Tri thức phản ánh sự vật một cách cơ học nên mọi người luôn có nhận thức y hệt nhau"
      ],
      answer: 1,
      explain: "Tri thức mang nội dung khách quan (bắt nguồn từ thế giới vật chất) nhưng được phản ánh qua lăng kính chủ quan của con người (phụ thuộc năng lực, kinh nghiệm, công cụ, điều kiện lịch sử của chủ thể)."
    },
    {
      id: "TH2-267",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Vì sao không thể đồng nhất hoàn toàn khái niệm 'khách thể nhận thức' với 'hiện thực khách quan'?",
      options: [
        "Vì khách thể nhận thức hoàn toàn do trí tưởng tượng con người tạo ra",
        "Vì khách thể chỉ là phần hiện thực được đưa vào phạm vi hoạt động của chủ thể",
        "Vì hiện thực khách quan luôn vận động biến đổi còn khách thể nhận thức luôn bất biến",
        "Vì hiện thực khách quan chỉ tồn tại trong tự nhiên còn khách thể chỉ có ở xã hội"
      ],
      answer: 1,
      explain: "Hiện thực khách quan là vô cùng, vô tận; còn khách thể nhận thức là một bộ phận của hiện thực khách quan mà con người ở một trình độ lịch sử nhất định hướng hoạt động thực tiễn và nhận thức tới."
    },
    {
      id: "TH2-268",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Trong mối quan hệ giữa ba hình thức cơ bản của thực tiễn, vì sao thực nghiệm khoa học ngày càng có vai trò to lớn nhưng vẫn không thay thế được vị trí quyết định nhất của sản xuất vật chất?",
      options: [
        "Vì thực nghiệm khoa học không cần sử dụng các công cụ hay vật chất tự nhiên",
        "Vì thực nghiệm khoa học chỉ giải quyết các vấn đề tâm lý cá nhân không liên quan xã hội",
        "Vì sản xuất vật chất duy trì xã hội và tạo nhu cầu, điều kiện cho thực nghiệm",
        "Vì hoạt động sản xuất vật chất luôn diễn ra tự phát mà không cần đến tri thức khoa học"
      ],
      answer: 2,
      explain: "Hoạt động sản xuất vật chất là điều kiện tồn tại của xã hội loài người, đồng thời đặt ra nhu cầu và cung cấp thiết bị, kinh phí, cơ sở vật chất cho cả hoạt động chính trị - xã hội lẫn thực nghiệm khoa học."
    },
    {
      id: "TH2-269",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Luận điểm của Ph. Ăngghen: 'Khi xã hội có nhu cầu về kỹ thuật thì nó thúc đẩy khoa học tiến lên hơn mười trường đại học' làm sáng tỏ phương diện nào trong vai trò của thực tiễn đối với nhận thức?",
      options: [
        "Thực tiễn chỉ tạo ra kinh nghiệm rời rạc chứ không thành lý thuyết",
        "Thực tiễn làm cho tri thức khoa học trở nên phụ thuộc vào cảm tính",
        "Thực tiễn thay thế hoàn toàn chức năng nghiên cứu lý luận của đại học",
        "Thực tiễn là động lực trực tiếp thúc đẩy nhận thức khoa học phát triển"
      ],
      answer: 3,
      explain: "Nhu cầu sản xuất và kỹ thuật của thực tiễn xã hội là động lực mạnh mẽ nhất đặt ra bài toán cho khoa học giải quyết, từ đó thúc đẩy lý thuyết khoa học bứt phá."
    },
    {
      id: "TH2-270",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Vì sao triết học Mác - Lênin khẳng định thực tiễn với tư cách tiêu chuẩn kiểm tra chân lý vừa có tính tuyệt đối, vừa có tính tương đối?",
      options: [
        "Tuyệt đối vì là tiêu chuẩn khách quan duy nhất; tương đối vì có giới hạn lịch sử",
        "Tuyệt đối vì thực tiễn không bao giờ sai; tương đối vì lý luận luôn có giá trị cao hơn thực tiễn",
        "Tuyệt đối vì mọi người đều có cùng trải nghiệm; tương đối vì thực tiễn hoàn toàn mang tính chủ quan",
        "Tuyệt đối vì chỉ cần kiểm tra một lần là đủ; tương đối vì không thể lặp lại các thí nghiệm thực tế"
      ],
      answer: 0,
      explain: "Thực tiễn có tính tuyệt đối vì nó là tiêu chuẩn khách quan duy nhất phân biệt chân lý với sai lầm; nhưng có tính tương đối vì thực tiễn ở mỗi giai đoạn lịch sử bị giới hạn về điều kiện, công cụ nên cần được tiếp tục bổ sung, kiểm nghiệm."
    },
    {
      id: "TH2-271",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Sự khác biệt cơ bản về tính chất phản ánh giữa giai đoạn nhận thức cảm tính và giai đoạn nhận thức lý tính là gì?",
      options: [
        "Cảm tính phản ánh bản chất; lý tính chỉ phản ánh thuộc tính bề ngoài",
        "Cảm tính phản ánh trực tiếp bề ngoài; lý tính phản ánh gián tiếp, khái quát",
        "Cảm tính luôn chính xác tuyệt đối; lý tính dễ dẫn tới sai lầm chủ quan",
        "Cảm tính mang tính gián tiếp; lý tính mang tính trực tiếp sinh động"
      ],
      answer: 1,
      explain: "Nhận thức cảm tính phản ánh trực tiếp cái bên ngoài, cụ thể, riêng lẻ của sự vật thông qua giác quan; còn nhận thức lý tính phản ánh gián tiếp, trừu tượng, khái quát để đi sâu vào bản chất, quy luật bên trong."
    },
    {
      id: "TH2-272",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Trong tiến trình nhận thức, 'biểu tượng' giữ vai trò chuyển tiếp đặc biệt nào từ nhận thức cảm tính lên nhận thức lý tính?",
      options: [
        "Giúp kiểm nghiệm trực tiếp giả thuyết bằng hoạt động sản xuất",
        "Là hình thức tư duy logic cao nhất đã tách rời hình ảnh trực quan",
        "Bắt đầu có tính khái quát khi tái hiện hình ảnh sự vật vắng mặt",
        "Chỉ ghi lại một thuộc tính riêng lẻ như màu sắc khi tiếp xúc"
      ],
      answer: 2,
      explain: "Dù vẫn thuộc nhận thức cảm tính, biểu tượng tái hiện hình ảnh sự vật qua trí nhớ khi không còn tác động trực tiếp và chọn lọc những nét đặc trưng nhất, tạo bước quá độ quan trọng sang khái niệm của nhận thức lý tính."
    },
    {
      id: "TH2-273",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Trong lịch sử triết học, việc tách rời biện chứng giữa nhận thức cảm tính và nhận thức lý tính đã dẫn đến hai khuynh hướng sai lầm đối lập nào?",
      options: [
        "Chủ nghĩa duy vật lịch sử và chủ nghĩa duy vật tự phát",
        "Chủ nghĩa thực chứng logic và chủ nghĩa hiện sinh cá nhân",
        "Thuyết khả tri và thuyết quyết định luận cơ học",
        "Chủ nghĩa duy cảm và chủ nghĩa duy lý"
      ],
      answer: 3,
      explain: "Nếu thổi phồng nhận thức cảm tính, coi nhẹ tư duy trừu tượng sẽ rơi vào chủ nghĩa duy cảm; ngược lại, tuyệt đối hóa nhận thức lý tính, xem thường kinh nghiệm cảm giác sẽ rơi vào chủ nghĩa duy lý."
    },
    {
      id: "TH2-274",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Trong con đường biện chứng của sự nhận thức chân lý do V.I. Lênin nêu ra, vì sao tư duy trừu tượng bắt buộc phải quay trở về thực tiễn?",
      options: [
        "Để kiểm chứng tri thức, hiện thực hóa lý luận và mở ra chu trình nhận thức mới",
        "Vì nhận thức lý tính luôn sai lệch nên phải xóa bỏ để quay lại cảm giác ban đầu",
        "Vì tư duy trừu tượng không có khả năng phản ánh bản chất và quy luật của sự vật",
        "Vì con người chỉ cần hành động theo thói quen mà không cần vận dụng lý thuyết"
      ],
      answer: 0,
      explain: "Mục đích của nhận thức là cải tạo hiện thực; vì vậy tri thức lý tính phải quay về thực tiễn để được kiểm nghiệm xem có phải chân lý hay không, đồng thời biến thành sức mạnh vật chất cải tạo thế giới và khởi đầu vòng nhận thức cao hơn."
    },
    {
      id: "TH2-275",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Vì sao tri thức khoa học là sản phẩm tư duy của con người nhưng chân lý lại mang tính khách quan?",
      options: [
        "Vì nội dung của chân lý phù hợp với hiện thực, không lệ thuộc ý muốn chủ quan",
        "Vì chân lý chỉ tồn tại bên ngoài tự nhiên mà không cần con người phát biểu thành lời",
        "Vì mọi phát minh khoa học đều có hiệu lực vĩnh viễn không cần sửa đổi hay bổ sung",
        "Vì các nhà khoa học luôn sử dụng cùng một phương pháp tính toán giống hệt nhau"
      ],
      answer: 0,
      explain: "Tính khách quan của chân lý có nghĩa là nội dung phản ánh của tri thức phù hợp với hiện thực khách quan vốn có của sự vật, không phụ thuộc vào ý chí, sở thích hay lợi ích chủ quan của con người."
    },
    {
      id: "TH2-276",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Sự khác nhau căn bản giữa việc thừa nhận 'tính tương đối của chân lý' trong triết học Mác - Lênin với 'chủ nghĩa tương đối' (relativism) là gì?",
      options: [
        "Chủ nghĩa Mác - Lênin cho rằng chân lý hoàn toàn bất biến; chủ nghĩa tương đối phủ nhận mọi tri thức",
        "Tính tương đối chỉ giới hạn lịch sử của phản ánh đúng, không xóa nhòa đúng - sai",
        "Chủ nghĩa Mác - Lênin phủ nhận chân lý tuyệt đối; chủ nghĩa tương đối khẳng định chân lý tuyệt đối",
        "Tính tương đối chỉ áp dụng cho khoa học xã hội, không áp dụng cho khoa học tự nhiên"
      ],
      answer: 1,
      explain: "Thừa nhận tính tương đối của chân lý là thừa nhận tri thức đạt được mới phản ánh đúng hiện thực trong giới hạn lịch sử nhất định nhưng vẫn chứa đựng hạt nhân khách quan tiến gần tới chân lý tuyệt đối; khác hẳn chủ nghĩa tương đối coi mọi quan điểm đều đúng như nhau."
    },
    {
      id: "TH2-277",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Trong khoa học hiện đại, dù các mô hình toán học và lý thuyết ngày càng trừu tượng bậc cao, vì sao chúng vẫn không thể tách rời thực tiễn?",
      options: [
        "Vì mọi giả thuyết trừu tượng đều bắt nguồn từ tri thức cảm tính sẵn có và không cần kiểm nghiệm",
        "Vì các công thức toán học tự thân đã là hiện thực vật chất tồn tại ngoài ý thức của con người",
        "Vì các nhà khoa học không được phép đặt ra giả thuyết vượt quá giới hạn giác quan thường ngày",
        "Vì chúng vẫn nảy sinh từ thực tiễn và cuối cùng phải qua thực nghiệm chứng thực"
      ],
      answer: 3,
      explain: "Dù tư duy trừu tượng đạt trình độ khái quát rất cao, nó vẫn bắt nguồn từ dữ liệu thực tiễn và tính chân thực của lý thuyết trừu tượng chỉ được xác lập khi đối chiếu, kiểm chứng qua thực nghiệm và thực tiễn đời sống."
    },
    {
      id: "TH2-278",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Nguồn gốc nhận thức luận của 'bệnh giáo điều' và 'bệnh kinh nghiệm chủ nghĩa' khác nhau như thế nào?",
      options: [
        "Cả hai bệnh đều xuất phát từ việc coi trọng quá mức thực nghiệm khoa học hiện đại",
        "Bệnh giáo điều quá coi trọng cảm giác cá nhân; bệnh kinh nghiệm quá sùng bái sách vở",
        "Giáo điều tuyệt đối hóa lý luận sách vở; kinh nghiệm tuyệt đối hóa kinh nghiệm cục bộ",
        "Cả hai đều là biểu hiện tất yếu của giai đoạn nhận thức lý tính phát triển ở trình độ cao"
      ],
      answer: 2,
      explain: "Cả hai đều vi phạm nguyên tắc thống nhất giữa lý luận và thực tiễn: bệnh giáo điều sùng bái lý luận sách vở, áp dụng máy móc bất chấp hoàn cảnh cụ thể; bệnh kinh nghiệm chủ nghĩa tuyệt đối hóa kinh nghiệm thực tế vụn vặt, coi nhẹ lý luận khoa học."
    },
    {
      id: "TH2-279",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO2",
      question: "Nguyên tắc thống nhất giữa lý luận và thực tiễn đặt ra yêu cầu phương pháp luận cốt lõi nào trong nhận thức và hành động?",
      options: [
        "Chỉ cần nắm vững các nguyên lý lý luận chung là tự động giải quyết đúng mọi vấn đề thực tế",
        "Phải luôn ưu tiên kinh nghiệm truyền thống và hạn chế tiếp thu các lý thuyết khoa học mới",
        "Lý luận phải gắn với thực tiễn và thực tiễn phải có lý luận khoa học soi đường",
        "Mọi hoạt động thực tiễn phải dừng lại chờ đợi đến khi lý luận đạt tới chân lý tuyệt đối"
      ],
      answer: 2,
      explain: "Thống nhất giữa lý luận và thực tiễn đòi hỏi học đi đôi với hành, nghiên cứu lý luận phải xuất phát từ thực tiễn và phục vụ thực tiễn, đồng thời hoạt động thực tiễn phải được dẫn dắt bởi lý luận khoa học đúng đắn."
    },
    {
      id: "TH2-280",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO3",
      question: "Trong nghiên cứu khoa học tự nhiên hoặc kỹ thuật, quá trình thu thập số liệu quan sát, xây dựng mô hình lý thuyết rồi tiến hành thử nghiệm thực tế thể hiện quy luật nhận thức nào?",
      options: [
        "Chỉ thu thập số liệu cảm tính mà không cần khái quát mô hình lý thuyết",
        "Đi từ suy đoán chủ quan rồi bỏ qua bước kiểm nghiệm thực tế",
        "Tách rời hoàn toàn lý thuyết và thực nghiệm",
        "Đi từ thực tiễn và trực quan sinh động đến tư duy trừu tượng rồi quay trở lại kiểm nghiệm trong thực tiễn"
      ],
      answer: 3,
      explain: "Quy trình quan sát/đo đạc (trực quan sinh động) → khái quát quy luật, giả thuyết (tư duy trừu tượng) → thí nghiệm, ứng dụng sản xuất (thực tiễn) chính là sự vận dụng trực tiếp con đường biện chứng của nhận thức."
    },
    {
      id: "TH2-281",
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
      id: "TH2-282",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO3",
      question: "Trong học tập và công tác, thói quen chỉ làm theo kinh nghiệm vụn vặt, ngại học lý luận hệ thống hoặc ngược lại chỉ đọc sách mà xa rời thực tế sẽ dẫn tới sai lầm nào?",
      options: [
        "Rơi vào bệnh kinh nghiệm chủ nghĩa (khi xem nhẹ lý luận) hoặc bệnh giáo điều (khi xa rời thực tiễn)",
        "Đạt tới chân lý tuyệt đối nhanh hơn",
        "Phát huy đồng thời cả hai giai đoạn cảm tính và lý tính",
        "Tăng cường sự thống nhất giữa lý luận và thực tiễn"
      ],
      answer: 0,
      explain: "Tuyệt đối hóa kinh nghiệm thực tiễn trực tiếp mà coi thường lý luận dẫn tới bệnh kinh nghiệm; tuyệt đối hóa lý luận sách vở tách rời thực tiễn cụ thể dẫn tới bệnh giáo điều."
    },
    {
      id: "TH2-283",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO3",
      question: "Khi các nhà vật lý học chế tạo máy gia tốc hạt LHC để phát hiện các hạt hạ nguyên tử mà mắt thường không bao giờ nhìn thấy trực tiếp, hoạt động này minh họa rõ nhất đặc điểm nào của nhận thức duy vật biện chứng?",
      options: [
        "Chủ thể nhận thức tích cực, sáng tạo dùng công cụ mở rộng khách thể nhận thức",
        "Nhận thức là sự sao chép thụ động sự vật có sẵn trước giác quan",
        "Các hạt hạ nguyên tử là 'vật tự nó' nằm ngoài khả năng nhận thức",
        "Tư duy trừu tượng có thể tạo ra hạt vật chất không cần thực nghiệm"
      ],
      answer: 0,
      explain: "Khác với phản ánh thụ động, con người với tư cách chủ thể năng động sáng tạo đã chế tạo ra công cụ thực nghiệm tinh vi (như LHC) để mở rộng giới hạn giác quan, biến thế giới vi mô thành khách thể nhận thức."
    },
    {
      id: "TH2-284",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO3",
      question: "Trong nghiên cứu dược phẩm, một phân tử thuốc có kết quả mô phỏng trên máy tính rất hoàn hảo nhưng vẫn bắt buộc phải trải qua thử nghiệm tiền lâm sàng và lâm sàng nhiều giai đoạn mới được cấp phép. Quy định này vận dụng trực tiếp vai trò nào của thực tiễn?",
      options: [
        "Thực tiễn chỉ dùng phổ biến tri thức đã được công nhận trên máy tính",
        "Thực tiễn giúp rút ngắn giai đoạn cảm tính khi điều chế thuốc mới",
        "Thực tiễn chứng minh mô hình tính toán luôn sai lệch với tự nhiên",
        "Thực tiễn là tiêu chuẩn khách quan duy nhất kiểm tra tính đúng đắn của lý thuyết"
      ],
      answer: 3,
      explain: "Mô phỏng trên máy tính mới dừng ở mức dự báo, giả thuyết lý thuyết; chỉ có thử nghiệm thực tế qua các pha lâm sàng (thực nghiệm khoa học) mới kiểm chứng khách quan hiệu quả và độ an toàn thực sự của thuốc."
    },
    {
      id: "TH2-285",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO3",
      question: "Một nhà quản trị nhân sự nhận thấy cùng một cơ chế thưởng theo số lượng đạt kết quả tốt ở bộ phận sản xuất, nhưng lại làm giảm chất lượng sáng tạo ở bộ phận nghiên cứu phát triển (R&D), nên đã thiết kế cơ chế đánh giá riêng cho từng bộ phận. Cách làm này vận dụng nguyên tắc nào của chân lý?",
      options: [
        "Tính tương đối hoàn toàn: phủ nhận mọi nguyên tắc quản trị chung",
        "Tính cụ thể của chân lý: gắn giải pháp với điều kiện, đối tượng cụ thể",
        "Tính trừu tượng: áp dụng một công thức chung cho mọi nhóm lao động",
        "Tính chủ quan: thay đổi quy tắc tùy cảm tính của người quản lý"
      ],
      answer: 1,
      explain: "Chân lý luôn có tính cụ thể; một quy luật hay chính sách đúng ở môi trường, đối tượng này có thể không phù hợp ở môi trường, đối tượng khác nếu tách rời đặc thù cụ thể."
    },
    {
      id: "TH2-286",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO3",
      question: "Trên mạng xã hội, một tin đồn thất thiệt về cách chữa bệnh thu hút hàng trăm nghìn lượt chia sẻ và đồng tình, nhưng giới y khoa vẫn bác bỏ dựa trên bằng chứng thực nghiệm xác thực. Thái độ của giới y khoa quán triệt tính chất nào của chân lý?",
      options: [
        "Tính tương đối của chân lý khoa học",
        "Tính cụ thể của điều kiện lịch sử",
        "Tính khách quan của chân lý",
        "Tính phổ biến của dư luận xã hội"
      ],
      answer: 2,
      explain: "Tính khách quan của chân lý khẳng định tính đúng đắn của tri thức phụ thuộc vào sự phù hợp với hiện thực khách quan (được thực tiễn kiểm chứng), chứ không phụ thuộc vào số đông ủng hộ hay ý muốn chủ quan."
    },
    {
      id: "TH2-287",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO3",
      question: "Khi chuyển giao một mô hình quản trị tinh gọn của nước ngoài vào doanh nghiệp Việt Nam, ban giám đốc không sao chép nguyên xi mà điều chỉnh phù hợp với văn hóa doanh nghiệp và trình độ công nghệ trong nước. Cách ứng xử này giúp doanh nghiệp tránh được sai lầm nào?",
      options: [
        "Bệnh kinh nghiệm chủ nghĩa do từ chối tiếp nhận tri thức quản trị hiện đại",
        "Thuyết hoài nghi do nghi ngờ hiệu quả của mọi lý thuyết quản trị tiên tiến",
        "Bệnh giáo điều, rập khuôn máy móc tách rời điều kiện thực tiễn cụ thể",
        "Chủ nghĩa duy cảm do chỉ tin vào cảm giác trực tiếp của người lãnh đạo"
      ],
      answer: 2,
      explain: "Áp dụng rập khuôn lý luận hay mô hình có sẵn mà bỏ qua đặc điểm lịch sử, văn hóa, điều kiện cụ thể tại nơi vận dụng chính là biểu hiện điển hình của bệnh giáo điều."
    },
    {
      id: "TH2-288",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO3",
      question: "Trong khởi nghiệp công nghệ, phương pháp phát triển sản phẩm qua vòng lặp 'Xây dựng sản phẩm khả dụng tối thiểu (MVP) - Đo lường phản hồi thị trường - Học hỏi và cải tiến phiên bản mới' phản ánh đặc điểm nào của quá trình nhận thức?",
      options: [
        "Nhận thức chỉ cần hoàn thành một lần duy nhất ngay từ bản thiết kế đầu tiên",
        "Nhận thức vận động lặp đi lặp lại, sâu sắc hơn qua kiểm nghiệm thực tiễn",
        "Nhận thức luôn đứng yên tại giai đoạn cảm tính khi tiếp xúc với khách hàng",
        "Nhận thức lý tính có thể thay thế hoàn toàn nhu cầu thử nghiệm trên thị trường"
      ],
      answer: 1,
      explain: "Chu trình nhận thức lặp đi lặp lại 'thực tiễn - nhận thức - thực tiễn' giúp chủ thể liên tục phát hiện thiếu sót, điều chỉnh hiểu biết về thị trường và hoàn thiện sản phẩm ở trình độ ngày càng cao hơn."
    },
    {
      id: "TH2-289",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO3",
      question: "Trong phân tích dữ liệu kinh doanh, nếu doanh nghiệp chỉ dừng lại ở việc thống kê và biểu diễn trực quan doanh thu hằng ngày mà không phân tích để rút ra mô hình quy luật hành vi tiêu dùng, doanh nghiệp đó đang gặp hạn chế nào về mặt nhận thức?",
      options: [
        "Mới dừng ở mức độ cảm tính, chưa vươn lên nhận thức lý tính nắm bản chất",
        "Đã rơi vào chủ nghĩa duy lý khi quá lạm dụng các mô hình dự báo toán học",
        "Đã hoàn thành trọn vẹn chu trình nhận thức mà không cần suy luận thêm",
        "Đã vi phạm nguyên tắc thực tiễn vì thu thập quá nhiều số liệu bán hàng thực tế"
      ],
      answer: 0,
      explain: "Số liệu và biểu đồ trực quan mới phản ánh các hiện tượng bề ngoài; muốn dự báo và ra quyết định chiến lược đúng đắn, tư duy phải khái quát hóa lên giai đoạn nhận thức lý tính để phát hiện nguyên nhân, quy luật bên trong."
    },
    {
      id: "TH2-290",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO3",
      question: "Khi giám định nguyên nhân một sự cố sụt lún công trình, nhóm kỹ sư vừa trực tiếp khảo sát vết nứt và lấy mẫu địa chất tại hiện trường, vừa sử dụng lý thuyết cơ học kết cấu để tính toán tải trọng. Quy trình này vận dụng nguyên tắc nào giữa các giai đoạn nhận thức?",
      options: [
        "Loại bỏ nhận thức cảm tính để chỉ tin tưởng vào phần mềm tính toán",
        "Đề cao nhận thức cảm tính thay thế cho mọi tính toán lý thuyết",
        "Phân tách độc lập hai nhóm kỹ sư không cần đối chiếu kết quả",
        "Kết hợp biện chứng giữa nhận thức cảm tính và nhận thức lý tính"
      ],
      answer: 3,
      explain: "Khảo sát trực tiếp hiện trường cung cấp dữ liệu cảm tính chân thực, làm cơ sở cho việc phân tích, tính toán lý tính tìm ra nguyên nhân gốc rễ; đây là sự thống nhất biện chứng giữa hai giai đoạn nhận thức."
    },
    {
      id: "TH2-291",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO3",
      question: "Trước đây cơ học cổ điển Niu-tơn được xem là đúng đắn với mọi chuyển động, nhưng sau này vật lý hiện đại phát hiện nó chỉ chính xác trong giới hạn tốc độ chậm và thế giới vĩ mô, còn thế giới vi mô và tốc độ gần ánh sáng cần cơ học lượng tử và thuyết tương đối. Tiến trình này minh họa tính chất nào của chân lý?",
      options: [
        "Chân lý hoàn toàn không tồn tại vì các định luật trước đây đều sai lầm",
        "Cơ học cổ điển Niu-tơn là một sản phẩm thuần túy của thuyết bất khả tri",
        "Chân lý chỉ phụ thuộc vào quy ước ngôn ngữ của từng thế hệ nhà vật lý",
        "Chân lý có tính tương đối trong quá trình tiến dần tới chân lý tuyệt đối"
      ],
      answer: 3,
      explain: "Cơ học Niu-tơn không bị phủ định sạch trơn mà được xác định lại giới hạn đúng đắn (tính tương đối), đóng vai trò nấc thang trong quá trình nhận thức tiến gần tới chân lý tuyệt đối đầy đủ hơn."
    },
    {
      id: "TH2-292",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO3",
      question: "Một tổ chức thanh niên phát động chiến dịch vận động người dân phân loại rác tại nguồn và phối hợp với chính quyền địa phương cải thiện quy chế quản lý môi trường đô thị. Hoạt động này thuộc hình thức thực tiễn cơ bản nào?",
      options: [
        "Hoạt động sản xuất vật chất trực tiếp tạo ra tư liệu tiêu dùng",
        "Hoạt động thực nghiệm khoa học trong phòng thí nghiệm chuyên biệt",
        "Hoạt động chính trị - xã hội nhằm cải biến quan hệ và hành vi cộng đồng",
        "Hoạt động tư duy trừu tượng thuần túy không mang tính vật chất - cảm tính"
      ],
      answer: 2,
      explain: "Hoạt động vận động cộng đồng, tham gia xây dựng và thực thi quy chế quản lý xã hội để cải biến đời sống xã hội là biểu hiện của hình thức thực tiễn chính trị - xã hội."
    },
    {
      id: "TH2-293",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO3",
      question: "Chương trình đào tạo đại học thiết kế các học kỳ doanh nghiệp để sinh viên vừa học lý thuyết chuyên ngành vừa trực tiếp tham gia quy trình sản xuất, quản lý tại công ty. Mô hình này quán triệt nguyên tắc phương pháp luận nào?",
      options: [
        "Thống nhất giữa lý luận và thực tiễn trong học tập, rèn luyện",
        "Thay thế hoàn toàn vai trò giảng dạy lý luận bằng lao động phổ thông",
        "Tách rời giai đoạn tích lũy lý thuyết khỏi giai đoạn kiểm nghiệm thực tế",
        "Tuyệt đối hóa kinh nghiệm nghề nghiệp, xem nhẹ kiến thức nền tảng"
      ],
      answer: 0,
      explain: "Việc kết hợp giảng dạy lý thuyết với thực tập thực tế giúp sinh viên kiểm nghiệm, củng cố tri thức lý luận, rèn kỹ năng hành động, thực hiện đúng nguyên tắc thống nhất giữa lý luận và thực tiễn."
    },
    {
      id: "TH2-294",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO5",
      question: "Có quan điểm cho rằng: \"Tính đúng đắn của một đường lối kinh tế không phụ thuộc vào thực tiễn đời sống nhân dân mà chỉ cần phù hợp với các công thức kinh tế học phương Tây\". Phản biện nào sau đây bảo vệ đúng quan điểm triết học Mác - Lênin?",
      options: [
        "Đồng tình, vì các mô hình lý thuyết nước ngoài luôn là chân lý phổ quát áp dụng cho mọi quốc gia",
        "Phản bác: thực tiễn là tiêu chuẩn khách quan tối cao của chân lý và chân lý có tính cụ thể; đường lối kinh tế thị trường định hướng XHCN ở Việt Nam được kiểm chứng bằng tăng trưởng kinh tế, ổn định xã hội và nâng cao đời sống nhân dân Việt Nam",
        "Cho rằng mọi lý thuyết kinh tế đều vô ích, chỉ cần làm theo cảm tính",
        "Khẳng định chân lý phụ thuộc hoàn toàn vào số phiếu bình chọn trên mạng xã hội"
      ],
      answer: 1,
      explain: "Theo lý luận nhận thức duy vật biện chứng, thực tiễn là tiêu chuẩn kiểm tra chân lý và mọi chân lý đều có tính cụ thể. Thành tựu gần 40 năm Đổi mới ở Việt Nam là bằng chứng thực tiễn khẳng định tính đúng đắn của mô hình kinh tế thị trường định hướng XHCN."
    },
    {
      id: "TH2-295",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO5",
      question: "Có quan điểm hoài nghi cho rằng: 'Con người mãi mãi chỉ tiếp xúc với hình ảnh chủ quan trong đầu óc mình chứ không thể khẳng định tồn tại thế giới vật chất hay nhận thức được bản chất sự vật (vật tự nó)'. Phản biện nào bảo vệ đúng quan điểm triết học Mác - Lênin?",
      options: [
        "Bản chất 'vật tự nó' không thể biết, khoa học chỉ nghiên cứu hiện tượng",
        "Con người nhận thức mọi bản chất ngay lập tức nhờ trực giác bẩm sinh",
        "Thế giới vật chất chỉ là phức hợp cảm giác do ý thức tập thể quy ước",
        "Qua thực tiễn sản xuất và thực nghiệm, con người biến 'vật tự nó' thành 'vật cho ta'"
      ],
      answer: 3,
      explain: "Ph. Ăngghen chỉ rõ bác bỏ thuyết bất khả tri đanh thép nhất chính là thực tiễn: khi con người chế tạo, sản xuất ra được sự vật từ những điều kiện của nó và bắt nó phục vụ mục đích của mình, thì 'vật tự nó' đã trở thành 'vật cho ta'."
    },
    {
      id: "TH2-296",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO5",
      question: "Trước luận điểm duy lý cực đoan cho rằng: 'Chỉ cần lập luận logic chặt chẽ và phù hợp với hệ thống tiên đề sẵn có là đủ khẳng định một học thuyết là chân lý, không cần thực tiễn kiểm chứng', lập luận phản biện nào sau đây là chuẩn xác?",
      options: [
        "Tính logic là tiêu chuẩn tối cao, thực tiễn chỉ đóng vai trò minh họa",
        "Logic nội tại chưa bảo đảm phù hợp hiện thực; thực tiễn là tiêu chuẩn khách quan duy nhất",
        "Mọi suy luận logic đều vô giá trị vì chỉ nên tin vào cảm giác nhất thời",
        "Một học thuyết chỉ cần được đông đảo giới nghiên cứu đồng thuận là đủ"
      ],
      answer: 1,
      explain: "Lập luận logic chặt chẽ có thể xuất phát từ những tiền đề sai hoặc giả định phi thực tế; do đó logic hình thức không thể tự chứng minh chân lý. Thực tiễn mới là tiêu chuẩn khách quan duy nhất kiểm nghiệm tri thức."
    },
    {
      id: "TH2-297",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO5",
      question: "Một số quan điểm theo chủ nghĩa tương đối xuyên tạc rằng: 'Vì tri thức khoa học luôn thay đổi qua các thời đại nên không có chân lý khách quan nào cả, mọi cách lý giải đều đúng như nhau'. Quan điểm nào sau đây phản biện đúng theo chủ nghĩa duy vật biện chứng?",
      options: [
        "Chân lý khoa học một khi đã phát hiện thì hoàn toàn bất biến vĩnh viễn, không bao giờ cần bổ sung thêm",
        "Quả thực chân lý mang tính chủ quan, nhưng khoa học chọn lọc quan điểm nào mang lại lợi ích tạm thời",
        "Tính tương đối chỉ giới hạn lịch sử của nhận thức, không phủ nhận tính khách quan",
        "Chỉ có khoa học tự nhiên mới có chân lý khách quan, còn nhận thức xã hội hoàn toàn mang tính tương đối tùy ý"
      ],
      answer: 2,
      explain: "Chủ nghĩa duy vật biện chứng khẳng định chân lý tương đối vẫn chứa đựng nội dung khách quan (hạt nhân chân lý tuyệt đối), khác hẳn chủ nghĩa tương đối phủ nhận tiêu chuẩn khách quan và đánh đồng đúng với sai."
    },
    {
      id: "TH2-298",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO5",
      question: "Có ý kiến phiến diện cho rằng: 'Nếu chủ nghĩa Mác - Lênin là khoa học thì các nước XHCN phải giữ nguyên mô hình kế hoạch hóa tập trung kiểu cũ; việc Việt Nam phát triển kinh tế thị trường định hướng XHCN là xa rời lý luận'. Phản biện nào bảo vệ đúng đường lối của Đảng?",
      options: [
        "Chân lý có tính cụ thể; thực tiễn Đổi mới đã chứng minh kinh tế thị trường định hướng XHCN là đúng đắn",
        "Kinh tế thị trường là mục tiêu cuối cùng nên không cần định hướng XHCN",
        "Mỗi quốc gia có thể tự đặt ra chân lý riêng không cần quy luật khách quan",
        "Lý luận kinh tế Mác - Lênin chỉ đúng thế kỷ XIX nên không còn giá trị"
      ],
      answer: 0,
      explain: "Vận dụng nguyên tắc 'chân lý có tính cụ thể' và thống nhất giữa lý luận với thực tiễn, Đảng Cộng sản Việt Nam không giáo điều sao chép mô hình cũ mà phát triển sáng tạo kinh tế thị trường định hướng XHCN; thành tựu gần 40 năm Đổi mới là thực tiễn kiểm chứng rõ ràng nhất."
    },
    {
      id: "TH2-299",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO5",
      question: "Một số ý kiến thực dụng cực đoan tuyên bố: 'Trong thời đại kinh tế số, chỉ cần kỹ năng thao tác nghề nghiệp và kinh nghiệm thực tế là đủ, học tập lý luận triết học hay khoa học cơ bản là lãng phí thời gian'. Phản biện nào thể hiện đúng lập trường duy vật biện chứng?",
      options: [
        "Lý luận triết học chỉ dành cho công tác giảng dạy chứ không ảnh hưởng tới tư duy công nghệ",
        "Kinh nghiệm cục bộ thiếu lý luận soi đường sẽ rơi vào mù quáng, thiếu tầm nhìn quy luật",
        "Chỉ cần học thuộc các phạm trù lý luận trừu tượng thì tự khắc thành thạo mọi kỹ năng thực hành nghề nghiệp",
        "Kinh nghiệm thực tế luôn dẫn đến chân lý tuyệt đối nên người lao động không cần nâng cao trình độ lý luận"
      ],
      answer: 1,
      explain: "Tuyệt đối hóa kinh nghiệm trực tiếp mà coi thường lý luận khoa học là biểu hiện của bệnh kinh nghiệm chủ nghĩa, khiến con người dễ lúng túng trước các biến đổi sâu sắc về bản chất và quy luật của thực tiễn hiện đại."
    },
    {
      id: "TH2-300",
      chapter: 2,
      topic: "2.3. Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
      level: "CLO5",
      question: "Có luận điểm phê phán sai lệch rằng: 'Chủ nghĩa duy vật Mác - Lênin coi ý thức chỉ là sự phản ánh vật chất như cái máy ảnh chụp thụ động, do đó phủ nhận tính sáng tạo của trí tuệ con người'. Phản biện nào phản ánh đúng bản chất triết học Mác - Lênin?",
      options: [
        "Quả thực nhận thức đúng đắn nhất là sao chép nguyên si thế giới vật chất mà không được phép khái quát",
        "Triết học Mác - Lênin thừa nhận ý thức sáng tạo ra thế giới vật chất nên không phụ thuộc vào đối tượng",
        "Tính sáng tạo chỉ xuất hiện ở giai đoạn cảm giác trực quan, còn tư duy trừu tượng luôn rập khuôn",
        "Đó là hạn chế của CNDV siêu hình trước Mác; CNDVBC coi nhận thức là phản ánh tích cực, sáng tạo"
      ],
      answer: 3,
      explain: "Luận điểm phê phán đó đã đánh đồng chủ nghĩa duy vật biện chứng với chủ nghĩa duy vật trực quan trước Mác. Lý luận nhận thức Mác - Lênin khẳng định sự phản ánh của con người là quá trình năng động, tích cực, sáng tạo gắn liền với thực tiễn cải tạo thế giới."
    },
    {
      id: "TH3-001",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Theo chủ nghĩa duy vật lịch sử, yếu tố nào giữ vai trò là cơ sở của sự tồn tại và phát triển của xã hội loài người?",
      options: [
        "Hoạt động sản xuất vật chất",
        "Sự thay đổi các tư tưởng tôn giáo",
        "Điều kiện khí hậu và địa lý tự nhiên",
        "Hoạt động sáng tác văn học nghệ thuật"
      ],
      answer: 0,
      explain: "Sản xuất vật chất là quá trình con người sử dụng công cụ lao động tác động vào tự nhiên để tạo ra của cải vật chất thỏa mãn nhu cầu tồn tại và phát triển, đóng vai trò nền tảng quyết định sự tồn tại và phát triển xã hội."
    },
    {
      id: "TH3-002",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Kết cấu của lực lượng sản xuất bao gồm hai yếu tố cơ bản nào?",
      options: [
        "Quan hệ sở hữu và quan hệ phân phối",
        "Cơ sở hạ tầng và kiến trúc thượng tầng",
        "Người lao động và tư liệu sản xuất",
        "Công cụ lao động và nhà nước pháp quyền"
      ],
      answer: 2,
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
        "Quan hệ sở hữu đối với tư liệu sản xuất, quan hệ trong tổ chức quản lý và trao đổi hoạt động, quan hệ về phân phối sản phẩm lao động",
        "Quan hệ chính trị, quan hệ pháp luật và quan hệ đạo đức",
        "Quan hệ gia đình, quan hệ dòng tộc và quan hệ dân tộc"
      ],
      answer: 1,
      explain: "Quan hệ sản xuất là tổng hợp các quan hệ kinh tế - vật chất giữa người với người trong quá trình sản xuất, gồm 3 mặt: sở hữu đối với tư liệu sản xuất (giữ vai trò quyết định), tổ chức quản lý sản xuất và phân phối sản phẩm."
    },
    {
      id: "TH3-005",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Trong triết học Mác - Lênin, khái niệm \"cơ sở hạ tầng\" dùng để chỉ điều gì?",
      options: [
        "Hệ thống các cơ quan nhà nước và pháp luật",
        "Hệ thống cầu đường, điện lưới, trường học và bệnh viện",
        "Lực lượng sản xuất và trình độ công nghệ hiện đại",
        "Toàn bộ những quan hệ sản xuất của một xã hội hợp thành cơ cấu kinh tế của xã hội đó"
      ],
      answer: 3,
      explain: "Cơ sở hạ tầng là toàn bộ những quan hệ sản xuất của một xã hội trong sự vận động hiện thực của chúng hợp thành cơ cấu kinh tế của xã hội đó (gồm quan hệ sản xuất thống trị, tàn dư và mầm mống)."
    },
    {
      id: "TH3-006",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Một hình thái kinh tế - xã hội được cấu thành từ ba yếu tố cơ bản nào?",
      options: [
        "Lực lượng sản xuất, quan hệ sản xuất (cơ sở hạ tầng) và kiến trúc thượng tầng",
        "Địa lý tự nhiên, dân số và ngôn ngữ",
        "Giai cấp, dân tộc và nhân loại",
        "Gia đình, nhà trường và truyền thông"
      ],
      answer: 0,
      explain: "Hình thái kinh tế - xã hội dùng để chỉ xã hội ở từng nấc thang lịch sử nhất định với ba yếu tố cơ bản: lực lượng sản xuất (nền tảng vật chất - kỹ thuật), quan hệ sản xuất (cơ sở hạ tầng) và kiến trúc thượng tầng."
    },
    {
      id: "TH3-007",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Theo quan điểm của chủ nghĩa duy vật lịch sử, sản xuất xã hội bao gồm ba phương diện cơ bản nào?",
      options: [
        "Sản xuất vật chất, sản xuất tinh thần và sản xuất ra bản thân con người",
        "Sản xuất nông nghiệp, sản xuất công nghiệp và sản xuất dịch vụ",
        "Sản xuất tư liệu sản xuất, sản xuất tư liệu tiêu dùng và sản xuất tri thức",
        "Sản xuất cá nhân, sản xuất tập thể và sản xuất toàn xã hội"
      ],
      answer: 0,
      explain: "Giáo trình Triết học Mác - Lênin khẳng định sản xuất xã hội là một chỉnh thể thống nhất gồm ba phương diện gắn bó chặt chẽ với nhau: sản xuất vật chất, sản xuất tinh thần và sản xuất ra bản thân con người."
    },
    {
      id: "TH3-008",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Trong triết học Mác - Lênin, quá trình con người sử dụng công cụ lao động tác động vào tự nhiên để tạo ra của cải xã hội được gọi là gì?",
      options: [
        "Sản xuất tinh thần",
        "Phân phối sản phẩm",
        "Sản xuất vật chất",
        "Trao đổi hàng hóa"
      ],
      answer: 2,
      explain: "Sản xuất vật chất là quá trình con người sử dụng công cụ lao động tác động trực tiếp hoặc gián tiếp vào tự nhiên, cải biến các dạng vật chất của giới tự nhiên để tạo ra của cải xã hội thỏa mãn nhu cầu của con người."
    },
    {
      id: "TH3-009",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Hoạt động sáng tạo và truyền bá các giá trị tư tưởng, khoa học, văn hóa, nghệ thuật thuộc loại hình sản xuất nào trong xã hội?",
      options: [
        "Sản xuất vật chất trực tiếp",
        "Sản xuất tinh thần",
        "Sản xuất tái sinh lực lao động",
        "Sản xuất tư liệu tiêu dùng"
      ],
      answer: 1,
      explain: "Sản xuất tinh thần là hoạt động sáng tạo ra các giá trị tinh thần như tư tưởng, đạo đức, khoa học, nghệ thuật, nhằm thỏa mãn nhu cầu đời sống tinh thần của con người và xã hội."
    },
    {
      id: "TH3-010",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Theo chủ nghĩa duy vật lịch sử, điều kiện chủ yếu sáng tạo ra bản thân con người với tư cách là thực thể xã hội là quá trình nào?",
      options: [
        "Quá trình thích nghi sinh học thụ động với tự nhiên",
        "Quá trình cầu nguyện và chiêm nghiệm tôn giáo",
        "Quá trình tích lũy bản năng di truyền tự nhiên",
        "Quá trình lao động sản xuất vật chất"
      ],
      answer: 3,
      explain: "Nhờ lao động sản xuất vật chất mà con người tách khỏi giới động vật, hình thành ngôn ngữ, tư duy, ý thức, tình cảm và các quan hệ xã hội, qua đó tự sáng tạo ra chính bản thân mình."
    },
    {
      id: "TH3-011",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Khái niệm \"phương thức sản xuất\" trong triết học Mác - Lênin được hiểu là gì?",
      options: [
        "Tổng thể các thiết bị máy móc kỹ thuật hiện đại được dùng trong một nhà máy",
        "Cách thức con người tiến hành quá trình sản xuất vật chất ở từng giai đoạn lịch sử",
        "Hình thức phân phối sản phẩm lao động giữa các tầng lớp dân cư trong xã hội",
        "Trình độ chuyên môn nghiệp vụ của đội ngũ kỹ sư và công nhân sản xuất"
      ],
      answer: 1,
      explain: "Phương thức sản xuất là cách thức con người tiến hành quá trình sản xuất vật chất ở những giai đoạn lịch sử nhất định, thể hiện sự thống nhất giữa lực lượng sản xuất và quan hệ sản xuất."
    },
    {
      id: "TH3-012",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Trong kết cấu của tư liệu sản xuất, hai bộ phận cơ bản hợp thành bao gồm những yếu tố nào?",
      options: [
        "Người lao động và công cụ lao động",
        "Sức lao động và kinh nghiệm sản xuất",
        "Khoa học công nghệ và phương tiện vận tải",
        "Đối tượng lao động và tư liệu lao động"
      ],
      answer: 3,
      explain: "Tư liệu sản xuất trong lực lượng sản xuất bao gồm hai bộ phận hợp thành là đối tượng lao động (cái mà con người tác động vào) và tư liệu lao động (cái mà con người dùng để tác động)."
    },
    {
      id: "TH3-013",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Trong kết cấu của lực lượng sản xuất, yếu tố nào được C. Mác xác định là yếu tố động nhất và cách mạng nhất?",
      options: [
        "Công cụ lao động",
        "Phương tiện bảo quản kho bãi",
        "Đối tượng lao động tự nhiên",
        "Hệ thống đường sá giao thông"
      ],
      answer: 0,
      explain: "Công cụ lao động là yếu tố động nhất, cách mạng nhất trong lực lượng sản xuất vì con người luôn cải tiến nó để tăng năng suất và giảm nhẹ lao động, trở thành nguyên nhân sâu xa của mọi biến đổi kinh tế - xã hội."
    },
    {
      id: "TH3-014",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Những yếu tố vật chất có sẵn trong tự nhiên hoặc đã qua chế biến mà con người dùng tư liệu lao động tác động lên được gọi là gì?",
      options: [
        "Phương tiện lao động",
        "Công cụ lao động",
        "Đối tượng lao động",
        "Sản phẩm thặng dư"
      ],
      answer: 2,
      explain: "Đối tượng lao động là những yếu tố vật chất của sản xuất mà lao động con người dùng tư liệu lao động tác động lên nhằm biến đổi chúng phù hợp với mục đích sử dụng, gồm loại có sẵn trong tự nhiên và loại đã qua chế biến."
    },
    {
      id: "TH3-015",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Hệ thống bình chứa, ống dẫn, đường sá, bến cảng và phương tiện thông tin liên lạc phục vụ quá trình sản xuất được xếp vào bộ phận nào?",
      options: [
        "Công cụ lao động trực tiếp",
        "Đối tượng lao động nguyên thủy",
        "Quan hệ tổ chức quản lý",
        "Phương tiện lao động"
      ],
      answer: 3,
      explain: "Cùng với công cụ lao động, tư liệu lao động còn bao gồm phương tiện lao động như bình chứa, ống dẫn, kho bãi, đường giao thông, bến cảng, phương tiện vận tải và thông tin liên lạc."
    },
    {
      id: "TH3-016",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Theo giáo trình Triết học Mác - Lênin, yếu tố nào là tiêu chuẩn khách quan để phân biệt các thời đại kinh tế khác nhau trong lịch sử?",
      options: [
        "Trình độ phát triển của công cụ lao động",
        "Hệ thống quan điểm tôn giáo phổ biến",
        "Quy mô dân số của từng quốc gia",
        "Tốc độ lưu thông tiền tệ trên thị trường"
      ],
      answer: 0,
      explain: "C. Mác khẳng định: những thời đại kinh tế khác nhau không phải ở chỗ chúng sản xuất ra cái gì, mà là ở chỗ chúng sản xuất bằng cách nào, với những tư liệu lao động (trước hết là công cụ lao động) nào."
    },
    {
      id: "TH3-017",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Trong tác phẩm nào C. Mác đã sớm dự báo tri thức xã hội phổ biến (khoa học) sẽ chuyển hóa đến mức độ nào đó thành lực lượng sản xuất trực tiếp?",
      options: [
        "Hệ tư tưởng Đức (1845 - 1846)",
        "Tuyên ngôn của Đảng Cộng sản (1848)",
        "Bản thảo kinh tế năm 1857 - 1858",
        "Phê phán Cương lĩnh Gôta (1875)"
      ],
      answer: 2,
      explain: "Trong Bản thảo kinh tế năm 1857 - 1858 (Grundrisse), C. Mác đã thiên tài dự báo rằng tri thức xã hội phổ biến sẽ chuyển hóa thành lực lượng sản xuất trực tiếp của xã hội hiện đại."
    },
    {
      id: "TH3-018",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Trong ba mặt hợp thành quan hệ sản xuất, quan hệ nào giữ vai trò xuất phát, cơ bản, trung tâm và quyết định các quan hệ còn lại?",
      options: [
        "Quan hệ phân phối sản phẩm tiêu dùng",
        "Quan hệ sở hữu đối với tư liệu sản xuất",
        "Quan hệ trao đổi hàng hóa trên thị trường",
        "Quan hệ tổ chức điều hành lao động"
      ],
      answer: 1,
      explain: "Quan hệ sở hữu đối với tư liệu sản xuất giữ vai trò quyết định nhất vì ai nắm giữ quyền sở hữu tư liệu sản xuất chủ yếu thì người đó nắm quyền tổ chức quản lý và chi phối việc phân phối sản phẩm."
    },
    {
      id: "TH3-019",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Mặt quan hệ nào trong quan hệ sản xuất có vai trò kích thích trực tiếp lợi ích vật chất của con người, trở thành chất xúc tác thúc đẩy nhịp điệu sản xuất?",
      options: [
        "Quan hệ phân phối sản phẩm lao động",
        "Quan hệ sở hữu công cụ lao động",
        "Quan hệ điều hành kỹ thuật sản xuất",
        "Quan hệ liên kết tài chính quốc tế"
      ],
      answer: 0,
      explain: "Quan hệ phân phối sản phẩm lao động gắn liền với lợi ích kinh tế trực tiếp của người lao động, do đó giữ vai trò kích thích thái độ, động lực và nhịp điệu lao động trong sản xuất."
    },
    {
      id: "TH3-020",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Mặt quan hệ nào trong quan hệ sản xuất quyết định trực tiếp đến quy mô, tốc độ và hiệu quả vận hành của nền sản xuất?",
      options: [
        "Quan hệ phân phối thu nhập cá nhân",
        "Quan hệ thừa kế tài sản gia đình qua các thế hệ",
        "Quan hệ tiêu dùng sản phẩm cuối cùng trong xã hội",
        "Quan hệ tổ chức quản lý và trao đổi hoạt động"
      ],
      answer: 3,
      explain: "Quan hệ trong tổ chức quản lý và trao đổi hoạt động sản xuất tác động trực tiếp đến sự phối hợp các nguồn lực, qua đó quyết định trực tiếp quy mô, tốc độ và hiệu quả sản xuất."
    },
    {
      id: "TH3-021",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Theo chủ nghĩa duy vật lịch sử, quan hệ sản xuất hình thành trong quá trình lịch sử mang tính chất cơ bản nào?",
      options: [
        "Phụ thuộc hoàn toàn vào ý muốn chủ quan của nhà làm luật",
        "Hình thành tất yếu khách quan, không tùy thuộc ý muốn chủ quan",
        "Chỉ tồn tại trong các xã hội đã phát triển kinh tế hàng hóa",
        "Do các hợp đồng thỏa thuận ngẫu nhiên giữa người tiêu dùng tạo ra"
      ],
      answer: 1,
      explain: "Quan hệ sản xuất là quan hệ kinh tế - vật chất giữa người với người trong quá trình sản xuất, được hình thành một cách tất yếu khách quan tương ứng với trình độ của lực lượng sản xuất."
    },
    {
      id: "TH3-022",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Trong hệ thống các quy luật xã hội, quy luật quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất giữ vị trí như thế nào?",
      options: [
        "Quy luật đặc thù chỉ vận động trong chủ nghĩa tư bản",
        "Quy luật thứ yếu đứng sau quy luật tâm lý quần chúng",
        "Quy luật cơ bản nhất của sự vận động và phát triển xã hội",
        "Quy luật chỉ điều chỉnh lĩnh vực phân phối và tiêu dùng"
      ],
      answer: 2,
      explain: "Quy luật quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất là quy luật cơ bản nhất chi phối sự vận động, biến đổi và phát triển của toàn bộ lịch sử xã hội loài người."
    },
    {
      id: "TH3-023",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Cấu trúc của cơ sở hạ tầng trong một xã hội cụ thể thường bao gồm ba loại quan hệ sản xuất nào?",
      options: [
        "Quan hệ sản xuất công nghiệp, quan hệ sản xuất nông nghiệp và quan hệ thương mại",
        "Quan hệ sản xuất thống trị, quan hệ sản xuất tàn dư và quan hệ sản xuất mầm mống",
        "Quan hệ sản xuất nhà nước, quan hệ sản xuất tập thể và quan hệ sản xuất cá thể",
        "Quan hệ sản xuất truyền thống, quan hệ sản xuất hiện đại và quan hệ hội nhập"
      ],
      answer: 1,
      explain: "Cơ sở hạ tầng của một xã hội cụ thể là cơ cấu kinh tế bao gồm quan hệ sản xuất thống trị, quan hệ sản xuất tàn dư của xã hội cũ và quan hệ sản xuất mầm mống của xã hội tương lai."
    },
    {
      id: "TH3-024",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Trong cấu trúc của cơ sở hạ tầng, loại quan hệ sản xuất nào giữ vai trò chủ đạo, chi phối và quy định đặc trưng của cơ sở hạ tầng xã hội đó?",
      options: [
        "Quan hệ sản xuất tàn dư của chế độ cũ",
        "Quan hệ sản xuất tự cung tự cấp",
        "Quan hệ sản xuất mầm mống tương lai",
        "Quan hệ sản xuất thống trị"
      ],
      answer: 3,
      explain: "Trong ba bộ phận cấu thành cơ sở hạ tầng, quan hệ sản xuất thống trị giữ vai trò chủ đạo, chi phối các quan hệ sản xuất khác và quy định bản chất, đặc trưng của cơ sở hạ tầng xã hội ấy."
    },
    {
      id: "TH3-025",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Trong triết học Mác - Lênin, khái niệm \"kiến trúc thượng tầng\" được định nghĩa là gì?",
      options: [
        "Hệ thống công trình hạ tầng kỹ thuật phục vụ đời sống và sản xuất đô thị",
        "Tổng hợp các quan hệ kinh tế trực tiếp diễn ra trong quá trình sản xuất vật chất",
        "Toàn bộ quan điểm tư tưởng và thiết chế tương ứng trên cơ sở hạ tầng",
        "Bộ máy hành chính nhà nước cùng lực lượng vũ trang chuyên nghiệp của quốc gia"
      ],
      answer: 2,
      explain: "Kiến trúc thượng tầng là toàn bộ những quan điểm, tư tưởng xã hội với những thiết chế xã hội tương ứng cùng những quan hệ nội tại của thượng tầng hình thành trên một cơ sở hạ tầng nhất định."
    },
    {
      id: "TH3-026",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Hai bộ phận cấu thành cơ bản của kiến trúc thượng tầng bao gồm những yếu tố nào?",
      options: [
        "Các hình thái ý thức xã hội và các thiết chế tương ứng",
        "Hệ thống ngân hàng thương mại cùng thị trường tài chính chứng khoán",
        "Quan hệ sản xuất tàn dư và quan hệ sản xuất mầm mống của xã hội",
        "Lực lượng sản xuất vật chất và quan hệ phân phối thu nhập xã hội"
      ],
      answer: 0,
      explain: "Kiến trúc thượng tầng gồm hai bộ phận cơ bản: hệ thống các quan điểm, tư tưởng xã hội (chính trị, pháp quyền, đạo đức, tôn giáo, nghệ thuật, triết học...) và các thiết chế tương ứng (nhà nước, đảng phái, giáo hội, đoàn thể...)."
    },
    {
      id: "TH3-027",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Khi cơ sở hạ tầng thay đổi căn bản, những bộ phận nào trong kiến trúc thượng tầng thường biến đổi nhanh chóng và trực tiếp hơn?",
      options: [
        "Phong tục tập quán và tâm lý truyền thống",
        "Tôn giáo, tín ngưỡng dân gian và nghệ thuật",
        "Chính trị, pháp luật và thiết chế nhà nước",
        "Ngôn ngữ giao tiếp và chuẩn mực đạo đức cổ truyền"
      ],
      answer: 2,
      explain: "Những yếu tố gắn trực tiếp với cơ sở kinh tế như chính trị, pháp luật và thiết chế nhà nước biến đổi nhanh theo sự thay đổi của cơ sở hạ tầng, còn tôn giáo, nghệ thuật, đạo đức thường biến đổi chậm hơn."
    },
    {
      id: "TH3-028",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Trong xã hội có đối kháng giai cấp, đặc trưng nổi bật nhất của kiến trúc thượng tầng là gì?",
      options: [
        "Mang tính giai cấp sâu sắc, phản ánh đối kháng tư tưởng",
        "Hoàn toàn trung lập và đứng trên mọi lợi ích kinh tế",
        "Thống nhất tuyệt đối về hệ tư tưởng giữa mọi tầng lớp",
        "Biến đổi độc lập hoàn toàn với sự thay đổi của kinh tế"
      ],
      answer: 0,
      explain: "Trong xã hội có đối kháng giai cấp, kiến trúc thượng tầng mang tính giai cấp sâu sắc vì nó phản ánh cuộc đấu tranh về mặt chính trị, tư tưởng giữa các giai cấp đối kháng, trong đó hệ tư tưởng của giai cấp thống trị giữ địa vị chi phối."
    },
    {
      id: "TH3-029",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Trong kết cấu của một hình thái kinh tế - xã hội, yếu tố nào đóng vai trò là nền tảng vật chất - kỹ thuật và xét đến cùng quyết định sự phát triển xã hội?",
      options: [
        "Kiến trúc thượng tầng chính trị",
        "Hệ tư tưởng đạo đức tôn giáo",
        "Hình thức tổ chức bộ máy nhà nước",
        "Lực lượng sản xuất"
      ],
      answer: 3,
      explain: "Trong ba yếu tố cấu thành hình thái kinh tế - xã hội, lực lượng sản xuất là nền tảng vật chất - kỹ thuật của xã hội, là yếu tố xét đến cùng quyết định sự vận động và phát triển của hình thái kinh tế - xã hội."
    },
    {
      id: "TH3-030",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Theo chủ nghĩa duy vật lịch sử, yếu tố nào là tiêu chuẩn khách quan để phân biệt các chế độ xã hội khác nhau trong lịch sử?",
      options: [
        "Hình thức thể chế chính trị và tên gọi nhà nước",
        "Quan hệ sản xuất đặc trưng của xã hội đó",
        "Điều kiện địa lý tự nhiên và mật độ dân số",
        "Tôn giáo chính thống được nhà nước bảo trợ"
      ],
      answer: 1,
      explain: "Quan hệ sản xuất là quan hệ cơ bản, ban đầu và quyết định mọi quan hệ xã hội khác, do đó là tiêu chuẩn khách quan để phân biệt bản chất của các chế độ xã hội khác nhau."
    },
    {
      id: "TH3-031",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Theo học thuyết hình thái kinh tế - xã hội của C. Mác, lịch sử nhân loại nhìn chung vận động qua chuỗi năm hình thái kinh tế - xã hội nối tiếp nhau theo trình tự nào?",
      options: [
        "Cộng sản nguyên thủy, chiếm hữu nô lệ, tư bản chủ nghĩa, phong kiến, cộng sản chủ nghĩa",
        "Chiếm hữu nô lệ, cộng sản nguyên thủy, phong kiến, tư bản chủ nghĩa, cộng sản chủ nghĩa",
        "Cộng sản nguyên thủy, phong kiến, chiếm hữu nô lệ, tư bản chủ nghĩa, cộng sản chủ nghĩa",
        "Cộng sản nguyên thủy, chiếm hữu nô lệ, phong kiến, tư bản chủ nghĩa, cộng sản chủ nghĩa"
      ],
      answer: 3,
      explain: "Trong tiến trình phát triển chung của nhân loại, lịch sử đi từ thấp đến cao qua năm hình thái kinh tế - xã hội: cộng sản nguyên thủy, chiếm hữu nô lệ, phong kiến, tư bản chủ nghĩa và cộng sản chủ nghĩa."
    },
    {
      id: "TH3-032",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO1",
      question: "Trong quá trình lịch sử - tự nhiên, hiện tượng một dân tộc bỏ qua một hoặc một vài hình thái kinh tế - xã hội để tiến lên hình thái cao hơn được gọi là gì?",
      options: [
        "Sự phát triển \"rút ngắn\" hoặc \"bỏ qua\"",
        "Sự thoái hóa tuần hoàn của lịch sử",
        "Sự phủ định sạch trơn quy luật khách quan",
        "Sự ngẫu nhiên phi quy luật của lịch sử"
      ],
      answer: 0,
      explain: "Bên cạnh con đường phát triển tuần tự, do tác động của điều kiện lịch sử cụ thể và giao lưu thời đại, một số quốc gia có thể thực hiện bước nhảy phát triển \"rút ngắn\" hoặc \"bỏ qua\" một vài hình thái kinh tế - xã hội."
    },
    {
      id: "TH3-033",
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
      id: "TH3-034",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Trong mối quan hệ biện chứng giữa cơ sở hạ tầng và kiến trúc thượng tầng, yếu tố nào của kiến trúc thượng tầng có quyền lực tác động mạnh mẽ và trực tiếp nhất tới cơ sở hạ tầng?",
      options: [
        "Nghệ thuật và văn học dân gian",
        "Nhà nước",
        "Các nghi lễ tôn giáo truyền thống",
        "Phong tục tập quán địa phương"
      ],
      answer: 1,
      explain: "Cơ sở hạ tầng quyết định kiến trúc thượng tầng; ngược lại, kiến trúc thượng tầng tác động trở lại cơ sở hạ tầng, trong đó nhà nước với bộ máy quyền lực công cộng và pháp luật giữ vai trò tác động trực tiếp, mạnh mẽ nhất."
    },
    {
      id: "TH3-035",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Vì sao C. Mác khẳng định \"sự phát triển của các hình thái kinh tế - xã hội là một quá trình lịch sử - tự nhiên\"?",
      options: [
        "Vì sự thay thế nhau của các hình thái kinh tế - xã hội tuân theo các quy luật khách quan của xã hội (nhất là quy luật LLSX - QHSX và CSHT - KTTT), không phụ thuộc ý muốn chủ quan",
        "Vì xã hội loài người phát triển thuần túy theo quy luật sinh học như thực vật",
        "Vì mọi quốc gia đều bắt buộc phải đi qua tuần tự từng hình thái không thể bỏ qua",
        "Vì lịch sử do một lực lượng siêu nhiên định đoạt sẵn"
      ],
      answer: 0,
      explain: "Quá trình lịch sử - tự nhiên nghĩa là sự vận động của xã hội bị chi phối bởi các quy luật khách quan (quy luật QHSX phù hợp trình độ LLSX, quy luật CSHT - KTTT), tuy diễn ra thông qua hoạt động có ý thức của con người và cho phép một số dân tộc rút ngắn, bỏ qua một hoặc vài hình thái trong điều kiện thời đại."
    },
    {
      id: "TH3-036",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Vì sao ngày nay khoa học đã trở thành \"lực lượng sản xuất trực tiếp\"?",
      options: [
        "Vì các nhà khoa học không cần sử dụng tư liệu sản xuất nào",
        "Vì tri thức khoa học được kết tinh trực tiếp vào công cụ lao động, quy trình công nghệ và năng lực của người lao động, trực tiếp tạo ra giá trị và năng suất vượt trội",
        "Vì khoa học đã thay thế hoàn toàn vai trò của người lao động",
        "Vì khoa học thuộc về kiến trúc thượng tầng nên không liên quan đến kinh tế"
      ],
      answer: 1,
      explain: "Trong điều kiện cách mạng khoa học - công nghệ hiện đại, mọi phát minh khoa học nhanh chóng chuyển hóa thành công nghệ, máy móc tự động và tri thức kỹ năng của người lao động, trực tiếp quyết định năng suất sản xuất."
    },
    {
      id: "TH3-037",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Khi quan hệ sản xuất trở nên lạc hậu hơn hoặc \"vượt trước\" giả tạo so với trình độ phát triển của lực lượng sản xuất thì hệ quả tất yếu là gì?",
      options: [
        "Đều tự động thúc đẩy năng suất lao động tăng vọt",
        "Không gây ảnh hưởng gì đến quá trình sản xuất vật chất",
        "Đều kìm hãm sự phát triển của lực lượng sản xuất",
        "Làm triệt tiêu nhu cầu tiêu dùng của xã hội"
      ],
      answer: 2,
      explain: "Sự phù hợp đòi hỏi QHSX tương thích với trình độ LLSX hiện có; cả hai thái cực — QHSX lỗi thời kìm hãm hay QHSX được áp đặt vượt trước quá xa trình độ LLSX — đều gây bất cập, làm suy giảm động lực phát triển."
    },
    {
      id: "TH3-038",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Vì sao sản xuất vật chất được coi là tiền đề của mọi hoạt động lịch sử khác của con người như chính trị, khoa học, nghệ thuật hay tôn giáo?",
      options: [
        "Vì sản xuất vật chất mang lại nguồn thu thuế duy nhất cho nhà nước",
        "Vì con người chỉ có nhu cầu ăn mặc mà không cần đời sống tinh thần",
        "Vì hoạt động tinh thần luôn cản trở sự phát triển của kỹ thuật sản xuất",
        "Vì con người phải được thỏa mãn nhu cầu sống tối thiểu trước khi làm lịch sử"
      ],
      answer: 3,
      explain: "Như C. Mác và Ph. Ăngghen chỉ rõ, con người trước hết phải ăn, uống, ở, mặc rồi mới có thể làm chính trị, khoa học, nghệ thuật, tôn giáo; do đó sản xuất vật chất là tiền đề của mọi hoạt động lịch sử."
    },
    {
      id: "TH3-039",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Mối quan hệ giữa sản xuất vật chất và sản xuất tinh thần trong tiến trình lịch sử xã hội thể hiện như thế nào?",
      options: [
        "Sản xuất vật chất quyết định sản xuất tinh thần, còn tinh thần tác động lại",
        "Hai hoạt động này vận động song song và tách biệt hoàn toàn với đời sống thực tiễn",
        "Sản xuất vật chất chỉ đóng vai trò phụ trợ cho hoạt động sáng tạo nghệ thuật thuần túy",
        "Sản xuất tinh thần quyết định hoàn toàn phương thức sản xuất vật chất trong lịch sử"
      ],
      answer: 0,
      explain: "Sản xuất vật chất tạo điều kiện cơ sở vật chất và quy định nội dung cơ bản cho sản xuất tinh thần; ngược lại, sản xuất tinh thần có tính độc lập tương đối và tác động tích cực hoặc tiêu cực trở lại sản xuất vật chất."
    },
    {
      id: "TH3-040",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Khi phân tích vai trò của người lao động trong lực lượng sản xuất, vì sao C. Mác khẳng định người lao động là nhân tố giữ vị trí hàng đầu?",
      options: [
        "Vì người lao động có thể tạo ra của cải vật chất mà không cần đối tượng lao động",
        "Vì chi phí trả lương cho người lao động luôn chiếm tỷ trọng lớn nhất trong giá thành",
        "Vì số lượng người lao động đông đảo luôn quyết định trực tiếp chất lượng máy móc",
        "Vì người lao động là chủ thể sáng tạo, sử dụng công cụ và trực tiếp tiêu dùng sản phẩm"
      ],
      answer: 3,
      explain: "Người lao động với tri thức, kỹ năng và năng lực sáng tạo là chủ thể chế tạo, cải tiến và vận hành công cụ lao động, đồng thời là chủ thể tiêu dùng sản phẩm, tạo động lực cho sản xuất tiếp tục phát triển."
    },
    {
      id: "TH3-041",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Điểm khác biệt căn bản để phân biệt đối tượng lao động với tư liệu lao động trong quá trình sản xuất là gì?",
      options: [
        "Đối tượng lao động luôn có sẵn trong tự nhiên, còn tư liệu lao động phải mua mới",
        "Đối tượng lao động chỉ dùng một lần, còn tư liệu lao động có thể dùng vĩnh viễn",
        "Đối tượng lao động là cái chịu sự tác động, còn tư liệu lao động là cái dùng để tác động",
        "Đối tượng lao động thuộc sở hữu tập thể, còn tư liệu lao động thuộc sở hữu cá nhân"
      ],
      answer: 2,
      explain: "Trong quá trình sản xuất, cùng một vật chất có thể thay đổi vai trò tùy chức năng: cái mà lao động tác động lên để biến đổi thành sản phẩm là đối tượng lao động, còn cái được dùng làm công cụ hay phương tiện tác động là tư liệu lao động."
    },
    {
      id: "TH3-042",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Vì sao trình độ của lực lượng sản xuất không chỉ được đo bằng máy móc thiết bị mà còn thể hiện đặc biệt ở trình độ phân công lao động xã hội?",
      options: [
        "Vì phân công lao động làm giảm bớt số lượng ngành nghề trong nền kinh tế",
        "Vì phân công lao động phản ánh mức độ chuyên môn hóa và hợp tác nâng cao năng suất",
        "Vì phân công lao động thay thế hoàn toàn vai trò của công cụ lao động hiện đại",
        "Vì phân công lao động giúp xóa bỏ ngay lập tức mọi sự khác biệt về sở hữu"
      ],
      answer: 1,
      explain: "Phân công lao động xã hội càng sâu sắc thì chuyên môn hóa, hiệp tác sản xuất và năng lực phối hợp tri thức - công cụ càng cao, trực tiếp nâng cao năng suất lao động xã hội."
    },
    {
      id: "TH3-043",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Trong mối quan hệ nội tại giữa ba mặt của quan hệ sản xuất, vì sao quan hệ tổ chức quản lý và quan hệ phân phối không hoàn toàn thụ động trước quan hệ sở hữu?",
      options: [
        "Vì quan hệ phân phối quyết định quyền sở hữu tư liệu sản xuất trong mọi chế độ",
        "Vì tổ chức quản lý có thể tồn tại độc lập không cần bất kỳ hình thức sở hữu nào",
        "Vì hai mặt này do nhà nước quy định tùy tiện ngoài quy luật kinh tế khách quan",
        "Vì quản lý và phân phối có thể thúc đẩy hoặc làm biến dạng hiệu quả của quyền sở hữu"
      ],
      answer: 3,
      explain: "Tuy quan hệ sở hữu giữ vai trò quyết định, nhưng tổ chức quản lý kém hoặc phân phối bất hợp lý có thể làm suy yếu, vô hiệu hóa hiệu quả thực tế của quyền sở hữu và kìm hãm sản xuất phát triển."
    },
    {
      id: "TH3-044",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Thực chất mối liên hệ biện chứng giữa quan hệ sở hữu tư liệu sản xuất và quan hệ phân phối sản phẩm lao động thể hiện như thế nào?",
      options: [
        "Cách thức phân phối sản phẩm tự động tạo lập quyền sở hữu hợp pháp đối với đất đai",
        "Ai nắm quyền sở hữu tư liệu sản xuất thì giữ quyền chi phối cách thức phân phối sản phẩm",
        "Phân phối sản phẩm chỉ phụ thuộc vào đạo đức cá nhân của người quản lý doanh nghiệp",
        "Quyền sở hữu tư liệu sản xuất và quyền phân phối sản phẩm không có liên hệ với nhau"
      ],
      answer: 1,
      explain: "Trong sản xuất xã hội, quan hệ phân phối phụ thuộc trực tiếp vào quan hệ sở hữu tư liệu sản xuất: giai cấp hoặc chủ thể nào nắm giữ tư liệu sản xuất chủ yếu thì chi phối phần lớn sản phẩm làm ra."
    },
    {
      id: "TH3-045",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Nguyên nhân sâu xa nào khiến lực lượng sản xuất thường xuyên vận động biến đổi nhanh hơn quan hệ sản xuất?",
      options: [
        "Do công cụ lao động luôn cải tiến, còn quan hệ sản xuất gắn với lợi ích ổn định",
        "Do quan hệ sản xuất không có bất kỳ mối liên hệ nào với nhu cầu sản xuất thực tế",
        "Do các cơ quan nhà nước luôn cấm đoán mọi sự thay đổi của công nghệ sản xuất mới",
        "Do lực lượng sản xuất chịu tác động của tự nhiên còn quan hệ sản xuất thì bất biến"
      ],
      answer: 0,
      explain: "Con người luôn có nhu cầu tăng năng suất và giảm nhẹ sức lao động nên liên tục cải tiến công cụ và kỹ năng (nội dung năng động), còn quan hệ sản xuất gắn với lợi ích giai cấp thống trị và thể chế nên ổn định tương đối."
    },
    {
      id: "TH3-046",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Theo giáo trình Triết học Mác - Lênin, tiêu chuẩn thực chất để đánh giá quan hệ sản xuất \"phù hợp\" với trình độ phát triển của lực lượng sản xuất là gì?",
      options: [
        "Tỷ lệ sở hữu nhà nước trong nền kinh tế đạt mức tuyệt đối một trăm phần trăm",
        "Mức thu nhập của mọi thành viên trong xã hội được chia đều như nhau",
        "Tạo điều kiện tối ưu kết hợp người lao động với tư liệu sản xuất, thúc đẩy năng suất",
        "Số lượng văn bản pháp luật điều chỉnh kinh tế được ban hành nhiều nhất"
      ],
      answer: 2,
      explain: "Sự phù hợp thể hiện ở việc kết hợp đúng đắn giữa các yếu tố của lực lượng sản xuất và quan hệ sản xuất, tạo điều kiện tối ưu để người lao động sáng tạo, phát triển sản xuất và nâng cao đời sống."
    },
    {
      id: "TH3-047",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Trong xã hội có đối kháng giai cấp, mâu thuẫn giữa lực lượng sản xuất mới và quan hệ sản xuất cũ lỗi thời được giải quyết bằng con đường tất yếu nào?",
      options: [
        "Đấu tranh giai cấp mà đỉnh cao là cuộc cách mạng xã hội xóa bỏ quan hệ sản xuất cũ",
        "Sự thay đổi ngẫu nhiên của điều kiện tự nhiên và khí hậu toàn cầu",
        "Chỉ cần cải tiến kỹ thuật sản xuất mà không cần thay đổi chế độ xã hội",
        "Thỏa hiệp đạo đức tự nguyện nhường quyền lợi của giai cấp thống trị"
      ],
      answer: 0,
      explain: "Vì quan hệ sản xuất cũ gắn liền với lợi ích sống còn của giai cấp thống trị lỗi thời nên nó không tự mất đi; mâu thuẫn biểu hiện thành đấu tranh giai cấp và được giải quyết bằng cách mạng xã hội."
    },
    {
      id: "TH3-048",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Sự phân biệt chính xác giữa khái niệm \"cơ sở hạ tầng\" trong triết học Mác - Lênin và \"kết cấu hạ tầng\" trong kinh tế học là gì?",
      options: [
        "Cơ sở hạ tầng chỉ tồn tại ở nông thôn, còn kết cấu hạ tầng chỉ có ở các đô thị hiện đại",
        "Cơ sở hạ tầng chỉ hệ thống pháp luật chính trị, còn kết cấu hạ tầng chỉ quan hệ sở hữu đất đai",
        "Hai khái niệm này đồng nhất hoàn toàn về nội hàm trong mọi văn bản khoa học xã hội",
        "Cơ sở hạ tầng chỉ tổng hợp các quan hệ sản xuất, còn kết cấu hạ tầng chỉ công trình vật chất kỹ thuật"
      ],
      answer: 3,
      explain: "Trong triết học Mác - Lênin, cơ sở hạ tầng là tổng hợp các quan hệ sản xuất hợp thành cơ cấu kinh tế xã hội; còn đường sá, điện, nước, viễn thông thuộc phạm trù kết cấu hạ tầng kỹ thuật (một phần của tư liệu lao động)."
    },
    {
      id: "TH3-049",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Tính độc lập tương đối của kiến trúc thượng tầng đối với cơ sở hạ tầng được biểu hiện rõ nhất qua đặc điểm nào?",
      options: [
        "Kiến trúc thượng tầng có thể tồn tại vĩnh viễn mà không cần nền tảng kinh tế",
        "Kiến trúc thượng tầng có quy luật vận động riêng và có thể lạc hậu hoặc tác động mạnh lại kinh tế",
        "Mọi tư tưởng chính trị và tôn giáo đều nảy sinh trực tiếp từ ý muốn cá nhân tách rời đời sống",
        "Khi cơ sở hạ tầng thay đổi thì toàn bộ nghệ thuật và tôn giáo biến mất ngay tức khắc"
      ],
      answer: 1,
      explain: "Tuy do cơ sở hạ tầng quyết định, kiến trúc thượng tầng vẫn có tính độc lập tương đối: nó kế thừa lịch sử, biến đổi không đồng đều và có thể tác động thúc đẩy hoặc kìm hãm mạnh mẽ cơ sở hạ tầng."
    },
    {
      id: "TH3-050",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Khi kiến trúc thượng tầng tác động ngược chiều với quy luật phát triển kinh tế khách quan thì hệ quả biện chứng tất yếu sẽ diễn ra như thế nào?",
      options: [
        "Quy luật kinh tế bị hủy bỏ vĩnh viễn bởi ý chí quyền lực của nhà nước",
        "Cơ sở hạ tầng lập tức thích nghi và phát triển vượt bậc theo ý muốn chủ quan",
        "Kìm hãm kinh tế tạm thời nhưng suy đến cùng kinh tế vẫn mở đường thắng lợi",
        "Xã hội đạt tới trạng thái cân bằng ổn định lâu dài không còn mâu thuẫn"
      ],
      answer: 2,
      explain: "Theo Ph. Ăngghen, quyền lực nhà nước hoặc tư tưởng đi ngược quy luật kinh tế có thể kìm hãm, gây thiệt hại to lớn cho sản xuất, nhưng sớm hay muộn sự tất yếu kinh tế vẫn tự mở đường đi tới thắng lợi."
    },
    {
      id: "TH3-051",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Trong quy luật biện chứng giữa cơ sở hạ tầng và kiến trúc thượng tầng, mối quan hệ giữa kinh tế và chính trị được xác định như thế nào?",
      options: [
        "Kinh tế quyết định chính trị, đồng thời chính trị tập trung lợi ích kinh tế và tác động lại",
        "Kinh tế và chính trị có vai trò ngang nhau, không mặt nào giữ vai trò quyết định",
        "Chính trị chỉ là sản phẩm phụ không có khả năng tác động vào quá trình kinh tế",
        "Chính trị hoàn toàn tách rời kinh tế và quyết định tuyệt đối mọi quy luật kinh tế"
      ],
      answer: 0,
      explain: "Kinh tế (cơ sở hạ tầng) quyết định chính trị (bộ phận cốt lõi của kiến trúc thượng tầng), nhưng chính trị là biểu hiện tập trung của kinh tế và tác động trở lại cực kỳ mạnh mẽ đối với sự phát triển kinh tế."
    },
    {
      id: "TH3-052",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Đặc điểm nổi bật của cơ sở hạ tầng và kiến trúc thượng tầng trong thời kỳ quá độ lên chủ nghĩa xã hội là gì?",
      options: [
        "Chỉ tồn tại duy nhất quan hệ sản xuất công hữu thuần nhất ngay từ ngày đầu giành chính quyền",
        "Cơ cấu kinh tế nhiều thành phần; kiến trúc thượng tầng chủ động xây dựng cơ sở mới",
        "Nhà nước xã hội chủ nghĩa giữ thái độ trung lập, không can thiệp vào định hướng phát triển kinh tế",
        "Xóa bỏ tức khắc toàn bộ mọi yếu tố tư tưởng và thói quen của xã hội cũ chỉ trong một thời gian ngắn"
      ],
      answer: 1,
      explain: "Thời kỳ quá độ có cơ cấu kinh tế nhiều thành phần (quan hệ sản xuất mới, cũ đan xen), trong đó thành phần kinh tế mới từng bước giữ vai trò chủ đạo dưới sự dẫn dắt chủ động của kiến trúc thượng tầng xã hội chủ nghĩa."
    },
    {
      id: "TH3-053",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Vì sao C. Mác coi quan hệ sản xuất là \"bộ xương\" của cơ thể xã hội trong học thuyết hình thái kinh tế - xã hội?",
      options: [
        "Vì quan hệ sản xuất là yếu tố dễ nhận thấy nhất qua kiến trúc xây dựng đô thị",
        "Vì quan hệ sản xuất luôn bất biến qua tất cả các giai đoạn lịch sử nhân loại",
        "Vì quan hệ sản xuất tạo khung cơ cấu kinh tế, quyết định mọi quan hệ xã hội khác",
        "Vì quan hệ sản xuất thay thế hoàn toàn vai trò của lực lượng sản xuất và ý thức"
      ],
      answer: 2,
      explain: "Quan hệ sản xuất hợp thành cơ sở hạ tầng (bộ xương kinh tế) của xã hội, quy định bản chất giai cấp và mọi quan hệ chính trị, pháp quyền, đạo đức, gia đình trên cơ sở đó."
    },
    {
      id: "TH3-054",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Sự thống nhất biện chứng giữa tính tuần tự và tính nhảy vọt \"rút ngắn\" trong quá trình phát triển các hình thái kinh tế - xã hội được lý giải như thế nào?",
      options: [
        "Mọi quốc gia đều bắt buộc phải trải qua tuần tự từng bước, không có ngoại lệ lịch sử",
        "Bất kỳ dân tộc nào cũng có thể bỏ qua mọi hình thái bằng sắc lệnh hành chính",
        "Sự rút ngắn xảy ra hoàn toàn ngẫu nhiên không liên quan đến lực lượng sản xuất",
        "Lịch sử chung vận động tuần tự, song từng dân tộc có thể rút ngắn nhờ điều kiện thời đại"
      ],
      answer: 3,
      explain: "Tính lịch sử - tự nhiên bao hàm cả lôgíc chung phát triển tuần tự từ thấp đến cao của nhân loại lẫn khả năng từng dân tộc cụ thể đi tắt, bỏ qua một hoặc vài giai đoạn nhờ tác động của điều kiện thời đại và nhân tố chủ quan."
    },
    {
      id: "TH3-055",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Nội dung cốt lõi của khái niệm \"bỏ qua\" một hình thái kinh tế - xã hội theo phép biện chứng duy vật là gì?",
      options: [
        "Phủ định sạch trơn mọi thành tựu kỹ thuật và văn hóa mà hình thái cũ đã đạt được",
        "Dùng ý chí chủ quan áp đặt mô hình xã hội cao bất chấp trình độ lực lượng sản xuất",
        "Bỏ qua địa vị thống trị của quan hệ sản xuất và thượng tầng cũ, nhưng kế thừa thành tựu",
        "Sao chép nguyên xi toàn bộ thể chế chính trị và pháp luật của hình thái định bỏ qua"
      ],
      answer: 2,
      explain: "Bỏ qua một chế độ xã hội theo quan điểm biện chứng là bỏ qua việc xác lập vị trí thống trị của quan hệ sản xuất và kiến trúc thượng tầng của chế độ đó, đồng thời kế thừa tinh hoa lực lượng sản xuất, khoa học và quản lý của nhân loại."
    },
    {
      id: "TH3-056",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO2",
      question: "Giá trị khoa học mang tính cách mạng của học thuyết hình thái kinh tế - xã hội trong nhận thức lịch sử thể hiện tập trung ở điểm nào?",
      options: [
        "Xóa bỏ hoàn toàn vai trò năng động của ý thức và hoạt động thực tiễn con người",
        "Giải thích mọi chuyển biến thời đại thông qua phẩm chất đạo đức của các bậc vĩ nhân",
        "Chứng minh tôn giáo là nguồn gốc duy nhất quy định sự phát triển của các dân tộc",
        "Quy mọi biến cố lịch sử phức tạp về động lực khách quan của sản xuất vật chất"
      ],
      answer: 3,
      explain: "Học thuyết hình thái kinh tế - xã hội lần đầu tiên đặt khoa học xã hội trên nền tảng duy vật vững chắc, chỉ ra nguồn gốc khách quan của lịch sử từ sản xuất vật chất và các quy luật kinh tế - xã hội."
    },
    {
      id: "TH3-057",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO3",
      question: "Thực tiễn Việt Nam trước Đổi mới (1986) gặp khó khăn kinh tế vì áp đặt mô hình sở hữu công hữu thuần nhất, bao cấp khi trình độ lực lượng sản xuất còn thấp kém và không đồng đều. Đổi mới kinh tế nhiều thành phần từ năm 1986 là sự vận dụng trực tiếp quy luật nào?",
      options: [
        "Quy luật quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất",
        "Quy luật tuần hoàn khép kín của tự nhiên",
        "Quy luật đồng nhất kiến trúc thượng tầng với dân số",
        "Quy luật phủ định sạch trơn mọi thành phần kinh tế"
      ],
      answer: 0,
      explain: "Phát triển nền kinh tế nhiều thành phần, đa dạng hóa hình thức sở hữu và phân phối theo lao động, hiệu quả kinh tế chính là nhằm tạo ra các quan hệ sản xuất phù hợp với trình độ lực lượng sản xuất nhiều tầng nấc của nước ta."
    },
    {
      id: "TH3-058",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO3",
      question: "Trong chiến lược phát triển của một quốc gia hoặc doanh nghiệp công nghệ, việc chú trọng song song đầu tư máy móc hiện đại và đào tạo nâng cao trình độ kỹ năng cho đội ngũ nhân sự là vận dụng triết lý nào?",
      options: [
        "Chỉ coi trọng vốn tài chính mà xem nhẹ người lao động",
        "Phát triển đồng bộ cả hai mặt vật chất kỹ thuật và nhân tố con người trong lực lượng sản xuất",
        "Tách rời kiến trúc thượng tầng khỏi cơ sở hạ tầng",
        "Giảm vai trò của tri thức khoa học trong sản xuất"
      ],
      answer: 1,
      explain: "Lực lượng sản xuất gồm người lao động và tư liệu sản xuất. Công nghệ dù hiện đại đến đâu cũng cần người lao động có tri thức, kỹ năng làm chủ thì mới tạo ra năng suất và chất lượng cao."
    },
    {
      id: "TH3-059",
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
      id: "TH3-060",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO3",
      question: "Một doanh nghiệp sản xuất phần mềm quyết định ứng dụng trí tuệ nhân tạo vào lập trình đồng thời tái cấu trúc quy trình làm việc phẳng và chia sẻ cổ phần thưởng cho kỹ sư. Biện pháp này vận dụng trực tiếp bài học nào?",
      options: [
        "Cải tiến đồng bộ công cụ lao động đi đôi với đổi mới quản lý và phân phối",
        "Tách rời quan hệ phân phối khỏi hiệu quả sử dụng công cụ lao động mới",
        "Chỉ tập trung nâng cấp phần cứng mà giữ nguyên cơ chế quản lý hành chính cũ",
        "Thay thế hoàn toàn vai trò sáng tạo của người lao động bằng thuật toán máy tính"
      ],
      answer: 0,
      explain: "Khi công cụ lao động (trí tuệ nhân tạo) và trình độ nhân sự phát triển, doanh nghiệp phải đồng thời đổi mới quan hệ tổ chức quản lý (mô hình phẳng) và quan hệ phân phối (cổ phần thưởng) cho phù hợp để giải phóng sức sáng tạo."
    },
    {
      id: "TH3-061",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO3",
      question: "Khi chuyển đổi số một nhà máy truyền thống, việc nhập khẩu dây chuyền robot tự động nhưng vẫn duy trì chế độ trả lương bình quân cào bằng sẽ dẫn đến hệ quả nào theo quy luật lực lượng sản xuất - quan hệ sản xuất?",
      options: [
        "Tự động thúc đẩy công nhân tích cực học tập vận hành công nghệ mới",
        "Biến quan hệ phân phối cào bằng thành động lực cao nhất của năng suất",
        "Chứng minh công nghệ tự động hóa hoàn toàn không cần sự phối hợp quản lý",
        "Làm triệt tiêu động lực người lao động, kìm hãm hiệu quả của công nghệ mới"
      ],
      answer: 3,
      explain: "Quan hệ phân phối cào bằng không phản ánh đóng góp chất xám là quan hệ sản xuất lạc hậu, làm mất kích thích vật chất đối với người lao động và kìm hãm việc phát huy sức mạnh của công nghệ hiện đại."
    },
    {
      id: "TH3-062",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO3",
      question: "Trong quản trị một tập đoàn đa ngành, vì sao việc tái cơ cấu bộ máy quản lý cồng kềnh, nhiều tầng nấc trung gian thường được tiến hành ngay sau khi áp dụng hệ thống quản trị dữ liệu tập trung?",
      options: [
        "Để gia tăng số lượng chức danh lãnh đạo nhằm kiểm soát chặt chẽ nhân viên",
        "Để quan hệ tổ chức quản lý phù hợp với trình độ công cụ quản trị hiện đại",
        "Vì quan hệ phân phối không có tác động gì đến tốc độ điều hành doanh nghiệp",
        "Vì công nghệ dữ liệu làm mất đi hoàn toàn vai trò sở hữu tư liệu sản xuất"
      ],
      answer: 1,
      explain: "Công cụ kỹ thuật quản trị số hóa nâng cao trình độ lực lượng sản xuất đòi hỏi quan hệ tổ chức quản lý phải tinh gọn, linh hoạt tương ứng để tăng tốc độ ra quyết định và hiệu quả sản xuất kinh doanh."
    },
    {
      id: "TH3-063",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO3",
      question: "Nhận thức đúng vai trò khoa học trở thành lực lượng sản xuất trực tiếp, sinh viên các ngành kỹ thuật và kinh tế cần ưu tiên định hướng học tập nào sau đây?",
      options: [
        "Chủ động nghiên cứu khoa học, làm chủ công nghệ mới và gắn lý thuyết với thực tiễn",
        "Chỉ học thuộc lòng giáo trình cũ để vượt qua các kỳ thi trắc nghiệm định kỳ",
        "Chờ đợi tốt nghiệp rồi mới bắt đầu tiếp cận các công cụ số và kỹ năng nghề nghiệp",
        "Tách rời kiến thức chuyên môn khỏi khả năng ứng dụng vào quy trình sản xuất thực tế"
      ],
      answer: 0,
      explain: "Khi tri thức khoa học kết tinh trực tiếp vào sản xuất, người lao động chất lượng cao phải nắm vững tri thức khoa học, năng lực nghiên cứu đổi mới và kỹ năng công nghệ để chuyển hóa tri thức thành giá trị thực tiễn."
    },
    {
      id: "TH3-064",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO3",
      question: "Chính sách thúc đẩy hệ sinh thái khởi nghiệp đổi mới sáng tạo và bảo hộ quyền sở hữu trí tuệ ở Việt Nam hiện nay vận dụng trực tiếp luận điểm triết học nào?",
      options: [
        "Sản xuất tinh thần tách rời hoàn toàn với sự phát triển của nền kinh tế hàng hóa",
        "Khoa học công nghệ trở thành lực lượng sản xuất trực tiếp tạo ra sản phẩm đặc biệt",
        "Công cụ lao động thủ công vẫn giữ vai trò quyết định trong kỷ nguyên kinh tế số",
        "Chỉ cần phát triển sở hữu nhà nước mà không cần khuyến khích sáng chế cá nhân"
      ],
      answer: 1,
      explain: "Trong nền kinh tế tri thức, phát minh, sáng chế và bí quyết công nghệ trở thành hàng hóa đặc biệt và lực lượng sản xuất trực tiếp, nên bảo hộ sở hữu trí tuệ và khuyến khích đổi mới sáng tạo là đòn bẩy tất yếu."
    },
    {
      id: "TH3-065",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO3",
      question: "Khi phân tích hiện tượng một số quy định hành chính lỗi thời gây ách tắc giải ngân vốn đầu tư công và làm chậm tăng trưởng kinh tế địa phương, ta đang vận dụng nội dung nào?",
      options: [
        "Cơ sở hạ tầng quyết định tức thời mọi thay đổi của văn hóa truyền thống",
        "Lực lượng sản xuất tự động xóa bỏ bộ máy quản lý hành chính nhà nước",
        "Tâm lý xã hội quyết định hoàn toàn năng lực sản xuất vật chất của địa phương",
        "Kiến trúc thượng tầng lạc hậu kìm hãm sự phát triển của cơ sở hạ tầng"
      ],
      answer: 3,
      explain: "Thủ tục hành chính và cơ chế pháp quy thuộc kiến trúc thượng tầng; khi chúng lỗi thời, cứng nhắc thì tác động ngược chiều, kìm hãm sự vận động của cơ sở hạ tầng và tăng trưởng kinh tế."
    },
    {
      id: "TH3-066",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO3",
      question: "Trong quá trình xây dựng văn hóa doanh nghiệp và đạo đức kinh doanh minh bạch để tạo niềm tin cho đối tác, nâng cao hiệu quả kinh tế dài hạn, doanh nghiệp đã vận dụng nguyên lý nào?",
      options: [
        "Đạo đức kinh doanh là yếu tố vật chất quyết định cấu trúc sở hữu tư liệu sản xuất",
        "Thị trường tự do có thể vận hành bền vững mà không cần bất kỳ chuẩn mực giá trị nào",
        "Tính độc lập tương đối và vai trò thúc đẩy kinh tế của các yếu tố tư tưởng",
        "Văn hóa doanh nghiệp hoàn toàn tách biệt khỏi lợi ích vật chất của người lao động"
      ],
      answer: 2,
      explain: "Hệ thống giá trị văn hóa, đạo đức kinh doanh thuộc lĩnh vực tinh thần - thượng tầng; khi phù hợp với yêu cầu phát triển kinh tế, chúng tác động tích cực trở lại, củng cố uy tín và hiệu quả sản xuất kinh doanh."
    },
    {
      id: "TH3-067",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO3",
      question: "Việc Đảng và Nhà nước Việt Nam kiên quyết đấu tranh phòng chống tham nhũng, tiêu cực và \"lợi ích nhóm\" trong hoạch định chính sách kinh tế nhằm trực tiếp giải quyết vấn đề gì theo quy luật cơ sở hạ tầng - kiến trúc thượng tầng?",
      options: [
        "Thay thế hoàn toàn vai trò của thị trường bằng các mệnh lệnh hành chính tập trung",
        "Làm trong sạch bộ máy thượng tầng để bảo vệ và phát triển cơ sở kinh tế lành mạnh",
        "Xóa bỏ tất cả các thành phần kinh tế tư nhân và kinh tế có vốn đầu tư nước ngoài",
        "Chứng minh kiến trúc thượng tầng quyết định hoàn toàn trình độ công cụ lao động"
      ],
      answer: 1,
      explain: "Tham nhũng và lợi ích nhóm làm biến chất thiết chế nhà nước trong kiến trúc thượng tầng, bóp méo cạnh tranh và thất thoát nguồn lực; làm trong sạch bộ máy giúp kiến trúc thượng tầng thúc đẩy cơ sở kinh tế phát triển đúng hướng."
    },
    {
      id: "TH3-068",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO3",
      question: "Định hướng đẩy mạnh công nghiệp hóa, hiện đại hóa gắn với phát triển kinh tế tri thức và kinh tế xanh ở Việt Nam hiện nay nhằm giải quyết nhiệm vụ cốt lõi nào?",
      options: [
        "Thu hẹp quy mô giao lưu thương mại quốc tế để quay về mô hình kinh tế tự cung tự cấp",
        "Xây dựng kiến trúc thượng tầng xã hội chủ nghĩa mà không cần phát triển công nghệ hiện đại",
        "Duy trì tỷ trọng lao động nông nghiệp thủ công ở mức cao để giữ ổn định việc làm xã hội",
        "Nâng cao nhanh trình độ lực lượng sản xuất tạo nền tảng cho chủ nghĩa xã hội"
      ],
      answer: 3,
      explain: "Nước ta đi lên chủ nghĩa xã hội từ điểm xuất phát lực lượng sản xuất thấp, nên công nghiệp hóa, hiện đại hóa gắn với kinh tế tri thức là con đường tất yếu để xây dựng cơ sở vật chất - kỹ thuật hiện đại cho xã hội mới."
    },
    {
      id: "TH3-069",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO3",
      question: "Trong quá trình chuyển dịch cơ cấu lao động từ nông nghiệp sang công nghiệp công nghệ cao và dịch vụ số ở nước ta, giải pháp nào phù hợp nhất với phương pháp luận của quy luật lực lượng sản xuất?",
      options: [
        "Giữ nguyên trình độ tay nghề cũ và chỉ dùng biện pháp hành chính điều chuyển nhân lực",
        "Hạn chế áp dụng tự động hóa để bảo vệ phương thức sản xuất tiểu nông truyền thống",
        "Đầu tư đào tạo lại kỹ năng số cho lao động đi đôi với hiện đại hóa công cụ sản xuất",
        "Chỉ nhập khẩu thiết bị hiện đại từ nước ngoài mà không cần nâng cao chất lượng nhân lực"
      ],
      answer: 2,
      explain: "Vì người lao động là nhân tố hàng đầu và công cụ lao động là yếu tố động nhất, chuyển dịch cơ cấu kinh tế phải gắn chặt đào tạo nâng cao trình độ người lao động với đổi mới công nghệ."
    },
    {
      id: "TH3-070",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO3",
      question: "Việc các doanh nghiệp Việt Nam tiếp thu chuẩn mực quản trị hiện đại và công nghệ sạch từ các nền kinh tế tư bản phát triển để nâng cao năng lực cạnh tranh thể hiện đúng tinh thần nào?",
      options: [
        "Kế thừa thành tựu lực lượng sản xuất, quản lý trong quá trình bỏ qua",
        "Phủ định sạch trơn mọi giá trị văn hóa và bản sắc quản lý truyền thống của dân tộc",
        "Sao chép rập khuôn hoàn toàn thể chế chính trị và pháp luật của các nước phương Tây",
        "Chấp nhận xác lập địa vị thống trị của quan hệ sản xuất tư bản chủ nghĩa ở Việt Nam"
      ],
      answer: 0,
      explain: "Con đường bỏ qua chế độ tư bản chủ nghĩa ở Việt Nam đòi hỏi biết tiếp thu, kế thừa những thành tựu mà nhân loại đã đạt được dưới chủ nghĩa tư bản, đặc biệt về khoa học - công nghệ và quản lý hiện đại."
    },
    {
      id: "TH3-071",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO3",
      question: "Khi hội nhập sâu vào chuỗi giá trị toàn cầu, việc Việt Nam chủ động tham gia các hiệp định thương mại tự do thế hệ mới kết hợp cải cách thể chế trong nước là sự vận dụng quan điểm nào?",
      options: [
        "Chờ lực lượng sản xuất phát triển xong hoàn toàn rồi mới tham gia giao lưu quốc tế",
        "Từ bỏ định hướng xã hội chủ nghĩa để hòa tan vào hệ thống kinh tế tư bản chủ nghĩa",
        "Phát triển kinh tế độc lập hoàn toàn bằng cách đóng cửa thị trường nội địa",
        "Tận dụng nhân tố thời đại và hoàn thiện quan hệ sản xuất để phát triển lực lượng sản xuất"
      ],
      answer: 3,
      explain: "Hội nhập quốc tế tận dụng nguồn lực công nghệ, vốn, thị trường của thời đại giúp rút ngắn khoảng cách phát triển lực lượng sản xuất, đồng thời cải cách thể chế giúp quan hệ sản xuất và thượng tầng phù hợp hơn."
    },
    {
      id: "TH3-072",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO3",
      question: "Một địa phương ép buộc các hộ nông dân sản xuất nhỏ lẻ phải sáp nhập tức khắc vào hợp tác xã quy mô lớn bằng mệnh lệnh hành chính khi máy móc, trình độ quản lý còn yếu kém. Sai lầm này vi phạm nguyên tắc nào?",
      options: [
        "Nguyên tắc khuyến khích tối đa tính tự phát của kinh tế cá thể ở nông thôn",
        "Nguyên tắc ưu tiên tuyệt đối sản xuất tinh thần trước sản xuất vật chất cơ bản",
        "Thiết lập quan hệ sản xuất mới phải căn cứ trình độ lực lượng sản xuất",
        "Nguyên tắc tách rời hoàn toàn quyền sử dụng đất khỏi công tác tổ chức quản lý"
      ],
      answer: 2,
      explain: "Giáo trình nhấn mạnh: muốn xóa bỏ quan hệ sản xuất cũ, thiết lập quan hệ sản xuất mới phải căn cứ từ trình độ phát triển của lực lượng sản xuất chứ không phải kết quả của mệnh lệnh hành chính chủ quan duy ý chí."
    },
    {
      id: "TH3-073",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO5",
      question: "Trước luận điểm xuyên tạc: \"Việt Nam chọn con đường đi lên chủ nghĩa xã hội bỏ qua chế độ tư bản chủ nghĩa là trái với quy luật lịch sử - tự nhiên của C. Mác\", bạn phản biện và bảo vệ quan điểm của Đảng ta như thế nào?",
      options: [
        "Thừa nhận Việt Nam buộc phải phát triển đầy đủ giai đoạn chủ nghĩa tư bản thống trị rồi mới được nghĩ đến chủ nghĩa xã hội",
        "Khẳng định quy luật lịch sử - tự nhiên không buộc mọi dân tộc đi tuần tự giống hệt nhau; trong điều kiện thời đại mới, việc Việt Nam \"bỏ qua chế độ TBCN\" là bỏ qua việc xác lập vị trí thống trị của QHSX và KTTT TBCN, nhưng vẫn tiếp thu, kế thừa những thành tựu khoa học - công nghệ, quản lý và kinh tế thị trường mà nhân loại đạt được dưới CNTB để phát triển nhanh LLSX",
        "Cho rằng Việt Nam bỏ qua toàn bộ mọi thành tựu kinh tế, kỹ thuật của thế giới tư bản",
        "Phủ nhận hoàn toàn tính khách quan của các quy luật kinh tế - xã hội"
      ],
      answer: 1,
      explain: "Đại hội IX và các kỳ Đại hội Đảng xác định rõ: bỏ qua chế độ TBCN là bỏ qua việc xác lập vị trí thống trị của quan hệ sản xuất và kiến trúc thượng tầng tư bản chủ nghĩa, đồng thời kế thừa những thành tựu mà nhân loại đạt được dưới chế độ TBCN (đặc biệt là khoa học, công nghệ và kinh nghiệm quản lý) để phát triển nhanh lực lượng sản xuất, xây dựng nền kinh tế hiện đại."
    },
    {
      id: "TH3-074",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO5",
      question: "Để bảo vệ quan điểm phát triển nền kinh tế thị trường định hướng xã hội chủ nghĩa nhiều thành phần của Đảng và Nhà nước Việt Nam trước ý kiến cho rằng \"chấp nhận kinh tế tư nhân là đi chệch định hướng XHCN\", luận điểm nào chuẩn xác nhất?",
      options: [
        "Trong thời kỳ quá độ có trình độ LLSX chưa đồng đều, việc phát huy mọi thành phần kinh tế (trong đó kinh tế nhà nước giữ vai trò chủ đạo, kinh tế tư nhân là một động lực quan trọng) là tuân thủ quy luật QHSX phù hợp với trình độ LLSX nhằm giải phóng sức sản xuất và nâng cao đời sống nhân dân",
        "Kinh tế tư nhân sẽ tự động thay thế vai trò định hướng của Nhà nước pháp quyền XHCN",
        "Chỉ kinh tế nhà nước mới được phép tồn tại trong suốt thời kỳ quá độ",
        "Phát triển kinh tế không cần gắn với tiến bộ và công bằng xã hội"
      ],
      answer: 0,
      explain: "Theo quy luật QHSX phù hợp với trình độ LLSX, nền kinh tế thị trường định hướng XHCN ở Việt Nam có nhiều hình thức sở hữu, nhiều thành phần kinh tế bình đẳng trước pháp luật nhằm giải phóng mọi tiềm năng phát triển lực lượng sản xuất dưới sự quản lý của Nhà nước pháp quyền XHCN."
    },
    {
      id: "TH3-075",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO5",
      question: "Trước quan điểm \"kinh tế thị trường thuần túy tự nó sẽ giải quyết mọi vấn đề xã hội, nên vai trò quản lý của Nhà nước và định hướng chính trị là thừa thãi\", bạn phê phán luận điểm sai lầm nào dưới góc độ triết học Mác - Lênin?",
      options: [
        "Sai lầm tuyệt đối hóa vai trò của kiến trúc thượng tầng chính trị và pháp luật",
        "Sai lầm duy vật tầm thường tuyệt đối hóa kinh tế, phủ nhận vai trò thượng tầng",
        "Sai lầm thần bí hóa vai trò của hệ thống đạo đức truyền thống trong đời sống",
        "Sai lầm cường điệu hóa vai trò của người lao động trong lực lượng sản xuất xã hội"
      ],
      answer: 1,
      explain: "Tuyệt đối hóa kinh tế mà hạ thấp, phủ nhận vai trò năng động của kiến trúc thượng tầng (Nhà nước, pháp luật, chính trị) là sai lầm của chủ nghĩa duy vật tầm thường, dễ dẫn đến bất bình đẳng và khủng hoảng thị trường."
    },
    {
      id: "TH3-076",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO5",
      question: "Trước khuynh hướng chủ quan duy ý chí cho rằng chỉ cần có quyết tâm chính trị cao và ban hành nghị quyết là có thể ngay lập tức xây dựng xong quan hệ sản xuất xã hội chủ nghĩa thuần nhất bất chấp thực trạng kinh tế thấp kém, luận điểm phản biện chuẩn xác nhất là gì?",
      options: [
        "Chính trị hoàn toàn không có khả năng tác động đến sự phát triển của nền kinh tế",
        "Mọi hình thức sở hữu tư liệu sản xuất đều ngang bằng nhau ở mọi thời đại lịch sử",
        "Cơ sở hạ tầng phải tự động phục tùng mọi mệnh lệnh chủ quan của bộ máy nhà nước",
        "Mọi cải biến quan hệ sản xuất và thượng tầng phải xuất phát từ quy luật lực lượng sản xuất"
      ],
      answer: 3,
      explain: "Tuyệt đối hóa chính trị, bất chấp trình độ thực tế của lực lượng sản xuất sẽ rơi vào chủ quan duy ý chí; thực tiễn lịch sử chứng minh quan hệ sản xuất vượt trước giả tạo sẽ kìm hãm sản xuất và dẫn tới khủng hoảng."
    },
    {
      id: "TH3-077",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO5",
      question: "Để bác bỏ các học thuyết phương Tây hiện đại (như thuyết \"các giai đoạn tăng trưởng kinh tế\" hay thuyết \"làn sóng văn minh\") cho rằng chỉ cần phân chia xã hội theo trình độ công nghệ là đủ thay thế học thuyết hình thái kinh tế - xã hội, cần chỉ rõ hạn chế bản chất nào của chúng?",
      options: [
        "Chúng chỉ xem xét phiến diện kỹ thuật mà che đậy bản chất sở hữu và mâu thuẫn giai cấp",
        "Chúng quá đề cao vai trò của quan hệ phân phối bình quân trong sản xuất công nghiệp",
        "Chúng tuyệt đối hóa vai trò của cách mạng vô sản trong thay đổi chế độ xã hội",
        "Chúng phủ nhận hoàn toàn vai trò của khoa học kỹ thuật đối với năng suất lao động"
      ],
      answer: 0,
      explain: "Các thuyết kỹ trị, tăng trưởng hay làn sóng văn minh chỉ dựa vào công nghệ hoặc tiêu dùng mà lảng tránh vấn đề quan hệ sở hữu tư liệu sản xuất và bản chất bóc lột giai cấp trong chủ nghĩa tư bản."
    },
    {
      id: "TH3-078",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO5",
      question: "Trước luận điểm của F. Fukuyama tuyên bố \"sự cáo chung của lịch sử\" với hàm ý chủ nghĩa tư bản tự do là hình thái kinh tế - xã hội cuối cùng, bất biến của nhân loại, quan điểm Mác - Lênin phản biện như thế nào?",
      options: [
        "Lịch sử đã dừng lại kể từ khi cuộc cách mạng công nghiệp lần thứ nhất kết thúc",
        "Mâu thuẫn xã hội trong chủ nghĩa tư bản chỉ có thể giải quyết bằng niềm tin tôn giáo",
        "Lực lượng sản xuất xã hội hóa tiếp tục mâu thuẫn với sở hữu tư nhân tư bản",
        "Chế độ tư bản chủ nghĩa hiện đại không còn tồn tại bất kỳ khủng hoảng chu kỳ nào nữa"
      ],
      answer: 2,
      explain: "Lực lượng sản xuất không bao giờ ngừng phát triển với trình độ xã hội hóa ngày càng cao, làm mâu thuẫn với chế độ chiếm hữu tư nhân tư bản chủ nghĩa ngày càng sâu sắc; do đó lịch sử không thể dừng lại ở chủ nghĩa tư bản."
    },
    {
      id: "TH3-079",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO5",
      question: "Trước luận điệu xuyên tạc cho rằng \"sự sụp đổ của mô hình chủ nghĩa xã hội ở Liên Xô và Đông Âu chứng tỏ học thuyết hình thái kinh tế - xã hội đã lỗi thời\", cách phản biện khoa học chuẩn xác nhất là gì?",
      options: [
        "Đó là bằng chứng cho thấy các quy luật kinh tế khách quan không tồn tại trong lịch sử",
        "Đó là sự sụp đổ của mô hình cụ thể vi phạm quy luật khách quan, không phải lỗi của học thuyết",
        "Vì các nước Đông Âu đã phát triển lực lượng sản xuất vượt quá xa so với mức cần thiết",
        "Học thuyết hình thái kinh tế - xã hội chỉ đúng với các nước công nghiệp Tây Âu thế kỷ XIX"
      ],
      answer: 1,
      explain: "Sự khủng hoảng và sụp đổ ở Liên Xô, Đông Âu bắt nguồn từ việc duy trì quá lâu mô hình kế hoạch hóa tập trung cứng nhắc, tách rời quy luật quan hệ sản xuất phù hợp lực lượng sản xuất và chậm đổi mới, chứ không phủ nhận tính chân lý của học thuyết Mác."
    },
    {
      id: "TH3-080",
      chapter: 3,
      topic: "3.1. Học thuyết hình thái kinh tế - xã hội",
      level: "CLO5",
      question: "Trước luận điệu đòi Việt Nam phải thực hiện \"đa nguyên chính trị, đa đảng đối lập\" để phù hợp với nền kinh tế nhiều thành phần, lập luận nào bảo vệ đúng đắn đường lối đổi mới của Đảng ta?",
      options: [
        "Phát triển kinh tế nhiều thành phần không cần có sự quản lý của Nhà nước pháp quyền",
        "Kiến trúc thượng tầng phải sao chép cơ học cấu trúc đa đảng của mọi thành phần kinh tế",
        "Đổi mới chính trị phải đi trước và thay thế hoàn toàn nhiệm vụ phát triển lực lượng sản xuất",
        "Đổi mới kinh tế là trọng tâm, kết hợp giữ ổn định chính trị dưới sự lãnh đạo của Đảng"
      ],
      answer: 3,
      explain: "Cơ sở hạ tầng quyết định kiến trúc thượng tầng thông qua quan hệ sản xuất chủ đạo và nhu cầu ổn định phát triển; ở Việt Nam, lấy đổi mới kinh tế làm trọng tâm đồng thời từng bước đổi mới chính trị dưới sự lãnh đạo của Đảng Cộng sản đảm bảo giữ vững định hướng xã hội chủ nghĩa và phát triển bền vững."
    },
    {
      id: "TH3-081",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO1",
      question: "Trong tác phẩm \"Sáng kiến vĩ đại\", đặc trưng cơ bản nhất quyết định sự khác biệt giữa các giai cấp trong định nghĩa của V.I. Lênin là gì?",
      options: [
        "Sự khác nhau về trình độ học vấn và nghề nghiệp",
        "Sự khác nhau về mức thu nhập thuần túy bằng tiền",
        "Địa vị khác nhau của các tập đoàn người trong một hệ thống sản xuất xã hội nhất định, đặc biệt là quan hệ sở hữu đối với tư liệu sản xuất",
        "Sự khác nhau về độ tuổi và khu vực cư trú"
      ],
      answer: 2,
      explain: "V.I. Lênin định nghĩa giai cấp dựa trên 4 dấu hiệu kinh tế - xã hội, trong đó quan hệ đối với tư liệu sản xuất (quyền sở hữu TLSX) là dấu hiệu cơ bản và giữ vai trò quyết định địa vị của mỗi giai cấp."
    },
    {
      id: "TH3-082",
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
      id: "TH3-083",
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
      id: "TH3-084",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO1",
      question: "Theo giáo trình, dân tộc (nation) được đặc trưng bởi những yếu tố cơ bản nào?",
      options: [
        "Cộng đồng người có chung lãnh thổ, chung phương thức sinh hoạt kinh tế, chung ngôn ngữ, chung nền văn hóa và tâm lý, và có chung một nhà nước",
        "Chỉ cần sống trên cùng một châu lục và nói cùng một thứ tiếng",
        "Là tập hợp những người có cùng một tôn giáo duy nhất",
        "Chỉ bao gồm một giai cấp thống trị duy nhất"
      ],
      answer: 0,
      explain: "Dân tộc là cộng đồng người ổn định hợp thành nhân dân một nước, có 5 đặc trưng cơ bản: chung một vùng lãnh thổ ổn định, chung phương thức sinh hoạt kinh tế, chung ngôn ngữ giao tiếp, chung nền văn hóa - tâm lý và chung một nhà nước."
    },
    {
      id: "TH3-085",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO1",
      question: "Tác phẩm nào của V.I. Lênin đã đưa ra định nghĩa khoa học hoàn chỉnh nhất về giai cấp?",
      options: [
        "Nhà nước và cách mạng (1917)",
        "Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán (1909)",
        "Bút ký triết học (1914 - 1916)",
        "Sáng kiến vĩ đại (1919)"
      ],
      answer: 3,
      explain: "Trong tác phẩm 'Sáng kiến vĩ đại' viết năm 1919, V.I. Lênin đã đưa ra định nghĩa kinh điển và hoàn chỉnh về giai cấp dựa trên cơ sở kinh tế - xã hội."
    },
    {
      id: "TH3-086",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO1",
      question: "Theo định nghĩa giai cấp của V.I. Lênin, hệ quả xã hội trực tiếp của sự khác biệt về địa vị kinh tế giữa các tập đoàn người trong lịch sử là gì?",
      options: [
        "Mọi tập đoàn người đều tự động xóa bỏ sự phân công lao động xã hội",
        "Các tập đoàn người hình thành các hệ thống tôn giáo hoàn toàn đối lập nhau",
        "Tập đoàn người này có thể chiếm đoạt lao động của tập đoàn người khác",
        "Các tập đoàn người không thể cùng sử dụng một ngôn ngữ giao tiếp chung"
      ],
      answer: 2,
      explain: "V.I. Lênin khẳng định giai cấp là những tập đoàn người, mà tập đoàn này thì có thể chiếm đoạt lao động của tập đoàn khác do có địa vị khác nhau trong một chế độ kinh tế - xã hội nhất định."
    },
    {
      id: "TH3-087",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO1",
      question: "Trong bức thư gửi G. Vây-đơ-mai-ơ (1852), C. Mác khẳng định điểm mới cốt lõi của ông trong học thuyết về giai cấp và đấu tranh giai cấp là gì?",
      options: [
        "Là người đầu tiên phát hiện ra sự tồn tại của các giai cấp trong xã hội",
        "Khẳng định đấu tranh giai cấp chỉ diễn ra trong phương thức sản xuất tư bản",
        "Chứng minh đấu tranh giai cấp tất yếu dẫn đến chuyên chính vô sản",
        "Chứng minh nguồn gốc của giai cấp xuất phát từ bản tính tự nhiên của con người"
      ],
      answer: 2,
      explain: "C. Mác nêu rõ ông không phải người đầu tiên phát hiện ra giai cấp hay đấu tranh giai cấp; cống hiến mới của ông là chứng minh sự tồn tại giai cấp gắn với giai đoạn lịch sử của sản xuất, đấu tranh giai cấp tất yếu dẫn tới chuyên chính vô sản để tiến tới xã hội không giai cấp."
    },
    {
      id: "TH3-088",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO1",
      question: "Tiền đề vật chất trực tiếp làm xuất hiện khả năng người này chiếm đoạt lao động của người khác vào cuối thời kỳ cộng sản nguyên thủy là gì?",
      options: [
        "Sự gia tăng năng suất lao động tạo ra sản phẩm dư thừa tương đối",
        "Sự hình thành các quốc gia dân tộc thống nhất về ngôn ngữ và lãnh thổ",
        "Sự ra đời của nền đại công nghiệp cơ khí thay thế lao động thủ công",
        "Sự xuất hiện của các học thuyết triết học biện chứng ở phương Đông cổ đại"
      ],
      answer: 0,
      explain: "Khi lực lượng sản xuất phát triển, năng suất lao động tăng lên làm xuất hiện 'của dư' (sản phẩm dư thừa tương đối), đây là tiền đề khách quan cho việc chiếm đoạt lao động thặng dư."
    },
    {
      id: "TH3-089",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO1",
      question: "Quá trình hình thành giai cấp đầu tiên trong lịch sử diễn ra thông qua hai con đường cơ bản nào?",
      options: [
        "Mở rộng giao thương hàng hải quốc tế và ban hành hiến pháp dân chủ tư sản",
        "Phân hóa nội bộ cộng đồng nguyên thủy và chiến tranh cướp bóc, bắt tù binh làm nô lệ",
        "Truyền bá các học thuyết tôn giáo mới và phân chia lại lãnh thổ giữa các bộ tộc",
        "Cải cách ruộng đất của nhà nước phong kiến và công nghiệp hóa nông nghiệp"
      ],
      answer: 1,
      explain: "Lịch sử chứng minh giai cấp hình thành theo hai con đường: một là sự phân hóa giàu nghèo trong nội bộ công xã thị tộc (do lợi dụng chức quyền phân phối), hai là chiến tranh giữa các bộ lạc biến tù binh thành nô lệ."
    },
    {
      id: "TH3-090",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO1",
      question: "Kết cấu xã hội - giai cấp trong một xã hội có giai cấp điển hình thường bao gồm những bộ phận nào?",
      options: [
        "Các tổ chức chính trị - xã hội, các nghiệp đoàn lao động và các hội đồng tôn giáo",
        "Các thị tộc huyết thống, các bộ lạc du mục và các công xã nông thôn tự quản",
        "Chỉ gồm duy nhất hai giai cấp đối kháng là giai cấp thống trị và giai cấp bị trị",
        "Các giai cấp cơ bản, các giai cấp không cơ bản và các tầng lớp xã hội trung gian"
      ],
      answer: 3,
      explain: "Theo chủ nghĩa duy vật lịch sử, kết cấu xã hội - giai cấp bao gồm các giai cấp cơ bản (gắn với phương thức sản xuất thống trị), các giai cấp không cơ bản và các tầng lớp, nhóm xã hội trung gian."
    },
    {
      id: "TH3-091",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO1",
      question: "Trong kết cấu xã hội - giai cấp, thế nào là 'giai cấp cơ bản'?",
      options: [
        "Giai cấp có số lượng dân số chiếm tỷ lệ áp đảo tuyệt đối trong toàn xã hội",
        "Giai cấp gắn liền với phương thức sản xuất đang giữ địa vị thống trị trong xã hội",
        "Giai cấp tồn tại lâu đời nhất, giữ vai trò truyền thống qua mọi thời đại lịch sử",
        "Giai cấp đại diện cho những tàn dư kinh tế còn sót lại từ chế độ xã hội cũ"
      ],
      answer: 1,
      explain: "Giai cấp cơ bản là những giai cấp xuất hiện và tồn tại gắn liền với phương thức sản xuất thống trị của một hình thái kinh tế - xã hội nhất định (như chủ nô - nô lệ, địa chủ - nông dân, tư sản - vô sản)."
    },
    {
      id: "TH3-092",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO1",
      question: "Trong một xã hội có giai cấp, bộ phận nào sau đây được xếp vào nhóm các giai cấp không cơ bản?",
      options: [
        "Hai giai cấp đối lập đại diện cho phương thức sản xuất đang thống trị",
        "Các cộng đồng dân cư gắn kết với nhau thuần túy bằng quan hệ huyết thống",
        "Những giai cấp tàn dư của chế độ cũ và mầm mống của chế độ mới",
        "Đội ngũ trí thức chuyên nghiệp làm việc trong các cơ quan nghiên cứu khoa học"
      ],
      answer: 2,
      explain: "Giai cấp không cơ bản gồm hai bộ phận: những giai cấp là tàn dư của phương thức sản xuất đã lỗi thời và những giai cấp là mầm mống của phương thức sản xuất tương lai."
    },
    {
      id: "TH3-093",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO1",
      question: "Đặc điểm địa vị của tầng lớp trí thức trong kết cấu xã hội - giai cấp là gì?",
      options: [
        "Là một giai cấp cơ bản độc lập, đại diện cho một phương thức sản xuất riêng",
        "Luôn đứng hoàn toàn tách biệt bên ngoài mọi lợi ích kinh tế và chính trị giai cấp",
        "Chỉ xuất hiện và tồn tại trong thời kỳ quá độ lên chủ nghĩa xã hội",
        "Là tầng lớp xã hội trung gian, không đại diện cho một phương thức sản xuất độc lập"
      ],
      answer: 3,
      explain: "Trí thức là một tầng lớp xã hội đặc biệt (chuyên lao động trí óc), không gắn với một phương thức sản xuất độc lập mà phục vụ cho những giai cấp nhất định trong xã hội."
    },
    {
      id: "TH3-094",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO1",
      question: "Theo quan điểm của chủ nghĩa Mác - Lênin, thực chất của đấu tranh giai cấp là gì?",
      options: [
        "Cuộc đấu tranh của giai cấp bị trị chống giai cấp thống trị vì mâu thuẫn lợi ích căn bản",
        "Sự bất đồng quan điểm học thuật thuần túy giữa các trường phái triết học khác nhau",
        "Cuộc cạnh tranh thị trường lành mạnh giữa các doanh nghiệp tư nhân trong nền kinh tế",
        "Xung đột sắc tộc và tôn giáo mang tính bản năng tự nhiên không thể kiểm soát"
      ],
      answer: 0,
      explain: "Thực chất đấu tranh giai cấp là cuộc đấu tranh của quần chúng lao động bị áp bức, bóc lột chống lại giai cấp áp bức, bóc lột nhằm lật đổ ách thống trị và giải quyết mâu thuẫn lợi ích căn bản không thể điều hòa."
    },
    {
      id: "TH3-095",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO1",
      question: "Khi chưa giành được chính quyền, giai cấp vô sản tiến hành đấu tranh giai cấp thông qua ba hình thức cơ bản nào?",
      options: [
        "Đấu tranh kinh tế, đấu tranh chính trị và đấu tranh tư tưởng",
        "Đấu tranh nghị trường, đấu tranh vũ trang và đấu tranh môi trường",
        "Đấu tranh ngoại giao, đấu tranh tôn giáo và đấu tranh sắc tộc",
        "Đấu tranh hành chính, đấu tranh pháp lý và đấu tranh thương mại"
      ],
      answer: 0,
      explain: "Trước khi giành chính quyền, cuộc đấu tranh giai cấp của giai cấp vô sản diễn ra dưới ba hình thức cơ bản là đấu tranh kinh tế, đấu tranh chính trị và đấu tranh tư tưởng."
    },
    {
      id: "TH3-096",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO1",
      question: "Trong ba hình thức đấu tranh cơ bản của giai cấp vô sản trước khi giành được chính quyền, hình thức nào giữ vai trò cao nhất và có ý nghĩa quyết định?",
      options: [
        "Đấu tranh tư tưởng nhằm tuyên truyền học thuyết khoa học",
        "Đấu tranh văn hóa nhằm bảo tồn phong tục tập quán truyền thống",
        "Đấu tranh chính trị nhằm đánh đổ ách thống trị và giành chính quyền",
        "Đấu tranh kinh tế nhằm cải thiện đời sống hằng ngày"
      ],
      answer: 2,
      explain: "Đấu tranh chính trị là hình thức đấu tranh cao nhất của giai cấp vô sản khi chưa có chính quyền, vì chỉ thông qua đấu tranh chính trị mới giải quyết được vấn đề cơ bản của cách mạng là giành chính quyền."
    },
    {
      id: "TH3-097",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO1",
      question: "Hình thức cộng đồng người đầu tiên trong lịch sử nhân loại, hình thành trên cơ sở quan hệ huyết thống với lao động tập thể và phân phối bình quân là gì?",
      options: [
        "Dân tộc",
        "Thị tộc",
        "Bộ tộc",
        "Bộ lạc"
      ],
      answer: 1,
      explain: "Thị tộc là hình thức cộng đồng người đầu tiên trong lịch sử xã hội loài người, gắn kết chặt chẽ trên cơ sở quan hệ huyết thống, có sở hữu chung và lao động tập thể."
    },
    {
      id: "TH3-098",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO1",
      question: "Hình thức cộng đồng người nào xuất hiện khi xã hội đã phân chia giai cấp, gắn với sự ra đời của nhà nước nhưng tính thống nhất kinh tế và lãnh thổ chưa cao?",
      options: [
        "Quốc gia dân tộc hiện đại",
        "Thị tộc",
        "Bộ lạc",
        "Bộ tộc"
      ],
      answer: 3,
      explain: "Bộ tộc hình thành khi xã hội có giai cấp và nhà nước sơ khai ra đời, tập hợp nhiều bộ lạc khác huyết thống trên một vùng lãnh thổ nhất định nhưng chưa đạt độ ổn định cao về kinh tế như dân tộc."
    },
    {
      id: "TH3-099",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO1",
      question: "Trong năm đặc trưng cơ bản của dân tộc (nation), đặc trưng nào tạo nên bản sắc độc đáo, phân biệt dân tộc này với dân tộc khác về đời sống tinh thần?",
      options: [
        "Cộng đồng có hệ thống cơ quan hành chính quản lý thuế khóa chung",
        "Cộng đồng thống nhất về văn hóa, tâm lý và tính cách dân tộc",
        "Cộng đồng thống nhất về phương thức trao đổi hàng hóa",
        "Cộng đồng cùng cư trú trong một khu vực địa lý có biên giới tự nhiên"
      ],
      answer: 1,
      explain: "Văn hóa, tâm lý và tính cách dân tộc là đặc trưng phản ánh đời sống tinh thần chung, tạo nên nét bản sắc độc đáo và sức sống bền vững giúp phân biệt dân tộc này với dân tộc khác."
    },
    {
      id: "TH3-100",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO1",
      question: "Trong triết học Mác - Lênin, khái niệm 'nhân loại' dùng để chỉ cộng đồng người như thế nào?",
      options: [
        "Các dân tộc có chung nguồn gốc ngôn ngữ và truyền thống văn hóa phương Đông",
        "Tập hợp những giai cấp giữ vai trò thống trị qua các hình thái kinh tế - xã hội",
        "Liên minh quân sự giữa các quốc gia phát triển tại khu vực châu Âu",
        "Toàn thể cộng đồng người sống trên Trái Đất, thống nhất bởi bản chất người"
      ],
      answer: 3,
      explain: "Nhân loại là khái niệm chỉ toàn thể cộng đồng người sống trên Trái Đất, không phân biệt giai cấp, dân tộc, tôn giáo hay chủng tộc, gắn kết với nhau bởi bản chất xã hội của con người."
    },
    {
      id: "TH3-101",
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
      id: "TH3-102",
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
      id: "TH3-103",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO2",
      question: "Phân tích mối quan hệ biện chứng giữa giai cấp, dân tộc và nhân loại theo chủ nghĩa duy vật lịch sử, nhận định nào đúng?",
      options: [
        "Giai cấp công nhân có lợi ích căn bản thống nhất với lợi ích dân tộc và xu hướng tiến bộ của nhân loại",
        "Khi giai cấp công nhân giành chính quyền thì khái niệm dân tộc lập tức biến mất",
        "Lợi ích nhân loại trừu tượng đứng tách rời hoàn toàn khỏi vấn đề giai cấp và dân tộc",
        "Lợi ích giai cấp, lợi ích dân tộc và lợi ích nhân loại luôn đối lập tuyệt đối không thể thống nhất"
      ],
      answer: 0,
      explain: "Trong thời đại ngày nay, sự nghiệp giải phóng giai cấp công nhân gắn chặt với giải phóng dân tộc và giải phóng toàn thể nhân loại khỏi áp bức, bất công."
    },
    {
      id: "TH3-104",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO2",
      question: "Vì sao trong bốn dấu hiệu định nghĩa giai cấp của V.I. Lênin, quan hệ đối với tư liệu sản xuất lại giữ vai trò cơ bản và quyết định nhất?",
      options: [
        "Vì đây là dấu hiệu duy nhất tồn tại trong mọi hình thái kinh tế - xã hội không có giai cấp",
        "Vì quan hệ sở hữu tư liệu sản xuất chỉ phản ánh trình độ phát triển của ý thức hệ tôn giáo",
        "Vì quan hệ sở hữu tư liệu sản xuất trực tiếp quy định địa vị tổ chức lao động và phân phối sản phẩm",
        "Vì quan hệ đối với tư liệu sản xuất luôn do pháp luật nhà nước tự ý tạo ra trước khi có kinh tế"
      ],
      answer: 2,
      explain: "Tập đoàn nào nắm giữ tư liệu sản xuất chủ yếu của xã hội thì nắm quyền chi phối quá trình tổ chức quản lý lao động và quyết định phương thức, tỷ lệ phân phối sản phẩm xã hội."
    },
    {
      id: "TH3-105",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO2",
      question: "Phân tích vai trò của lực lượng sản xuất đối với sự tồn tại của giai cấp trong lịch sử cho thấy quy luật biện chứng nào?",
      options: [
        "Lực lượng sản xuất càng phát triển thì sự phân hóa giai cấp càng tồn tại vĩnh viễn không thể xóa bỏ",
        "Sự phát triển của lực lượng sản xuất chỉ ảnh hưởng đến bộ tộc chứ không tác động đến giai cấp",
        "Giai cấp ra đời độc lập hoàn toàn với trình độ công cụ lao động và năng suất của xã hội",
        "Lực lượng sản xuất phát triển chưa cao sinh ra giai cấp nhưng phát triển rất cao sẽ xóa bỏ giai cấp"
      ],
      answer: 3,
      explain: "Theo Ph. Ăngghen, sự phân chia giai cấp bắt nguồn từ trình độ phát triển chưa đủ cao của sản xuất (chỉ mới có của dư tương đối); khi lực lượng sản xuất phát triển đến trình độ rất cao sẽ tạo cơ sở vật chất để xóa bỏ chế độ tư hữu và giai cấp."
    },
    {
      id: "TH3-106",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO2",
      question: "So sánh vai trò lịch sử giữa 'giai cấp tàn dư' và 'giai cấp mầm mống' trong kết cấu xã hội - giai cấp của một thời kỳ chuyển tiếp?",
      options: [
        "Giai cấp tàn dư đại diện cho xu hướng tiến bộ tương lai còn giai cấp mầm mống bảo vệ cái cũ",
        "Giai cấp tàn dư gắn với phương thức sản xuất lỗi thời còn giai cấp mầm mống đại diện cho phương thức mới",
        "Cả hai giai cấp đều không tham gia vào bất kỳ liên minh chính trị hay phong trào xã hội nào",
        "Cả hai giai cấp đều nắm giữ tư liệu sản xuất thống trị và giữ vai trò lãnh đạo nhà nước hiện hành"
      ],
      answer: 1,
      explain: "Trong kết cấu xã hội, giai cấp tàn dư phản ánh lực lượng của phương thức sản xuất cũ đang suy tàn, trong khi giai cấp mầm mống đại diện cho phương thức sản xuất mới đang lên và mang xu hướng phát triển tất yếu."
    },
    {
      id: "TH3-107",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO2",
      question: "Sự khác biệt căn bản giữa liên minh giai cấp mang tính chiến lược và liên minh giai cấp mang tính sách lược là gì?",
      options: [
        "Liên minh chiến lược chỉ kết nạp tầng lớp trí thức, còn liên minh sách lược chỉ tập hợp giai cấp tư sản",
        "Liên minh chiến lược do nhà nước áp đặt cưỡng bức, còn liên minh sách lược dựa trên thỏa thuận kinh tế",
        "Liên minh chiến lược diễn ra ở thời bình, còn liên minh sách lược chỉ hình thành khi có chiến tranh thế giới",
        "Liên minh chiến lược dựa trên lợi ích cơ bản lâu dài, còn liên minh sách lược nhằm mục tiêu tạm thời trước mắt"
      ],
      answer: 3,
      explain: "Liên minh chiến lược là sự liên kết lâu dài trên nền tảng thống nhất lợi ích cơ bản (như liên minh công - nông - trí thức), còn liên minh sách lược mang tính tạm thời nhằm đối phó một kẻ thù chung cụ thể trong giai đoạn nhất định."
    },
    {
      id: "TH3-108",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO2",
      question: "Vì sao chủ nghĩa Mác - Lênin khẳng định đấu tranh giai cấp là một tất yếu khách quan trong xã hội có đối kháng giai cấp?",
      options: [
        "Vì mâu thuẫn lợi ích kinh tế căn bản giữa hai giai cấp đối kháng không thể điều hòa",
        "Vì các chính đảng cách mạng luôn chủ động kích động mâu thuẫn để tìm kiếm quyền lực",
        "Vì bản chất sinh học của loài người luôn mang tính hiếu chiến và tranh giành lãnh thổ",
        "Vì pháp luật của mọi nhà nước đều khuyến khích các giai cấp tiêu diệt lẫn nhau"
      ],
      answer: 0,
      explain: "Đấu tranh giai cấp không phải do ý muốn chủ quan mà bắt nguồn từ mâu thuẫn đối kháng về lợi ích kinh tế - xã hội căn bản giữa các giai cấp có địa vị đối lập trong quan hệ sản xuất."
    },
    {
      id: "TH3-109",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO2",
      question: "Phân tích vai trò của đấu tranh tư tưởng trong ba hình thức đấu tranh của giai cấp vô sản khi chưa giành được chính quyền?",
      options: [
        "Thay thế hoàn toàn đấu tranh kinh tế và đấu tranh chính trị trong mọi tình huống cách mạng",
        "Đánh đổ hệ tư tưởng của giai cấp thống trị và trang bị thế giới quan khoa học cho quần chúng",
        "Chỉ hướng đến mục tiêu tăng tiền lương danh nghĩa và rút ngắn thời gian lao động trong nhà máy",
        "Tạo ra sự hòa hợp tư tưởng giữa giai cấp tư sản và giai cấp vô sản ngay trong chế độ cũ"
      ],
      answer: 1,
      explain: "Đấu tranh tư tưởng có nhiệm vụ đập tan ảnh hưởng của hệ tư tưởng phản động, bảo vệ và truyền bá chủ nghĩa Mác - Lênin, biến lý luận khoa học thành sức mạnh vật chất của quần chúng cách mạng."
    },
    {
      id: "TH3-110",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO2",
      question: "So với thời kỳ chưa giành được chính quyền, đấu tranh giai cấp của giai cấp vô sản sau khi giành được chính quyền có sự thay đổi căn bản nào?",
      options: [
        "Giai cấp vô sản lập tức xóa bỏ mọi hình thức tổ chức nhà nước ngay ngày đầu tiên sau cách mạng",
        "Giai cấp vô sản chỉ còn sử dụng duy nhất hình thức đình công kinh tế để gây sức ép xã hội",
        "Giai cấp vô sản từ địa vị bị trị trở thành giai cấp nắm chính quyền nhà nước",
        "Đấu tranh giai cấp chấm dứt hoàn toàn ngay khi chính quyền mới vừa được thành lập xong"
      ],
      answer: 2,
      explain: "Khi có chính quyền, điều kiện, nội dung và hình thức đấu tranh giai cấp đều thay đổi: giai cấp vô sản dùng chính quyền nhà nước chuyên chính vô sản vừa trấn áp thế lực chống phá, vừa tổ chức xây dựng xã hội mới."
    },
    {
      id: "TH3-111",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO2",
      question: "Trong xã hội có đối kháng giai cấp, vì sao cách mạng xã hội được coi là đỉnh cao của đấu tranh giai cấp?",
      options: [
        "Vì cách mạng xã hội giúp giai cấp thống trị cũ củng cố vĩnh viễn quyền sở hữu tư liệu sản xuất",
        "Vì cách mạng xã hội giải quyết triệt để vấn đề chính quyền, thay thế hình thái kinh tế - xã hội cũ bằng mới",
        "Vì cách mạng xã hội chỉ diễn ra bằng những cuộc thương lượng hòa bình trên bàn đàm phán",
        "Vì cách mạng xã hội chỉ nhằm mục tiêu thay đổi nhân sự trong bộ máy hành chính mà giữ nguyên chế độ cũ"
      ],
      answer: 1,
      explain: "Đấu tranh giai cấp phát triển đến đỉnh cao sẽ bùng nổ thành cách mạng xã hội, lật đổ ách thống trị của giai cấp lỗi thời, giải phóng lực lượng sản xuất và thiết lập quan hệ sản xuất tiến bộ hơn."
    },
    {
      id: "TH3-112",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO2",
      question: "So sánh cộng đồng 'dân tộc' với cộng đồng 'bộ tộc', điểm vượt trội căn bản nhất của dân tộc là gì?",
      options: [
        "Dân tộc không cần đến thiết chế nhà nước và pháp luật thống nhất để duy trì trật tự cộng đồng",
        "Dân tộc được xây dựng thuần túy trên quan hệ huyết thống khép kín của một dòng họ duy nhất",
        "Dân tộc có sự thống nhất cao và bền vững về lãnh thổ, kinh tế, ngôn ngữ, văn hóa và nhà nước",
        "Dân tộc chỉ tồn tại tạm thời trước khi xuất hiện sự phân công lao động xã hội lần thứ nhất"
      ],
      answer: 2,
      explain: "Khác với bộ tộc còn rời rạc về kinh tế và ngôn ngữ địa phương, dân tộc là hình thức cộng đồng người ổn định lâu dài với 5 đặc trưng thống nhất chặt chẽ về lãnh thổ, kinh tế, ngôn ngữ, văn hóa - tâm lý và nhà nước."
    },
    {
      id: "TH3-113",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO2",
      question: "Tại sao ở các nước phương Tây, sự hình thành các dân tộc lại gắn liền trực tiếp với sự ra đời của chủ nghĩa tư bản?",
      options: [
        "Vì kinh tế tư bản đòi hỏi xóa bỏ tình trạng cát cứ phong kiến để thống nhất thị trường và nhà nước quốc gia",
        "Vì giai cấp tư sản phương Tây ngay từ đầu đã xóa bỏ hoàn toàn sự phân hóa giàu nghèo trong dân tộc",
        "Vì người dân phương Tây chỉ biết đến chữ viết và ngôn ngữ chung sau cuộc cách mạng công nghiệp lần ba",
        "Vì phương Tây không bao giờ phải đối mặt với chiến tranh xâm lược từ các quốc gia bên ngoài"
      ],
      answer: 0,
      explain: "Phương thức sản xuất tư bản chủ nghĩa phát triển đòi hỏi một thị trường dân tộc thống nhất, thông thương tự do, thúc đẩy việc xóa bỏ phân quyền cát cứ phong kiến và hình thành các quốc gia dân tộc tư sản ở châu Âu."
    },
    {
      id: "TH3-114",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO2",
      question: "Phân tích bản chất giai cấp cho thấy vì sao lợi ích căn bản của giai cấp công nhân thống nhất với lợi ích dân tộc và nhân loại tiến bộ?",
      options: [
        "Vì giai cấp công nhân chỉ quan tâm đến các quyền lợi dân tộc cục bộ mà bỏ qua mục tiêu giải phóng con người",
        "Vì giai cấp công nhân là tầng lớp nắm giữ toàn bộ quyền sở hữu tư bản tài chính toàn cầu",
        "Vì giai cấp công nhân chủ trương duy trì nguyên trạng sự bóc lột để ổn định tăng trưởng kinh tế",
        "Vì giai cấp công nhân gắn với sản xuất hiện đại, không có lợi ích đối lập nhân dân"
      ],
      answer: 3,
      explain: "Giai cấp công nhân gắn với nền sản xuất đại công nghiệp xã hội hóa cao, không có tư liệu sản xuất riêng để bóc lột ai; giải phóng bản thân mình đồng thời là giải phóng toàn thể nhân dân lao động, dân tộc và nhân loại."
    },
    {
      id: "TH3-115",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO2",
      question: "Khi xem xét mối quan hệ tác động trở lại giữa dân tộc và giai cấp, nhận định nào sau đây phản ánh đúng quan điểm duy vật lịch sử?",
      options: [
        "Đấu tranh giải phóng dân tộc là tiền đề quan trọng để tạo điều kiện cho cuộc đấu tranh giải phóng giai cấp",
        "Vấn đề dân tộc hoàn toàn thụ động và không có bất kỳ ảnh hưởng nào tới cuộc đấu tranh giai cấp",
        "Chỉ cần giải quyết xong xung đột tôn giáo thì cả vấn đề dân tộc lẫn giai cấp sẽ tự động biến mất",
        "Trong mọi hoàn cảnh lịch sử, lợi ích giai cấp luôn tách rời và triệt tiêu mọi bản sắc văn hóa dân tộc"
      ],
      answer: 0,
      explain: "Dân tộc có tính độc lập tương đối và tác động mạnh mẽ trở lại giai cấp: đối với một dân tộc bị áp bức, phải giành độc lập dân tộc trước mới có điều kiện triển khai triệt để sự nghiệp giải phóng giai cấp."
    },
    {
      id: "TH3-116",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO3",
      question: "Trong thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam hiện nay, nội dung chủ yếu của đấu tranh giai cấp được thực hiện thông qua nhiệm vụ nào?",
      options: [
        "Phát động nội chiến vũ trang liên miên trong xã hội",
        "Xóa bỏ ngay lập tức mọi hình thức kinh tế ngoài nhà nước",
        "Thực hiện thắng lợi sự nghiệp công nghiệp hóa, hiện đại hóa, phát triển kinh tế, bảo vệ vững chắc Tổ quốc, đấu tranh chống tham nhũng, tiêu cực và các thế lực thù địch",
        "Đóng cửa hoàn toàn giao lưu văn hóa với thế giới"
      ],
      answer: 2,
      explain: "Trong điều kiện giai cấp công nhân và nhân dân lao động đã nắm chính quyền, đấu tranh giai cấp diễn ra với nội dung và hình thức mới: xây dựng thành công CNXH, thực hiện công bằng xã hội, phòng chống tham nhũng, tiêu cực và làm thất bại âm mưu chống phá."
    },
    {
      id: "TH3-117",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO3",
      question: "Vận dụng quan điểm về liên minh giai cấp và đại đoàn kết dân tộc của chủ nghĩa Mác - Lênin, chính sách xã hội nào ở Việt Nam thể hiện rõ tinh thần đó?",
      options: [
        "Chỉ chăm lo quyền lợi cho cư dân đô thị, bỏ qua vùng đồng bào dân tộc thiểu số",
        "Xây dựng khối liên minh công nhân - nông dân - trí thức làm nền tảng cho đại đoàn kết toàn dân tộc, bình đẳng và tương trợ giữa các dân tộc anh em",
        "Phân biệt đối xử theo thành phần xuất thân trong tiếp cận giáo dục",
        "Tách rời giới trí thức khỏi sự nghiệp phát triển đất nước"
      ],
      answer: 1,
      explain: "Đại đoàn kết toàn dân tộc trên nền tảng liên minh giai cấp công nhân với giai cấp nông dân và đội ngũ trí thức dưới sự lãnh đạo của Đảng là đường lối chiến lược nhất quán của cách mạng Việt Nam."
    },
    {
      id: "TH3-118",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO3",
      question: "Vận dụng nhận thức về vai trò của đội ngũ trí thức trong kết cấu xã hội - giai cấp thời đại kinh tế tri thức, sinh viên hiện nay cần định hướng rèn luyện như thế nào?",
      options: [
        "Chỉ ưu tiên tìm kiếm thu nhập cá nhân mà không cần quan tâm đến trách nhiệm xã hội và cộng đồng",
        "Tự tách mình thành một lực lượng chính trị biệt lập, đối lập với giai cấp công nhân và nông dân",
        "Chỉ tập trung học thuộc lý thuyết hàn lâm và đứng ngoài các hoạt động thực tiễn sản xuất xã hội",
        "Nâng cao năng lực chuyên môn gắn với đạo đức nghề nghiệp để phục vụ sự nghiệp công nghiệp hóa đất nước"
      ],
      answer: 3,
      explain: "Trí thức là bộ phận quan trọng trong khối liên minh công - nông - trí thức; sinh viên cần trang bị tri thức khoa học công nghệ hiện đại kết hợp bản lĩnh chính trị và đạo đức để đóng góp trực tiếp cho phát triển đất nước."
    },
    {
      id: "TH3-119",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO3",
      question: "Khi xảy ra tranh chấp về tiền lương và điều kiện làm việc tại một doanh nghiệp ở Việt Nam, việc giải quyết theo tinh thần Mác - Lênin trong kinh tế thị trường định hướng XHCN cần thực hiện thế nào?",
      options: [
        "Cơ quan quản lý ra lệnh đóng cửa vĩnh viễn doanh nghiệp mà không cần xem xét quyền lợi các bên",
        "Người lao động tự phát đập phá máy móc nhà xưởng để gây sức ép tức thời với ban giám đốc",
        "Người sử dụng lao động đơn phương sa thải toàn bộ công nhân tham gia kiến nghị về tiền lương",
        "Công đoàn đại diện người lao động đối thoại, thương lượng với doanh nghiệp theo pháp luật"
      ],
      answer: 3,
      explain: "Trong điều kiện Nhà nước pháp quyền XHCN, mâu thuẫn lợi ích lao động được giải quyết hài hòa thông qua vai trò cầu nối của tổ chức công đoàn, cơ chế đối thoại dân chủ và tuân thủ Bộ luật Lao động."
    },
    {
      id: "TH3-120",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO3",
      question: "Mô hình liên kết 'bốn nhà' (Nhà nước - Nhà khoa học - Nhà nông - Nhà doanh nghiệp) trong chuyển đổi số nông nghiệp Việt Nam hiện nay là sự vận dụng trực tiếp nguyên lý nào?",
      options: [
        "Quan điểm về liên minh chiến lược giữa giai cấp công nhân, giai cấp nông dân và đội ngũ trí thức",
        "Học thuyết chia tách lợi ích giữa khu vực nông thôn và khu vực đô thị công nghiệp hiện đại",
        "Quan điểm thay thế vai trò quản lý của Nhà nước bằng các tập đoàn tư bản độc quyền xuyên quốc gia",
        "Nguyên lý xóa bỏ hoàn toàn kinh tế nông nghiệp để chuyển sang nhập khẩu toàn bộ lương thực"
      ],
      answer: 0,
      explain: "Sự hợp tác chặt chẽ giữa khoa học công nghệ (trí thức), sản xuất công nghiệp - dịch vụ (công nhân, doanh nghiệp) với nông dân dưới sự định hướng của Nhà nước thể hiện sinh động liên minh công - nông - trí thức trong thời kỳ mới."
    },
    {
      id: "TH3-121",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO3",
      question: "Vận dụng kiến thức về đấu tranh tư tưởng trong bối cảnh bùng nổ mạng xã hội hiện nay, sinh viên cần có thái độ và hành động nào?",
      options: [
        "Tiếp nhận thụ động mọi quan điểm trái chiều trên mạng mà không cần đối chiếu với thực tiễn pháp luật",
        "Chia sẻ ngay lập tức mọi tin đồn gây sốc chưa kiểm chứng để thu hút sự chú ý của cộng đồng mạng",
        "Nâng cao bản lĩnh chính trị, kiểm chứng thông tin khoa học và chủ động phản bác luận điệu sai trái",
        "Từ bỏ hoàn toàn việc sử dụng internet và các phương tiện truyền thông số trong học tập, nghiên cứu"
      ],
      answer: 2,
      explain: "Đấu tranh trên mặt trận tư tưởng - văn hóa hiện nay diễn ra gay gắt trên không gian mạng; mỗi sinh viên cần trang bị nền tảng lý luận vững vàng, biết sàng lọc thông tin và bảo vệ giá trị chân chính."
    },
    {
      id: "TH3-122",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO3",
      question: "Vận dụng bài học lịch sử về quá trình hình thành dân tộc Việt Nam gắn với công cuộc trị thủy và chống ngoại xâm để giải quyết thách thức hiện nay như thế nào?",
      options: [
        "Đóng cửa biên giới, từ chối mọi hợp tác quốc tế về công nghệ phòng chống thiên tai và cứu hộ",
        "Phát huy sức mạnh đại đoàn kết toàn dân để ứng phó biến đổi khí hậu, thiên tai và bảo vệ chủ quyền",
        "Giao phó hoàn toàn nhiệm vụ bảo vệ chủ quyền biển đảo cho các địa phương ven biển tự đảm nhiệm",
        "Chỉ tập trung phát triển các vùng đồng bằng đô thị lớn, bỏ mặc khu vực miền núi và vùng hải đảo"
      ],
      answer: 1,
      explain: "Truyền thống cố kết cộng đồng dân tộc hình thành qua lịch sử dựng nước và giữ nước là nguồn lực tinh thần to lớn để Việt Nam huy động sức dân ứng phó biến đổi khí hậu và bảo vệ vững chắc chủ quyền Tổ quốc."
    },
    {
      id: "TH3-123",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO3",
      question: "Trong quá trình hội nhập văn hóa quốc tế và phát triển công nghiệp văn hóa ở Việt Nam, việc vận dụng đặc trưng văn hóa - tâm lý dân tộc đòi hỏi phương châm nào?",
      options: [
        "Xóa bỏ các lễ hội truyền thống và ngôn ngữ địa phương để tạo ra một nền văn hóa đồng nhất toàn cầu",
        "Sao chép nguyên xi toàn bộ lối sống và mô hình giải trí phương Tây để nhanh chóng hiện đại hóa",
        "Chủ động tiếp thu tinh hoa văn hóa nhân loại trên nền tảng giữ gìn và phát huy bản sắc văn hóa dân tộc",
        "Bảo thủ khép kín, bài trừ mọi thành tựu văn hóa, nghệ thuật tiến bộ từ các quốc gia khác trên thế giới"
      ],
      answer: 2,
      explain: "Vận dụng đặc trưng văn hóa dân tộc đòi hỏi phương châm 'hòa nhập nhưng không hòa tan': tiếp thu có chọn lọc tinh hoa văn hóa thế giới làm giàu cho dân tộc nhưng vẫn giữ vững cốt cách, bản sắc Việt Nam."
    },
    {
      id: "TH3-124",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO3",
      question: "Vận dụng mối quan hệ biện chứng giữa lợi ích dân tộc và lợi ích nhân loại trong thực hiện cam kết phát thải ròng bằng '0' (Net Zero) của Việt Nam mang ý nghĩa gì?",
      options: [
        "Kết hợp hài hòa giữa bảo vệ môi trường quốc gia với trách nhiệm ứng phó biến đổi khí hậu",
        "Chứng minh Việt Nam chấp nhận hy sinh toàn bộ tăng trưởng công nghiệp để làm hài lòng các tổ chức quốc tế",
        "Khẳng định các vấn đề môi trường toàn cầu hoàn toàn tách rời khỏi lợi ích an ninh của từng quốc gia",
        "Là chính sách đối ngoại ngắn hạn nhằm mục đích tuyên truyền, không gắn với chiến lược phát triển xanh"
      ],
      answer: 0,
      explain: "Giải quyết vấn đề môi trường, chuyển đổi năng lượng xanh vừa bảo đảm phát triển bền vững của quốc gia dân tộc Việt Nam, vừa đóng góp thiết thực vào lợi ích sống còn chung của toàn nhân loại."
    },
    {
      id: "TH3-125",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO3",
      question: "Khi hoạch định chính sách phát triển kinh tế - xã hội vùng đồng bào dân tộc thiểu số ở Việt Nam, cần vận dụng nguyên tắc giải quyết vấn đề dân tộc nào cho đúng đắn?",
      options: [
        "Để các địa phương vùng sâu tự xoay xở hoàn toàn bằng nguồn lực tại chỗ nhằm giảm gánh nặng ngân sách",
        "Đồng hóa ngôn ngữ và xóa bỏ mọi nét văn hóa truyền thống của các dân tộc thiểu số để dễ quản lý",
        "Áp đặt đồng loạt một mô hình canh tác đô thị mà không cần quan tâm phong tục tập quán địa phương",
        "Thực hiện bình đẳng, đoàn kết, tôn trọng bản sắc và cùng hỗ trợ nhau phát triển"
      ],
      answer: 3,
      explain: "Chính sách dân tộc của Đảng và Nhà nước Việt Nam quán triệt nguyên tắc bình đẳng, đoàn kết, tôn trọng và giúp nhau cùng phát triển, vừa đầu tư hạ tầng kinh tế vừa bảo tồn bản sắc văn hóa các dân tộc."
    },
    {
      id: "TH3-126",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO5",
      question: "Có quan điểm cho rằng: \"Trong kỷ nguyên toàn cầu hóa và kinh tế thị trường hiện nay, xã hội không còn phân hóa giai cấp hay mâu thuẫn lợi ích nên khái niệm đấu tranh giai cấp không còn ý nghĩa\". Bạn phản biện luận điểm này như thế nào?",
      options: [
        "Đồng tình, vì thu nhập bình quân đầu người tăng lên thì tự nhiên xóa bỏ mọi sự khác biệt về sở hữu tư liệu sản xuất",
        "Phản bác: chừng nào còn sự khác biệt về sở hữu tư liệu sản xuất và bất bình đẳng lợi ích kinh tế - xã hội, chừng đó còn cơ cấu giai cấp và đấu tranh giải quyết mâu thuẫn lợi ích; ở Việt Nam hiện nay là đấu tranh bảo vệ thành quả cách mạng, công bằng xã hội và phòng chống tham nhũng, suy thoái",
        "Khẳng định đấu tranh giai cấp chỉ có ý nghĩa khi xóa bỏ toàn bộ giao thương quốc tế",
        "Cho rằng toàn cầu hóa chỉ làm gia tăng mâu thuẫn tôn giáo chứ không liên quan đến kinh tế"
      ],
      answer: 1,
      explain: "Thực tiễn toàn cầu hóa cho thấy khoảng cách giàu nghèo và xung đột lợi ích giữa các tầng lớp, nhóm sở hữu tư bản với người lao động vẫn hiện hữu. Tại Việt Nam, Nhà nước pháp quyền XHCN sử dụng các công cụ điều tiết kinh tế, an sinh xã hội và phòng chống tham nhũng để bảo vệ lợi ích chính đáng của nhân dân lao động."
    },
    {
      id: "TH3-127",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO5",
      question: "Có quan điểm duy tâm cho rằng: 'Sự phân chia giai cấp giàu nghèo là kết quả tự nhiên của sự chênh lệch bẩm sinh về trí tuệ hoặc do định mệnh an bài'. Luận điểm phản biện nào sau đây là chuẩn xác nhất?",
      options: [
        "Trí tuệ bẩm sinh đúng là nguyên nhân duy nhất tạo ra giai cấp nhưng có thể khắc phục bằng cầu nguyện tôn giáo",
        "Mọi sự khác biệt về thu nhập đều hoàn toàn là sản phẩm của sinh học nên không thể thay đổi bằng cách mạng xã hội",
        "Giai cấp chỉ tồn tại do sự phân chia ngẫu nhiên của chính quyền nhà nước từ thời nguyên thủy mà không liên quan kinh tế",
        "Giai cấp bắt nguồn từ quan hệ kinh tế và chế độ tư hữu tư liệu sản xuất chứ không phải định mệnh"
      ],
      answer: 3,
      explain: "Chủ nghĩa duy vật lịch sử chứng minh giai cấp là một phạm trù kinh tế - lịch sử, ra đời từ sự phát triển lực lượng sản xuất và chế độ tư hữu tư liệu sản xuất, chứ không phải định mệnh siêu nhiên hay bẩm sinh sinh học."
    },
    {
      id: "TH3-128",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO5",
      question: "Phản biện quan điểm phiến diện cho rằng: 'Đấu tranh giai cấp chỉ gây ra xung đột hỗn loạn và kìm hãm xã hội, nên chỉ cần kêu gọi hòa giải bằng đạo đức là đủ'. Đâu là lập luận khoa học đúng đắn?",
      options: [
        "Chủ nghĩa Mác - Lênin cổ vũ đấu tranh giai cấp vì mục tiêu gây bất ổn triền miên cho mọi quốc gia trên thế giới",
        "Mọi cuộc đấu tranh giai cấp đều chỉ hướng đến bạo lực hủy diệt cơ sở vật chất chứ không tạo ra quan hệ mới",
        "Đấu tranh giai cấp là tất yếu giải quyết mâu thuẫn lợi ích căn bản và thúc đẩy tiến bộ xã hội",
        "Hòa giải đạo đức thuần túy có thể xóa bỏ ngay lập tức mọi sự bóc lột kinh tế mà không cần thay đổi chế độ sở hữu"
      ],
      answer: 2,
      explain: "Không thể xóa bỏ mâu thuẫn đối kháng về lợi ích kinh tế chỉ bằng lời kêu gọi đạo đức; trong xã hội có đối kháng giai cấp, đấu tranh giai cấp là động lực trực tiếp lật đổ quan hệ sản xuất lỗi thời để thúc đẩy lịch sử tiến lên."
    },
    {
      id: "TH3-129",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO5",
      question: "Trước luận điệu xuyên tạc rằng: 'Phát triển nền kinh tế nhiều thành phần ở Việt Nam hiện nay là từ bỏ lập trường giai cấp công nhân để quay lại chủ nghĩa tư bản', lập luận phản biện nào đúng đắn nhất?",
      options: [
        "Kinh tế nhà nước vẫn giữ vai trò chủ đạo, định hướng XHCN dưới sự lãnh đạo của Đảng",
        "Lập trường giai cấp công nhân hiện nay không còn gắn với mục tiêu xây dựng chủ nghĩa xã hội ở Việt Nam",
        "Kinh tế nhiều thành phần chỉ là bước lùi tạm thời trước khi Việt Nam cấm toàn bộ khu vực kinh tế tư nhân",
        "Kinh tế thị trường định hướng XHCN thực chất đồng nhất hoàn toàn với mô hình chủ nghĩa tư bản tự do phương Tây"
      ],
      answer: 0,
      explain: "Phát triển kinh tế nhiều thành phần là tất yếu khách quan trong thời kỳ quá độ nhằm giải phóng lực lượng sản xuất, nhưng vẫn bảo đảm định hướng XHCN với vai trò chủ đạo của kinh tế nhà nước và sự lãnh đạo của Đảng Cộng sản Việt Nam."
    },
    {
      id: "TH3-130",
      chapter: 3,
      topic: "3.2. Giai cấp và dân tộc",
      level: "CLO5",
      question: "Phản biện quan điểm cực đoan của chủ nghĩa dân tộc hẹp hòi (coi nhẹ hợp tác quốc tế) và chủ nghĩa 'thế giới' (phủ nhận chủ quyền quốc gia dân tộc) trong bối cảnh toàn cầu hóa hiện nay?",
      options: [
        "Chủ nghĩa dân tộc hẹp hòi là con đường duy nhất giúp các nước đang phát triển giữ gìn bản sắc văn hóa truyền thống",
        "Cần kết hợp độc lập tự chủ, bảo vệ chủ quyền dân tộc với chủ động hội nhập quốc tế vì lợi ích chung của nhân loại",
        "Lợi ích nhân loại và lợi ích dân tộc luôn loại trừ lẫn nhau nên mỗi quốc gia phải chọn một trong hai cực đối lập",
        "Toàn cầu hóa đòi hỏi các quốc gia xóa bỏ hoàn toàn biên giới và chủ quyền để lập một chính phủ chung duy nhất"
      ],
      answer: 1,
      explain: "Quan điểm Mác - Lênin phê phán cả hai thái cực sai lầm: chủ nghĩa dân tộc hẹp hòi dẫn đến cô lập, tụt hậu; còn chủ nghĩa 'thế giới' tư sản lại lợi dụng toàn cầu hóa để xâm phạm chủ quyền dân tộc. Phải kết hợp hài hòa độc lập dân tộc với hội nhập tiến bộ."
    },
    {
      id: "TH3-131",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Theo quan điểm của chủ nghĩa Mác - Lênin, nguồn gốc trực tiếp dẫn đến sự ra đời của nhà nước là gì?",
      options: [
        "Ý muốn ban phát quyền lực của thượng đế cho các vị vua",
        "Một bản khế ước xã hội tự nguyện giữa mọi người ngay từ thời nguyên thủy",
        "Sự xuất hiện chế độ tư hữu và sự phân chia xã hội thành các giai cấp có mâu thuẫn đối kháng không thể điều hòa được",
        "Nhu cầu tổ chức các lễ hội văn hóa cộng đồng"
      ],
      answer: 2,
      explain: "Nhà nước không tồn tại vĩnh viễn mà ra đời khi xã hội phát triển đến giai đoạn có chế độ tư hữu và xuất hiện mâu thuẫn giai cấp đối kháng không thể điều hòa được."
    },
    {
      id: "TH3-132",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Ba đặc trưng cơ bản giúp phân biệt nhà nước với tổ chức thị tộc trước đây là gì?",
      options: [
        "Quản lý theo huyết thống; mọi thành viên tự nguyện vũ trang bình đẳng; không có thu thuế",
        "Lãnh đạo bằng uy tín tinh thần; không có quân đội hay nhà tù; không có pháp luật thành văn",
        "Chỉ tồn tại ở đô thị; không có biên giới địa lý; chỉ giải quyết tranh chấp dân sự",
        "Quản lý dân cư theo lãnh thổ; có hệ thống cơ quan quyền lực chuyên nghiệp mang tính cưỡng chế; có hệ thống thuế khóa để nuôi bộ máy"
      ],
      answer: 3,
      explain: "Theo Ph. Ăngghen, nhà nước có ba đặc trưng cơ bản: phân chia và quản lý dân cư theo đơn vị hành chính - lãnh thổ; thiết lập quyền lực công cộng đặc biệt (quân đội, cảnh sát, tòa án, nhà tù); và đặt ra chế độ thuế khóa."
    },
    {
      id: "TH3-133",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Hai chức năng cơ bản xét theo tính chất quyền lực của nhà nước là gì?",
      options: [
        "Chức năng lập pháp và chức năng báo chí",
        "Chức năng thống trị chính trị của giai cấp và chức năng xã hội",
        "Chức năng sản xuất nông nghiệp và chức năng du lịch",
        "Chức năng tôn giáo và chức năng văn học"
      ],
      answer: 1,
      explain: "Bất kỳ nhà nước nào cũng có chức năng thống trị chính trị (bảo vệ lợi ích giai cấp cầm quyền) và chức năng xã hội (quản lý các công việc chung của xã hội như an ninh, hạ tầng, y tế, giáo dục), cùng chức năng đối nội và đối ngoại."
    },
    {
      id: "TH3-134",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Vấn đề cơ bản của mọi cuộc cách mạng xã hội là gì?",
      options: [
        "Vấn đề chính quyền nhà nước",
        "Mở rộng quan hệ ngoại giao đơn thuần",
        "Đổi mới phương pháp giảng dạy văn học",
        "Thay đổi trang phục và tập quán sinh hoạt"
      ],
      answer: 0,
      explain: "V.I. Lênin khẳng định: vấn đề chính quyền nhà nước là vấn đề cơ bản của mọi cuộc cách mạng xã hội — chuyển chính quyền từ tay giai cấp lỗi thời sang tay giai cấp cách mạng."
    },
    {
      id: "TH3-135",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Các kiểu nhà nước trong lịch sử tương ứng với sự phát triển của các hình thái kinh tế - xã hội có giai cấp bao gồm:",
      options: [
        "Nhà nước nông nghiệp, nhà nước công nghiệp và nhà nước dịch vụ",
        "Nhà nước quân chủ, nhà nước cộng hòa và nhà nước liên bang",
        "Nhà nước thị tộc, nhà nước bộ lạc và nhà nước bộ tộc",
        "Nhà nước chủ nô, nhà nước phong kiến, nhà nước tư sản và nhà nước vô sản (xã hội chủ nghĩa)"
      ],
      answer: 3,
      explain: "Kiểu nhà nước chỉ bản chất giai cấp của nhà nước gắn với hình thái KT-XH nhất định: chủ nô, phong kiến, tư sản và vô sản (XHCN). Còn quân chủ, cộng hòa... là hình thức chính thể của nhà nước."
    },
    {
      id: "TH3-136",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Theo chủ nghĩa Mác - Lênin, nguyên nhân sâu xa dẫn đến sự ra đời của nhà nước trong lịch sử là gì?",
      options: [
        "Sự phát triển của lực lượng sản xuất dẫn đến dư thừa và chế độ tư hữu",
        "Sự bùng nổ dân số làm tổ chức thị tộc không còn tự cung tự cấp được",
        "Ý muốn chủ quan của các thủ lĩnh quân sự nhằm mở rộng vùng lãnh thổ",
        "Sự thỏa thuận tự nguyện giữa các bộ lạc để lập cơ quan trọng tài chung"
      ],
      answer: 0,
      explain: "Theo chủ nghĩa Mác - Lênin, nguyên nhân sâu xa của sự ra đời nhà nước là sự phát triển của lực lượng sản xuất dẫn đến của cải dư thừa tương đối, làm nảy sinh chế độ tư hữu về tư liệu sản xuất và phân hóa giai cấp."
    },
    {
      id: "TH3-137",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Học thuyết nào trước Mác cho rằng nhà nước là sản phẩm do lực lượng siêu nhiên, thượng đế sáng tạo ra để duy trì trật tự xã hội?",
      options: [
        "Thuyết gia trưởng",
        "Thuyết thần quyền",
        "Thuyết bạo lực",
        "Thuyết khế ước xã hội"
      ],
      answer: 1,
      explain: "Thuyết thần quyền (hay quan điểm tôn giáo) cho rằng thượng đế là người sắp đặt trật tự xã hội và sáng tạo ra nhà nước, quyền lực nhà nước là bất khả xâm phạm."
    },
    {
      id: "TH3-138",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Theo quan điểm của thuyết gia trưởng về nguồn gốc nhà nước, nhà nước được hình thành từ cơ sở nào?",
      options: [
        "Cuộc chiến tranh chinh phục giữa bộ lạc mạnh và bộ lạc yếu",
        "Bản khế ước ký kết giữa các cá nhân trong trạng thái tự nhiên",
        "Sự mở rộng tự nhiên của gia đình và quyền lực người gia trưởng",
        "Sự phân hóa giữa giai cấp chủ nô và nô lệ trong sản xuất"
      ],
      answer: 2,
      explain: "Thuyết gia trưởng coi nhà nước là kết quả phát triển tự nhiên của gia đình, là hình thức tổ chức tự nhiên của đời sống con người với quyền uy mở rộng của người gia trưởng."
    },
    {
      id: "TH3-139",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Đại diện tiêu biểu của thuyết khế ước xã hội (như T. Hốp-xơ, G. Lốc-cơ, Gi.Gi. Rút-xô) lý giải sự ra đời của nhà nước bằng yếu tố nào?",
      options: [
        "Sự phát triển tất yếu của lực lượng sản xuất và chế độ công hữu nguyên thủy",
        "Mệnh lệnh trực tiếp của thần linh thông qua tầng lớp tăng lữ cầm quyền",
        "Sự áp đặt ý chí của các đế chế quân sự sau các cuộc viễn chinh lãnh thổ",
        "Sự thỏa thuận, giao kết tự nguyện giữa các thành viên nhằm bảo vệ lợi ích chung"
      ],
      answer: 3,
      explain: "Thuyết khế ước xã hội cho rằng nhà nước ra đời từ một bản hợp đồng (khế ước) được ký kết giữa những con người sống trong trạng thái tự nhiên để bảo vệ tính mạng, tài sản và tự do chung."
    },
    {
      id: "TH3-140",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Thuyết bạo lực về nguồn gốc nhà nước khẳng định nhà nước xuất hiện trực tiếp từ nguyên nhân nào?",
      options: [
        "Thị tộc chiến thắng dùng bạo lực chinh phục và nô dịch thị tộc chiến bại",
        "Quá trình phát triển của thương nghiệp và trao đổi hàng hóa vượt biên giới",
        "Sự xuất hiện của luật tục và phong tục tập quán trong cộng đồng thị tộc",
        "Sự tự nguyện nhường quyền lực của nhân dân cho người đứng đầu bộ lạc"
      ],
      answer: 0,
      explain: "Thuyết bạo lực cho rằng nhà nước xuất hiện trực tiếp từ các cuộc chiến tranh, trong đó thị tộc chiến thắng tổ chức ra bộ máy bạo lực để nô dịch và cai trị thị tộc chiến bại."
    },
    {
      id: "TH3-141",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Tác phẩm kinh điển nào của Ph. Ăngghen đã trình bày có hệ thống quan điểm duy vật lịch sử về nguồn gốc và bản chất của nhà nước?",
      options: [
        "Chống Đuy-rinh",
        "Biện chứng của tự nhiên",
        "Nguồn gốc của gia đình, của chế độ tư hữu và của nhà nước",
        "Tình cảnh giai cấp công nhân Anh"
      ],
      answer: 2,
      explain: "Trong tác phẩm 'Nguồn gốc của gia đình, của chế độ tư hữu và của nhà nước' (1884), Ph. Ăngghen đã phân tích sâu sắc cơ sở kinh tế - xã hội dẫn đến sự tan rã của chế độ thị tộc và sự ra đời của nhà nước."
    },
    {
      id: "TH3-142",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Theo chủ nghĩa Mác - Lênin, xét về bản chất giai cấp, nhà nước là gì?",
      options: [
        "Tổ chức điều hòa lợi ích trung lập đứng trên mọi giai cấp đối kháng",
        "Công cụ chuyên chính của giai cấp thống trị về kinh tế để trấn áp giai cấp khác",
        "Cơ quan đại diện cho ý chí chung trừu tượng của toàn thể nhân loại",
        "Bộ máy hành chính thuần túy chỉ thực hiện các dịch vụ công cộng xã hội"
      ],
      answer: 1,
      explain: "Nhà nước về bản chất là một tổ chức chính trị của một giai cấp thống trị về mặt kinh tế nhằm bảo vệ trật tự hiện hành và đàn áp sự phản kháng của các giai cấp khác."
    },
    {
      id: "TH3-143",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "So với tổ chức thị tộc trước đây vốn phân chia dân cư theo huyết thống, nhà nước thực hiện việc quản lý dân cư theo tiêu chí nào?",
      options: [
        "Theo đẳng cấp tôn giáo",
        "Theo nghề nghiệp chuyên môn",
        "Theo lãnh thổ hành chính",
        "Theo trình độ học vấn"
      ],
      answer: 2,
      explain: "Đặc trưng đầu tiên của nhà nước là quản lý cư dân trên một vùng lãnh thổ nhất định, không phân biệt huyết thống như trong tổ chức thị tộc nguyên thủy."
    },
    {
      id: "TH3-144",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Hệ thống cơ quan quyền lực chuyên nghiệp mang tính cưỡng chế của nhà nước không bao gồm bộ phận nào sau đây?",
      options: [
        "Nhà tù và các đội vũ trang đặc biệt",
        "Quân đội thường trực và lực lượng cảnh sát",
        "Hệ thống tòa án và cơ quan xét xử",
        "Các hội đồng bô lão tự quản của thị tộc"
      ],
      answer: 3,
      explain: "Khác với tổ chức vũ trang tự vệ của toàn dân trong thị tộc, nhà nước thiết lập hệ thống cơ quan quyền lực chuyên nghiệp mang tính cưỡng chế như quân đội, cảnh sát, tòa án, nhà tù tách rời khỏi nhân dân."
    },
    {
      id: "TH3-145",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Để duy trì bộ máy cai trị và thực hiện các chức năng quản lý xã hội, nhà nước đặt ra đặc trưng nào mà tổ chức thị tộc chưa từng có?",
      options: [
        "Hệ thống thuế khóa bắt buộc đối với dân cư",
        "Quyền sở hữu chung toàn bộ tư liệu sản xuất",
        "Chế độ đóng góp tự nguyện theo mùa vụ",
        "Hình thức phân phối bình quân sản phẩm lao động"
      ],
      answer: 0,
      explain: "Để nuôi sống bộ máy chính quyền tách rời sản xuất trực tiếp và duy trì hoạt động, nhà nước phải thiết lập hệ thống thuế khóa để thu của dân cư dưới hình thức đóng góp bắt buộc."
    },
    {
      id: "TH3-146",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Xét theo phạm vi tác động của quyền lực, nhà nước có hai chức năng cơ bản nào?",
      options: [
        "Chức năng lập pháp và chức năng tư pháp",
        "Chức năng đối nội và chức năng đối ngoại",
        "Chức năng giáo dục và chức năng quốc phòng",
        "Chức năng kinh tế và chức năng văn hóa"
      ],
      answer: 1,
      explain: "Theo phạm vi tác động của quyền lực, nhà nước thực hiện hai chức năng cơ bản là chức năng đối nội (quản lý các mặt trong phạm vi quốc gia) và chức năng đối ngoại (giải quyết quan hệ với các quốc gia, dân tộc khác)."
    },
    {
      id: "TH3-147",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Khái niệm \"hình thức nhà nước\" trong triết học Mác - Lênin dùng để chỉ nội dung nào?",
      options: [
        "Bản chất giai cấp thống trị nắm giữ quyền lực kinh tế trong một hình thái",
        "Cách thức tổ chức, phương thức thực hiện quyền lực của giai cấp thống trị",
        "Trình tự xuất hiện theo thời gian của các triều đại phong kiến và tư sản",
        "Quy mô diện tích lãnh thổ và số lượng dân cư chịu sự quản lý của chính quyền"
      ],
      answer: 1,
      explain: "Hình thức nhà nước là khái niệm dùng để chỉ cách thức tổ chức, phương thức thực hiện quyền lực nhà nước của giai cấp thống trị, bao gồm hình thức chính thể, hình thức cấu trúc và chế độ chính trị."
    },
    {
      id: "TH3-148",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Trong lịch sử chính trị nhân loại, hai hình thức chính thể cơ bản của nhà nước là gì?",
      options: [
        "Chính thể đơn nhất và chính thể liên bang",
        "Chính thể tập quyền và chính thể phân quyền",
        "Chính thể quân chủ và chính thể cộng hòa",
        "Chính thể chuyên chính và chính thể tự quản"
      ],
      answer: 2,
      explain: "Xét về hình thức chính thể (cách thức tổ chức quyền lực tối cao của nhà nước), lịch sử tồn tại hai hình thức cơ bản là chính thể quân chủ (chuyên chế, lập hiến) và chính thể cộng hòa (quý tộc, dân chủ)."
    },
    {
      id: "TH3-149",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Xét theo hình thức cấu trúc lãnh thổ - hành chính, nhà nước được chia thành hai loại cơ bản nào?",
      options: [
        "Nhà nước đơn nhất và nhà nước liên bang",
        "Nhà nước chủ nô và nhà nước phong kiến",
        "Nhà nước quân chủ và nhà nước cộng hòa",
        "Nhà nước đối nội và nhà nước đối ngoại"
      ],
      answer: 0,
      explain: "Xét về cấu trúc nhà nước (sự cấu thành nhà nước từ các đơn vị hành chính lãnh thổ và mối quan hệ giữa trung ương với địa phương), có hai hình thức cơ bản là nhà nước đơn nhất và nhà nước liên bang."
    },
    {
      id: "TH3-150",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Theo nghĩa rộng, khái niệm \"cách mạng xã hội\" được hiểu như thế nào?",
      options: [
        "Cuộc thay đổi nhân sự cấp cao thông qua đảo chính quân sự trong nội bộ",
        "Sự điều chỉnh từng phần các chính sách kinh tế trong khuôn khổ chế độ cũ",
        "Quá trình phát triển dần dần về lượng của lực lượng sản xuất qua nhiều đời",
        "Sự biến đổi có tính bước ngoặt và căn bản về chất toàn bộ đời sống xã hội"
      ],
      answer: 3,
      explain: "Theo nghĩa rộng, cách mạng xã hội là sự thay đổi có tính chất căn bản về chất toàn bộ các lĩnh vực của đời sống xã hội, là phương thức chuyển từ một hình thái kinh tế - xã hội lỗi thời lên hình thái kinh tế - xã hội mới tiến bộ hơn."
    },
    {
      id: "TH3-151",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Theo nghĩa hẹp, nội dung cốt lõi của khái niệm \"cách mạng xã hội\" là gì?",
      options: [
        "Cuộc đấu tranh lật đổ chế độ chính trị lỗi thời, lập chế độ tiến bộ hơn",
        "Sự ban hành các đạo luật cải cách hành chính do nhà nước đương quyền thực hiện",
        "Những phát minh khoa học - kỹ thuật làm thay đổi công cụ lao động của con người",
        "Phong trào văn hóa nhằm xóa bỏ các tập tục lạc hậu trong đời sống tinh thần"
      ],
      answer: 0,
      explain: "Theo nghĩa hẹp, cách mạng xã hội là đỉnh cao của đấu tranh giai cấp, là cuộc đấu tranh lật đổ chính quyền, thiết lập một chính quyền mới tiến bộ hơn của giai cấp cách mạng."
    },
    {
      id: "TH3-152",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Khái niệm \"tiến hóa xã hội\" dùng để chỉ hình thức biến đổi nào của xã hội?",
      options: [
        "Sự thay thế đột ngột toàn bộ hệ thống chính trị bằng bạo lực vũ trang",
        "Sự lật đổ chính quyền bởi một nhóm sĩ quan nhằm tranh giành quyền lực",
        "Sự biến đổi diễn ra một cách dần dần, nối tiếp giữa các giai đoạn phát triển",
        "Sự sụp đổ tức thời của một hình thái kinh tế - xã hội cũ lỗi thời"
      ],
      answer: 2,
      explain: "Tiến hóa xã hội là sự thay đổi dần dần, thay đổi từng bộ phận, từng yếu tố, từng lĩnh vực của đời sống xã hội trong quá trình phát triển liên tục."
    },
    {
      id: "TH3-153",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Theo V.I. Lênin, dấu hiệu nào sau đây KHÔNG thuộc ba dấu hiệu đặc trưng của \"tình thế cách mạng\"?",
      options: [
        "Giai cấp thống trị lâm vào khủng hoảng, không thể duy trì thống trị như cũ",
        "Đảng cách mạng đã giành được đa số tuyệt đối ghế trong nghị viện tư sản",
        "Nỗi cùng khổ và quẫn bách của các giai cấp bị áp bức tăng lên quá bình thường",
        "Tính tích cực chính trị của quần chúng nhân dân tăng lên một cách đáng kể"
      ],
      answer: 1,
      explain: "Trong 'Sự phá sản của Quốc tế II', Lênin nêu 3 dấu hiệu của tình thế cách mạng: (1) Giai cấp thống trị không thể thống trị như cũ được nữa; (2) Nỗi cùng khổ của giai cấp bị áp bức tăng lên quá mức bình thường; (3) Tính tích cực của quần chúng tăng lên đáng kể."
    },
    {
      id: "TH3-154",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO1",
      question: "Trong tác phẩm \"Đấu tranh giai cấp ở Pháp (1848 - 1850)\", C. Mác đã dùng hình ảnh ẩn dụ nào để khái quát vai trò của cách mạng xã hội?",
      options: [
        "Ngọn hải đăng của thời đại",
        "Bánh xe của định mệnh",
        "Chiếc cầu nối của văn minh",
        "Đầu tàu của lịch sử"
      ],
      answer: 3,
      explain: "C. Mác khẳng định: 'Cách mạng là đầu tàu của lịch sử', vì cách mạng xã hội đóng vai trò động lực trực tiếp thúc đẩy lịch sử chuyển sang nấc thang phát triển mới."
    },
    {
      id: "TH3-155",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO2",
      question: "Điểm khác biệt căn bản giữa \"cách mạng xã hội\" với \"cải cách xã hội\" và \"đảo chính\" là gì?",
      options: [
        "Cả ba khái niệm đều đồng nhất hoàn toàn về tính chất và quy mô",
        "Cách mạng xã hội luôn chỉ là những thay đổi nhỏ lẻ về thuế khóa, còn cải cách làm thay đổi toàn bộ chế độ",
        "Đảo chính luôn đại diện cho lợi ích của đông đảo quần chúng nhân dân lao động",
        "Cách mạng xã hội là sự thay đổi căn bản về chất toàn bộ chế độ xã hội từ hình thái KT-XH lỗi thời lên hình thái tiến bộ hơn, do quần chúng thực hiện; còn cải cách chỉ biến đổi bộ phận trong khuôn khổ chế độ cũ và đảo chính chỉ là tranh giành quyền lực giữa các nhóm bên trên"
      ],
      answer: 3,
      explain: "Cách mạng xã hội làm thay đổi căn bản từ gốc chế độ kinh tế - chính trị cũ sang chế độ mới tiến bộ hơn với sự tham gia của đông đảo quần chúng; khác với cải cách cục bộ hay đảo chính cung đình."
    },
    {
      id: "TH3-156",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO2",
      question: "Vì sao V.I. Lênin gọi nhà nước vô sản (nhà nước xã hội chủ nghĩa) là \"nhà nước nửa nhà nước\" hoặc nhà nước không còn nguyên nghĩa?",
      options: [
        "Vì nhà nước xã hội chủ nghĩa không có pháp luật và cơ quan quản lý",
        "Vì nhà nước này không thực hiện chức năng bảo vệ Tổ quốc",
        "Vì nó là bộ máy phục vụ lợi ích của đại đa số nhân dân lao động, thực hiện chức năng xã hội ngày càng mở rộng và tạo tiền đề để nhà nước tự tiêu vong khi hết giai cấp",
        "Vì nhà nước này chỉ hoạt động bán thời gian"
      ],
      answer: 2,
      explain: "Các nhà nước bóc lột trước đây là bộ máy của thiểu số thống trị đa số; nhà nước XHCN là nhà nước của nhân dân, do nhân dân, vì nhân dân, thực hiện quyền lực thuộc về đa số và từng bước hướng tới tự quản xã hội cộng sản."
    },
    {
      id: "TH3-157",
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
      id: "TH3-158",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO2",
      question: "Hạn chế phương pháp luận chung của các học thuyết phi mácxít (thần quyền, gia trưởng, khế ước xã hội, bạo lực) khi giải thích nguồn gốc nhà nước là gì?",
      options: [
        "Tách rời nhà nước khỏi cơ sở kinh tế, chế độ tư hữu và mâu thuẫn giai cấp",
        "Chỉ nghiên cứu các nhà nước cổ đại phương Đông mà bỏ qua nhà nước phương Tây",
        "Quá đề cao vai trò của lực lượng sản xuất và xem nhẹ yếu tố chính trị",
        "Khẳng định nhà nước là hiện tượng lịch sử có điểm khởi đầu và điểm tiêu vong"
      ],
      answer: 0,
      explain: "Các học thuyết phi mácxít đều có chung sai lầm duy tâm hoặc siêu hình khi tách rời sự ra đời của nhà nước khỏi nền tảng kinh tế - xã hội là chế độ tư hữu và cuộc đấu tranh giai cấp không thể điều hòa."
    },
    {
      id: "TH3-159",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO2",
      question: "Mối quan hệ giữa nguyên nhân sâu xa và nguyên nhân trực tiếp làm xuất hiện nhà nước trong lịch sử được thể hiện như thế nào?",
      options: [
        "Mâu thuẫn giai cấp tự thân nảy sinh trước rồi mới tạo ra sự phân công lao động và tư hữu",
        "Chế độ tư hữu tạo nền tảng kinh tế, còn xung đột giai cấp trực tiếp đòi hỏi bộ máy trấn áp",
        "Cả hai nguyên nhân đều tồn tại tách biệt và không tác động lẫn nhau trong xã hội thị tộc",
        "Nguyên nhân trực tiếp chỉ có ở xã hội tư bản, còn nguyên nhân sâu xa chỉ có ở xã hội cổ đại"
      ],
      answer: 1,
      explain: "Sự phát triển của lực lượng sản xuất làm nảy sinh tư hữu và phân hóa giai cấp là cơ sở sâu xa; khi mâu thuẫn giữa các giai cấp đối kháng trở nên không thể điều hòa thì nhà nước tất yếu ra đời với tư cách là nguyên nhân trực tiếp."
    },
    {
      id: "TH3-160",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO2",
      question: "Vì sao giai cấp thống trị về kinh tế lại tất yếu nắm giữ quyền thống trị về chính trị thông qua bộ máy nhà nước?",
      options: [
        "Vì các giai cấp bị trị tự nguyện từ bỏ quyền tham gia chính trị để tập trung lao động",
        "Do luật pháp tự nhiên quy định chỉ những người sở hữu tài sản lớn mới có quyền quản trị",
        "Vì nắm tư liệu sản xuất chủ yếu nên họ lập bộ máy cưỡng chế để bảo vệ địa vị kinh tế",
        "Vì các cơ quan nhà nước luôn hoạt động bằng nguồn tài trợ cá nhân của giới chủ doanh nghiệp"
      ],
      answer: 2,
      explain: "Theo Ph. Ăngghen, giai cấp nào thống trị về kinh tế (nắm tư liệu sản xuất chủ yếu) thì nhờ đó cũng trở thành giai cấp thống trị về chính trị, sử dụng bộ máy nhà nước làm công cụ duy trì sự bóc lột và bảo vệ lợi ích của mình."
    },
    {
      id: "TH3-161",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO2",
      question: "Việc nhà nước chuyển từ quản lý dân cư theo huyết thống sang quản lý theo đơn vị lãnh thổ mang lại ý nghĩa lịch sử gì?",
      options: [
        "Thích ứng với tình trạng hỗn cư, giúp xác lập chủ quyền thống nhất trên quốc gia",
        "Bảo đảm mọi công dân đều có mức thu nhập bình đẳng như nhau trên toàn lãnh thổ",
        "Làm mất đi vai trò của pháp luật vì các địa phương hoàn toàn tự trị khép kín",
        "Xóa bỏ hoàn toàn mọi quan hệ gia đình, họ hàng trong đời sống văn hóa cộng đồng"
      ],
      answer: 0,
      explain: "Sự phát triển kinh tế và phân công lao động làm dân cư di chuyển và sống xen kẽ (hỗn cư), phá vỡ trật tự huyết thống thị tộc; quản lý theo lãnh thổ giúp nhà nước kiểm soát toàn diện dân cư và bảo vệ chủ quyền quốc gia."
    },
    {
      id: "TH3-162",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO2",
      question: "Trong mối quan hệ giữa chức năng thống trị chính trị và chức năng xã hội của nhà nước, nhận định nào phản ánh đúng bản chất biện chứng?",
      options: [
        "Chức năng thống trị chỉ tồn tại ở nhà nước chủ nô, còn nhà nước hiện đại chỉ có chức năng xã hội",
        "Chức năng xã hội luôn quyết định bản chất giai cấp và xóa bỏ hoàn toàn chức năng thống trị",
        "Hai chức năng này đối lập triệt tiêu lẫn nhau nên nhà nước chỉ có thể thực hiện một trong hai",
        "Chức năng thống trị quyết định bản chất, nhưng chức năng xã hội giúp duy trì sự thống trị ổn định"
      ],
      answer: 3,
      explain: "Chức năng thống trị chính trị (giai cấp) quy định bản chất và định hướng hoạt động của nhà nước; đồng thời, nhà nước phải thực hiện chức năng xã hội (quản lý công việc chung) để xã hội tồn tại ổn định, qua đó giữ vững địa vị thống trị."
    },
    {
      id: "TH3-163",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO2",
      question: "Mối quan hệ biện chứng giữa chức năng đối nội và chức năng đối ngoại của nhà nước được biểu hiện như thế nào?",
      options: [
        "Đối nội giữ vai trò chủ yếu quyết định đối ngoại; đối ngoại phục vụ và tác động trở lại đối nội",
        "Chức năng đối ngoại luôn giữ vai trò quyết định tuyệt đối và chi phối toàn bộ chính sách trong nước",
        "Chức năng đối nội chỉ phục vụ giai cấp thống trị, còn chức năng đối ngoại hoàn toàn phi giai cấp",
        "Hai chức năng vận hành độc lập theo các quy luật riêng biệt và không ảnh hưởng qua lại với nhau"
      ],
      answer: 0,
      explain: "Chức năng đối nội là nền tảng, giữ vai trò chủ yếu quyết định nội dung và tính chất của chức năng đối ngoại; ngược lại, thực hiện tốt chức năng đối ngoại sẽ tạo môi trường quốc tế thuận lợi cho việc thực hiện chức năng đối nội."
    },
    {
      id: "TH3-164",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO2",
      question: "Điểm giống nhau và khác nhau cơ bản giữa nhà nước chủ nô, nhà nước phong kiến và nhà nước tư sản là gì?",
      options: [
        "Đều dựa trên chế độ công hữu tư liệu sản xuất, chỉ khác nhau về quy mô dân số và quân đội",
        "Đều là công cụ của thiểu số bóc lột, nhưng khác về cơ sở kinh tế và hình thức quyền lực",
        "Đều là nhà nước phi giai cấp, chỉ khác nhau ở mức độ phát triển khoa học - công nghệ",
        "Nhà nước chủ nô và phong kiến mang tính giai cấp, còn nhà nước tư sản hoàn toàn vì toàn dân"
      ],
      answer: 1,
      explain: "Ba kiểu nhà nước này tuy khác nhau về cơ sở kinh tế (chiếm hữu nô lệ, địa chủ phong kiến, tư bản chủ nghĩa) và mức độ dân chủ hình thức, nhưng đều giống nhau ở bản chất là công cụ thống trị của thiểu số bóc lột đối với đa số nhân dân lao động."
    },
    {
      id: "TH3-165",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO2",
      question: "Quan điểm của chủ nghĩa Mác - Lênin về sự \"tự tiêu vong\" của nhà nước xã hội chủ nghĩa có ý nghĩa gì?",
      options: [
        "Ngay sau khi giai cấp vô sản giành chính quyền, bộ máy nhà nước phải giải tán lập tức",
        "Nhà nước xã hội chủ nghĩa sẽ tồn tại vĩnh viễn với bộ máy cưỡng chế ngày càng phình to",
        "Sự tiêu vong của nhà nước đồng nghĩa xã hội không còn bất kỳ quy tắc tổ chức tự quản nào",
        "Nhà nước tự tiêu vong dần khi cơ sở giai cấp và đối kháng xã hội không còn nữa"
      ],
      answer: 3,
      explain: "Theo Ph. Ăngghen và V.I. Lênin, nhà nước vô sản không bị 'xóa bỏ' ngay tức khắc mà 'tự tiêu vong' dần khi giai cấp bị xóa bỏ hoàn toàn, lực lượng sản xuất phát triển cao và thói quen tự quản thay thế bộ máy cưỡng chế."
    },
    {
      id: "TH3-166",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO2",
      question: "Vì sao các nhà nước có cùng một kiểu (cùng bản chất giai cấp) lại có thể tồn tại dưới nhiều hình thức nhà nước khác nhau?",
      options: [
        "Vì mỗi nhà nước được tự do lựa chọn bản chất giai cấp mà không phụ thuộc vào cơ sở kinh tế",
        "Vì hình thức nhà nước hoàn toàn do ngẫu nhiên lịch sử tạo ra không liên quan đến kiểu nhà nước",
        "Vì hình thức nhà nước còn chịu ảnh hưởng của tương quan lực lượng, truyền thống và lịch sử",
        "Vì kiểu nhà nước chỉ quyết định chính sách đối ngoại, còn hình thức chỉ quyết định thuế khóa"
      ],
      answer: 2,
      explain: "Kiểu nhà nước quy định bản chất giai cấp, nhưng hình thức nhà nước (quân chủ lập hiến, cộng hòa đại nghị, cộng hòa tổng thống...) còn chịu tác động của tương quan lực lượng giai cấp, truyền thống văn hóa, lịch sử và đặc điểm dân tộc."
    },
    {
      id: "TH3-167",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO2",
      question: "Đặc điểm bản chất phân biệt Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam với nhà nước pháp quyền tư sản là gì?",
      options: [
        "Áp dụng mô hình tam quyền phân lập đối trọng nhằm bảo vệ quyền tư hữu tư bản chủ nghĩa",
        "Quyền lực thống nhất, có phân công, phối hợp, kiểm soát dưới sự lãnh đạo của Đảng Cộng sản",
        "Tổ chức bộ máy nhà nước dựa trên cạnh tranh bầu cử giữa nhiều đảng đối lập trong nghị viện",
        "Đề cao pháp luật nhưng tách rời sự lãnh đạo của chính đảng cách mạng và vai trò nhân dân"
      ],
      answer: 1,
      explain: "Nhà nước pháp quyền XHCN Việt Nam mang bản chất giai cấp công nhân, nhân dân lao động và dân tộc; quyền lực nhà nước là thống nhất, có sự phân công, phối hợp, kiểm soát giữa các cơ quan lập pháp, hành pháp, tư pháp và đặt dưới sự lãnh đạo của Đảng Cộng sản Việt Nam."
    },
    {
      id: "TH3-168",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO2",
      question: "Mối quan hệ giữa nguyên nhân sâu xa và nguyên nhân trực tiếp của cách mạng xã hội được lý giải đúng như thế nào?",
      options: [
        "Đấu tranh giai cấp nảy sinh tự phát trước khi xuất hiện bất kỳ mâu thuẫn nào trong sản xuất",
        "Mâu thuẫn LLSX - QHSX tự động xóa bỏ chế độ cũ mà không cần đến cuộc đấu tranh giai cấp",
        "Cách mạng xã hội chỉ bắt nguồn từ xung đột tư tưởng thuần túy không liên quan cơ sở vật chất",
        "Mâu thuẫn LLSX - QHSX là nguồn gốc kinh tế sâu xa, biểu hiện thành đấu tranh giai cấp trực tiếp"
      ],
      answer: 3,
      explain: "Mâu thuẫn giữa lực lượng sản xuất mới với quan hệ sản xuất lỗi thời là nguyên nhân kinh tế sâu xa; trong xã hội có giai cấp, mâu thuẫn này biểu hiện về mặt xã hội thành cuộc đấu tranh giai cấp gay gắt — nguyên nhân trực tiếp dẫn tới cách mạng."
    },
    {
      id: "TH3-169",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO2",
      question: "Trong lý luận về cách mạng xã hội, sự khác nhau giữa \"lực lượng cách mạng\" và \"động lực cách mạng\" là gì?",
      options: [
        "Lực lượng gồm mọi tầng lớp có lợi ích gắn với cách mạng; động lực là giai cấp hăng hái nhất",
        "Lực lượng là giai cấp thống trị cũ; động lực là tầng lớp trí thức trung lập đứng ngoài chính trị",
        "Lực lượng quyết định đường lối tư tưởng; động lực chỉ tham gia vào giai đoạn hậu chiến tranh",
        "Lực lượng chỉ gồm quân đội chính quy; động lực là toàn bộ các nhà tài trợ tài chính ở nước ngoài"
      ],
      answer: 0,
      explain: "Lực lượng cách mạng là tất cả các giai cấp, tầng lớp xã hội có lợi ích ít nhiều gắn bó với cách mạng; còn động lực cách mạng là những giai cấp có lợi ích gắn bó chặt chẽ, lâu dài với cách mạng, có tính tự giác, kiên quyết và đông đảo nhất."
    },
    {
      id: "TH3-170",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO2",
      question: "Vai trò của điều kiện khách quan và nhân tố chủ quan trong thắng lợi của một cuộc cách mạng xã hội kết hợp với nhau như thế nào?",
      options: [
        "Nhân tố chủ quan có thể tự ý tạo ra tình thế cách mạng bất chấp thực trạng kinh tế xã hội",
        "Chỉ cần điều kiện khách quan chín muồi, cách mạng sẽ tự phát thắng lợi không cần lãnh đạo",
        "Điều kiện khách quan tạo tình thế khả năng, nhân tố chủ quan biến khả năng thành hiện thực",
        "Điều kiện khách quan và nhân tố chủ quan có thể thay thế hoàn toàn cho nhau trong lịch sử"
      ],
      answer: 2,
      explain: "Tình thế cách mạng (điều kiện khách quan) xuất hiện độc lập với ý thức chủ quan, tạo khả năng cách mạng; nhưng muốn cách mạng nổ ra và thắng lợi phải có nhân tố chủ quan chín muồi (sự sẵn sàng của giai cấp cách mạng, đường lối đúng, tổ chức vững mạnh)."
    },
    {
      id: "TH3-171",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO2",
      question: "Vì sao chủ nghĩa Mác - Lênin coi bạo lực cách mạng là phương pháp phổ biến nhưng vẫn trân trọng khả năng giành chính quyền bằng con đường hòa bình?",
      options: [
        "Vì phương pháp bạo lực là mục đích tự thân của giai cấp vô sản trong mọi bối cảnh chính trị",
        "Vì giai cấp thống trị luôn sẵn sàng nhường chính quyền khi có kiến nghị của các tổ chức",
        "Vì phương pháp hòa bình là con đường duy nhất được dùng trong mọi cuộc cách mạng tư sản",
        "Vì giai cấp thống trị không tự bỏ quyền, nhưng nếu ta áp đảo thì hòa bình ít tổn thất nhất"
      ],
      answer: 3,
      explain: "Thực tiễn lịch sử cho thấy giai cấp thống trị không tự nguyện rời bỏ địa vị, nên bạo lực cách mạng là phương pháp phổ biến; tuy nhiên, Lênin khẳng định khả năng hòa bình rất quý giá nếu giai cấp cách mạng có lực lượng áp đảo buộc đối phương phải nhượng bộ."
    },
    {
      id: "TH3-172",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO2",
      question: "Luận điểm của C. Mác \"Cách mạng là đầu tàu của lịch sử\" phản ánh bản chất nào của cách mạng xã hội?",
      options: [
        "Cách mạng chỉ tạo ra sự xáo trộn tạm thời trước khi xã hội quay trở về trật tự truyền thống",
        "Cách mạng diễn ra liên tục hằng ngày nhằm thay đổi từng quy định hành chính nhỏ lẻ",
        "Cách mạng xóa bỏ quan hệ sản xuất lỗi thời, giải phóng sức sản xuất và mở đường tiến lên",
        "Cách mạng chỉ có ý nghĩa trong lĩnh vực văn hóa tư tưởng, không tác động đến nền kinh tế"
      ],
      answer: 2,
      explain: "Cách mạng xã hội giữ vai trò 'đầu tàu của lịch sử' vì nó giải quyết triệt để mâu thuẫn kinh tế - xã hội, tháo bỏ xiềng xích cho lực lượng sản xuất phát triển, phát huy cao độ tính tích cực của quần chúng và mở ra hình thái kinh tế - xã hội cao hơn."
    },
    {
      id: "TH3-173",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO3",
      question: "Việc Việt Nam xây dựng Nhà nước pháp quyền xã hội chủ nghĩa của nhân dân, do nhân dân, vì nhân dân và đẩy mạnh chuyển đổi số hành chính công nhằm phục vụ người dân, doanh nghiệp thể hiện chức năng nào?",
      options: [
        "Thu hẹp hoàn toàn vai trò quản lý kinh tế và an sinh của nhà nước",
        "Kết hợp hài hòa chức năng bảo vệ chế độ, giữ vững ổn định chính trị với mở rộng và nâng cao hiệu quả chức năng quản lý, phục vụ phát triển xã hội",
        "Chuyển quyền lập pháp sang các tập đoàn tư nhân",
        "Xóa bỏ tính thượng tôn pháp luật trong điều hành xã hội"
      ],
      answer: 1,
      explain: "Nhà nước pháp quyền XHCN Việt Nam vừa giữ vững định hướng chính trị, bảo vệ Tổ quốc và pháp chế XHCN, vừa nâng cao năng lực quản trị hiện đại, minh bạch phục vụ nhân dân và doanh nghiệp phát triển."
    },
    {
      id: "TH3-174",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO3",
      question: "Là một sinh viên đại học, trách nhiệm công dân thiết thực nhất góp phần xây dựng Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam hiện nay là gì?",
      options: [
        "Sống và học tập, làm việc theo Hiến pháp và pháp luật; tích cực giám sát, phản biện xây dựng chính sách đúng đắn và phòng chống tiêu cực",
        "Thờ ơ với các quy định pháp luật vì cho rằng đó chỉ là việc của cơ quan công quyền",
        "Chỉ tuân thủ pháp luật khi có lực lượng chức năng kiểm tra trực tiếp",
        "Lan truyền thông tin chưa kiểm chứng gây rối loạn trật tự công cộng"
      ],
      answer: 0,
      explain: "Xây dựng Nhà nước pháp quyền XHCN đòi hỏi ý thức thượng tôn Hiến pháp và pháp luật của mọi công dân, kết hợp thực hành dân chủ có kỷ cương và trách nhiệm xã hội."
    },
    {
      id: "TH3-175",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO3",
      question: "Việc Nhà nước Việt Nam triển khai chính sách bảo hiểm y tế toàn dân, hỗ trợ hộ nghèo và miễn giảm học phí cho học sinh phổ thông là sự vận dụng trực tiếp chức năng nào của nhà nước?",
      options: [
        "Thực hiện chức năng trấn áp bạo lực đối với các thế lực thù địch trong nước",
        "Thực hiện chức năng xã hội nhằm ổn định đời sống nhân dân và củng cố chính trị",
        "Thực hiện chức năng đối ngoại nhằm mở rộng thị trường xuất khẩu lao động quốc tế",
        "Thay thế hoàn toàn vai trò điều tiết của quy luật cung cầu trên thị trường hàng hóa"
      ],
      answer: 1,
      explain: "Chính sách an sinh xã hội, y tế và giáo dục công là biểu hiện sinh động của chức năng xã hội của Nhà nước Việt Nam — giải quyết các vấn đề chung vì lợi ích nhân dân, tạo nền tảng vững chắc cho sự ổn định chính trị và phát triển bền vững."
    },
    {
      id: "TH3-176",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO3",
      question: "Vận dụng mối quan hệ giữa chức năng đối nội và đối ngoại, đường lối ngoại giao đa phương hóa, đa dạng hóa của Việt Nam hiện nay hướng tới mục tiêu cốt lõi nào?",
      options: [
        "Giữ môi trường hòa bình, thu hút nguồn lực bên ngoài để phục vụ phát triển trong nước",
        "Đưa chính sách đối ngoại tách rời hoàn toàn khỏi mục tiêu phát triển kinh tế - xã hội",
        "Ưu tiên giải quyết các tranh chấp quốc tế hơn là giữ vững ổn định chính trị nội địa",
        "Từ bỏ độc lập tự chủ để phụ thuộc hoàn toàn vào các liên minh quân sự trong khu vực"
      ],
      answer: 0,
      explain: "Trên cơ sở chức năng đối nội giữ vai trò chủ yếu, ngoại giao Việt Nam (đối ngoại) phục vụ đắc lực cho công cuộc xây dựng và bảo vệ Tổ quốc ở trong nước bằng cách giữ vững môi trường hòa bình, mở rộng hợp tác và thu hút nguồn lực phát triển."
    },
    {
      id: "TH3-177",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO3",
      question: "Vận dụng lý luận về đặc trưng thuế khóa của nhà nước, chính sách thuế thu nhập cá nhân lũy tiến và thuế bảo vệ môi trường ở Việt Nam nhằm thực hiện vai trò nào?",
      options: [
        "Chỉ nhằm mục đích duy nhất là trả lương cho lực lượng vũ trang bảo vệ biên giới",
        "Khuyến khích các doanh nghiệp tăng cường khai thác tài nguyên không tái tạo",
        "Xóa bỏ hoàn toàn sự chênh lệch tài sản giữa mọi công dân trong một năm tài chính",
        "Tạo nguồn thu ngân sách, điều tiết thu nhập và định hướng tiêu dùng bền vững"
      ],
      answer: 3,
      explain: "Thuế khóa là đặc trưng kinh tế của nhà nước. Trong Nhà nước pháp quyền XHCN Việt Nam, thuế không chỉ nuôi bộ máy và đầu tư hạ tầng công cộng mà còn là công cụ điều tiết phân phối lại thu nhập, bảo vệ môi trường và thực hiện công bằng xã hội."
    },
    {
      id: "TH3-178",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO3",
      question: "Chủ trương tinh gọn bộ máy hành chính nhà nước và đẩy mạnh phòng, chống tham nhũng, tiêu cực \"không có vùng cấm\" ở Việt Nam thể hiện yêu cầu nào trong xây dựng Nhà nước pháp quyền XHCN?",
      options: [
        "Thu hẹp chức năng xã hội của nhà nước để chuyển toàn bộ nhiệm vụ công sang tư nhân",
        "Làm suy giảm quyền lãnh đạo của Đảng đối với các cơ quan hành pháp và tư pháp",
        "Nâng cao hiệu lực quản lý, bảo đảm quyền lực thuộc về nhân dân và thượng tôn luật pháp",
        "Tập trung quyền lực tuyệt đối vào một cá nhân đứng đầu không chịu sự kiểm tra, giám sát"
      ],
      answer: 2,
      explain: "Tinh gọn bộ máy và phòng, chống tham nhũng nhằm làm trong sạch đội ngũ cán bộ, nâng cao hiệu lực quản lý nhà nước, ngăn ngừa tha hóa quyền lực và giữ vững bản chất 'của nhân dân, do nhân dân, vì nhân dân' của Nhà nước pháp quyền XHCN."
    },
    {
      id: "TH3-179",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO3",
      question: "Để phòng ngừa tình trạng lạm quyền tại cơ quan hành chính địa phương trong khi vẫn giữ nguyên tắc quyền lực nhà nước là thống nhất, giải pháp nào phù hợp nhất với mô hình Nhà nước pháp quyền XHCN Việt Nam?",
      options: [
        "Phân công rành mạch đi đôi với cơ chế phối hợp, kiểm soát quyền lực và giám sát nhân dân",
        "Giao toàn bộ thẩm quyền xét xử và ban hành luật về cho ủy ban nhân dân cấp cơ sở",
        "Bãi bỏ hoạt động chất vấn của Hội đồng nhân dân để cơ quan hành chính toàn quyền quyết định",
        "Chia cắt hoàn toàn ba nhánh lập pháp, hành pháp, tư pháp thành các thiết chế đối kháng"
      ],
      answer: 0,
      explain: "Theo Hiến pháp và quan điểm xây dựng Nhà nước pháp quyền XHCN Việt Nam, quyền lực nhà nước là thống nhất nhưng phải có sự phân công, phối hợp và kiểm soát chặt chẽ giữa các cơ quan, kết hợp với giám sát của nhân dân và Mặt trận Tổ quốc."
    },
    {
      id: "TH3-180",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO3",
      question: "Vận dụng sự phân biệt giữa \"cải cách xã hội\" và \"cách mạng xã hội\", bản chất của công cuộc Đổi mới ở Việt Nam từ năm 1986 đến nay được hiểu đúng như thế nào?",
      options: [
        "Là quá trình tiến hóa tự phát hoàn toàn không có sự định hướng, lãnh đạo của Đảng Cộng sản",
        "Là cuộc đảo chính chính trị nhằm thay thế hoàn toàn hệ thống chính trị bằng chủ nghĩa tư bản",
        "Đổi mới toàn diện phương thức quản lý trên nền tảng giữ vững định hướng xã hội chủ nghĩa",
        "Là những điều chỉnh kỹ thuật nhỏ lẻ chỉ diễn ra trong lĩnh vực nông nghiệp truyền thống"
      ],
      answer: 2,
      explain: "Công cuộc Đổi mới ở Việt Nam không phải là 'thay đổi chế độ chính trị' theo hướng từ bỏ CNXH, mà là cải cách sâu rộng, đổi mới toàn diện cơ chế quản lý (từ tập trung quan liêu bao cấp sang kinh tế thị trường định hướng XHCN) nhằm hiện thực hóa mục tiêu của cách mạng XHCN."
    },
    {
      id: "TH3-181",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO3",
      question: "Thành công nhanh chóng và ít đổ máu của Tổng khởi nghĩa Cách mạng Tháng Tám năm 1945 ở Việt Nam là minh chứng tiêu biểu cho việc vận dụng quy luật nào?",
      options: [
        "Thực hiện cuộc cải cách nghị viện hợp pháp dưới sự bảo trợ của chính quyền thực dân",
        "Dựa hoàn toàn vào lực lượng quân đội đồng minh tiến vào giải giáp quân đội Nhật",
        "Chờ đợi thắng lợi tự phát của quần chúng mà không cần tổ chức lực lượng chính trị",
        "Nắm bắt chuẩn xác thời cơ khi điều kiện khách quan và chuẩn bị chủ quan chín muồi"
      ],
      answer: 3,
      explain: "Cách mạng Tháng Tám 1945 thắng lợi là đỉnh cao của nghệ thuật chớp thời cơ: khi phát xít Nhật đầu hàng Đồng minh (tình thế khách quan chín muồi), Đảng và Mặt trận Việt Minh đã chuẩn bị sẵn lực lượng chính trị, vũ trang (nhân tố chủ quan) để phát động tổng khởi nghĩa kịp thời."
    },
    {
      id: "TH3-182",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO3",
      question: "Trong bối cảnh hội nhập quốc tế hiện nay, vận dụng quan điểm Mác - Lênin về phương pháp cách mạng vào chiến lược bảo vệ Tổ quốc Việt Nam đòi hỏi điều gì?",
      options: [
        "Giải tán toàn bộ lực lượng vũ trang thường trực vì xu thế thế giới hiện nay là hòa bình",
        "Kiên trì giải quyết tranh chấp bằng hòa bình, đồng thời xây dựng thực lực quốc phòng mạnh",
        "Từ chối mọi hoạt động đối thoại ngoại giao để chuẩn bị đối đầu quân sự với các nước lớn",
        "Phụ thuộc hoàn toàn vào cam kết bảo vệ an ninh của một cường quốc quân sự bên ngoài"
      ],
      answer: 1,
      explain: "Vận dụng tư duy biện chứng về phương pháp hòa bình gắn với sức mạnh thực tế: Việt Nam kiên trì đường lối hòa bình, đối thoại, tuân thủ luật pháp quốc tế, nhưng luôn giữ vững thế trận quốc phòng toàn dân, an ninh nhân dân để tự bảo vệ chủ quyền."
    },
    {
      id: "TH3-183",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO3",
      question: "Một doanh nghiệp muốn chuyển đổi số thành công nhưng nhân viên vẫn quen quy trình giấy tờ thủ công và ngại thay đổi. Vận dụng lý luận về cách mạng và cải cách xã hội, ban lãnh đạo cần làm gì?",
      options: [
        "Giải quyết mâu thuẫn quy trình cũ với công nghệ mới bằng lộ trình đào tạo đồng bộ nhân sự",
        "Hủy bỏ kế hoạch chuyển đổi số để giữ nguyên quy trình thủ công tránh gây xáo trộn tâm lý",
        "Chờ đợi nhân viên tự động thay đổi thói quen trong nhiều năm mà không có sự lãnh đạo",
        "Áp đặt kỷ luật sa thải toàn bộ nhân viên cũ ngay lập tức mà không cần hướng dẫn công nghệ mới"
      ],
      answer: 0,
      explain: "Muốn tạo ra bước chuyển về chất trong quản trị (từ mô hình cũ sang mô hình số), cần vừa tháo gỡ 'quan hệ quản trị' lỗi thời vừa xây dựng nhân tố chủ quan (năng lực, đồng thuận của đội ngũ) với bước đi cải cách phù hợp."
    },
    {
      id: "TH3-184",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO3",
      question: "Trước tác động mạnh mẽ của Cách mạng công nghiệp lần thứ tư và biến đổi toàn cầu hiện nay, sinh viên cần vận dụng nhận thức về cách mạng xã hội hiện đại như thế nào?",
      options: [
        "Chỉ tập trung nghiên cứu kỹ thuật thuần túy và xem nhẹ các giá trị nhân văn, đạo đức xã hội",
        "Cho rằng công nghệ số sẽ tự động xóa bỏ mọi bất công xã hội mà không cần đến chính sách công",
        "Tách mình khỏi quá trình hội nhập quốc tế để bảo vệ tuyệt đối các phương thức sản xuất cũ",
        "Chủ động làm chủ tri thức khoa học - công nghệ mới, giữ vững bản lĩnh chính trị và trách nhiệm"
      ],
      answer: 3,
      explain: "Trong bối cảnh hiện nay, cách mạng khoa học - công nghệ thúc đẩy biến đổi sâu sắc lực lượng sản xuất toàn cầu, nhưng vẫn đòi hỏi con người làm chủ công nghệ, gắn đổi mới sáng tạo với mục tiêu phát triển công bằng và giữ vững bản lĩnh chính trị."
    },
    {
      id: "TH3-185",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO5",
      question: "Trước quan điểm cho rằng \"Thể chế đa nguyên chính trị, đa đảng đối lập mới thúc đẩy được kinh tế thị trường, còn Nhà nước do một Đảng lãnh đạo ở Việt Nam sẽ kìm hãm phát triển\", bạn phản biện và bảo vệ lập trường nào?",
      options: [
        "Thừa nhận mọi quốc gia trên thế giới đều phải sao chép nguyên mẫu mô hình đa đảng phương Tây",
        "Phản bác: mỗi quốc gia có điều kiện lịch sử và con đường phát triển riêng; thực tiễn Việt Nam cho thấy sự lãnh đạo của Đảng Cộng sản và Nhà nước pháp quyền XHCN của nhân dân đã giữ vững ổn định chính trị - xã hội — điều kiện tiên quyết để thu hút đầu tư, phát triển kinh tế thị trường định hướng XHCN và bảo đảm an sinh cho nhân dân",
        "Khẳng định thể chế chính trị không có bất kỳ mối liên hệ nào với phát triển kinh tế",
        "Cho rằng chỉ cần duy trì ổn định mà không cần cải cách hành chính hay lắng nghe phản biện của nhân dân"
      ],
      answer: 1,
      explain: "Theo nguyên tắc lịch sử - cụ thể và quan hệ CSHT - KTTT, tính ưu việt của thể chế được kiểm nghiệm bằng hiệu quả thực tiễn. Sự ổn định chính trị - xã hội dưới sự lãnh đạo của Đảng và Nhà nước pháp quyền XHCN là nền tảng giúp Việt Nam duy trì tăng trưởng cao, giảm nghèo bền vững và hội nhập quốc tế sâu rộng."
    },
    {
      id: "TH3-186",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO5",
      question: "Để phản bác luận điểm sai trái cho rằng \"Nhà nước là thiết chế siêu giai cấp, đứng trên mọi giai cấp để làm trọng tài trung lập cho toàn xã hội\", lập luận khoa học nào sau đây là chuẩn xác nhất?",
      options: [
        "Nhà nước chỉ thực hiện chức năng đối ngoại, hoàn toàn không can thiệp vào bất kỳ quan hệ kinh tế nào",
        "Các cơ quan tư pháp và cảnh sát được thành lập ngẫu nhiên từ thời nguyên thủy trước khi có tư hữu",
        "Nhà nước ra đời từ mâu thuẫn giai cấp đối kháng và phục vụ trước hết cho giai cấp thống trị kinh tế",
        "Lịch sử chứng minh mọi đạo luật nhà nước ban hành đều nhận được sự đồng thuận tuyệt đối của dân"
      ],
      answer: 2,
      explain: "Nhà nước không đứng trên hay ngoài các giai cấp; nó là sản phẩm của mâu thuẫn giai cấp không thể điều hòa và là công cụ chuyên chính của giai cấp thống trị về kinh tế. Tính xã hội của nhà nước cũng luôn phục tùng và nằm trong khuôn khổ bảo vệ trật tự của giai cấp thống trị."
    },
    {
      id: "TH3-187",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO5",
      question: "Trước quan điểm cực đoan cho rằng \"Trong thời đại kinh tế số và toàn cầu hóa, nhà nước đã lỗi thời, thị trường tự do có thể giải quyết mọi vấn đề xã hội\", cách phản biện đúng đắn là gì?",
      options: [
        "Toàn cầu hóa khiến mọi quốc gia đều phải đóng cửa biên giới và quay lại cơ chế bao cấp tập trung",
        "Nhà nước hiện đại cần kiểm soát trực tiếp mọi giao dịch nhỏ lẻ và cấm hoàn toàn khu vực tư nhân",
        "Thị trường tự do có nhiều khuyết tật như phân hóa giàu nghèo, khủng hoảng nên vẫn cần nhà nước điều tiết",
        "Kinh tế số đã xóa bỏ hoàn toàn khái niệm biên giới lãnh thổ và chủ quyền an ninh mạng quốc gia"
      ],
      answer: 2,
      explain: "Thực tiễn các cuộc khủng hoảng kinh tế, dịch bệnh toàn cầu và bất bình đẳng cho thấy thị trường tự do không thể tự giải quyết các thất bại thị trường. Vai trò quản lý vĩ mô, định hướng xã hội, bảo vệ chủ quyền số và an sinh của nhà nước vẫn vô cùng thiết yếu."
    },
    {
      id: "TH3-188",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO5",
      question: "Phản biện luận điểm cơ hội chủ nghĩa cho rằng \"Ngày nay chỉ cần cải cách tiệm tiến trong lòng chủ nghĩa tư bản là đủ xóa bỏ mọi áp bức, cách mạng xã hội đã lỗi thời\", lập trường Mác - Lênin khẳng định điều gì?",
      options: [
        "Cải cách giúp cải thiện đời sống nhưng không xóa bỏ được mâu thuẫn tư bản nếu thiếu cách mạng",
        "Cách mạng xã hội chỉ có thể hiểu theo nghĩa hẹp là đảo chính lật đổ chính phủ trong một đêm bằng vũ lực",
        "Chủ nghĩa tư bản hiện đại đã tự chuyển hóa thành chủ nghĩa xã hội nhờ sự phát triển của cổ phiếu đại chúng",
        "Mọi cuộc cải cách xã hội đều hoàn toàn vô ích và giai cấp công nhân phải tẩy chay mọi quyền lợi an sinh"
      ],
      answer: 0,
      explain: "Chủ nghĩa Mác - Lênin coi trọng cải cách tiến bộ như phương tiện tập hợp lực lượng và cải thiện đời sống lao động, nhưng khẳng định cải cách chỉ diễn ra trong khuôn khổ chế độ hiện tồn; muốn thay thế căn bản quan hệ sản xuất tư bản chủ nghĩa lên CNXH vẫn tất yếu phải thông qua cách mạng xã hội."
    },
    {
      id: "TH3-189",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO5",
      question: "Trước xuyên tạc cho rằng \"Chủ nghĩa Mác - Lênin tôn sùng bạo lực mù quáng, kích động xung đột và phủ nhận hoàn toàn con đường hòa bình\", bạn sử dụng luận cứ nào để bảo vệ quan điểm Mác - Lênin?",
      options: [
        "Chủ nghĩa Mác - Lênin chủ trương giải tán quân đội và cấm tự vệ vũ trang ngay cả khi bị xâm lược",
        "Bạo lực cách mạng là tự vệ tất yếu trước đàn áp, đồng thời luôn trân trọng con đường hòa bình",
        "Các nhà kinh điển Mác - Lênin chưa từng đề cập đến đấu tranh nghị trường và vận động quần chúng",
        "Bạo lực cách mạng chỉ áp dụng trong khoa học tự nhiên, không liên quan đến giành chính quyền"
      ],
      answer: 1,
      explain: "Bạo lực cách mạng trong học thuyết Mác - Lênin không phải mục đích tự thân hay sự hiếu chiến, mà là phương tiện tất yếu để chống lại bạo lực đàn áp của giai cấp thống trị lỗi thời; nếu giành được chính quyền bằng con đường hòa bình, đó là khả năng quý giá nhất."
    },
    {
      id: "TH3-190",
      chapter: 3,
      topic: "3.3. Nhà nước và cách mạng xã hội",
      level: "CLO5",
      question: "Trước luận điểm sai trái cho rằng \"Xây dựng Nhà nước pháp quyền XHCN Việt Nam mâu thuẫn với sự lãnh đạo của Đảng Cộng sản Việt Nam, phải áp dụng tam quyền phân lập kiểu phương Tây\", bạn phản biện như thế nào?",
      options: [
        "Nhà nước pháp quyền Việt Nam thực chất là mô hình tập quyền phong kiến không cần đến Hiến pháp",
        "Đảng Cộng sản Việt Nam trực tiếp làm thay toàn bộ chức năng xét xử của tòa án và chính phủ",
        "Mô hình tam quyền phân lập phương Tây đã xóa bỏ hoàn toàn tham nhũng và khủng hoảng chính trị",
        "Đảng lãnh đạo bảo đảm định hướng XHCN, kết hợp phân công, phối hợp, kiểm soát quyền lực hiệu quả"
      ],
      answer: 3,
      explain: "Xây dựng Nhà nước pháp quyền XHCN Việt Nam dưới sự lãnh đạo của Đảng Cộng sản Việt Nam không mâu thuẫn với tinh thần pháp quyền; Đảng lãnh đạo bằng cương lĩnh, đường lối, kiểm tra và hoạt động trong khuôn khổ Hiến pháp, pháp luật, kết hợp cơ chế phân công, phối hợp, kiểm soát quyền lực để bảo đảm dân chủ thực chất."
    },
    {
      id: "TH3-191",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Ba yếu tố cơ bản hợp thành \"tồn tại xã hội\" là gì?",
      options: [
        "Ý thức chính trị, ý thức pháp quyền và ý thức đạo đức",
        "Tâm lý xã hội, hệ tư tưởng và khoa học tự nhiên",
        "Phương thức sản xuất vật chất, điều kiện tự nhiên - hoàn cảnh địa lý và dân số - mật độ dân số",
        "Ngôn ngữ, văn học nghệ thuật và tín ngưỡng dân gian"
      ],
      answer: 2,
      explain: "Tồn tại xã hội là toàn bộ sinh hoạt vật chất và những điều kiện sinh hoạt vật chất của xã hội, gồm ba yếu tố cơ bản: phương thức sản xuất vật chất (quyết định nhất), điều kiện tự nhiên - địa lý và dân số - mật độ dân số."
    },
    {
      id: "TH3-192",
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
      id: "TH3-193",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Theo trình độ phản ánh, kết cấu của ý thức xã hội được chia thành hai bộ phận nào?",
      options: [
        "Ý thức cá nhân và ý thức tập thể",
        "Ý thức cổ đại và ý thức hiện đại",
        "Ý thức tự nhiên và ý thức nhân tạo",
        "Tâm lý xã hội và hệ tư tưởng"
      ],
      answer: 3,
      explain: "Xét theo trình độ phản ánh tồn tại xã hội, ý thức xã hội gồm tâm lý xã hội (phản ánh trực tiếp, tự phát tình cảm, thói quen, tập quán) và hệ tư tưởng (trình độ lý luận khái quát, có hệ thống học thuyết)."
    },
    {
      id: "TH3-194",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Trong các hình thái ý thức xã hội sau, hình thái nào phản ánh trực tiếp nhất các quan hệ kinh tế và tập trung lợi ích cơ bản của các giai cấp?",
      options: [
        "Ý thức tôn giáo",
        "Ý thức chính trị",
        "Ý thức thẩm mỹ",
        "Ý thức đạo đức gia đình"
      ],
      answer: 1,
      explain: "Trong bảy hình thái ý thức xã hội (chính trị, pháp quyền, đạo đức, lý luận khoa học, thẩm mỹ, tôn giáo, triết học), ý thức chính trị phản ánh trực tiếp và tập trung nhất lợi ích kinh tế cơ bản của các giai cấp."
    },
    {
      id: "TH3-195",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Tính độc lập tương đối của ý thức xã hội đối với tồn tại xã hội được thể hiện qua mấy biểu hiện cơ bản theo giáo trình?",
      options: [
        "Năm biểu hiện: thường lạc hậu hơn TTXH; có thể vượt trước TTXH; có tính kế thừa; sự tác động qua lại giữa các hình thái YTXH; và YTXH tác động trở lại TTXH",
        "Một biểu hiện duy nhất là quyết định ngược lại hoàn toàn TTXH",
        "Ba biểu hiện: chủ quan, ngẫu nhiên và tự phát",
        "Hai biểu hiện: lạc hậu và bất biến"
      ],
      answer: 0,
      explain: "Giáo trình nêu 5 biểu hiện của tính độc lập tương đối của ý thức xã hội: (1) thường lạc hậu hơn TTXH; (2) có thể vượt trước TTXH; (3) có tính kế thừa; (4) các hình thái YTXH tác động qua lại nhau; (5) YTXH tác động trở lại TTXH."
    },
    {
      id: "TH3-196",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Theo chủ nghĩa duy vật lịch sử, khái niệm \"tồn tại xã hội\" dùng để chỉ nội dung nào sau đây?",
      options: [
        "Toàn bộ các thành tựu khoa học, nghệ thuật và tôn giáo được tích lũy qua lịch sử",
        "Tổng hòa các quan hệ tư tưởng, đạo đức và phong tục tập quán trong cộng đồng",
        "Hệ thống các thiết chế chính trị, pháp luật và bộ máy nhà nước của một quốc gia",
        "Toàn bộ sinh hoạt vật chất và những điều kiện sinh hoạt vật chất của xã hội"
      ],
      answer: 3,
      explain: "Theo Giáo trình Triết học Mác - Lênin (2021), tồn tại xã hội là toàn bộ sinh hoạt vật chất và những điều kiện sinh hoạt vật chất của xã hội."
    },
    {
      id: "TH3-197",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Theo quan điểm của triết học Mác - Lênin, \"ý thức xã hội\" là khái niệm dùng để chỉ phương diện nào của đời sống xã hội?",
      options: [
        "Quá trình trao đổi chất giữa con người với giới tự nhiên thông qua lao động sản xuất",
        "Mặt tinh thần của đời sống xã hội, là bộ phận hợp thành của văn hóa tinh thần xã hội",
        "Tổng thể các lực lượng sản xuất và cơ sở hạ tầng kinh tế của một hình thái xã hội",
        "Hệ thống các công cụ lao động và đối tượng lao động được sử dụng trong sản xuất"
      ],
      answer: 1,
      explain: "Ý thức xã hội là mặt tinh thần của đời sống xã hội, nảy sinh từ tồn tại xã hội và phản ánh tồn tại xã hội trong những giai đoạn phát triển nhất định."
    },
    {
      id: "TH3-198",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Nhận định nào dưới đây phản ánh đúng mối quan hệ về mặt nội dung giữa ý thức xã hội và ý thức cá nhân?",
      options: [
        "Ý thức xã hội chỉ là phép cộng cơ học toàn bộ ý thức của các cá nhân riêng lẻ",
        "Ý thức cá nhân luôn đối lập hoàn toàn với các giá trị chung của ý thức xã hội",
        "Ý thức cá nhân và ý thức xã hội nằm trong mối liên hệ hữu cơ nhưng không đồng nhất",
        "Ý thức cá nhân tồn tại độc lập tuyệt đối, không chịu sự chi phối của xã hội"
      ],
      answer: 2,
      explain: "Ý thức xã hội và ý thức cá nhân liên hệ hữu cơ, biện chứng với nhau nhưng không đồng nhất; ý thức cá nhân mang dấu ấn riêng và không phải mọi yếu tố của nó đều trở thành ý thức xã hội."
    },
    {
      id: "TH3-199",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Trong kết cấu của ý thức xã hội, bộ phận nào bao gồm tình cảm, tâm trạng, thói quen và tập quán hình thành một cách tự phát trong đời sống hằng ngày?",
      options: [
        "Ý thức khoa học hiện đại",
        "Tâm lý xã hội",
        "Ý thức pháp quyền nhà nước",
        "Hệ tư tưởng chính trị"
      ],
      answer: 1,
      explain: "Tâm lý xã hội là ý thức xã hội thể hiện trong ý thức cá nhân, bao gồm toàn bộ tư tưởng, tình cảm, tâm trạng, thói quen, nếp sống hình thành trực tiếp và tự phát từ đời sống hằng ngày."
    },
    {
      id: "TH3-200",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Theo Giáo trình Triết học Mác - Lênin (2021), \"hệ tư tưởng\" được hiểu là gì?",
      options: [
        "Toàn bộ kinh nghiệm sản xuất thủ công được truyền miệng qua nhiều thế hệ lao động nông nghiệp",
        "Những cảm xúc, thị hiếu thẩm mỹ nhất thời xuất hiện tự phát trong sinh hoạt của một nhóm người",
        "Nhận thức lý luận về tồn tại xã hội, được khái quát thành hệ thống quan điểm, học thuyết",
        "Tập hợp các phong tục lễ hội truyền thống gắn với sinh hoạt tín ngưỡng cổ truyền ở từng địa phương"
      ],
      answer: 2,
      explain: "Hệ tư tưởng là giai đoạn phát triển cao hơn của ý thức xã hội, là sự nhận thức lý luận về tồn tại xã hội, được hệ thống hóa, khái quát hóa thành các học thuyết chính trị, triết học, pháp quyền..."
    },
    {
      id: "TH3-201",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Đặc điểm nổi bật của ý thức xã hội thông thường (ý thức đời thường) là gì?",
      options: [
        "Phản ánh trực tiếp đời sống hằng ngày nhưng mang nặng tính kinh nghiệm và cảm tính",
        "Phản ánh quy luật khách quan thông qua hệ thống khái niệm, phạm trù và định luật trừu tượng",
        "Luôn do các nhà tư tưởng chuyên nghiệp sáng tạo và ban hành bằng hệ thống văn bản pháp quy",
        "Chỉ tồn tại trong bộ phận giai cấp thống trị và hoàn toàn tách rời sinh hoạt của quần chúng"
      ],
      answer: 0,
      explain: "Ý thức xã hội thông thường là những tri thức, quan niệm hình thành trực tiếp trong hoạt động thực tiễn hằng ngày, phản ánh sinh động cuộc sống nhưng thường dừng ở mức kinh nghiệm, chưa hệ thống hóa."
    },
    {
      id: "TH3-202",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Khác với ý thức thông thường, ý thức lý luận (ý thức khoa học) có khả năng phản ánh hiện thực như thế nào?",
      options: [
        "Phản ánh cảm tính, rời rạc từng sự kiện riêng lẻ diễn ra trong sinh hoạt cá nhân",
        "Phản ánh các hiện tượng tự nhiên và xã hội bằng hình ảnh tượng trưng mang tính huyền thoại",
        "Phản ánh trực tiếp nhu cầu tiêu dùng tức thời mà không cần khái quát hóa lý thuyết",
        "Phản ánh sâu sắc, chính xác và bao quát các mối liên hệ bản chất, tất yếu, khách quan"
      ],
      answer: 3,
      explain: "Ý thức lý luận (khoa học) có khả năng phản ánh hiện thực khách quan một cách sâu sắc, chính xác, bao quát và vạch ra được những mối liên hệ ổn định, tất yếu, bản chất của sự vật, hiện tượng."
    },
    {
      id: "TH3-203",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Trong xã hội có giai cấp, tính giai cấp của ý thức xã hội biểu hiện rõ rệt ở phương diện nào sau đây?",
      options: [
        "Chỉ xuất hiện trong các tác phẩm nghệ thuật kinh điển mà không có ở đời sống tâm lý hằng ngày",
        "Thể hiện ở cả tâm lý xã hội và hệ tư tưởng, phản ánh địa vị và lợi ích giai cấp",
        "Hoàn toàn biến mất khi các giai cấp khác nhau cùng sử dụng chung một ngôn ngữ dân tộc",
        "Chỉ tồn tại trong giai cấp bị trị nhằm phản kháng lại trật tự kinh tế - xã hội đương thời"
      ],
      answer: 1,
      explain: "Trong xã hội có giai cấp, tính giai cấp của ý thức xã hội biểu hiện cả ở tâm lý xã hội (tình cảm, thái độ sống) lẫn ở hệ tư tưởng, phản ánh địa vị kinh tế và lợi ích căn bản của mỗi giai cấp."
    },
    {
      id: "TH3-204",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Trong các yếu tố cấu thành tồn tại xã hội, điều kiện tự nhiên - địa lý giữ vai trò gì đối với sự tồn tại và phát triển của xã hội?",
      options: [
        "Là điều kiện tất yếu, thường xuyên của sự tồn tại xã hội nhưng không đóng vai trò quyết định chế độ xã hội",
        "Là nhân tố duy nhất quyết định trình độ phát triển của lực lượng sản xuất và kiến trúc thượng tầng",
        "Chỉ tác động đến đời sống con người ở thời kỳ nguyên thủy, không còn ảnh hưởng trong xã hội hiện đại",
        "Là yếu tố tinh thần thuộc kiến trúc thượng tầng quy định trực tiếp bản chất nhà nước"
      ],
      answer: 0,
      explain: "Điều kiện tự nhiên - địa lý (đất đai, khí hậu, tài nguyên...) là điều kiện tất yếu, thường xuyên của tồn tại xã hội, tạo thuận lợi hoặc khó khăn cho sản xuất nhưng không giữ vai trò quyết định chế độ xã hội."
    },
    {
      id: "TH3-205",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Yếu tố dân số và mật độ dân số trong tồn tại xã hội có ảnh hưởng trực tiếp đến quá trình nào sau đây?",
      options: [
        "Quyết định bản chất giai cấp của hệ tư tưởng thống trị trong xã hội",
        "Thay thế hoàn toàn vai trò của công cụ sản xuất trong việc tạo ra của cải vật chất",
        "Ảnh hưởng đến tốc độ phát triển kinh tế, tổ chức lao động và phân công xã hội",
        "Xóa bỏ sự khác biệt giữa ý thức thông thường và ý thức lý luận khoa học"
      ],
      answer: 2,
      explain: "Số lượng, chất lượng và mật độ dân số ảnh hưởng quan trọng đến quy mô lao động, khả năng khai thác tự nhiên, phân công lao động và tốc độ phát triển của xã hội."
    },
    {
      id: "TH3-206",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Trong các hình thái ý thức xã hội, hình thái nào phản ánh các quan hệ kinh tế của xã hội thông qua ngôn ngữ luật pháp và gắn trực tiếp với quyền lực nhà nước?",
      options: [
        "Ý thức thẩm mỹ",
        "Ý thức tôn giáo",
        "Ý thức đạo đức",
        "Ý thức pháp quyền"
      ],
      answer: 3,
      explain: "Ý thức pháp quyền gần gũi với cơ sở kinh tế nhất cùng với ý thức chính trị, phản ánh trực tiếp các quan hệ kinh tế qua hệ thống quan điểm về pháp luật, gắn liền với nhà nước."
    },
    {
      id: "TH3-207",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Nội dung cốt lõi của hình thái ý thức đạo đức bao gồm những phạm trù cơ bản nào?",
      options: [
        "Quan niệm về thiện và ác, tốt và xấu, lương tâm, trách nhiệm, nghĩa vụ, công bằng",
        "Giả thuyết khoa học, thực nghiệm kiểm chứng, định luật tự nhiên và logic hình thức",
        "Lực lượng siêu nhiên, nghi lễ thờ cúng, giáo điều thần học và niềm tin cứu rỗi",
        "Quyền lực nhà nước, đảng phái chính trị, chế độ bầu cử và chủ quyền quốc gia"
      ],
      answer: 0,
      explain: "Ý thức đạo đức là toàn bộ những quan niệm về thiện, ác, tốt, xấu, lương tâm, trách nhiệm, nghĩa vụ, công bằng, hạnh phúc... và những quy tắc đánh giá, điều chỉnh hành vi ứng xử giữa cá nhân với xã hội."
    },
    {
      id: "TH3-208",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Hình thái ý thức thẩm mỹ (nghệ thuật) phản ánh tồn tại xã hội bằng phương thức đặc thù nào?",
      options: [
        "Thông qua các điều khoản mang tính cưỡng chế bắt buộc chung của bộ máy nhà nước",
        "Thông qua các mệnh đề logic chặt chẽ và công thức toán học chính xác tuyệt đối",
        "Thông qua hình tượng nghệ thuật mang tính điển hình, giàu cảm xúc và giá trị thẩm mỹ",
        "Thông qua hệ thống giáo lý siêu hình về thế giới bên kia tách rời hiện thực"
      ],
      answer: 2,
      explain: "Ý thức thẩm mỹ (nghệ thuật) phản ánh hiện thực khách quan thông qua những hình tượng nghệ thuật sinh động, mang tính điển hình và truyền cảm, khác với tư duy khái niệm thuần túy của khoa học."
    },
    {
      id: "TH3-209",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Đối tượng phản ánh và hình thức thể hiện đặc trưng của hình thái ý thức khoa học là gì?",
      options: [
        "Phản ánh niềm tin siêu nhiên thông qua hệ thống biểu tượng và nghi thức tôn giáo truyền thống",
        "Phản ánh quy luật của tự nhiên, xã hội và tư duy bằng khái niệm, phạm trù logic",
        "Phản ánh ý chí chủ quan của giai cấp cầm quyền bằng các sắc lệnh và quy định hành chính",
        "Phản ánh trực tiếp thị hiếu tiêu dùng nhất thời thông qua dư luận xã hội mang tính tự phát"
      ],
      answer: 1,
      explain: "Ý thức khoa học là hệ thống tri thức chân thực phản ánh các quy luật khách quan của thế giới tự nhiên, xã hội và tư duy con người dưới dạng khái niệm, phạm trù, định luật và lý thuyết logic."
    },
    {
      id: "TH3-210",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Theo chủ nghĩa Mác - Lênin, ý thức tôn giáo nảy sinh và tồn tại từ bốn nguồn gốc cơ bản nào?",
      options: [
        "Nguồn gốc địa lý, nguồn gốc dân số, nguồn gốc kỹ thuật và nguồn gốc thương mại",
        "Nguồn gốc di truyền, nguồn gốc sinh học, nguồn gốc ngôn ngữ và nguồn gốc giáo dục",
        "Nguồn gốc pháp luật, nguồn gốc đạo đức, nguồn gốc nghệ thuật và nguồn gốc thể chế",
        "Nguồn gốc tự nhiên, nguồn gốc xã hội, nguồn gốc nhận thức và nguồn gốc tâm lý"
      ],
      answer: 3,
      explain: "Theo Giáo trình Triết học Mác - Lênin, tôn giáo có nguồn gốc từ sự bất lực trước tự nhiên (nguồn gốc tự nhiên), áp bức giai cấp và bất công (nguồn gốc xã hội), sự hạn chế và tuyệt đối hóa nhận thức (nguồn gốc nhận thức), cùng nỗi sợ hãi, khát vọng an ủi (nguồn gốc tâm lý)."
    },
    {
      id: "TH3-211",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Trong hệ thống các hình thái ý thức xã hội, hình thái nào cung cấp thế giới quan và phương pháp luận chung nhất cho nhận thức và thực tiễn?",
      options: [
        "Ý thức pháp quyền",
        "Ý thức thẩm mỹ",
        "Ý thức đạo đức",
        "Ý thức triết học"
      ],
      answer: 3,
      explain: "Ý thức triết học là hình thức đặc biệt và cao nhất của tri thức và ý thức xã hội, cung cấp cho con người thế giới quan và phương pháp luận chung nhất để nhận thức thế giới và định hướng các hình thái ý thức khác."
    },
    {
      id: "TH3-212",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Luận điểm nổi tiếng: \"Những tư tưởng của giai cấp thống trị là những tư tưởng thống trị của một thời đại\" được C. Mác và Ph. Ăngghen khẳng định trong tác phẩm nào?",
      options: [
        "Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán",
        "Biện chứng của tự nhiên",
        "Hệ tư tưởng Đức",
        "Nguồn gốc của gia đình, của chế độ tư hữu và của nhà nước"
      ],
      answer: 2,
      explain: "Trong tác phẩm Hệ tư tưởng Đức, C. Mác và Ph. Ăngghen khẳng định giai cấp nào chi phối tư liệu sản xuất vật chất thì đồng thời cũng chi phối tư liệu sản xuất tinh thần, nên tư tưởng của giai cấp thống trị là tư tưởng thống trị thời đại."
    },
    {
      id: "TH3-213",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Trong tác phẩm \"Lời tựa Góp phần phê phán khoa kinh tế chính trị\" (1859), C. Mác đã khái quát nguyên lý nền tảng nào về mối quan hệ giữa tồn tại xã hội và ý thức xã hội?",
      options: [
        "Ý thức xã hội là động lực tinh thần duy nhất sáng tạo ra mọi điều kiện vật chất của lịch sử",
        "Không phải ý thức quyết định tồn tại của con người; mà tồn tại xã hội quyết định ý thức",
        "Ý thức xã hội và tồn tại xã hội là hai thực thể độc lập tuyệt đối, không hề tác động qua lại",
        "Tâm lý xã hội giữ vai trò quyết định trực tiếp trình độ công cụ lao động qua mọi thời đại"
      ],
      answer: 1,
      explain: "Luận điểm kinh điển của C. Mác trong Lời tựa Góp phần phê phán khoa kinh tế chính trị (1859) khẳng định vai trò quyết định của tồn tại xã hội đối với ý thức xã hội."
    },
    {
      id: "TH3-214",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO1",
      question: "Trong năm biểu hiện của tính độc lập tương đối của ý thức xã hội, biểu hiện nào khẳng định ý thức xã hội không thụ động mà có thể thúc đẩy hoặc kìm hãm sự phát triển xã hội?",
      options: [
        "Ý thức xã hội tác động trở lại tồn tại xã hội",
        "Ý thức xã hội có tính kế thừa trong quá trình phát triển",
        "Ý thức xã hội thường lạc hậu hơn tồn tại xã hội",
        "Sự tác động qua lại giữa các hình thái ý thức xã hội"
      ],
      answer: 0,
      explain: "Biểu hiện thứ năm của tính độc lập tương đối chỉ rõ ý thức xã hội có khả năng tác động trở lại tồn tại xã hội theo hai chiều hướng: thúc đẩy phát triển nếu tiến bộ, khoa học hoặc kìm hãm nếu lạc hậu, phản động."
    },
    {
      id: "TH3-215",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO2",
      question: "Trong mối quan hệ biện chứng giữa tồn tại xã hội và ý thức xã hội, luận điểm nào của chủ nghĩa duy vật lịch sử giải thích nguồn gốc của các biến đổi tư tưởng?",
      options: [
        "Ý thức xã hội tự sinh ra từ tư duy thuần túy rồi quyết định tồn tại xã hội",
        "Ý thức xã hội vĩnh viễn bất biến qua mọi thời đại kinh tế",
        "Tồn tại xã hội nào thì ý thức xã hội ấy; khi tồn tại xã hội (nhất là phương thức sản xuất) thay đổi thì sớm muộn ý thức xã hội cũng biến đổi theo",
        "Mọi tư tưởng tiến bộ đều nảy sinh hoàn toàn ngẫu nhiên không liên quan đến đời sống vật chất"
      ],
      answer: 2,
      explain: "Tồn tại xã hội quyết định nội dung, tính chất, đặc điểm và xu hướng biến đổi của ý thức xã hội; không thể giải thích lịch sử tư tưởng chỉ từ bản thân tư tưởng mà phải tìm nguồn gốc ở điều kiện sinh hoạt vật chất của xã hội."
    },
    {
      id: "TH3-216",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO2",
      question: "Vì sao ý thức xã hội thường có xu hướng lạc hậu hơn so với tồn tại xã hội?",
      options: [
        "Vì tồn tại xã hội biến đổi nhanh hơn khả năng phản ánh của ý thức; do sức mạnh của thói quen, truyền thống, tâm lý bảo thủ và vì các lực lượng lỗi thời cố giữ tư tưởng cũ để bảo vệ lợi ích của mình",
        "Vì con người không có khả năng nhận thức sự thay đổi của kinh tế",
        "Vì ý thức xã hội luôn tách rời hoàn toàn khỏi đời sống vật chất",
        "Vì pháp luật cấm mọi sự thay đổi về văn hóa và đạo đức"
      ],
      answer: 0,
      explain: "Có 3 nguyên nhân chính khiến YTXH thường lạc hậu hơn TTXH: (1) TTXH biến đổi nhanh, YTXH phản ánh không kịp; (2) sức ì của thói quen, tập quán, truyền thống lâu đời; (3) YTXH gắn với lợi ích của nhóm, giai cấp bảo thủ tìm cách duy trì tư tưởng cũ."
    },
    {
      id: "TH3-217",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO2",
      question: "Khi nào tư tưởng, lý luận khoa học có khả năng \"vượt trước\" tồn tại xã hội và đóng vai trò kim chỉ nam đúng đắn?",
      options: [
        "Khi đó là những ảo tưởng không tưởng bất chấp quy luật thực tế",
        "Khi tư tưởng khoa học phản ánh đúng các mối liên hệ logic, tất yếu, bản chất và xu hướng phát triển khách quan của tồn tại xã hội",
        "Khi được tuyên truyền lặp đi lặp lại trên báo chí dù sai thực tế",
        "Khi thoát ly hoàn toàn khỏi nhu cầu phát triển của sản xuất vật chất"
      ],
      answer: 1,
      explain: "Ý thức xã hội (đặc biệt là các tư tưởng khoa học, triết học tiến bộ) chỉ vượt trước tồn tại xã hội một cách khoa học khi nó phản ánh trúng bản chất, quy luật vận động khách quan của hiện thực, từ đó dự báo và dẫn đường cho thực tiễn."
    },
    {
      id: "TH3-218",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO2",
      question: "Tính kế thừa trong sự phát triển của ý thức xã hội giúp giải thích hiện tượng thực tế nào?",
      options: [
        "Vì sao hệ tư tưởng của giai cấp bị trị hoàn toàn giống hệ tư tưởng của giai cấp thống trị",
        "Vì sao văn hóa của một thời đại luôn xuất hiện từ con số không",
        "Vì sao kinh tế càng phát triển thì văn hóa dân tộc tự động biến mất",
        "Vì sao một nước có nền kinh tế phát triển chậm hơn vẫn có thể đạt trình độ rực rỡ ở một số lĩnh vực văn hóa, tư tưởng hoặc kế thừa học thuyết tiên tiến của nhân loại"
      ],
      answer: 3,
      explain: "Vì các thế hệ sau luôn kế thừa di sản tư tưởng, văn hóa của các thế hệ trước và giao lưu với bên ngoài nên trình độ phát triển của các hình thái YTXH không phải lúc nào cũng song hành cơ học với trình độ phát triển kinh tế."
    },
    {
      id: "TH3-219",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO2",
      question: "Vì sao không thể xem ý thức xã hội đơn thuần là tổng số các ý thức cá nhân cộng lại?",
      options: [
        "Vì ý thức cá nhân hoàn toàn tách rời cộng đồng và không chịu bất kỳ ảnh hưởng nào từ lịch sử",
        "Vì ý thức xã hội tồn tại như một thực thể tinh thần siêu tự nhiên ở bên ngoài đầu óc con người",
        "Vì mọi cá nhân trong cùng một cộng đồng đều có trình độ nhận thức và tình cảm hoàn toàn đồng nhất",
        "Vì ý thức xã hội khái quát cái chung của cộng đồng, lọc bỏ nét ngẫu nhiên cá biệt"
      ],
      answer: 3,
      explain: "Ý thức xã hội là kết quả khái quát hóa đời sống tinh thần chung của cộng đồng, phản ánh điều kiện sinh hoạt chung; nó thông qua ý thức cá nhân để biểu hiện nhưng không phải phép cộng cơ học các ý thức cá nhân."
    },
    {
      id: "TH3-220",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO2",
      question: "Điểm khác biệt căn bản về trình độ phản ánh giữa tâm lý xã hội và hệ tư tưởng là gì?",
      options: [
        "Tâm lý xã hội chỉ tồn tại ở giai cấp thống trị; hệ tư tưởng chỉ nảy sinh tự phát trong quần chúng lao động",
        "Tâm lý xã hội phản ánh trực tiếp, tự phát; hệ tư tưởng phản ánh gián tiếp, tự giác và hệ thống",
        "Tâm lý xã hội luôn phản ánh chân lý khoa học; hệ tư tưởng luôn là những quan niệm sai lầm và đầy ảo tưởng",
        "Tâm lý xã hội bất biến qua các thời kỳ lịch sử; hệ tư tưởng lại thay đổi hằng ngày theo biến động tự nhiên"
      ],
      answer: 1,
      explain: "Tâm lý xã hội hình thành trực tiếp, tự phát từ sinh hoạt hằng ngày nên còn nặng tính cảm tính, bề ngoài; hệ tư tưởng được các nhà tư tưởng khái quát một cách tự giác thành hệ thống quan điểm, học thuyết lý luận."
    },
    {
      id: "TH3-221",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO2",
      question: "Mối quan hệ tác động qua lại giữa tâm lý xã hội và hệ tư tưởng được biểu hiện như thế nào?",
      options: [
        "Tâm lý xã hội tạo điều kiện hoặc cản trở hệ tư tưởng, còn hệ tư tưởng định hướng tâm lý xã hội",
        "Hệ tư tưởng tự động sinh ra toàn bộ tâm lý xã hội mà không cần bất kỳ điều kiện thực tiễn nào",
        "Hai bộ phận này phát triển hoàn toàn biệt lập vì phục vụ hai tầng lớp xã hội đối lập nhau",
        "Khi hệ tư tưởng mới ra đời thì toàn bộ tâm lý xã hội truyền thống sẽ lập tức bị xóa bỏ hoàn toàn"
      ],
      answer: 0,
      explain: "Tâm lý xã hội là điều kiện thuận lợi (hoặc lực cản) cho sự thâm nhập của hệ tư tưởng vào quần chúng; ngược lại, hệ tư tưởng khoa học giúp gia tăng yếu tố trí tuệ, định hướng và nâng tầm tâm lý xã hội."
    },
    {
      id: "TH3-222",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO2",
      question: "Vì sao trong các yếu tố của tồn tại xã hội, sự biến đổi của phương thức sản xuất vật chất lại kéo theo sự biến đổi của ý thức xã hội?",
      options: [
        "Vì phương thức sản xuất vật chất do các nhà tư tưởng nghĩ ra trước rồi mới áp đặt vào giới tự nhiên",
        "Vì phương thức sản xuất vật chất quyết định trực tiếp khí hậu, địa hình và trữ lượng tài nguyên thiên nhiên",
        "Vì phương thức sản xuất quy định quan hệ sản xuất, lợi ích giai cấp và đời sống tinh thần",
        "Vì mọi thay đổi trong công cụ lao động đều lập tức xóa bỏ hoàn toàn ngôn ngữ và bản sắc văn hóa dân tộc"
      ],
      answer: 2,
      explain: "Phương thức sản xuất vật chất là cơ sở của toàn bộ đời sống xã hội; khi phương thức sản xuất thay đổi, quan hệ kinh tế và kết cấu giai cấp thay đổi, dẫn đến nội dung và tính chất của ý thức xã hội cũng biến đổi theo."
    },
    {
      id: "TH3-223",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO2",
      question: "Nguyên nhân nào từ phía bản thân cấu trúc tâm lý và truyền thống giải thích hiện tượng ý thức xã hội thường lạc hậu hơn tồn tại xã hội?",
      options: [
        "Do tồn tại xã hội luôn vận động chậm chạp hơn sự thay đổi nhanh chóng của các học thuyết triết học",
        "Do ý thức xã hội hoàn toàn độc lập, không chịu bất kỳ tác động nào từ điều kiện sinh hoạt vật chất",
        "Do con người bẩm sinh không có khả năng nhận thức được những biến đổi mới mẻ của đời sống xã hội",
        "Do ý thức phản ánh theo sau tồn tại xã hội và sức ỳ lớn của thói quen, tập quán"
      ],
      answer: 3,
      explain: "Theo giáo trình, một trong ba nguyên nhân khiến ý thức xã hội lạc hậu hơn tồn tại xã hội là vì ý thức phản ánh tồn tại xã hội nên thường biến đổi sau, cộng thêm sức ỳ rất lớn của thói quen, tập quán và truyền thống."
    },
    {
      id: "TH3-224",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO2",
      question: "Xét về nguyên nhân giai cấp, vì sao nhiều tư tưởng lạc hậu vẫn tồn tại dai dẳng ngay cả khi điều kiện kinh tế sinh ra chúng đã thay đổi?",
      options: [
        "Vì các lực lượng bảo thủ cố tình duy trì, truyền bá chúng để bảo vệ lợi ích riêng",
        "Vì giai cấp tiến bộ không có nhu cầu xây dựng hệ giá trị đạo đức và hệ thống pháp luật mới",
        "Vì các tư tưởng cũ luôn phản ánh chính xác quy luật phát triển của phương thức sản xuất mới",
        "Vì điều kiện tự nhiên và mật độ dân số không cho phép thay đổi thói quen sinh hoạt của cộng đồng"
      ],
      answer: 0,
      explain: "Ý thức xã hội luôn gắn với lợi ích của những tập đoàn, giai cấp nhất định; những lực lượng lỗi thời, phản tiến bộ thường ra sức giữ gìn, tuyên truyền tư tưởng cũ để bảo vệ địa vị và đặc quyền của mình."
    },
    {
      id: "TH3-225",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO2",
      question: "Tiêu chí nào giúp phân biệt tư tưởng \"vượt trước\" mang tính khoa học với những dự báo ảo tưởng, không tưởng?",
      options: [
        "Tư tưởng khoa học chỉ nói về quá khứ lịch sử, còn ảo tưởng luôn bàn về những viễn cảnh tương lai xa xôi",
        "Tư tưởng khoa học luôn được số đông chấp nhận ngay lập tức, còn ảo tưởng bị toàn xã hội phản đối",
        "Tư tưởng khoa học nắm bắt đúng quy luật khách quan, còn ảo tưởng thoát ly thực tế vật chất",
        "Tư tưởng khoa học không cần kiểm chứng thực tiễn, còn ảo tưởng hoàn toàn phụ thuộc vào thực nghiệm"
      ],
      answer: 2,
      explain: "Tư tưởng vượt trước chỉ có giá trị khoa học khi xuất phát từ sự phân tích sâu sắc tồn tại xã hội hiện thực và nắm bắt được quy luật vận động khách quan của nó; ngược lại, nếu suy diễn chủ quan thoát ly thực tại sẽ rơi vào không tưởng, ảo tưởng."
    },
    {
      id: "TH3-226",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO2",
      question: "Trong xã hội có giai cấp, tính kế thừa của ý thức xã hội chịu sự chi phối như thế nào bởi tính giai cấp?",
      options: [
        "Mọi giai cấp đối lập đều tiếp thu nguyên vẹn toàn bộ di sản tư tưởng của các thời đại lịch sử trước",
        "Các giai cấp chọn lọc kế thừa những yếu tố tư tưởng phù hợp với lợi ích và vị thế của mình",
        "Giai cấp mới luôn xóa bỏ triệt để mọi thành tựu triết học, khoa học và nghệ thuật của quá khứ",
        "Chỉ có tầng lớp thống trị mới có quyền kế thừa, còn quần chúng nhân dân không tham gia giữ gìn di sản"
      ],
      answer: 1,
      explain: "Tính kế thừa trong xã hội có giai cấp không diễn ra trung lập mà mang tính chọn lọc theo lập trường giai cấp: giai cấp tiến bộ kế thừa những giá trị nhân văn, khoa học; giai cấp bảo thủ thường khai thác yếu tố lỗi thời để phục vụ lợi ích hẹp hòi."
    },
    {
      id: "TH3-227",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO2",
      question: "Vì sao trong sự tác động qua lại giữa các hình thái ý thức xã hội, ở mỗi giai đoạn lịch sử lại có một hình thái nổi lên hàng đầu chi phối các hình thái khác?",
      options: [
        "Do đặc thù tồn tại xã hội và yêu cầu lịch sử của giai cấp thống trị ở từng thời đại",
        "Do các hình thái ý thức xã hội tự động thay phiên nhau giữ vai trò thống trị theo chu kỳ cố định",
        "Do một hình thái ý thức có thể tự phát triển mà không cần liên hệ với điều kiện kinh tế của thời đại",
        "Do sự sắp đặt chủ quan của các nhà sử học khi phân chia các thời kỳ văn minh nhân loại"
      ],
      answer: 0,
      explain: "Hình thái ý thức nào nổi lên chi phối (như triết học - nghệ thuật ở Hy Lạp cổ đại, tôn giáo ở Trung cổ Tây Âu, hay ý thức chính trị và khoa học trong thời đại hiện nay) đều bắt nguồn từ điều kiện tồn tại xã hội và nhiệm vụ lịch sử đặt ra trong thời kỳ đó."
    },
    {
      id: "TH3-228",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO2",
      question: "Theo quan điểm duy vật lịch sử, điều kiện tiên quyết để một tư tưởng tiến bộ tác động trở lại mạnh mẽ, thúc đẩy tồn tại xã hội phát triển là gì?",
      options: [
        "Chỉ cần được ban hành bằng mệnh lệnh hành chính mà không cần sự đồng thuận của xã hội",
        "Chỉ cần được viết thành tác phẩm hàn lâm và lưu giữ cẩn thận trong giới nghiên cứu tinh hoa",
        "Phải tuyệt đối tránh đụng chạm đến lợi ích kinh tế của bất kỳ nhóm xã hội nào đang tồn tại",
        "Phản ánh đúng quy luật khách quan, thâm nhập vào quần chúng biến thành lực lượng vật chất"
      ],
      answer: 3,
      explain: "Mức độ tác động trở lại của ý thức xã hội phụ thuộc vào tính khoa học, tiến bộ của tư tưởng, vai trò của lực lượng xã hội truyền bá và mức độ thâm nhập sâu rộng vào quần chúng nhân dân để chuyển hóa thành sức mạnh vật chất."
    },
    {
      id: "TH3-229",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO2",
      question: "So sánh sự khác biệt về cơ chế điều chỉnh hành vi giữa ý thức đạo đức và ý thức pháp quyền?",
      options: [
        "Ý thức đạo đức gắn với sức mạnh cưỡng chế của nhà nước; ý thức pháp quyền chỉ dựa vào thói quen cá nhân",
        "Đạo đức điều chỉnh bằng lương tâm, dư luận; pháp quyền bảo đảm bằng quyền lực nhà nước",
        "Ý thức đạo đức luôn thay đổi nhanh hơn pháp luật; ý thức pháp quyền không bao giờ chịu ảnh hưởng kinh tế",
        "Ý thức đạo đức chỉ áp dụng trong gia đình; ý thức pháp quyền chỉ điều chỉnh quan hệ thương mại quốc tế"
      ],
      answer: 1,
      explain: "Cả đạo đức và pháp quyền đều điều chỉnh hành vi xã hội, nhưng đạo đức dựa vào sự tự giác, lương tâm cá nhân và sức ép dư luận xã hội, còn pháp quyền được thể chế hóa thành luật và bảo đảm thực thi bằng quyền lực cưỡng chế của nhà nước."
    },
    {
      id: "TH3-230",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO2",
      question: "Theo triết học Mác - Lênin, nguồn gốc nhận thức và nguồn gốc xã hội dẫn đến sự ra đời của tôn giáo là gì?",
      options: [
        "Do con người sớm làm chủ hoàn toàn tự nhiên và xóa bỏ được mọi bất công giai cấp trong xã hội",
        "Do sự phát triển quá cao của khoa học thực nghiệm khiến con người hoài nghi thế giới vật chất",
        "Do nhận thức hạn chế, tuyệt đối hóa cái trừu tượng và bất lực trước áp bức xã hội",
        "Do nhu cầu giải trí thuần túy của con người trong khoảng thời gian nhàn rỗi sau lao động sản xuất"
      ],
      answer: 2,
      explain: "Khi tri thức còn hạn hẹp, con người tuyệt đối hóa những lực lượng tự nhiên hoặc khái niệm trừu tượng (nguồn gốc nhận thức), đồng thời bất lực trước sự bóc lột, áp bức giai cấp (nguồn gốc xã hội) nên gửi gắm hy vọng vào lực lượng siêu nhiên."
    },
    {
      id: "TH3-231",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO2",
      question: "Từ mối quan hệ biện chứng giữa tồn tại xã hội và ý thức xã hội, bài học phương pháp luận toàn diện nào được rút ra cho hoạt động cải tạo xã hội?",
      options: [
        "Chỉ cần cải biến tư tưởng bằng giáo dục đạo đức mà không cần thay đổi cơ sở kinh tế vật chất",
        "Chỉ cần tập trung phát triển công nghiệp, tự khắc mọi hủ tục lạc hậu sẽ biến mất ngay lập tức",
        "Phải kết hợp cải tạo điều kiện sinh hoạt vật chất với đấu tranh xây dựng đời sống tinh thần tiến bộ",
        "Phải tách rời cuộc đấu tranh tư tưởng văn hóa khỏi nhiệm vụ phát triển lực lượng sản xuất"
      ],
      answer: 2,
      explain: "Vì tồn tại xã hội quyết định ý thức xã hội nhưng ý thức xã hội có tính độc lập tương đối và tác động trở lại, nên cải tạo xã hội đòi hỏi phải đồng thời biến đổi tồn tại xã hội vật chất và tích cực cải tạo đời sống tinh thần, tránh duy ý chí hoặc thụ động kinh tế."
    },
    {
      id: "TH3-232",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO2",
      question: "Vì sao ý thức chính trị giữ vai trò định hướng nổi bật đối với nhiều hình thái ý thức xã hội khác trong xã hội có giai cấp?",
      options: [
        "Vì ý thức chính trị phản ánh trực tiếp lợi ích cơ bản của giai cấp và gắn liền với quyền lực nhà nước",
        "Vì ý thức chính trị là hình thái ý thức ra đời sớm nhất ngay từ thời kỳ công xã nguyên thủy",
        "Vì ý thức chính trị hoàn toàn không phụ thuộc vào cơ sở hạ tầng kinh tế của xã hội",
        "Vì ý thức chính trị thay thế hoàn toàn chức năng phản ánh cái đẹp của nghệ thuật và tri thức khoa học"
      ],
      answer: 0,
      explain: "Ý thức chính trị phản ánh trực tiếp nhất các quan hệ kinh tế và lợi ích căn bản của các giai cấp, gắn bó mật thiết với quyền lực nhà nước nên thường chi phối phương hướng phát triển của pháp quyền, đạo đức, nghệ thuật và triết học."
    },
    {
      id: "TH3-233",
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
      id: "TH3-234",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO3",
      question: "Chủ trương \"Xây dựng nền văn hóa Việt Nam tiên tiến, đậm đà bản sắc dân tộc\" trong thời kỳ hội nhập quốc tế là sự vận dụng trực tiếp nguyên lý nào của ý thức xã hội?",
      options: [
        "Đóng cửa văn hóa để giữ nguyên vẹn mọi tập quán cổ xưa",
        "Tuyệt đối hóa vai trò của tồn tại xã hội, coi văn hóa chỉ là sản phẩm phụ",
        "Sao chép toàn bộ lối sống ngoại lai thay cho bản sắc dân tộc",
        "Tính kế thừa biện chứng và vai trò động lực nội sinh của ý thức xã hội (văn hóa, đạo đức, khoa học) tác động tích cực trở lại tồn tại xã hội"
      ],
      answer: 3,
      explain: "Văn hóa là nền tảng tinh thần của xã hội, vừa là mục tiêu vừa là động lực phát triển. Giữ gìn bản sắc dân tộc gắn với tiếp thu tinh hoa văn hóa nhân loại là vận dụng sáng tạo tính kế thừa và sự tác động trở lại của ý thức xã hội."
    },
    {
      id: "TH3-235",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO3",
      question: "Khi doanh nghiệp đầu tư phần mềm quản trị hiện đại để thay thế sổ sách giấy tờ, nhiều nhân viên vẫn ngại sử dụng và duy trì thói quen làm việc cũ. Vận dụng hiểu biết về tính độc lập tương đối của ý thức xã hội, nhà quản trị nên xử lý thế nào?",
      options: [
        "Kết hợp đào tạo nhận thức, hướng dẫn thực hành và điều chỉnh cơ chế đãi ngộ phù hợp",
        "Ngừng ngay phần mềm mới để quay về phương thức quản lý sổ sách thủ công như trước đây",
        "Chỉ ban hành thông báo kỷ luật hành chính nghiêm khắc mà không cần giải thích hay hỗ trợ",
        "Chờ đợi nhân viên tự thay đổi thói quen trong nhiều năm rồi mới bắt đầu triển khai đào tạo"
      ],
      answer: 0,
      explain: "Thói quen lao động cũ mang tính lạc hậu của tâm lý xã hội; nhà quản trị cần nhận diện sức ỳ này để kết hợp thay đổi điều kiện, cơ chế lợi ích (tồn tại xã hội) với đào tạo, truyền thông thay đổi nhận thức."
    },
    {
      id: "TH3-236",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO3",
      question: "Trong lịch sử khoa học, nhiều giả thuyết tiên phong ra đời trước khi có thiết bị thực nghiệm hay công nghệ ứng dụng kiểm chứng đầy đủ. Từ tính vượt trước của ý thức xã hội, người làm nghiên cứu khoa học cần rút ra thái độ nào?",
      options: [
        "Phủ nhận mọi lý thuyết khoa học mới nếu tại thời điểm hiện tại chưa mang lại lợi nhuận ngay",
        "Khuyến khích dự báo dựa trên quy luật khách quan và kiên trì kiểm chứng qua thực tiễn",
        "Thoát ly hoàn toàn dữ liệu thực tiễn để suy diễn tự do mọi giả thuyết không cần căn cứ",
        "Chỉ lặp lại các kết quả đã được khẳng định từ quá khứ để bảo đảm an toàn tuyệt đối cho đề tài"
      ],
      answer: 1,
      explain: "Tư tưởng khoa học có thể vượt trước tồn tại xã hội khi phản ánh đúng quy luật khách quan; do đó, nhà khoa học cần trân trọng tư duy dự báo có cơ sở khoa học và gắn liền với kiểm chứng thực tiễn."
    },
    {
      id: "TH3-237",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO3",
      question: "Ở một địa phương miền núi, một số hộ dân khi ốm đau vẫn mời thầy cúng thay vì đến cơ sở y tế. Vận dụng quan điểm duy vật lịch sử về tồn tại xã hội và nguồn gốc tôn giáo, chính quyền cần giải pháp căn bản nào?",
      options: [
        "Áp dụng xử phạt hình sự thật nặng đối với mọi sinh hoạt tín ngưỡng truyền thống của người dân",
        "Cắt giảm ngân sách xây dựng trạm y tế để tập trung hoàn toàn vào việc phát tờ rơi tuyên truyền",
        "Công nhận cách chữa bệnh bằng cúng bái như một phương pháp y học chính thức của địa phương",
        "Phát triển kinh tế, hạ tầng y tế gắn với tuyên truyền khoa học kiên trì, phù hợp văn hóa"
      ],
      answer: 3,
      explain: "Để khắc phục nhận thức hạn chế và tập quán lạc hậu, cần tác động vào tồn tại xã hội (phát triển kinh tế, cải thiện dịch vụ y tế dễ tiếp cận) song song với giáo dục nâng cao dân trí một cách tôn trọng và kiên trì."
    },
    {
      id: "TH3-238",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO3",
      question: "Trong việc kế thừa các giá trị văn hóa truyền thống làng xã Việt Nam vào xây dựng cộng đồng dân cư hiện đại, cách tiếp cận nào thể hiện đúng nguyên tắc tính kế thừa biện chứng của ý thức xã hội?",
      options: [
        "Xóa bỏ toàn bộ lễ hội và tập quán truyền thống vì cho rằng chúng không phù hợp với công nghiệp hóa",
        "Khôi phục nguyên xi mọi hương ước phong kiến xưa để thay thế các quy định pháp luật hiện hành",
        "Phát huy tinh thần đoàn kết, tương thân tương ái nhưng kiên quyết khắc phục tâm lý cục bộ, gia trưởng",
        "Chỉ giữ lại hình thức lễ nghi bề ngoài mà bỏ qua việc xây dựng nếp sống văn minh đô thị"
      ],
      answer: 2,
      explain: "Tính kế thừa biện chứng đòi hỏi biết chọn lọc, giữ gìn và nâng cao các giá trị nhân văn tích cực (đoàn kết, nghĩa tình) đồng thời loại bỏ những mặt bảo thủ, cục bộ, bất bình đẳng của xã hội cũ."
    },
    {
      id: "TH3-239",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO3",
      question: "Trong công tác bảo vệ môi trường ở Việt Nam hiện nay, vì sao việc ban hành luật (ý thức pháp quyền) cần kết hợp chặt chẽ với giáo dục đạo đức sinh thái và truyền thông khoa học?",
      options: [
        "Vì pháp luật hoàn toàn không có hiệu lực đối với hành vi của doanh nghiệp và người dân",
        "Vì giáo dục đạo đức giúp triệt tiêu mọi nhu cầu sản xuất công nghiệp của xã hội hiện đại",
        "Vì ý thức đạo đức có thể thay thế hoàn toàn bộ máy thanh tra và chế tài xử phạt hành chính",
        "Vì các hình thái ý thức xã hội tác động qua lại nhau, tạo sự tự giác bên cạnh tính cưỡng chế"
      ],
      answer: 3,
      explain: "Nhờ sự tác động qua lại giữa các hình thái ý thức xã hội, sự phối hợp giữa chế tài pháp quyền với giáo dục đạo đức, thẩm mỹ và tri thức khoa học giúp chuyển hóa tuân thủ bắt buộc thành ý thức tự giác bền vững."
    },
    {
      id: "TH3-240",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO3",
      question: "Sinh viên đại học cần vận dụng nguyên lý về sự tác động trở lại của ý thức xã hội như thế nào để tri thức chuyên ngành và lý luận Mác - Lênin phát huy giá trị trong nghề nghiệp?",
      options: [
        "Chỉ học thuộc lòng giáo trình để đạt điểm thi cao rồi tách riêng lý thuyết khỏi công việc thực tế",
        "Chuyển hóa tri thức thành niềm tin, phương pháp tư duy và hành động giải quyết thực tiễn",
        "Chờ đến khi tốt nghiệp và giữ vị trí quản lý cao mới bắt đầu liên hệ lý thuyết với đời sống",
        "Tách rời kiến thức lý luận triết học khỏi mọi hoạt động nghiên cứu và thực hành chuyên môn"
      ],
      answer: 1,
      explain: "Ý thức xã hội tiến bộ chỉ phát huy sức mạnh thúc đẩy thực tiễn khi được chủ thể tiếp thu sâu sắc, chuyển hóa thành niềm tin, phương pháp luận và hành động tự giác trong học tập, lao động."
    },
    {
      id: "TH3-241",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO3",
      question: "Trước hiện tượng tin giả và tâm lý đám đông lan nhanh trên mạng xã hội, vận dụng mối quan hệ giữa tâm lý xã hội và hệ tư tưởng khoa học giúp định hướng giải pháp truyền thông nào hiệu quả nhất?",
      options: [
        "Cung cấp thông tin minh bạch, lập luận khoa học gắn với nắm bắt tâm lý công chúng",
        "Chỉ sử dụng các thuật ngữ triết học hàn lâm khó hiểu mà không cần quan tâm tâm lý người đọc",
        "Chạy theo thị hiếu giật gân của đám đông để tăng lượt tương tác trên mạng bằng mọi giá",
        "Ngắt kết nối hoàn toàn mạng Internet để ngăn chặn mọi tương tác thông tin của người dân"
      ],
      answer: 0,
      explain: "Hệ tư tưởng và thông tin khoa học muốn thâm nhập hiệu quả vào quần chúng phải thấu hiểu đặc điểm tâm lý xã hội, đáp ứng đúng mối quan tâm thực tế bằng hình thức truyền đạt thuyết phục, kịp thời."
    },
    {
      id: "TH3-242",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO3",
      question: "Việc Việt Nam xây dựng Chiến lược quốc gia về tăng trưởng xanh và cam kết đạt phát thải ròng bằng \"0\" (Net Zero) vào năm 2050 ngay khi đang trong quá trình công nghiệp hóa thể hiện sự vận dụng biểu hiện nào của ý thức xã hội?",
      options: [
        "Sự bảo thủ tuyệt đối khi duy trì nguyên trạng các ngành công nghiệp tiêu tốn năng lượng hóa thạch",
        "Tính lạc hậu tất yếu của tư duy quản lý trước tốc độ phát triển kinh tế thị trường",
        "Khả năng vượt trước của tư duy khoa học dựa trên nắm bắt xu thế khách quan của thời đại",
        "Sự phụ thuộc thụ động của ý thức xã hội vào biến đổi khí hậu tự nhiên mà không thể cải tạo"
      ],
      answer: 2,
      explain: "Đó là sự vận dụng khả năng vượt trước mang tính khoa học của ý thức xã hội: chủ động dự báo xu thế phát triển bền vững toàn cầu để định hướng chính sách, tái cấu trúc nền kinh tế từ sớm."
    },
    {
      id: "TH3-243",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO3",
      question: "Để chủ nghĩa Mác - Lênin và tư tưởng Hồ Chí Minh thực sự giữ vai trò chủ đạo trong đời sống tinh thần xã hội Việt Nam hiện nay, bài học thực tiễn nào phù hợp nhất với quan điểm duy vật lịch sử?",
      options: [
        "Gắn đổi mới giáo dục lý luận sinh động với việc nâng cao đời sống vật chất và dân chủ của nhân dân",
        "Giữ nguyên văn từng luận điểm lịch sử cụ thể thế kỷ XIX mà không cần tổng kết thực tiễn đổi mới",
        "Chỉ tuyên truyền lý luận trong các cơ quan nghiên cứu, tách rời sinh hoạt văn hóa đại chúng",
        "Tập trung phát triển kinh tế thuần túy và coi công tác tư tưởng là việc hoàn toàn thứ yếu"
      ],
      answer: 0,
      explain: "Ý thức lý luận chỉ trở thành sức mạnh vật chất khi bám sát thực tiễn tồn tại xã hội đang vận động (đời sống nhân dân) và không ngừng được phát triển, truyền bá sáng tạo, thuyết phục."
    },
    {
      id: "TH3-244",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO3",
      question: "Tại một cơ quan nhà nước, dù đã ban hành cơ chế đánh giá hiệu quả công việc mới nhưng một số cán bộ vẫn giữ tâm lý cào bằng, nể nang từ thời bao cấp. Lãnh đạo cơ quan nên vận dụng luận điểm nào để cải cách thành công?",
      options: [
        "Tin rằng chỉ cần thay đổi tên gọi quy chế mới là tâm lý cũ tự động biến mất sau một đêm",
        "Bãi bỏ quy chế đánh giá mới để tránh gây xáo trộn tâm lý quen thuộc trong tập thể",
        "Nhận diện sức ỳ của tâm lý xã hội cũ, thực thi công bằng cơ chế đãi ngộ gắn với xây dựng văn hóa công vụ",
        "Thay thế toàn bộ nhân sự bằng lao động thời vụ mà không cần xây dựng chuẩn mực đạo đức nghề nghiệp"
      ],
      answer: 2,
      explain: "Tâm lý xã hội cũ thường tồn tại dai dẳng sau khi cơ chế cũ đã đổi; lãnh đạo cần vừa bảo đảm cơ chế lợi ích vật chất minh bạch, công bằng (tồn tại xã hội) vừa kiên trì xây dựng văn hóa công vụ mới."
    },
    {
      id: "TH3-245",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO5",
      question: "Có quan điểm cho rằng: \"Việt Nam cần ưu tiên tuyệt đối tăng trưởng GDP bằng mọi giá, còn đạo đức kinh doanh, văn hóa xã hội và bảo vệ môi trường chỉ là vấn đề thứ yếu sẽ tự cải thiện sau khi giàu có\". Bạn phản biện như thế nào theo quan điểm triết học Mác - Lênin và đường lối của Đảng?",
      options: [
        "Khẳng định đạo đức kinh doanh không chịu ảnh hưởng của thể chế pháp luật",
        "Đồng tình, vì tồn tại xã hội quyết định ý thức xã hội nên không cần quan tâm đến văn hóa, đạo đức khi kinh tế đang phát triển",
        "Cho rằng văn hóa và đạo đức hoàn toàn quyết định tăng trưởng GDP nên không cần phát triển công nghiệp",
        "Phản bác: tuy tồn tại xã hội quyết định ý thức xã hội, nhưng ý thức xã hội (đạo đức, pháp quyền, văn hóa, khoa học) tác động trở lại rất mạnh mẽ tới sự phát triển kinh tế; phát triển kinh tế thị trường định hướng XHCN phải gắn tăng trưởng kinh tế với tiến bộ, công bằng xã hội, văn hóa và bảo vệ môi trường bền vững"
      ],
      answer: 3,
      explain: "Tăng trưởng kinh tế thiếu nền tảng văn hóa, đạo đức kinh doanh, pháp quyền và bảo vệ môi trường sẽ dẫn tới khủng hoảng xã hội và suy thoái bền vững. Định hướng XHCN ở Việt Nam kiên quyết không hy sinh tiến bộ, công bằng xã hội và môi trường để chạy theo tăng trưởng đơn thuần."
    },
    {
      id: "TH3-246",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO5",
      question: "Có ý kiến cho rằng: \"Chỉ cần tăng trưởng kinh tế thật nhanh thì đạo đức xã hội, ý thức pháp luật và đời sống văn hóa sẽ tự động hoàn thiện, không cần đầu tư cho giáo dục tư tưởng\". Quan điểm này mắc sai lầm gì?",
      options: [
        "Tuyệt đối hóa vai trò của ý thức xã hội, rơi vào chủ nghĩa duy tâm chủ quan về lịch sử",
        "Rơi vào duy vật tầm thường, bỏ qua tính độc lập tương đối của ý thức xã hội",
        "Đồng nhất ý thức chính trị với hình thái ý thức tôn giáo trong đời sống xã hội hiện đại",
        "Phủ nhận hoàn toàn vai trò của phương thức sản xuất vật chất đối với đời sống con người"
      ],
      answer: 1,
      explain: "Ý kiến trên mắc bệnh \"quyết định luận kinh tế\" (duy vật tầm thường/siêu hình), không thấy ý thức xã hội có thể lạc hậu hoặc tác động tiêu cực kìm hãm tăng trưởng nếu buông lỏng xây dựng văn hóa, đạo đức và pháp luật."
    },
    {
      id: "TH3-247",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO5",
      question: "Phản biện nào đúng đắn nhất đối với luận điểm: \"Sự phát triển của một quốc gia hoàn toàn do ý chí và khát vọng tinh thần của cá nhân kiệt xuất quyết định, bất chấp điều kiện kinh tế - vật chất\"?",
      options: [
        "Luận điểm này chỉ sai ở chỗ chưa đề cao vai trò của các nghi lễ tín ngưỡng dân gian",
        "Luận điểm này đúng vì chỉ cần có ý chí mạnh mẽ là có thể vượt qua mọi quy luật kinh tế khách quan",
        "Luận điểm này đúng vì ý thức cá nhân luôn đứng cao hơn toàn bộ phương thức sản xuất vật chất",
        "Luận điểm này duy tâm lịch sử vì phủ nhận vai trò quyết định của tồn tại xã hội đối với ý thức xã hội"
      ],
      answer: 3,
      explain: "Chủ nghĩa duy vật lịch sử khẳng định tồn tại xã hội quyết định ý thức xã hội; ý chí tinh thần dù quan trọng nhưng nếu thoát ly điều kiện kinh tế - vật chất và quy luật khách quan sẽ rơi vào chủ nghĩa duy tâm, duy ý chí."
    },
    {
      id: "TH3-248",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO5",
      question: "Trong bối cảnh hội nhập quốc tế, quan điểm cực đoan cho rằng \"muốn hiện đại hóa nhanh, Việt Nam phải từ bỏ toàn bộ truyền thống văn hóa dân tộc để tiếp thu nguyên vẹn hệ giá trị phương Tây\" là sai lầm vì sao?",
      options: [
        "Vì các quốc gia phương Tây không có bất kỳ thành tựu khoa học công nghệ nào đáng học hỏi",
        "Vì vi phạm tính kế thừa biện chứng và trái đường lối văn hóa đậm đà bản sắc dân tộc",
        "Vì mọi giá trị truyền thống của quá khứ đều tiến bộ hơn mọi thành tựu của thời đại ngày nay",
        "Vì sự giao lưu văn hóa giữa các quốc gia luôn làm suy yếu hoàn toàn lực lượng sản xuất"
      ],
      answer: 1,
      explain: "Quan điểm hư vô chủ nghĩa lịch sử này phủ nhận tính kế thừa tất yếu trong phát triển ý thức xã hội, làm đánh mất bản sắc văn hóa dân tộc; Đảng ta chủ trương tiếp thu tinh hoa nhân loại trên nền tảng giữ gìn và phát huy bản sắc dân tộc."
    },
    {
      id: "TH3-249",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO5",
      question: "Một số luận điệu sai trái cho rằng trong kinh tế thị trường và toàn cầu hóa, mọi hình thái ý thức xã hội đều \"trung lập, phi giai cấp\" nên việc giữ vững nền tảng tư tưởng Mác - Lênin là \"bảo thủ\". Bạn phản biện luận điệu này thế nào?",
      options: [
        "Khẳng định hệ tư tưởng luôn mang tính giai cấp; giữ vững nền tảng Mác - Lênin bảo đảm định hướng XHCN",
        "Cho rằng chỉ cần phát triển thương mại tự do thì mọi mâu thuẫn tư tưởng đều tự chấm dứt",
        "Thừa nhận ý thức chính trị và pháp quyền hoàn toàn trung lập, không liên quan chế độ xã hội",
        "Cho rằng kinh tế thị trường định hướng xã hội chủ nghĩa không cần bất kỳ hệ tư tưởng định hướng nào"
      ],
      answer: 0,
      explain: "Luận điệu \"phi tư tưởng hóa\" nhằm xóa nhòa bản chất giai cấp của ý thức chính trị, pháp quyền, triết học; giữ vững chủ nghĩa Mác - Lênin là bảo đảm định hướng xã hội chủ nghĩa, gắn tăng trưởng kinh tế với tiến bộ, công bằng xã hội ở Việt Nam."
    },
    {
      id: "TH3-250",
      chapter: 3,
      topic: "3.4. Ý thức xã hội",
      level: "CLO5",
      question: "Cách phê phán nào đúng đắn nhất đối với cả hai thái cực: coi chủ nghĩa Mác - Lênin đã \"lỗi thời\" và áp dụng giáo điều, máy móc từng câu chữ thế kỷ XIX vào kinh tế thị trường định hướng XHCN hiện nay?",
      options: [
        "Cả hai thái cực đều bảo vệ xuất sắc tính ổn định bất biến của lý luận kinh điển trước thực tiễn mới",
        "Chỉ cần sửa đổi toàn bộ thế giới quan duy vật biện chứng sang thuyết bất khả tri là đủ đổi mới",
        "Cả hai đều trái phép biện chứng; ý thức lý luận phải luôn phát triển từ thực tiễn mới",
        "Phải tách rời hoàn toàn lý luận Mác - Lênin khỏi thực tiễn xây dựng pháp luật và kinh tế Việt Nam"
      ],
      answer: 2,
      explain: "Theo nguyên lý tồn tại xã hội quyết định ý thức xã hội và bản chất sáng tạo của triết học Mác - Lênin, chủ nghĩa Mác - Lênin là kim chỉ nam hành động chứ không phải giáo điều cứng nhắc, đòi hỏi liên tục tổng kết thực tiễn để phát triển sáng tạo trong công cuộc Đổi mới."
    },
    {
      id: "TH3-251",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Theo triết học Mác - Lênin, con người là sự thống nhất biện chứng giữa hai phương diện nào?",
      options: [
        "Tư duy toán học và cảm xúc nghệ thuật",
        "Thể xác vật lý và linh hồn bất tử tách rời thế giới",
        "Thực thể tự nhiên (sinh học) và thực thể xã hội",
        "Bản năng sinh tồn thuần túy và định mệnh siêu nhiên"
      ],
      answer: 2,
      explain: "Con người là một thực thể sinh vật - xã hội: vừa là sản phẩm của giới tự nhiên mang các đặc điểm sinh học, vừa là thực thể xã hội hình thành và phát triển thông qua lao động, ngôn ngữ và các quan hệ xã hội."
    },
    {
      id: "TH3-252",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Trong \"Luận cương về Phoiơbắc\", C. Mác đã đưa ra luận đề nổi tiếng nào về bản chất con người?",
      options: [
        "Bản chất con người là cái trừu tượng cố hữu của từng cá nhân riêng biệt",
        "Bản chất con người vốn thiện hay ác hoàn toàn do bẩm sinh",
        "Bản chất con người hoàn toàn do cấu trúc gen di truyền quy định bất biến",
        "Trong tính hiện thực của nó, bản chất con người là tổng hòa những quan hệ xã hội"
      ],
      answer: 3,
      explain: "C. Mác viết: \"Bản chất con người không phải là một cái trừu tượng cố hữu của cá nhân riêng biệt. Trong tính hiện thực của nó, bản chất con người là tổng hòa những quan hệ xã hội\"."
    },
    {
      id: "TH3-253",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Theo C. Mác, nguyên nhân gốc rễ dẫn đến hiện tượng \"tha hóa con người\" (tiêu biểu là lao động bị tha hóa) trong xã hội tư bản là gì?",
      options: [
        "Chế độ tư hữu về tư liệu sản xuất",
        "Sự phát triển của chữ viết và sách báo",
        "Bản tính lười biếng tự nhiên của người lao động",
        "Sự gia tăng dân số ở các vùng nông thôn"
      ],
      answer: 0,
      explain: "Lao động bị tha hóa khi sản phẩm do người lao động tạo ra trở thành lực lượng xa lạ thống trị lại chính họ; nguyên nhân sâu xa của tình trạng này bắt nguồn từ chế độ tư hữu về tư liệu sản xuất."
    },
    {
      id: "TH3-254",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Theo quan điểm duy vật lịch sử, lực lượng nào giữ vai trò là chủ thể chân chính, quyết định sáng tạo ra lịch sử?",
      options: [
        "Các cá nhân vĩ nhân, lãnh tụ tách rời khỏi nhân dân",
        "Quần chúng nhân dân",
        "Các lực lượng siêu nhiên thần bí",
        "Một nhóm nhỏ quý tộc nắm giữ đặc quyền"
      ],
      answer: 1,
      explain: "Quần chúng nhân dân là chủ thể sáng tạo chân chính ra lịch sử, thể hiện ở ba phương diện: là lực lượng sản xuất cơ bản, là lực lượng trực tiếp quyết định mọi cuộc cách mạng xã hội và là người sáng tạo các giá trị văn hóa tinh thần."
    },
    {
      id: "TH3-255",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Trong triết học phương Đông cổ đại, trường phái Nho giáo nhìn nhận bản chất và đời sống con người chủ yếu dựa trên nền tảng nào?",
      options: [
        "Tồn tại sinh học thuần túy và bản năng sinh tồn trong tự nhiên",
        "Khát vọng chinh phục giới tự nhiên bằng kỹ thuật thực nghiệm",
        "Trạng thái vô ngã, vô thường và sự hợp thành của ngũ uẩn",
        "Sự chi phối của thiên mệnh cùng các chuẩn mực đạo đức xã hội"
      ],
      answer: 3,
      explain: "Theo Giáo trình Triết học Mác - Lênin (2021), Nho giáo xem bản chất con người gắn với thiên mệnh và đặc biệt đề cao các chuẩn mực đạo đức, lễ nghĩa (nhân, lễ, nghĩa, trí, tín) trong các quan hệ xã hội."
    },
    {
      id: "TH3-256",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Theo quan niệm của Đạo giáo trong triết học Trung Hoa cổ đại, con người cần ứng xử như thế nào để đạt tới đời sống lý tưởng?",
      options: [
        "Tích cực tham gia chính trị để cải tạo trật tự đẳng cấp xã hội",
        "Sống thuận theo tự nhiên, giữ tâm thái vô vi và hòa hợp với Đạo",
        "Thực hành khổ hạnh tuyệt đối nhằm tách rời linh hồn khỏi thể xác",
        "Phát triển tri thức khoa học nhằm làm chủ hoàn toàn giới tự nhiên"
      ],
      answer: 1,
      explain: "Đạo giáo (Lão Tử, Trang Tử) coi con người là một bộ phận của giới tự nhiên và chủ trương lối sống 'vô vi', không cưỡng cầu trái tự nhiên, hòa mình vào 'Đạo'."
    },
    {
      id: "TH3-257",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Theo học thuyết Phật giáo, con người được cấu thành từ sự kết hợp tạm thời của những yếu tố nào?",
      options: [
        "Danh và sắc (ngũ uẩn: sắc, thụ, tưởng, hành, thức) mang tính vô thường",
        "Linh hồn bất tử do Thượng đế ban tặng và thể xác vật chất hữu hạn",
        "Ý niệm tuyệt đối tự tha hóa thành hình hài cảm tính trong thế giới hiện thực",
        "Hai bản thể độc lập hoàn toàn là tư duy lý tính và cơ thể vật lý máy móc"
      ],
      answer: 0,
      explain: "Phật giáo quan niệm con người là sự kết hợp của danh và sắc (tức ngũ uẩn: sắc, thụ, tưởng, hành, thức), luôn biến đổi theo luật nhân duyên, vô thường và vô ngã."
    },
    {
      id: "TH3-258",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Trong triết học Hy Lạp cổ đại, nhà tư tưởng Aristotle đã đưa ra định nghĩa nổi tiếng nào nhằm phân biệt con người với các loài động vật khác?",
      options: [
        "Con người là một cỗ máy sinh học tinh vi vận hành theo quy luật cơ học",
        "Con người là thực thể cảm tính chỉ tồn tại qua tình yêu thương tôn giáo",
        "Con người là động vật chính trị, có lý tính và sống trong cộng đồng xã hội",
        "Con người là sinh vật yếu đuối luôn bị giam cầm bởi tội lỗi nguyên thủy"
      ],
      answer: 2,
      explain: "Aristotle định nghĩa con người là 'động vật chính trị' (Zoon politikon) – một thực thể có lý tính, ngôn ngữ và bản tính hướng tới đời sống cộng đồng thành bang."
    },
    {
      id: "TH3-259",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Nét đặc trưng chủ yếu trong quan niệm về con người của triết học Kitô giáo thời Trung cổ ở Tây Âu là gì?",
      options: [
        "Xem con người do Thượng đế sáng tạo, gồm thể xác và linh hồn bất tử",
        "Đề cao tuyệt đối quyền tự do cá nhân và giá trị nhân văn thế tục",
        "Khẳng định con người là chủ thể sáng tạo lịch sử thông qua lao động",
        "Giải thích bản chất con người hoàn toàn dựa trên cấu tạo sinh học"
      ],
      answer: 0,
      explain: "Triết học Trung cổ chịu sự thống trị của thần học Kitô giáo, coi con người do Thượng đế sáng tạo ra với hai phần: thể xác vật chất tạm bợ và linh hồn bất tử do Chúa ban tặng."
    },
    {
      id: "TH3-260",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Hạn chế phương pháp luận phổ biến trong quan niệm về con người của triết học thời kỳ Phục hưng và Cận đại Tây Âu (thế kỷ XV - XVIII) là gì?",
      options: [
        "Phủ nhận hoàn toàn vai trò của lý trí và khoa học thực nghiệm",
        "Đồng nhất bản chất con người với sự phát triển các quan hệ kinh tế",
        "Xem xét con người một cách siêu hình, trừu tượng hoặc máy móc",
        "Tuyệt đối hóa vai trò sáng tạo lịch sử của quần chúng lao động"
      ],
      answer: 2,
      explain: "Dù có công đề cao lý trí, nhân văn và giải phóng con người khỏi thần quyền Trung cổ, triết học Phục hưng - Cận đại vẫn tiếp cận con người theo phương pháp siêu hình, máy móc (như xem con người như cỗ máy)."
    },
    {
      id: "TH3-261",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Trong triết học cổ điển Đức, G.W.F. Hegel quan niệm bản chất đích thực của con người là gì?",
      options: [
        "Thực thể sinh học cảm tính tồn tại thuần túy trong giới tự nhiên",
        "Hiện thân của Ý niệm tuyệt đối, mang bản chất tinh thần và tự ý thức",
        "Tổng hòa các quan hệ sản xuất vật chất trong từng giai đoạn lịch sử",
        "Sản phẩm ngẫu nhiên của sự tiến hóa cơ học từ vật chất vô cơ"
      ],
      answer: 1,
      explain: "Với lập trường duy tâm khách quan, Hegel xem con người là một giai đoạn phát triển, là hiện thân của 'Ý niệm tuyệt đối', nên bản chất con người được quy về tinh thần và tự ý thức."
    },
    {
      id: "TH3-262",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Nhà triết học L. Feuerbach (Phoiơbắc) trong triết học cổ điển Đức đã mắc hạn chế căn bản nào khi lý giải về con người?",
      options: [
        "Quy mọi hoạt động sống của con người về sự vận động của Ý niệm tuyệt đối",
        "Chứng minh con người hoàn toàn là sản phẩm sáng tạo của thế lực siêu nhiên",
        "Phủ nhận yếu tố cơ thể sinh học và đời sống cảm tính của con người hiện thực",
        "Coi con người là thực thể tự nhiên trừu tượng, tách rời thực tiễn lịch sử"
      ],
      answer: 3,
      explain: "Feuerbach đứng trên lập trường duy vật nhân bản để phê phán duy tâm tôn giáo, nhưng ông chỉ nhìn thấy con người sinh học, cảm tính trừu tượng, tách rời hoạt động thực tiễn và các quan hệ lịch sử - xã hội."
    },
    {
      id: "TH3-263",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Trong tác phẩm \"Hệ tư tưởng Đức\", C. Mác và Ph. Ăngghen khẳng định con người bắt đầu phân biệt mình với loài vật ngay từ thời điểm nào?",
      options: [
        "Khi con người biết sử dụng lửa để sưởi ấm và tự vệ trước thú dữ",
        "Khi con người bắt đầu tự sản xuất ra những tư liệu sinh hoạt của mình",
        "Khi con người hình thành các tín ngưỡng tôn giáo sơ khai để giải thích tự nhiên",
        "Khi con người biết tổ chức các bộ lạc để săn bắt và hái lượm tập thể"
      ],
      answer: 1,
      explain: "Theo C. Mác và Ph. Ăngghen trong 'Hệ tư tưởng Đức', dấu mốc phân biệt căn bản giữa con người và súc vật bắt đầu từ khi con người tự sản xuất ra tư liệu sinh hoạt cho mình."
    },
    {
      id: "TH3-264",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Trong tác phẩm \"Tác dụng của lao động trong quá trình chuyển biến từ vượn thành người\", Ph. Ăngghen đã xác định yếu tố nào giữ vai trò quyết định sự hình thành con người?",
      options: [
        "Sự đột biến ngẫu nhiên của khí hậu và môi trường sinh thái cổ đại",
        "Sự phát triển tự phát của bản năng sinh tồn và cạnh tranh giữa các loài",
        "Nhu cầu giao tiếp tình cảm bẩm sinh giữa các cá thể trong bầy đàn",
        "Quá trình lao động sản xuất giúp hoàn thiện bàn tay, ngôn ngữ và bộ óc"
      ],
      answer: 3,
      explain: "Ph. Ăngghen khẳng định lao động là điều kiện cơ bản đầu tiên của toàn bộ đời sống loài người; chính lao động đã cải biến bàn tay, thúc đẩy ngôn ngữ, phát triển bộ óc và sáng tạo ra con người."
    },
    {
      id: "TH3-265",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Vấn đề \"lao động bị tha hóa\" của con người dưới chủ nghĩa tư bản được C. Mác phân tích sâu sắc và đặt nền móng lý luận trong tác phẩm nào?",
      options: [
        "Bản thảo kinh tế - triết học năm 1844",
        "Luận cương về Phoiơbắc xuất bản sau năm 1845",
        "Tác phẩm Chống Đuyrinh viết vào năm 1878",
        "Tác phẩm Biện chứng của tự nhiên năm 1883"
      ],
      answer: 0,
      explain: "Trong 'Bản thảo kinh tế - triết học năm 1844', C. Mác lần đầu tiên phân tích một cách hệ thống hiện tượng tha hóa con người với thực chất là lao động bị tha hóa trong xã hội tư bản."
    },
    {
      id: "TH3-266",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Trong \"Tuyên ngôn của Đảng Cộng sản\", C. Mác và Ph. Ăngghen xác định mục tiêu cao nhất của xã hội tương lai giải phóng con người là gì?",
      options: [
        "Xóa bỏ hoàn toàn mọi sự khác biệt về năng lực, sở thích và cá tính riêng của từng người",
        "Thiết lập chế độ bình quân tuyệt đối về thu nhập và tiêu dùng cho mọi thành viên xã hội",
        "Sự phát triển tự do của mỗi người là điều kiện cho sự phát triển tự do của tất cả mọi người",
        "Tập trung toàn bộ quyền lực vào một cá nhân kiệt xuất để điều hành đời sống cộng đồng"
      ],
      answer: 2,
      explain: "C. Mác và Ph. Ăngghen khẳng định trong 'Tuyên ngôn của Đảng Cộng sản': xã hội mới sẽ là một liên hiệp mà trong đó sự phát triển tự do của mỗi người là điều kiện cho sự phát triển tự do của tất cả mọi người."
    },
    {
      id: "TH3-267",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Theo quan điểm của chủ nghĩa duy vật lịch sử, lực lượng nòng cốt, cơ bản nhất trong ba bộ phận cấu thành khái niệm \"quần chúng nhân dân\" là ai?",
      options: [
        "Tầng lớp quý tộc, trí thức tinh hoa nắm giữ quyền lực chính trị nhà nước",
        "Đội ngũ binh sĩ chuyên nghiệp bảo vệ an ninh biên giới quốc gia",
        "Các nhà tư sản công nghiệp có năng lực quản lý tài chính và công nghệ",
        "Những người lao động trực tiếp sản xuất ra của cải vật chất và tinh thần"
      ],
      answer: 3,
      explain: "Quần chúng nhân dân gồm 3 bộ phận, trong đó lực lượng cơ bản, nòng cốt nhất là những người lao động sản xuất ra của cải vật chất và các giá trị tinh thần cho xã hội."
    },
    {
      id: "TH3-268",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Trong ba vai trò quyết định lịch sử của quần chúng nhân dân, vai trò nào giữ vị trí nền tảng cho sự tồn tại và phát triển của xã hội loài người?",
      options: [
        "Vai trò là lực lượng sản xuất cơ bản trực tiếp tạo ra của cải vật chất",
        "Vai trò ban hành hệ thống pháp luật và điều hành bộ máy nhà nước",
        "Vai trò khởi xướng các học thuyết triết học và các hệ thống tôn giáo",
        "Vai trò tổ chức các phong trào đấu tranh vũ trang lật đổ chế độ cũ"
      ],
      answer: 0,
      explain: "Quần chúng nhân dân có 3 vai trò quyết định lịch sử, trong đó việc là lực lượng sản xuất cơ bản tạo ra của cải vật chất là nền tảng cho mọi hoạt động và sự tồn tại của xã hội."
    },
    {
      id: "TH3-269",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Theo triết học Mác - Lênin, phẩm chất đặc thù nào giúp phân biệt \"lãnh tụ\" với những \"vĩ nhân\" nói chung trong lịch sử?",
      options: [
        "Có tài năng nghệ thuật xuất chúng nhưng tách biệt hoàn toàn với chính trị",
        "Sở hữu tài sản kếch xù và xuất thân từ dòng dõi quý tộc quyền thế lâu đời",
        "Gắn bó mật thiết với quần chúng, nắm bắt quy luật và có năng lực tổ chức phong trào",
        "Có khả năng tự ý sáng tạo ra các quy luật lịch sử mới bất chấp điều kiện thực tế"
      ],
      answer: 2,
      explain: "Vĩ nhân là cá nhân kiệt xuất trong một lĩnh vực; còn lãnh tụ là vĩ nhân có tri thức uyên bác, nhận thức đúng quy luật khách quan, gắn bó với nhân dân và biết tập hợp, tổ chức quần chúng hành động."
    },
    {
      id: "TH3-270",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO1",
      question: "Luận điểm nào của Chủ tịch Hồ Chí Minh thể hiện trực tiếp tầm quan trọng hàng đầu của việc bồi dưỡng nhân tố con người trong sự nghiệp cách mạng Việt Nam?",
      options: [
        "Vật chất quyết định ý thức nên chỉ cần phát triển kinh tế mà chưa cần đầu tư giáo dục",
        "Muốn xây dựng chủ nghĩa xã hội, trước hết cần phải có những con người xã hội chủ nghĩa",
        "Con người có bản tính bất biến nên cần giữ nguyên toàn bộ các tập quán cũ truyền thống",
        "Lịch sử dân tộc chỉ phụ thuộc vào tài năng riêng biệt của một số ít cán bộ lãnh đạo"
      ],
      answer: 1,
      explain: "Chủ tịch Hồ Chí Minh khẳng định con người vừa là mục tiêu vừa là động lực của cách mạng: 'Muốn xây dựng chủ nghĩa xã hội, trước hết cần phải có những con người xã hội chủ nghĩa'."
    },
    {
      id: "TH3-271",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO2",
      question: "Mệnh đề \"Con người vừa là sản phẩm của lịch sử, vừa là chủ thể của lịch sử\" hàm chứa ý nghĩa biện chứng nào?",
      options: [
        "Lịch sử tự vận động hoàn toàn không cần đến hoạt động của con người",
        "Con người hoàn toàn bị quy định thụ động bởi hoàn cảnh, không thể thay đổi lịch sử",
        "Mỗi cá nhân có thể tùy tiện sáng tạo ra lịch sử bất chấp quy luật khách quan",
        "Con người sinh ra trong những điều kiện lịch sử - xã hội có sẵn quy định sự hình thành của mình, đồng thời bằng hoạt động thực tiễn sáng tạo lại chính lịch sử và bản thân mình"
      ],
      answer: 3,
      explain: "Con người làm ra lịch sử của chính mình nhưng không phải làm theo ý muốn tùy tiện mà trên cơ sở những điều kiện lịch sử khách quan vốn có từ thế hệ trước để lại."
    },
    {
      id: "TH3-272",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO2",
      question: "Phân tích mối quan hệ biện chứng giữa quần chúng nhân dân và lãnh tụ (vĩ nhân) trong tiến trình lịch sử, nhận định nào đúng?",
      options: [
        "Quần chúng nhân dân đóng vai trò quyết định lịch sử, còn lãnh tụ xuất sắc có vai trò định hướng, tổ chức, tập hợp và thúc đẩy phong trào của quần chúng khi nắm bắt đúng quy luật khách quan",
        "Lãnh tụ quyết định hoàn toàn tiến trình lịch sử, quần chúng chỉ là đám đông thụ động",
        "Lãnh tụ không có vai trò gì đối với tốc độ phát triển của phong trào cách mạng",
        "Giữa quần chúng và lãnh tụ không có sự liên hệ hay tác động qua lại nào"
      ],
      answer: 0,
      explain: "Chủ nghĩa Mác - Lênin khẳng định vai trò quyết định của quần chúng nhân dân đồng thời đánh giá đúng vai trò to lớn của lãnh tụ trong việc nhận thức quy luật, đề ra đường lối và tổ chức hành động thống nhất, chống cả tệ sùng bái cá nhân lẫn coi nhẹ vai trò lãnh đạo."
    },
    {
      id: "TH3-273",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO2",
      question: "Vì sao triết học Mác - Lênin khẳng định bản chất con người không phải là bất biến mà mang tính lịch sử - cụ thể?",
      options: [
        "Vì con người hoàn toàn không có tính ổn định tâm sinh lý nào",
        "Vì các quan hệ xã hội mà con người tham gia luôn vận động, biến đổi theo từng giai đoạn lịch sử nên bản chất con người cũng biến đổi theo",
        "Vì mỗi người sinh ra đều hoàn toàn cô lập với gia đình và cộng đồng",
        "Vì bản chất con người chỉ tồn tại trong thời kỳ cổ đại"
      ],
      answer: 1,
      explain: "Vì bản chất con người là tổng hòa các quan hệ xã hội mà các quan hệ xã hội luôn biến đổi qua các hình thái KT-XH, nên khi cải tạo các quan hệ xã hội cũng là quá trình phát triển và hoàn thiện con người."
    },
    {
      id: "TH3-274",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO2",
      question: "Điểm khác biệt căn bản về phương pháp luận giữa quan niệm về con người của C. Mác so với L. Feuerbach là gì?",
      options: [
        "L. Feuerbach chú trọng đấu tranh giai cấp, còn C. Mác đề cao tình yêu thương",
        "C. Mác phủ nhận mặt sinh học của con người để chỉ thừa nhận đời sống tinh thần",
        "C. Mác xuất phát từ con người hiện thực gắn với thực tiễn và các quan hệ xã hội",
        "L. Feuerbach tiếp cận con người bằng phép biện chứng, còn C. Mác dùng máy móc"
      ],
      answer: 2,
      explain: "Feuerbach xem con người như thực thể sinh học trừu tượng, tách rời lịch sử. Ngược lại, C. Mác tiếp cận con người hiện thực thông qua thực tiễn lao động sản xuất và tổng hòa các quan hệ xã hội."
    },
    {
      id: "TH3-275",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO2",
      question: "Phân tích mối quan hệ biện chứng giữa phương diện sinh học và phương diện xã hội trong bản chất con người, nhận định nào là chuẩn xác?",
      options: [
        "Mặt sinh học là tiền đề tự nhiên, còn mặt xã hội giữ vai trò quyết định bản chất người",
        "Mặt sinh học quyết định toàn bộ đời sống tinh thần, còn mặt xã hội là vỏ bọc",
        "Hai phương diện tồn tại song song độc lập, không có sự tác động qua lại hay chuyển hóa nhau",
        "Khi xã hội càng văn minh thì mặt sinh học của con người sẽ dần tiêu biến"
      ],
      answer: 0,
      explain: "Con người là thể thống nhất giữa cái sinh học và cái xã hội: yếu tố sinh học là tiền đề vật chất tự nhiên, nhưng chính yếu tố xã hội (lao động, ngôn ngữ, giao tiếp) mới quy định bản chất thực sự của con người."
    },
    {
      id: "TH3-276",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO2",
      question: "Luận đề \"Bản chất con người là tổng hòa những quan hệ xã hội\" mang lại ý nghĩa phương pháp luận sâu sắc nào trong nhận thức và cải tạo con người?",
      options: [
        "Chỉ cần giáo dục đạo đức thuần túy bằng lời nói mà không cần cải biến hoàn cảnh sống xung quanh",
        "Phải tách rời cá nhân ra khỏi cộng đồng để tìm thấy bản ngã nguyên thủy bất biến bên trong họ",
        "Muốn hiểu và cải tạo con người phải xuất phát từ cải tạo các quan hệ xã hội hiện thực",
        "Mọi cá nhân trong cùng một giai cấp đều có nhân cách giống hệt nhau nên không cần phân biệt"
      ],
      answer: 2,
      explain: "Vì bản chất con người được quy định bởi tổng hòa các quan hệ xã hội nên muốn nhận thức đúng và giải phóng, phát triển con người thì phải cải tạo đồng bộ các quan hệ kinh tế, chính trị, văn hóa - xã hội."
    },
    {
      id: "TH3-277",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO2",
      question: "Trong phân tích của C. Mác về lao động bị tha hóa, biểu hiện \"con người bị tha hóa khỏi bản chất tộc loại\" có ý nghĩa bản chất là gì?",
      options: [
        "Người lao động đạt được năng suất cao hơn nhờ chuyên môn hóa dây chuyền công nghiệp",
        "Người lao động tự nguyện từ bỏ quyền sở hữu tài sản để hưởng thụ tự do tinh thần",
        "Khoa học kỹ thuật thay thế lao động trí óc khiến con người trở nên nhàn rỗi",
        "Hoạt động lao động sáng tạo biến thành hoạt động cưỡng bức chỉ để duy trì sự tồn tại sinh học"
      ],
      answer: 3,
      explain: "Đặc trưng tộc loại của loài người là hoạt động tự do, tự giác, sáng tạo. Khi bị tha hóa, lao động mất đi tính tự giác sáng tạo mà trở thành gánh nặng cưỡng bức chỉ nhằm kiếm sống duy trì thân xác."
    },
    {
      id: "TH3-278",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO2",
      question: "Theo triết học Mác - Lênin, điều kiện căn bản để khắc phục triệt để hiện tượng tha hóa con người trong tiến trình lịch sử là gì?",
      options: [
        "Khuyến khích giới chủ tư bản chia sẻ lợi nhuận thông qua hoạt động từ thiện",
        "Xóa bỏ chế độ tư hữu tư bản chủ nghĩa về tư liệu sản xuất gắn với phát triển sản xuất",
        "Loại bỏ máy móc công nghiệp hiện đại để quay về sản xuất thủ công tự cấp",
        "Kêu gọi người lao động rèn luyện tâm lý thích nghi với áp lực bóc lột của thị trường"
      ],
      answer: 1,
      explain: "Do nguồn gốc sâu xa của tha hóa bắt nguồn từ chế độ tư hữu về tư liệu sản xuất, nên giải pháp triệt để là xóa bỏ chế độ tư hữu tư bản chủ nghĩa trên cơ sở lực lượng sản xuất phát triển cao."
    },
    {
      id: "TH3-279",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO2",
      question: "Phân tích mối quan hệ giữa giải phóng giai cấp, giải phóng xã hội và giải phóng con người theo quan điểm Mác - Lênin, luận điểm nào đúng?",
      options: [
        "Giải phóng từng cá nhân riêng lẻ phải hoàn thành trước khi tiến hành cách mạng",
        "Giải phóng giai cấp vô sản là tiền đề giải phóng xã hội và giải phóng từng cá nhân",
        "Giải phóng con người đồng nhất với giải phóng quyền tự do kinh doanh của giới chủ",
        "Giải phóng xã hội và giải phóng cá nhân là hai quá trình đối lập, loại trừ hoàn toàn lẫn nhau"
      ],
      answer: 1,
      explain: "Triết học Mác - Lênin khẳng định giải phóng giai cấp vô sản đồng thời là giải phóng toàn xã hội khỏi áp bức bóc lột, từ đó xóa bỏ tha hóa và tạo điều kiện giải phóng toàn diện từng con người."
    },
    {
      id: "TH3-280",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO2",
      question: "Vì sao triết học Mác - Lênin khẳng định quần chúng nhân dân sáng tạo ra lịch sử nhưng không thể sáng tạo một cách tùy tiện theo ý muốn chủ quan?",
      options: [
        "Vì lịch sử nhân loại luôn vận hành theo kịch bản định sẵn của một lực lượng siêu nhiên tối cao",
        "Vì mọi chuyển biến lịch sử đều do các bậc anh hùng quyết định chứ không phụ thuộc vào nhân dân",
        "Vì nhận thức của quần chúng nhân dân luôn thấp kém hơn các quy luật tự nhiên thuần túy vốn có",
        "Vì sáng tạo của quần chúng luôn bị quy định bởi lực lượng sản xuất và điều kiện lịch sử kế thừa"
      ],
      answer: 3,
      explain: "Con người và quần chúng nhân dân tự làm ra lịch sử của mình nhưng trong những điều kiện khách quan nhất định (trình độ lực lượng sản xuất, quan hệ xã hội) do quá khứ để lại."
    },
    {
      id: "TH3-281",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO2",
      question: "Phân tích vai trò của vĩ nhân, lãnh tụ đối với tiến trình lịch sử, khẳng định nào sau đây phù hợp với chủ nghĩa duy vật lịch sử?",
      options: [
        "Lãnh tụ có thể thúc đẩy hoặc làm chậm lịch sử nhờ năng lực định hướng, tổ chức",
        "Lãnh tụ xuất hiện một cách ngẫu nhiên, hoàn toàn không liên quan đến nhu cầu phong trào quần chúng",
        "Lãnh tụ là người trực tiếp tạo ra toàn bộ của cải vật chất thay cho lực lượng lao động xã hội",
        "Lãnh tụ có thể thay đổi hoàn toàn xu thế tất yếu của thời đại bằng ý chí chủ quan cá nhân"
      ],
      answer: 0,
      explain: "Lãnh tụ không thể đảo ngược quy luật khách quan của lịch sử, nhưng bằng tầm nhìn, khả năng tập hợp và tổ chức quần chúng, lãnh tụ có thể thúc đẩy nhanh hoặc kìm hãm tiến trình lịch sử."
    },
    {
      id: "TH3-282",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO2",
      question: "Trong nhận thức và thực tiễn chính trị, vì sao cần kiên quyết đấu tranh chống cả tệ \"sùng bái cá nhân\" lẫn \"chủ nghĩa vô chính phủ\"?",
      options: [
        "Sùng bái cá nhân bảo vệ dân chủ quá mức, còn vô chính phủ tập trung quyền lực quá chặt",
        "Cả hai khuynh hướng đều quá đề cao vai trò của quy luật kinh tế khách quan trong xã hội",
        "Sùng bái cá nhân làm thui chột sáng tạo của quần chúng, vô chính phủ xóa bỏ vai trò định hướng",
        "Cả hai khuynh hướng đều chỉ tồn tại trong xã hội cộng sản nguyên thủy chưa có giai cấp"
      ],
      answer: 2,
      explain: "Tệ sùng bái cá nhân thần thánh hóa lãnh tụ, triệt tiêu sức sáng tạo của quần chúng và dễ dẫn đến độc đoán; ngược lại, chủ nghĩa vô chính phủ coi nhẹ tổ chức, lãnh đạo khiến phong trào tự phát, tan rã."
    },
    {
      id: "TH3-283",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO2",
      question: "Phân tích mối quan hệ biện chứng giữa cá nhân và xã hội theo triết học Mác - Lênin, nhận định nào là chính xác nhất?",
      options: [
        "Xã hội chỉ là phép cộng cơ học đơn giản của các cá nhân biệt lập không tính chỉnh thể",
        "Xã hội là môi trường hình thành cá nhân, cá nhân tích cực góp phần cải biến xã hội",
        "Sự phát triển của cá nhân càng cao thì mức độ phụ thuộc vào đời sống xã hội càng giảm",
        "Cá nhân luôn ở thế bị động hoàn toàn trước sự áp đặt của thiết chế xã hội hiện hữu"
      ],
      answer: 1,
      explain: "Cá nhân và xã hội thống nhất biện chứng: xã hội tạo điều kiện, tiền đề cho sự hình thành và phát triển nhân cách cá nhân; đồng thời thông qua thực tiễn, mỗi cá nhân tác động trở lại thúc đẩy xã hội phát triển."
    },
    {
      id: "TH3-284",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO2",
      question: "Khi so sánh quan niệm về con người của triết học phương Đông cổ đại và triết học phương Tây trước Mác, hạn chế chung nổi bật nhất của cả hai truyền thống là gì?",
      options: [
        "Đều phủ nhận giá trị đạo đức và đời sống tinh thần của con người trong cộng đồng",
        "Đều tuyệt đối hóa vai trò của đấu tranh giai cấp và sứ mệnh cách mạng vô sản",
        "Đều chưa thấy vai trò quyết định của thực tiễn sản xuất vật chất đối với bản chất người",
        "Đều coi con người hoàn toàn chỉ là một thực thể vật lý không có đời sống tâm lý phức tạp"
      ],
      answer: 2,
      explain: "Dù phương Đông thiên về đạo đức - tâm linh, hòa hợp tự nhiên còn phương Tây thiên về lý tính - cá nhân, cả hai truyền thống trước Mác đều chưa thấy vai trò quyết định của thực tiễn lao động sản xuất vật chất."
    },
    {
      id: "TH3-285",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO2",
      question: "Vì sao trong công cuộc đổi mới và phát triển kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam, Đảng ta xác định con người \"vừa là mục tiêu, vừa là động lực\"?",
      options: [
        "Vì tăng trưởng GDP là mục tiêu tối thượng duy nhất còn đời sống nhân dân sẽ được giải quyết sau cùng",
        "Vì nguồn lực tự nhiên và vốn đầu tư nước ngoài có thể thay thế hoàn toàn vai trò của nhân tố con người",
        "Vì kinh tế thị trường chỉ phục vụ một nhóm doanh nhân tiên phong đứng ra thay mặt toàn bộ cộng đồng",
        "Vì mọi thành quả đều nhằm phục vụ nhân dân và chỉ nhân dân mới tạo sức mạnh phát triển"
      ],
      answer: 3,
      explain: "Tính định hướng XHCN đòi hỏi tăng trưởng kinh tế phải gắn với tiến bộ, công bằng xã hội vì hạnh phúc con người (mục tiêu); đồng thời chỉ khi phát huy trí tuệ, quyền làm chủ và lợi ích chính đáng của người dân thì mới có động lực nội sinh vững chắc."
    },
    {
      id: "TH3-286",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO3",
      question: "Trong giải quyết mối quan hệ giữa lợi ích cá nhân và lợi ích xã hội (tập thể) hiện nay, cách ứng xử nào phù hợp với triết học Mác - Lênin?",
      options: [
        "Kết hợp hài hòa giữa lợi ích cá nhân chính đáng với lợi ích tập thể và xã hội, coi lợi ích cá nhân là động lực trực tiếp và lợi ích xã hội là bảo đảm bền vững",
        "Tách rời hoàn toàn cá nhân khỏi mọi trách nhiệm công dân",
        "Hy sinh hoàn toàn lợi ích chính đáng của cá nhân hoặc đặt lợi ích cá nhân lên trên lợi ích cộng đồng bằng mọi giá",
        "Cào bằng thu nhập bất kể mức độ cống hiến của từng cá nhân"
      ],
      answer: 0,
      explain: "Xã hội và cá nhân thống nhất biện chứng: tôn trọng và bảo vệ lợi ích chính đáng của cá nhân tạo động lực sáng tạo, đồng thời hài hòa với lợi ích chung để xã hội phát triển công bằng, bền vững."
    },
    {
      id: "TH3-287",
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
      id: "TH3-288",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO3",
      question: "Từ luận điểm \"bản chất con người là tổng hòa các quan hệ xã hội\", sinh viên cần rèn luyện bản thân theo định hướng nào để phát triển toàn diện?",
      options: [
        "Thu mình tách biệt khỏi gia đình, bạn bè và tập thể để tự phát triển",
        "Chủ động tham gia các môi trường học tập, nghiên cứu, lao động, hoạt động xã hội lành mạnh để bồi đắp tri thức, kỹ năng và nhân cách",
        "Chỉ chú trọng phát triển thể lực, bỏ qua tri thức và đạo đức nghề nghiệp",
        "Phó mặc sự trưởng thành của bản thân cho hoàn cảnh mà không tự rèn luyện"
      ],
      answer: 1,
      explain: "Môi trường và các quan hệ xã hội lành mạnh góp phần hình thành nhân cách con người; đồng thời với tư cách chủ thể, mỗi sinh viên cần tích cực học tập, lao động và cống hiến để hoàn thiện bản thân."
    },
    {
      id: "TH3-289",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO3",
      question: "Vận dụng quan điểm về sự thống nhất giữa mặt sinh học và mặt xã hội của con người, giải pháp nào là hợp lý nhất trong quản trị và giáo dục nhân lực?",
      options: [
        "Kết hợp chăm lo sức khỏe thể chất, môi trường làm việc với xây dựng văn hóa nghề nghiệp",
        "Chỉ tập trung nâng cao chế độ dinh dưỡng và nghỉ ngơi mà bỏ qua hoàn toàn đào tạo kỹ năng xã hội",
        "Xem nhẹ điều kiện sinh lý, ép buộc nhân viên làm việc quá sức để khẳng định ý chí tinh thần cá nhân",
        "Đánh đồng mọi sai phạm đạo đức nghề nghiệp là do di truyền sinh học bẩm sinh không thể giáo dục"
      ],
      answer: 0,
      explain: "Do con người thống nhất giữa mặt sinh học (tiền đề) và mặt xã hội (quyết định), quản trị nhân lực hiệu quả phải đồng thời bảo đảm sức khỏe, điều kiện sinh học và bồi dưỡng môi trường văn hóa, tri thức, đạo đức xã hội."
    },
    {
      id: "TH3-290",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO3",
      question: "Để hạn chế tình trạng nhân viên rơi vào trạng thái \"tha hóa lao động\", kiệt sức và mất kết nối trong doanh nghiệp công nghệ hiện đại, nhà quản trị nên ưu tiên biện pháp nào?",
      options: [
        "Gia tăng giám sát camera từng giây và chuẩn hóa thao tác thành quy trình cơ học",
        "Cắt giảm toàn bộ các hoạt động trao đổi nhóm để nhân viên tập trung tuyệt đối vào KPI cá nhân",
        "Trao quyền chủ động sáng tạo, minh bạch thù lao và gắn kết công việc với giá trị cá nhân",
        "Thay đổi liên tục quy trình làm việc hàng tuần mà không cần tham khảo ý kiến nhân viên"
      ],
      answer: 2,
      explain: "Vận dụng lý luận về tha hóa lao động cho thấy: khi người lao động được tham gia làm chủ quy trình, phát huy sáng tạo và thụ hưởng công bằng thành quả, lao động sẽ trở thành nhu cầu tự khẳng định bản thân."
    },
    {
      id: "TH3-291",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO3",
      question: "Khi tham gia một dự án nghiên cứu khoa học theo nhóm tại trường đại học, sinh viên cần vận dụng quan điểm biện chứng giữa cá nhân và xã hội như thế nào cho hiệu quả?",
      options: [
        "Chỉ giữ riêng ý tưởng hay cho bản thân nhằm khẳng định năng lực cá nhân vượt trội",
        "Thụ động làm theo mọi quyết định của trưởng nhóm mà không đóng góp chính kiến riêng",
        "Đề xuất chia tách nhóm thành nhiều đề tài độc lập ngay từ đầu để tránh xung đột lợi ích",
        "Phát huy năng lực sáng tạo cá nhân gắn với tôn trọng kỷ luật chung và chia sẻ trách nhiệm tập thể"
      ],
      answer: 3,
      explain: "Trong mối quan hệ cá nhân - tập thể, sự phát triển của mỗi thành viên là điều kiện cho sức mạnh tập thể và ngược lại; do đó cần kết hợp hài hòa giữa sáng tạo cá nhân với trách nhiệm, kỷ luật chung."
    },
    {
      id: "TH3-292",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO3",
      question: "Vận dụng quan điểm triết học Mác - Lênin về mối quan hệ giữa quần chúng nhân dân và lãnh tụ, người cán bộ quản lý ở cơ sở cần thực hiện phong cách lãnh đạo nào?",
      options: [
        "Sâu sát thực tiễn, lắng nghe sáng kiến của nhân dân và thực hiện tốt quy chế dân chủ cơ sở",
        "Buông lỏng quản lý hoàn toàn, để người dân tự giải quyết mọi vấn đề phát sinh mà không cần định hướng",
        "Chỉ tham khảo ý kiến của một vài cá nhân thân tín quen biết thay vì tiếp xúc rộng rãi với người dân",
        "Quyết đoán áp đặt mệnh lệnh hành chính từ trên xuống nhằm tiết kiệm tối đa thời gian hội họp kéo dài"
      ],
      answer: 0,
      explain: "Lãnh tụ và người quản lý chân chính phải gắn bó mật thiết với quần chúng nhân dân, phát huy trí tuệ và quyền làm chủ của nhân dân kết hợp với năng lực tổ chức, định hướng khoa học."
    },
    {
      id: "TH3-293",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO3",
      question: "Từ nguyên lý về vai trò của lao động và thực tiễn trong việc hình thành nhân cách con người, sinh viên đại học thời đại chuyển đổi số nên định hướng học tập ra sao?",
      options: [
        "Ngừng học các môn lý luận đại cương để sớm đi làm thuê kiếm thu nhập ngay từ đầu",
        "Chỉ tập trung học thuộc lòng giáo trình trên giảng đường để đạt điểm thi cao",
        "Gắn kết chặt chẽ việc học lý thuyết chuyên môn với thực tập nghề nghiệp và trải nghiệm thực tế",
        "Phó mặc hoàn toàn việc giải quyết bài tập và nghiên cứu cho các công cụ trí tuệ nhân tạo tự động"
      ],
      answer: 2,
      explain: "Thực tiễn và lao động sáng tạo là cơ sở hình thành năng lực và bản chất con người; do vậy sinh viên phải kết hợp học tập lý luận với thực hành nghề nghiệp, trải nghiệm thực tiễn xã hội."
    },
    {
      id: "TH3-294",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO3",
      question: "Vận dụng quan điểm \"phát huy nhân tố con người\" của Đảng Cộng sản Việt Nam vào chiến lược nâng cao năng lực cạnh tranh của một địa phương trong Cách mạng công nghiệp 4.0, giải pháp nào mang tính chiến lược nhất?",
      options: [
        "Tận dụng tối đa nguồn lao động phổ thông giá rẻ chưa qua đào tạo để thu hút các dự án gia công thô",
        "Đầu tư đồng bộ cho giáo dục kỹ năng số, y tế, văn hóa và cơ chế trọng dụng nhân tài",
        "Hạn chế ứng dụng công nghệ tự động hóa nhằm giữ nguyên cơ cấu việc làm thủ công truyền thống lâu đời",
        "Chỉ tập trung xây dựng các khu đô thị cao cấp mà không cần nâng cấp hệ thống trường đào tạo nghề"
      ],
      answer: 1,
      explain: "Phát huy nhân tố con người trong CNH-HĐH và CMCN 4.0 đòi hỏi nâng cao chất lượng nguồn nhân lực toàn diện về trí lực, thể lực, kỹ năng số và có chính sách đãi ngộ, trọng dụng nhân tài."
    },
    {
      id: "TH3-295",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO3",
      question: "Khi nghiên cứu tâm lý và hành vi tiêu dùng của thế hệ trẻ (Gen Z) trong bối cảnh kinh tế số, nhà nghiên cứu xã hội học cần vận dụng quan điểm nào về bản chất con người?",
      options: [
        "Áp dụng nguyên xi mô hình hành vi của thế hệ trước vì bản tính con người bất biến",
        "Chỉ đo lường các chỉ số sinh học di truyền mà bỏ qua tác động của không gian mạng xã hội",
        "Quy mọi xu hướng tiêu dùng mới của giới trẻ về sự suy thoái đạo đức cá nhân đơn thuần",
        "Đặt đối tượng nghiên cứu trong tổng thể các quan hệ kinh tế, văn hóa và công nghệ hiện thực"
      ],
      answer: 3,
      explain: "Bản chất con người mang tính lịch sử - cụ thể và là tổng hòa các quan hệ xã hội; do đó nghiên cứu hành vi thế hệ trẻ phải gắn với bối cảnh kinh tế số, công nghệ và quan hệ xã hội đương đại."
    },
    {
      id: "TH3-296",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO5",
      question: "Có ý kiến cho rằng: \"Phát triển kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam thực chất làm gia tăng tình trạng bóc lột và tha hóa con người, mâu thuẫn với mục tiêu giải phóng con người của triết học Mác - Lênin\". Luận điểm phản biện nào sau đây là chuẩn xác nhất?",
      options: [
        "Thừa nhận mọi cơ chế thị trường đều tất yếu hủy hoại con người nên phải quay lại cơ chế bao cấp hiện vật",
        "Phản bác: khác với chủ nghĩa tư bản lấy lợi nhuận tối đa làm mục tiêu tối thượng, kinh tế thị trường định hướng XHCN ở Việt Nam lấy con người làm trung tâm, thực hiện tiến bộ và công bằng xã hội ngay trong từng bước phát triển thông qua pháp luật lao động, phúc lợi xã hội, xóa đói giảm nghèo và phát huy quyền làm chủ của nhân dân",
        "Cho rằng vấn đề bảo vệ quyền lợi người lao động không liên quan đến chính sách của Nhà nước",
        "Khẳng định giải phóng con người chỉ là khẩu hiệu trừu tượng không gắn với phát triển kinh tế"
      ],
      answer: 1,
      explain: "Giải phóng con người đòi hỏi trước hết phải giải phóng sức sản xuất, xóa bỏ đói nghèo, lạc hậu và xây dựng xã hội công bằng, văn minh. Kinh tế thị trường định hướng XHCN kết hợp hiệu quả kinh tế với điều tiết phân phối, an sinh xã hội và bảo vệ quyền con người chính là con đường hiện thực hóa mục tiêu vì con người của chủ nghĩa Mác - Lênin."
    },
    {
      id: "TH3-297",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO5",
      question: "Trước quan điểm của thuyết \"Quyết định luận sinh học\" cho rằng hành vi tội phạm và sự bất bình đẳng giàu nghèo đều do gen di truyền quy định cố định, lập luận phản biện nào đúng với triết học Mác - Lênin?",
      options: [
        "Gen là tiền đề sinh học; nhân cách và hành vi do môi trường xã hội, giáo dục quyết định",
        "Yếu tố sinh học không có bất kỳ liên quan nào đến cơ thể hay hoạt động thần kinh của con người",
        "Mọi hành vi lệch chuẩn trong xã hội đều chỉ xuất phát từ sự tha hóa của Ý niệm tuyệt đối bên ngoài",
        "Chỉ cần cải tạo hệ gen bằng công nghệ sinh học là có thể xóa bỏ hoàn toàn mọi bất công trong xã hội"
      ],
      answer: 0,
      explain: "Thuyết quyết định luận sinh học phạm sai lầm siêu hình khi tuyệt đối hóa yếu tố di truyền. Triết học Mác - Lênin chứng minh mặt sinh học là tiền đề, còn các quan hệ xã hội và giáo dục giữ vai trò quyết định nhân cách."
    },
    {
      id: "TH3-298",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO5",
      question: "Có quan điểm duy tâm lịch sử cho rằng: \"Lịch sử nhân loại thực chất chỉ là tiểu sử của các bậc vĩ nhân, còn quần chúng nhân dân chỉ là đám đông thụ động\". Luận điểm phản biện nào sau đây là sắc bén nhất?",
      options: [
        "Các bậc vĩ nhân không có đóng góp gì đáng kể cho sự phát triển văn hóa hay chính trị",
        "Lịch sử loài người vận động ngẫu nhiên nên không chịu chi phối của cá nhân hay cộng đồng",
        "Vĩ nhân xuất hiện từ nhu cầu quần chúng; chính quần chúng là chủ thể quyết định lịch sử",
        "Quần chúng nhân dân chỉ có vai trò trong nông nghiệp, còn cải cách chính trị thuộc về giới quý tộc"
      ],
      answer: 2,
      explain: "Quan điểm duy tâm lịch sử đã đảo ngược vai trò chủ thể lịch sử. Thực tế lịch sử chứng minh quần chúng nhân dân là lực lượng sản xuất cơ bản, chủ thể sáng tạo lịch sử, đồng thời là mảnh đất sinh thành và hậu thuẫn cho vĩ nhân."
    },
    {
      id: "TH3-299",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO5",
      question: "Chủ nghĩa cá nhân cực đoan khẳng định: \"Tự do cá nhân là tuyệt đối, mọi sự định hướng lợi ích cộng đồng của Nhà nước đều là xâm phạm quyền con người\". Cách phản biện nào chuẩn xác theo triết học Mác - Lênin?",
      options: [
        "Không có tự do tách rời xã hội; tự do cá nhân gắn liền với trách nhiệm và công bằng chung",
        "Nhà nước có quyền kiểm soát mọi sinh hoạt riêng tư của công dân bất chấp các quy định pháp luật hiện hành",
        "Con người cần hy sinh toàn bộ nhu cầu cá nhân riêng tư vì lợi ích tập thể là giá trị duy nhất đúng đắn",
        "Quyền con người thực chất chỉ là sản phẩm tinh thần trừu tượng hoàn toàn không gắn với điều kiện kinh tế"
      ],
      answer: 0,
      explain: "Theo triết học Mác - Lênin, cá nhân và xã hội thống nhất biện chứng. Tự do tuyệt đối kiểu vô chính phủ phá vỡ trật tự cộng đồng sẽ làm mất chính điều kiện bảo vệ tự do của mỗi cá nhân."
    },
    {
      id: "TH3-300",
      chapter: 3,
      topic: "3.5. Triết học về con người",
      level: "CLO5",
      question: "Trước luận điệu xuyên tạc cho rằng \"Chủ trương phát triển kinh tế nhiều thành phần và khuyến khích làm giàu hợp pháp ở Việt Nam là sự từ bỏ mục tiêu giải phóng con người của chủ nghĩa Mác - Lênin\", luận điểm bảo vệ nào là đúng đắn nhất?",
      options: [
        "Việt Nam tạm gác mục tiêu công bằng xã hội để ưu tiên tích lũy tư bản tư nhân",
        "Làm giàu hợp pháp gắn với phát triển sản xuất và công bằng xã hội ngay trong từng bước đi",
        "Mục tiêu giải phóng con người chỉ đặt ra sau khi xóa bỏ mọi giao dịch thị trường trên thế giới",
        "Kinh tế nhiều thành phần là mô hình đặc thù của tư bản chủ nghĩa tách rời Nhà nước"
      ],
      answer: 1,
      explain: "Phát triển kinh tế nhiều thành phần định hướng XHCN ở Việt Nam nhằm giải phóng mạnh mẽ lực lượng sản xuất, nâng cao đời sống vật chất - tinh thần của nhân dân, gắn tăng trưởng kinh tế với an sinh, công bằng xã hội, hiện thực hóa mục tiêu vì con người."
    }
  ];

  global.TRIET_DATA = {
    CLOS: CLOS,
    CHAPTERS: CHAPTERS,
    EXAM_MATRIX: EXAM_MATRIX,
    QUESTIONS: QUESTIONS
  };
})(window);
