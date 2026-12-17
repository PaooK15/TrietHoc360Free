// Ngân hàng 60 câu hỏi ôn tập Triết học Mác - Lênin (bám sát Giáo trình NXB CTQG Sự thật, 2021 - Chương 1 & Chương 2)
(function (global) {
  "use strict";

  const CHAPTERS = [
    {
      id: 1,
      short: "Ch.1",
      title: "Chương 1",
      name: "Khái luận về triết học và triết học Mác - Lênin",
      topics: [
        "Khái lược về triết học",
        "Vấn đề cơ bản của triết học",
        "Biện chứng và siêu hình",
        "Sự ra đời và phát triển của triết học Mác - Lênin",
        "Đối tượng, chức năng và vai trò của triết học Mác - Lênin"
      ]
    },
    {
      id: 2,
      short: "Ch.2",
      title: "Chương 2",
      name: "Chủ nghĩa duy vật biện chứng",
      topics: [
        "Vật chất và phương thức tồn tại của vật chất",
        "Ý thức và mối quan hệ giữa vật chất và ý thức",
        "Phép biện chứng duy vật và hai nguyên lý cơ bản"
      ]
    }
  ];

  const EXAM_MATRIX = {
    total: 50,
    durationMinutes: 60,
    rows: [
      {
        chapter: 1,
        label: "Chương 1 · Khái luận về triết học và triết học Mác - Lênin",
        nb: 12,
        th: 12,
        vd: 6,
        total: 30
      },
      {
        chapter: 2,
        label: "Chương 2 · Chủ nghĩa duy vật biện chứng",
        nb: 8,
        th: 8,
        vd: 4,
        total: 20
      }
    ]
  };

  const QUESTIONS = [
    // ==================== CHƯƠNG 1 (35 câu: 14 NB, 14 TH, 7 VD) ====================
    // Topic 1: Khái lược về triết học (8 câu: 3 NB, 3 TH, 2 VD)
    {
      id: "TH1-001",
      chapter: 1,
      topic: "Khái lược về triết học",
      level: "Nhận biết",
      question: "Triết học ra đời ở cả phương Đông và phương Tây vào khoảng thời gian nào?",
      options: [
        "Từ thế kỷ VIII đến thế kỷ VI trước Công nguyên",
        "Từ thế kỷ XV đến thế kỷ XVI sau Công nguyên",
        "Từ thế kỷ I đến thế kỷ III sau Công nguyên",
        "Từ thế kỷ XII đến thế kỷ X trước Công nguyên"
      ],
      answer: 0,
      explain: "Theo giáo trình, triết học ra đời ở cả phương Đông và phương Tây gần như cùng một thời gian (khoảng từ thế kỷ VIII đến thế kỷ VI trước Công nguyên) tại các trung tâm văn minh lớn của nhân loại thời cổ đại."
    },
    {
      id: "TH1-002",
      chapter: 1,
      topic: "Khái lược về triết học",
      level: "Nhận biết",
      question: "Ở Hy Lạp cổ đại, thuật ngữ \"triết học\" (philosophia) có nghĩa gốc là gì?",
      options: [
        "Sự truy tìm bản chất của vũ trụ",
        "Chiêm ngưỡng để dẫn tới lẽ phải",
        "Yêu mến sự thông thái",
        "Khoa học về các hiện tượng tự nhiên"
      ],
      answer: 2,
      explain: "Ở phương Tây, thuật ngữ \"triết học\" bắt nguồn từ tiếng Hy Lạp cổ đại là philosophia, mang nghĩa gốc là \"yêu mến sự thông thái\"."
    },
    {
      id: "TH1-003",
      chapter: 1,
      topic: "Khái lược về triết học",
      level: "Nhận biết",
      question: "Theo quan niệm của người Ấn Độ cổ đại, thuật ngữ \"Dar'sana\" (triết học) mang hàm ý nào sau đây?",
      options: [
        "Yêu mến sự thông thái và tranh biện",
        "Chiêm ngưỡng, tri thức dựa trên lý trí dẫn dắt con người đến với lẽ phải",
        "Nghệ thuật tổ chức đời sống nhà nước",
        "Hệ thống các câu chuyện thần thoại giải thích tự nhiên"
      ],
      answer: 1,
      explain: "Ở Ấn Độ cổ đại, thuật ngữ Dar'sana (triết học) có nghĩa gốc là chiêm ngưỡng, hàm ý là tri thức dựa trên lý trí, là con đường suy ngẫm để dẫn dắt con người đến với lẽ phải."
    },
    {
      id: "TH1-004",
      chapter: 1,
      topic: "Khái lược về triết học",
      level: "Thông hiểu",
      question: "Về nguồn gốc nhận thức, triết học chỉ xuất hiện khi tư duy con người đạt đến trình độ nào?",
      options: [
        "Chỉ biết ghi nhận các cảm giác rời rạc, riêng lẻ hằng ngày",
        "Xây dựng được các truyền thuyết và tín ngưỡng tô tem giáo",
        "Phát triển tư duy trừu tượng và năng lực khái quát để rút ra cái chung",
        "Tách biệt hoàn toàn các khoa học chuyên ngành ra khỏi tư duy lý luận"
      ],
      answer: 2,
      explain: "Nguồn gốc nhận thức của triết học gắn với sự hình thành và phát triển của tư duy trừu tượng, năng lực khái quát giúp rút ra cái chung từ muôn vàn sự kiện, hiện tượng riêng lẻ, thay thế tư duy huyền thoại và tôn giáo nguyên thủy."
    },
    {
      id: "TH1-005",
      chapter: 1,
      topic: "Khái lược về triết học",
      level: "Thông hiểu",
      question: "Điều kiện xã hội trực tiếp dẫn đến sự ra đời của triết học trong lịch sử là gì?",
      options: [
        "Xã hội cộng sản nguyên thủy còn sơ khai, chưa có phân công lao động",
        "Nền sản xuất có phân công lao động, xuất hiện giai cấp, nhà nước và tầng lớp trí thức",
        "Cuộc cách mạng công nghiệp phát triển mạnh ở Tây Âu",
        "Sự thống nhất hoàn toàn giữa lao động chân tay và lao động trí óc"
      ],
      answer: 1,
      explain: "Triết học ra đời khi chế độ cộng sản nguyên thủy tan rã, chế độ chiếm hữu nô lệ hình thành, xã hội có phân công lao động, xuất hiện giai cấp, nhà nước và lao động trí óc tách khỏi lao động chân tay, tạo nên tầng lớp trí thức."
    },
    {
      id: "TH1-006",
      chapter: 1,
      topic: "Khái lược về triết học",
      level: "Thông hiểu",
      question: "Trong thời kỳ Trung cổ ở Tây Âu, đối tượng và vị trí của triết học có đặc điểm gì?",
      options: [
        "Bao trùm toàn bộ tri thức nhân loại dưới tên gọi nền triết học tự nhiên",
        "Trở thành công cụ nghiên cứu độc lập các quy luật kinh tế thị trường",
        "Trở thành \"nữ tì của thần học\" (triết học kinh viện)",
        "Đoạn tuyệt hoàn toàn với tôn giáo để xây dựng khoa học thực nghiệm"
      ],
      answer: 2,
      explain: "Trong thời trung cổ ở Tây Âu, quyền lực giáo hội chi phối đời sống tinh thần nên triết học mất tính độc lập và trở thành \"nữ tì của thần học\" (triết học kinh viện)."
    },
    {
      id: "TH1-007",
      chapter: 1,
      topic: "Khái lược về triết học",
      level: "Vận dụng",
      question: "Vì sao nói triết học là \"hạt nhân lý luận của thế giới quan\"?",
      options: [
        "Vì triết học thay thế hoàn toàn mọi tình cảm, niềm tin và kinh nghiệm sống của con người",
        "Vì chỉ những nhà triết học chuyên nghiệp mới có thế giới quan",
        "Vì triết học là thành phần cốt lõi, ảnh hưởng và quy định các thế giới quan khác",
        "Vì triết học chỉ nghiên cứu các vấn đề tôn giáo và tín ngưỡng"
      ],
      answer: 2,
      explain: "Triết học là hạt nhân lý luận của thế giới quan vì bản thân triết học chính là thế giới quan; đồng thời trong các thế giới quan khác (kinh nghiệm, tôn giáo...), triết học giữ vai trò cốt lõi, ảnh hưởng và chi phối, quy định tính chất của chúng."
    },
    {
      id: "TH1-008",
      chapter: 1,
      topic: "Khái lược về triết học",
      level: "Vận dụng",
      question: "Khi các khoa học chuyên ngành phát triển mạnh từ thế kỷ XV - XVIII, sự ra đời của triết học Mác đã giải quyết tham vọng \"triết học là khoa học của các khoa học\" như thế nào?",
      options: [
        "Tiếp tục giữ triết học làm bộ môn bao trùm, giải quyết thay mọi khoa học cụ thể",
        "Xóa bỏ hoàn toàn triết học, thay thế bằng vật lý học và toán học",
        "Đoạn tuyệt quan niệm cũ, xác định triết học nghiên cứu quy luật chung nhất của tự nhiên, xã hội và tư duy",
        "Thu hẹp triết học thành việc bình giải các học thuyết cổ đại"
      ],
      answer: 2,
      explain: "Triết học Hegel là học thuyết cuối cùng mang tham vọng \"khoa học của các khoa học\". Triết học Mác đoạn tuyệt triệt để với tham vọng đó, xác định đối tượng là mối quan hệ vật chất - ý thức và những quy luật vận động, phát triển chung nhất của tự nhiên, xã hội và tư duy."
    },

    // Topic 2: Vấn đề cơ bản của triết học (8 câu: 3 NB, 3 TH, 2 VD)
    {
      id: "TH1-009",
      chapter: 1,
      topic: "Vấn đề cơ bản của triết học",
      level: "Nhận biết",
      question: "Theo Ph. Ăngghen, vấn đề cơ bản lớn của mọi triết học, đặc biệt là của triết học hiện đại, là gì?",
      options: [
        "Vấn đề nguồn gốc của nhà nước và pháp quyền",
        "Vấn đề quan hệ giữa tư duy với tồn tại",
        "Vấn đề cấu tạo vật chất của vũ trụ",
        "Vấn đề phương pháp giáo dục con người"
      ],
      answer: 1,
      explain: "Ph. Ăngghen viết: \"Vấn đề cơ bản lớn của mọi triết học, đặc biệt là của triết học hiện đại, là vấn đề quan hệ giữa tư duy với tồn tại\" (tức giữa ý thức với vật chất)."
    },
    {
      id: "TH1-010",
      chapter: 1,
      topic: "Vấn đề cơ bản của triết học",
      level: "Nhận biết",
      question: "Mặt thứ nhất của vấn đề cơ bản của triết học giải quyết câu hỏi nào?",
      options: [
        "Con người có khả năng nhận thức được thế giới hay không?",
        "Giữa ý thức và vật chất thì cái nào có trước, cái nào có sau, cái nào quyết định cái nào?",
        "Thế giới tồn tại ở trạng thái đứng im hay vận động?",
        "Xã hội loài người phát triển qua bao nhiêu hình thái?"
      ],
      answer: 1,
      explain: "Vấn đề cơ bản của triết học có hai mặt: mặt thứ nhất trả lời câu hỏi giữa ý thức và vật chất cái nào có trước, có sau và quyết định cái nào; mặt thứ hai trả lời câu hỏi con người có khả năng nhận thức được thế giới hay không."
    },
    {
      id: "TH1-011",
      chapter: 1,
      topic: "Vấn đề cơ bản của triết học",
      level: "Nhận biết",
      question: "Ba hình thức cơ bản của chủ nghĩa duy vật trong lịch sử theo thứ tự phát triển là gì?",
      options: [
        "Duy vật siêu hình, duy vật chất phác, duy vật biện chứng",
        "Duy vật chất phác, duy vật siêu hình, duy vật biện chứng",
        "Duy vật tự phát, duy vật kinh viện, duy vật thực nghiệm",
        "Duy vật chủ quan, duy vật khách quan, duy vật biện chứng"
      ],
      answer: 1,
      explain: "Chủ nghĩa duy vật phát triển qua ba hình thức cơ bản: chủ nghĩa duy vật chất phác (thời cổ đại), chủ nghĩa duy vật siêu hình (thế kỷ XV - XVIII) và chủ nghĩa duy vật biện chứng (từ những năm 40 của thế kỷ XIX)."
    },
    {
      id: "TH1-012",
      chapter: 1,
      topic: "Vấn đề cơ bản của triết học",
      level: "Thông hiểu",
      question: "Điểm khác biệt căn bản giữa chủ nghĩa duy tâm chủ quan và chủ nghĩa duy tâm khách quan là gì?",
      options: [
        "Một bên thừa nhận vật chất có trước, bên kia thừa nhận ý thức có trước",
        "Một bên coi ý thức con người có trước, bên kia coi tinh thần khách quan độc lập với con người có trước",
        "Một bên thừa nhận thế giới khả tri, bên kia phủ nhận khả năng nhận thức",
        "Một bên là nhất nguyên luận, bên kia là nhị nguyên luận"
      ],
      answer: 1,
      explain: "Cả hai phái đều cho rằng tinh thần có trước vật chất, nhưng chủ nghĩa duy tâm chủ quan thừa nhận tính thứ nhất của ý thức con người, còn chủ nghĩa duy tâm khách quan thừa nhận tính thứ nhất của tinh thần khách quan (ý niệm, tinh thần tuyệt đối...)."
    },
    {
      id: "TH1-013",
      chapter: 1,
      topic: "Vấn đề cơ bản của triết học",
      level: "Thông hiểu",
      question: "Quan điểm của triết gia Descartes khi giải thích thế giới bằng cả hai bản nguyên vật chất và tinh thần thuộc trường phái nào?",
      options: [
        "Nhất nguyên luận duy vật",
        "Nhất nguyên luận duy tâm",
        "Nhị nguyên luận",
        "Thuyết bất khả tri"
      ],
      answer: 2,
      explain: "Nhị nguyên luận giải thích thế giới bằng cả hai bản nguyên vật chất và tinh thần (điển hình là Descartes), khác với nhất nguyên luận chỉ thừa nhận một trong hai thực thể làm bản nguyên."
    },
    {
      id: "TH1-014",
      chapter: 1,
      topic: "Vấn đề cơ bản của triết học",
      level: "Thông hiểu",
      question: "Việc giải quyết mặt thứ hai trong vấn đề cơ bản của triết học là căn cứ để phân chia các học thuyết thành những khuynh hướng nào?",
      options: [
        "Chủ nghĩa duy vật và chủ nghĩa duy tâm",
        "Phương pháp biện chứng và phương pháp siêu hình",
        "Thuyết khả tri (có thể biết) và thuyết bất khả tri (không thể biết)",
        "Nhất nguyên luận và đa nguyên luận"
      ],
      answer: 2,
      explain: "Mặt thứ hai hỏi con người có khả năng nhận thức được thế giới hay không. Căn cứ vào cách trả lời mặt này, triết học phân chia thành thuyết khả tri (khẳng định nhận thức được bản chất sự vật) và thuyết bất khả tri (đại biểu như Hume, Kant)."
    },
    {
      id: "TH1-015",
      chapter: 1,
      topic: "Vấn đề cơ bản của triết học",
      level: "Vận dụng",
      question: "Nhận định \"Mọi sự vật xung quanh chỉ là phức hợp các cảm giác của chính tôi; ngoài cảm giác của tôi không có thực tại nào khác\" thể hiện lập trường triết học nào?",
      options: [
        "Chủ nghĩa duy vật chất phác",
        "Chủ nghĩa duy tâm chủ quan",
        "Chủ nghĩa duy tâm khách quan",
        "Chủ nghĩa duy vật siêu hình"
      ],
      answer: 1,
      explain: "Khi quy sự tồn tại của sự vật vào cảm giác, ý thức cá nhân con người và coi đó là cái có trước, quyết định, quan điểm này thuộc chủ nghĩa duy tâm chủ quan."
    },
    {
      id: "TH1-016",
      chapter: 1,
      topic: "Vấn đề cơ bản của triết học",
      level: "Vận dụng",
      question: "Một học thuyết cho rằng tồn tại một \"Ý niệm tuyệt đối\" có trước cả tự nhiên và con người, rồi tự tha hóa thành giới tự nhiên. Học thuyết này thuộc khuynh hướng nào?",
      options: [
        "Chủ nghĩa duy tâm khách quan",
        "Chủ nghĩa duy tâm chủ quan",
        "Chủ nghĩa duy vật biện chứng",
        "Nhị nguyên luận"
      ],
      answer: 0,
      explain: "\"Ý niệm tuyệt đối\" là một thực thể tinh thần khách quan tồn tại độc lập với ý thức cá nhân con người và quyết định thế giới vật chất — đây là đặc trưng điển hình của chủ nghĩa duy tâm khách quan."
    },

    // Topic 3: Biện chứng và siêu hình (5 câu: 2 NB, 2 TH, 1 VD)
    {
      id: "TH1-017",
      chapter: 1,
      topic: "Biện chứng và siêu hình",
      level: "Nhận biết",
      question: "Theo giáo trình, phương pháp siêu hình nhận thức đối tượng trong trạng thái nào?",
      options: [
        "Trong các mối liên hệ phổ biến và luôn vận động biến đổi",
        "Ở trạng thái cô lập, tĩnh tại, nguyên nhân biến đổi nằm ở bên ngoài",
        "Ở trạng thái đấu tranh giữa các mặt đối lập nội tại",
        "Trong sự chuyển hóa qua lại giữa lượng và chất"
      ],
      answer: 1,
      explain: "Phương pháp siêu hình nhận thức đối tượng ở trạng thái cô lập, tĩnh tại; chỉ thừa nhận sự biến đổi về số lượng, bề ngoài và cho rằng nguyên nhân biến đổi nằm ở bên ngoài đối tượng."
    },
    {
      id: "TH1-018",
      chapter: 1,
      topic: "Biện chứng và siêu hình",
      level: "Nhận biết",
      question: "Lịch sử phép biện chứng đã trải qua ba hình thức cơ bản nào?",
      options: [
        "Phép biện chứng tự phát, phép biện chứng duy tâm, phép biện chứng duy vật",
        "Phép biện chứng cổ đại, phép biện chứng kinh viện, phép biện chứng siêu hình",
        "Phép biện chứng chất phác, phép biện chứng máy móc, phép biện chứng thực nghiệm",
        "Phép biện chứng chủ quan, phép biện chứng nhị nguyên, phép biện chứng duy vật"
      ],
      answer: 0,
      explain: "Ba hình thức của phép biện chứng trong lịch sử gồm: phép biện chứng tự phát (thời cổ đại), phép biện chứng duy tâm (đỉnh cao ở triết học cổ điển Đức: Kant, Hegel) và phép biện chứng duy vật (do C. Mác, Ph. Ăngghen xây dựng, V.I. Lênin phát triển)."
    },
    {
      id: "TH1-019",
      chapter: 1,
      topic: "Biện chứng và siêu hình",
      level: "Thông hiểu",
      question: "Theo phương pháp biện chứng, nguồn gốc chủ yếu của mọi sự vận động và phát triển là gì?",
      options: [
        "Một cú hích từ lực lượng siêu nhiên bên ngoài sự vật",
        "Sự cộng gộp cơ học về mặt số lượng của các bộ phận",
        "Sự đấu tranh giữa các mặt đối lập nội tại bên trong sự vật",
        "Sự bảo toàn nguyên trạng các yếu tố vốn có"
      ],
      answer: 2,
      explain: "Khác với phương pháp siêu hình tìm nguyên nhân biến đổi ở bên ngoài, phương pháp biện chứng khẳng định nguồn gốc của vận động là sự đấu tranh giữa các mặt đối lập nội tại, dẫn đến biến đổi cả về lượng và chất."
    },
    {
      id: "TH1-020",
      chapter: 1,
      topic: "Biện chứng và siêu hình",
      level: "Thông hiểu",
      question: "Ai là đại biểu đỉnh cao của phép biện chứng duy tâm trong triết học cổ điển Đức?",
      options: [
        "Democritus và Heraclitus",
        "Kant và Hegel",
        "Adam Smith và David Ricardo",
        "Saint Simon và Charles Fourier"
      ],
      answer: 1,
      explain: "Trong lịch sử, phép biện chứng duy tâm đạt đến đỉnh cao trong triết học cổ điển Đức với các đại biểu tiêu biểu là I. Kant và G.W.F. Hegel."
    },
    {
      id: "TH1-021",
      chapter: 1,
      topic: "Biện chứng và siêu hình",
      level: "Vận dụng",
      question: "Khi đánh giá một doanh nghiệp gặp khó khăn, cách nhìn nào sau đây mang tính chất của phương pháp siêu hình?",
      options: [
        "Xem xét đồng thời nội lực quản trị, nguồn vốn và biến động thị trường để tìm nguyên nhân",
        "Phân tích mâu thuẫn giữa quy mô tăng nhanh và năng lực điều hành chưa theo kịp",
        "Quy kết hoàn toàn thất bại cho yếu tố bên ngoài, tách rời doanh nghiệp khỏi bối cảnh ngành và phủ nhận khả năng tự đổi mới",
        "Theo dõi quá trình tích lũy thay đổi nhỏ dẫn đến bước ngoặt chuyển đổi mô hình"
      ],
      answer: 2,
      explain: "Cách nhìn cô lập sự vật khỏi các mối liên hệ, coi nó bất biến và quy nguyên nhân biến đổi hoàn toàn cho bên ngoài chính là biểu hiện của phương pháp tư duy siêu hình."
    },

    // Topic 4: Sự ra đời và phát triển của triết học Mác - Lênin (9 câu: 4 NB, 4 TH, 1 VD)
    {
      id: "TH1-022",
      chapter: 1,
      topic: "Sự ra đời và phát triển của triết học Mác - Lênin",
      level: "Nhận biết",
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
      id: "TH1-023",
      chapter: 1,
      topic: "Sự ra đời và phát triển của triết học Mác - Lênin",
      level: "Nhận biết",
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
      id: "TH1-024",
      chapter: 1,
      topic: "Sự ra đời và phát triển của triết học Mác - Lênin",
      level: "Nhận biết",
      question: "Cơ sở thực tiễn chủ yếu nhất cho sự ra đời của triết học Mác vào những năm 40 của thế kỷ XIX là gì?",
      options: [
        "Sự phát triển của chế độ phong kiến ở Tây Âu",
        "Sự xuất hiện và thực tiễn cách mạng của giai cấp vô sản với tư cách lực lượng chính trị độc lập",
        "Cuộc đấu tranh giành độc lập ở các thuộc địa châu Á",
        "Sự ra đời của các trường đại học tổng hợp ở Đức"
      ],
      answer: 1,
      explain: "Trong điều kiện phương thức sản xuất tư bản chủ nghĩa phát triển, giai cấp vô sản xuất hiện trên vũ đài lịch sử như một lực lượng chính trị - xã hội độc lập. Thực tiễn cách mạng của giai cấp vô sản là cơ sở chủ yếu nhất cho sự ra đời triết học Mác."
    },
    {
      id: "TH1-025",
      chapter: 1,
      topic: "Sự ra đời và phát triển của triết học Mác - Lênin",
      level: "Nhận biết",
      question: "Tác phẩm nào được C. Mác và Ph. Ăngghen viết trong thời kỳ 1844 - 1848 nhằm đề xuất những nguyên lý triết học duy vật biện chứng và duy vật lịch sử?",
      options: [
        "Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán",
        "Tuyên ngôn của Đảng Cộng sản",
        "Nhà nước và cách mạng",
        "Về tác dụng của chủ nghĩa duy vật chiến đấu"
      ],
      answer: 1,
      explain: "Thời kỳ 1844 - 1848 là giai đoạn đề xuất những nguyên lý duy vật biện chứng và duy vật lịch sử qua các tác phẩm như Bản thảo kinh tế - triết học năm 1844, Gia đình thần thánh, Luận cương về Phoiơbắc, Hệ tư tưởng Đức, Sự khốn cùng của triết học và Tuyên ngôn của Đảng Cộng sản."
    },
    {
      id: "TH1-026",
      chapter: 1,
      topic: "Sự ra đời và phát triển của triết học Mác - Lênin",
      level: "Thông hiểu",
      question: "Thực chất cuộc cách mạng trong triết học do C. Mác và Ph. Ăngghen thực hiện thể hiện ở điểm cốt lõi nào?",
      options: [
        "Sao chép nguyên vẹn phép biện chứng duy tâm của Hegel và chủ nghĩa duy vật của Feuerbach",
        "Khắc phục tính siêu hình của duy vật cũ và tính duy tâm của phép biện chứng cũ, sáng tạo ra chủ nghĩa duy vật biện chứng và duy vật lịch sử",
        "Loại bỏ hoàn toàn triết học khỏi đời sống chính trị - xã hội",
        "Chỉ nghiên cứu các quy luật tự nhiên mà không bàn đến lịch sử xã hội"
      ],
      answer: 1,
      explain: "C. Mác và Ph. Ăngghen khắc phục tính trực quan, siêu hình của chủ nghĩa duy vật cũ và tính duy tâm, thần bí của phép biện chứng duy tâm, sáng tạo ra chủ nghĩa duy vật biện chứng, đồng thời mở rộng sang nghiên cứu lịch sử xã hội để sáng tạo ra chủ nghĩa duy vật lịch sử."
    },
    {
      id: "TH1-027",
      chapter: 1,
      topic: "Sự ra đời và phát triển của triết học Mác - Lênin",
      level: "Thông hiểu",
      question: "Ba phát minh khoa học tự nhiên (bảo toàn năng lượng, tế bào, tiến hóa) có ý nghĩa phương pháp luận gì đối với triết học Mác?",
      options: [
        "Chứng minh giới tự nhiên tồn tại cô lập, bất biến vĩnh viễn",
        "Cung cấp cơ sở khoa học cho thấy tính thống nhất vật chất, mối liên hệ và sự phát triển biện chứng trong giới tự nhiên",
        "Khẳng định mọi hiện tượng sinh học đều do lực lượng siêu nhiên tạo ra",
        "Chứng minh nguyên tử là hạt nhỏ nhất không thể phân chia"
      ],
      answer: 1,
      explain: "Ba phát minh chứng minh giới tự nhiên có mối liên hệ phổ biến, vận động và chuyển hóa từ thấp đến cao, qua đó bác bỏ quan điểm duy tâm và siêu hình, làm tiền đề khoa học cho phép biện chứng duy vật."
    },
    {
      id: "TH1-028",
      chapter: 1,
      topic: "Sự ra đời và phát triển của triết học Mác - Lênin",
      level: "Thông hiểu",
      question: "Trong thời kỳ 1848 - 1895, C. Mác và Ph. Ăngghen tập trung thực hiện nhiệm vụ nào đối với triết học Mác?",
      options: [
        "Bước đầu quá độ từ chủ nghĩa duy tâm sang chủ nghĩa duy vật",
        "Bổ sung và phát triển toàn diện lý luận triết học qua các tác phẩm như Tư bản, Biện chứng của tự nhiên, Chống Đuyrinh",
        "Tổng kết kinh nghiệm xây dựng chính quyền Xôviết sau Cách mạng Tháng Mười",
        "Thành lập chính đảng mácxít đầu tiên tại nước Nga"
      ],
      answer: 1,
      explain: "Thời kỳ 1848 - 1895, C. Mác và Ph. Ăngghen bổ sung và phát triển toàn diện lý luận triết học thông qua các tác phẩm kinh điển như Tư bản, Biện chứng của tự nhiên, Chống Đuyrinh, Lútvích Phoiơbắc và sự cáo chung của triết học cổ điển Đức."
    },
    {
      id: "TH1-029",
      chapter: 1,
      topic: "Sự ra đời và phát triển của triết học Mác - Lênin",
      level: "Thông hiểu",
      question: "Tác phẩm \"Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán\" và \"Bút ký triết học\" được V.I. Lênin viết trong giai đoạn nào?",
      options: [
        "Thời kỳ 1893 - 1907",
        "Thời kỳ 1907 - 1917",
        "Thời kỳ 1917 - 1924",
        "Thời kỳ từ năm 1924 đến nay"
      ],
      answer: 1,
      explain: "Thời kỳ 1907 - 1917 là giai đoạn V.I. Lênin phát triển toàn diện triết học Mác qua các tác phẩm tiêu biểu: Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán, Bút ký triết học, Chủ nghĩa đế quốc - giai đoạn tột cùng của chủ nghĩa tư bản, Nhà nước và cách mạng."
    },
    {
      id: "TH1-030",
      chapter: 1,
      topic: "Sự ra đời và phát triển của triết học Mác - Lênin",
      level: "Vận dụng",
      question: "Điểm mới nổi bật về đặc tính của triết học Mác so với các học thuyết triết học trước đó là gì?",
      options: [
        "Tách rời lý luận khỏi hoạt động thực tiễn để giữ sự thuần túy học thuật",
        "Thống nhất lý luận và thực tiễn, tính đảng và tính khoa học, tính sáng tạo và nhân đạo cộng sản",
        "Đứng trên mọi lập trường giai cấp để giải thích thế giới một cách thụ động",
        "Đóng kín hệ thống lý luận như một chân lý bất biến không cần bổ sung"
      ],
      answer: 1,
      explain: "Cuộc cách mạng do C. Mác và Ph. Ăngghen thực hiện đã bổ sung những đặc tính mới vào triết học: thống nhất chặt chẽ giữa lý luận và thực tiễn, tính đảng và tính khoa học, tính sáng tạo và tính nhân đạo cộng sản."
    },

    // Topic 5: Đối tượng, chức năng và vai trò của triết học Mác - Lênin (5 câu: 2 NB, 2 TH, 1 VD)
    {
      id: "TH1-031",
      chapter: 1,
      topic: "Đối tượng, chức năng và vai trò của triết học Mác - Lênin",
      level: "Nhận biết",
      question: "Triết học Mác - Lênin có hai chức năng cơ bản nào?",
      options: [
        "Chức năng giải thích và chức năng dự báo kinh tế",
        "Chức năng thế giới quan và chức năng phương pháp luận",
        "Chức năng giáo dục và chức năng quản lý hành chính",
        "Chức năng lập pháp và chức năng phê bình văn học"
      ],
      answer: 1,
      explain: "Triết học Mác - Lênin thực hiện hai chức năng cơ bản là chức năng thế giới quan (thế giới quan duy vật biện chứng) và chức năng phương pháp luận (phương pháp luận duy vật biện chứng)."
    },
    {
      id: "TH1-032",
      chapter: 1,
      topic: "Đối tượng, chức năng và vai trò của triết học Mác - Lênin",
      level: "Nhận biết",
      question: "Đối tượng nghiên cứu của triết học Mác - Lênin là gì?",
      options: [
        "Các quy luật kỹ thuật chuyên sâu trong sản xuất công nghiệp",
        "Quan hệ giữa vật chất và ý thức trên lập trường duy vật biện chứng và những quy luật chung nhất của tự nhiên, xã hội, tư duy",
        "Lịch sử các triều đại phong kiến và tôn giáo cổ đại",
        "Chỉ nghiên cứu các hiện tượng tâm lý cá nhân"
      ],
      answer: 1,
      explain: "Đối tượng của triết học Mác - Lênin là giải quyết mối quan hệ giữa vật chất và ý thức trên lập trường duy vật biện chứng và nghiên cứu những quy luật vận động, phát triển chung nhất của tự nhiên, xã hội và tư duy."
    },
    {
      id: "TH1-033",
      chapter: 1,
      topic: "Đối tượng, chức năng và vai trò của triết học Mác - Lênin",
      level: "Thông hiểu",
      question: "Trong điều kiện cuộc cách mạng khoa học và công nghệ hiện đại phát triển mạnh mẽ, triết học Mác - Lênin giữ vai trò gì?",
      options: [
        "Trực tiếp thay thế các phòng thí nghiệm khoa học tự nhiên",
        "Là cơ sở thế giới quan, phương pháp luận khoa học để phân tích xu hướng phát triển của xã hội",
        "Ngăn cản sự xuất hiện của các ngành công nghệ mới",
        "Chỉ có giá trị tham khảo về mặt lịch sử tư tưởng thế kỷ XIX"
      ],
      answer: 1,
      explain: "Theo giáo trình, triết học Mác - Lênin là cơ sở thế giới quan, phương pháp luận khoa học và cách mạng để phân tích xu hướng phát triển của xã hội trong điều kiện cuộc cách mạng khoa học và công nghệ hiện đại."
    },
    {
      id: "TH1-034",
      chapter: 1,
      topic: "Đối tượng, chức năng và vai trò của triết học Mác - Lênin",
      level: "Thông hiểu",
      question: "Đối với sự nghiệp đổi mới theo định hướng xã hội chủ nghĩa ở Việt Nam hiện nay, triết học Mác - Lênin có vai trò gì?",
      options: [
        "Là văn kiện hành chính thay thế cho hệ thống pháp luật",
        "Là cơ sở lý luận khoa học của công cuộc xây dựng chủ nghĩa xã hội và sự nghiệp đổi mới",
        "Chỉ phục vụ cho việc giảng dạy ngoại ngữ ở bậc đại học",
        "Là tập hợp các quy tắc ứng xử truyền thống thuần túy"
      ],
      answer: 1,
      explain: "Triết học Mác - Lênin là cơ sở lý luận khoa học của công cuộc xây dựng chủ nghĩa xã hội trên thế giới và sự nghiệp đổi mới theo định hướng xã hội chủ nghĩa ở Việt Nam hiện nay."
    },
    {
      id: "TH1-035",
      chapter: 1,
      topic: "Đối tượng, chức năng và vai trò của triết học Mác - Lênin",
      level: "Vận dụng",
      question: "Sinh viên học tập triết học Mác - Lênin sẽ vận dụng tốt nhất chức năng phương pháp luận của môn học vào việc học chuyên ngành như thế nào?",
      options: [
        "Học thuộc lòng các khái niệm triết học để thay thế kiến thức chuyên môn",
        "Sử dụng các nguyên lý, quy luật chung nhất làm định hướng cách tiếp cận khách quan, toàn diện và phát triển khi nghiên cứu chuyên ngành",
        "Áp đặt các công thức chính trị vào mọi thí nghiệm tự nhiên mà không cần kiểm chứng",
        "Chỉ nghiên cứu lý thuyết thuần túy, tránh tiếp xúc với thực tiễn nghề nghiệp"
      ],
      answer: 1,
      explain: "Phương pháp luận duy vật biện chứng không thay thế khoa học cụ thể mà trang bị phương pháp tư duy chung nhất (khách quan, toàn diện, lịch sử - cụ thể, phát triển) giúp nhận thức và giải quyết đúng đắn các vấn đề chuyên ngành và thực tiễn."
    },

    // ==================== CHƯƠNG 2 (25 câu: 10 NB, 10 TH, 5 VD) ====================
    // Topic 1: Vật chất và phương thức tồn tại của vật chất (10 câu: 4 NB, 4 TH, 2 VD)
    {
      id: "TH2-001",
      chapter: 2,
      topic: "Vật chất và phương thức tồn tại của vật chất",
      level: "Nhận biết",
      question: "Chủ nghĩa duy vật thời cổ đại có đặc điểm gì khi quan niệm về phạm trù vật chất?",
      options: [
        "Đồng nhất vật chất với các dạng cụ thể như nước, lửa, không khí, ngũ hành, nguyên tử",
        "Phủ nhận hoàn toàn tính tồn tại khách quan của vật chất",
        "Đồng nhất vật chất với năng lượng điện từ",
        "Xác định vật chất là thực tại khách quan mang lại cảm giác"
      ],
      answer: 0,
      explain: "Chủ nghĩa duy vật thời cổ đại quy vật chất về một hay một vài dạng cụ thể cảm tính (nước, lửa, không khí, ngũ hành, nguyên tử...)."
    },
    {
      id: "TH2-002",
      chapter: 2,
      topic: "Vật chất và phương thức tồn tại của vật chất",
      level: "Nhận biết",
      question: "Chủ nghĩa duy vật thế kỷ XV - XVIII thường đồng nhất vật chất với thuộc tính nào?",
      options: [
        "Ý niệm tuyệt đối",
        "Khối lượng (mang tính siêu hình, máy móc)",
        "Cảm giác chủ quan",
        "Năng lượng sinh học"
      ],
      answer: 1,
      explain: "Chủ nghĩa duy vật thế kỷ XV - XVIII mang hình thức duy vật siêu hình, máy móc và thường đồng nhất vật chất với khối lượng."
    },
    {
      id: "TH2-003",
      chapter: 2,
      topic: "Vật chất và phương thức tồn tại của vật chất",
      level: "Nhận biết",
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
      id: "TH2-004",
      chapter: 2,
      topic: "Vật chất và phương thức tồn tại của vật chất",
      level: "Nhận biết",
      question: "Theo triết học Mác - Lênin, năm hình thức vận động cơ bản của vật chất gồm những hình thức nào?",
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
      id: "TH2-005",
      chapter: 2,
      topic: "Vật chất và phương thức tồn tại của vật chất",
      level: "Thông hiểu",
      question: "Cuộc cách mạng trong khoa học tự nhiên cuối thế kỷ XIX - đầu thế kỷ XX (tia X 1895, phóng xạ 1896, điện tử 1897...) đã làm phá sản quan điểm nào?",
      options: [
        "Quan điểm cho rằng thế giới thống nhất ở tính vật chất",
        "Quan điểm duy vật siêu hình coi nguyên tử là phần tử nhỏ nhất, bất biến",
        "Quan điểm của thuyết khả tri về khả năng nhận thức thế giới",
        "Quan điểm của chủ nghĩa duy vật biện chứng"
      ],
      answer: 1,
      explain: "Các phát minh tia X (1895), phóng xạ urani (1896), điện tử (1897), khối lượng điện tử thay đổi theo vận tốc (1901) và thuyết tương đối của Einstein (1905, 1916) chứng tỏ nguyên tử không phải là phần tử nhỏ nhất, qua đó làm phá sản các quan điểm duy vật siêu hình về vật chất."
    },
    {
      id: "TH2-006",
      chapter: 2,
      topic: "Vật chất và phương thức tồn tại của vật chất",
      level: "Thông hiểu",
      question: "Trong mối quan hệ giữa vận động và đứng im, triết học Mác - Lênin khẳng định điều gì?",
      options: [
        "Đứng im là tuyệt đối, vận động chỉ là tạm thời",
        "Vận động là tuyệt đối, vĩnh viễn; đứng im chỉ mang tính tương đối, tạm thời",
        "Vật chất có thể tách rời hoàn toàn khỏi vận động",
        "Chỉ các sinh vật sống mới vận động, còn vật vô cơ luôn đứng im"
      ],
      answer: 1,
      explain: "Vận động là thuộc tính cố hữu và là phương thức tồn tại của vật chất nên vận động là tuyệt đối; còn đứng im chỉ là một trạng thái đặc biệt của vận động, mang tính tương đối và tạm thời."
    },
    {
      id: "TH2-007",
      chapter: 2,
      topic: "Vật chất và phương thức tồn tại của vật chất",
      level: "Thông hiểu",
      question: "Quan điểm của chủ nghĩa duy vật biện chứng về không gian và thời gian là gì?",
      options: [
        "Là sản phẩm thuần túy của cảm giác con người, không có tính khách quan",
        "Là hình thức tồn tại của vật chất vận động, mang tính khách quan và thống nhất với nhau",
        "Là hai thực thể trống rỗng tách rời hoàn toàn với vật chất",
        "Chỉ tồn tại trong phạm vi tư duy toán học"
      ],
      answer: 1,
      explain: "Không gian và thời gian là hình thức tồn tại của vật chất vận động, mang tính khách quan và có sự thống nhất không gian - thời gian."
    },
    {
      id: "TH2-008",
      chapter: 2,
      topic: "Vật chất và phương thức tồn tại của vật chất",
      level: "Thông hiểu",
      question: "Nội dung nào sau đây KHÔNG nằm trong ba nội dung cơ bản được rút ra từ định nghĩa vật chất của V.I. Lênin?",
      options: [
        "Vật chất là thực tại khách quan, tồn tại bên ngoài và không lệ thuộc vào ý thức",
        "Vật chất khi tác động vào các giác quan con người sẽ đem lại cảm giác",
        "Ý thức chẳng qua chỉ là sự phản ánh của vật chất",
        "Vật chất chỉ tồn tại ở các hạt vật thể có khối lượng nghỉ khác không"
      ],
      answer: 3,
      explain: "Ba nội dung cơ bản trong định nghĩa vật chất của V.I. Lênin gồm: (1) vật chất là thực tại khách quan không lệ thuộc vào ý thức; (2) vật chất tác động vào giác quan gây ra cảm giác; (3) ý thức là sự phản ánh của vật chất. Đồng nhất vật chất với khối lượng là sai lầm của chủ nghĩa duy vật siêu hình."
    },
    {
      id: "TH2-009",
      chapter: 2,
      topic: "Vật chất và phương thức tồn tại của vật chất",
      level: "Vận dụng",
      question: "Ý nghĩa phương pháp luận trực tiếp của định nghĩa vật chất của V.I. Lênin trong việc chống lại cuộc khủng hoảng vật lý học đầu thế kỷ XX là gì?",
      options: [
        "Bác bỏ các phát minh mới về điện tử và phóng xạ",
        "Khẳng định dù cấu trúc vi mô của vật chất có biến đổi và khoa học phát hiện dạng tồn tại mới thì tính khách quan của thế giới vẫn không thay đổi",
        "Chứng minh vật chất đã \"tiêu tan\" khi điện tử thay đổi khối lượng",
        "Quy mọi hiện tượng vật lý lượng tử về cơ học cổ điển"
      ],
      answer: 1,
      explain: "Khi đồng nhất vật chất với thực tại khách quan chứ không quy về một dạng cụ thể như nguyên tử hay khối lượng, định nghĩa của V.I. Lênin mở đường cho khoa học tự nhiên tiếp tục khám phá những dạng mới của vật chất mà không rơi vào chủ nghĩa duy tâm."
    },
    {
      id: "TH2-010",
      chapter: 2,
      topic: "Vật chất và phương thức tồn tại của vật chất",
      level: "Vận dụng",
      question: "Nhận định \"Thế giới thống nhất ở tính vật chất\" giúp bác bỏ quan điểm sai lầm nào sau đây?",
      options: [
        "Tồn tại của thế giới là tiền đề cho sự thống nhất của thế giới",
        "Thế giới chia làm hai thế giới tách biệt hoàn toàn: thế giới vật chất và thế giới tinh thần siêu nhiên độc lập",
        "Các dạng vật chất khác nhau có sự liên hệ, chuyển hóa lẫn nhau",
        "Xã hội loài người là bộ phận đặc thù của thế giới vật chất"
      ],
      answer: 1,
      explain: "Tính thống nhất vật chất của thế giới khẳng định chỉ có một thế giới duy nhất là thế giới vật chất; các sự vật, hiện tượng từ tự nhiên đến xã hội đều là những dạng tồn tại cụ thể của vật chất, bác bỏ nhị nguyên luận và duy tâm."
    },

    // Topic 2: Ý thức và mối quan hệ giữa vật chất và ý thức (9 câu: 4 NB, 3 TH, 2 VD)
    {
      id: "TH2-011",
      chapter: 2,
      topic: "Ý thức và mối quan hệ giữa vật chất và ý thức",
      level: "Nhận biết",
      question: "Nguồn gốc tự nhiên của ý thức bao gồm những yếu tố nào?",
      options: [
        "Bộ óc người và sự phản ánh thế giới khách quan vào bộ óc người",
        "Lao động và ngôn ngữ của con người",
        "Tâm thức bẩm sinh và ý niệm tuyệt đối",
        "Máy móc tính toán và hệ thống thông tin"
      ],
      answer: 0,
      explain: "Nguồn gốc tự nhiên của ý thức gồm bộ óc người (dạng vật chất có tổ chức cao nhất) và sự phản ánh thế giới khách quan vào bộ óc người."
    },
    {
      id: "TH2-012",
      chapter: 2,
      topic: "Ý thức và mối quan hệ giữa vật chất và ý thức",
      level: "Nhận biết",
      question: "Hai sức kích thích chủ yếu từ nguồn gốc xã hội làm chuyển biến bộ óc vượn thành bộ óc người và hình thành ý thức là gì?",
      options: [
        "Thức ăn và khí hậu tự nhiên",
        "Lao động và ngôn ngữ",
        "Tôn giáo và nghệ thuật",
        "Chiến tranh và thương mại"
      ],
      answer: 1,
      explain: "Theo giáo trình, lao động và ngôn ngữ là hai sức kích thích chủ yếu có nguồn gốc xã hội làm chuyển biến bộ óc vượn thành bộ óc người và hình thành ý thức."
    },
    {
      id: "TH2-013",
      chapter: 2,
      topic: "Ý thức và mối quan hệ giữa vật chất và ý thức",
      level: "Nhận biết",
      question: "Theo chủ nghĩa duy vật biện chứng, bản chất của ý thức là gì?",
      options: [
        "Một thực thể vật chất đặc biệt tiết ra từ bộ óc như mật từ gan",
        "Hình ảnh chủ quan của thế giới khách quan, là quá trình phản ánh tích cực, sáng tạo hiện thực khách quan của óc người",
        "Bản thể tinh thần có trước và sinh ra thế giới tự nhiên",
        "Sự sao chép máy móc, thụ động mọi kích thích bên ngoài"
      ],
      answer: 1,
      explain: "Bản chất của ý thức là hình ảnh chủ quan của thế giới khách quan, là quá trình phản ánh tích cực, sáng tạo hiện thực khách quan của bộ óc người."
    },
    {
      id: "TH2-014",
      chapter: 2,
      topic: "Ý thức và mối quan hệ giữa vật chất và ý thức",
      level: "Nhận biết",
      question: "Xét theo các lớp cấu trúc, ý thức bao gồm những yếu tố cơ bản nào?",
      options: [
        "Tự ý thức, tiềm thức, vô thức",
        "Tri thức, tình cảm, niềm tin, ý chí",
        "Cảm giác, tri giác, biểu tượng",
        "Cơ học, sinh học, xã hội"
      ],
      answer: 1,
      explain: "Kết cấu của ý thức theo các lớp cấu trúc gồm: tri thức, tình cảm, niềm tin và ý chí; còn theo các cấp độ gồm: tự ý thức, tiềm thức và vô thức."
    },
    {
      id: "TH2-015",
      chapter: 2,
      topic: "Ý thức và mối quan hệ giữa vật chất và ý thức",
      level: "Thông hiểu",
      question: "Vì sao trí tuệ nhân tạo (máy móc) hiện đại dù xử lý thông tin rất nhanh vẫn KHÔNG có ý thức như con người?",
      options: [
        "Vì máy móc chưa có dung lượng bộ nhớ đủ lớn",
        "Vì ý thức mang bản chất xã hội, gắn với bộ óc sống, lao động và ngôn ngữ của con người",
        "Vì máy móc không sử dụng năng lượng điện",
        "Vì máy móc không thể thực hiện các phép tính logic"
      ],
      answer: 1,
      explain: "Theo giáo trình, máy móc không có ý thức như con người vì ý thức mang bản chất xã hội, là sản phẩm của bộ óc người trong quá trình lao động và giao tiếp bằng ngôn ngữ; máy móc chỉ vận hành theo chương trình do con người tạo ra."
    },
    {
      id: "TH2-016",
      chapter: 2,
      topic: "Ý thức và mối quan hệ giữa vật chất và ý thức",
      level: "Thông hiểu",
      question: "Trong mối quan hệ biện chứng giữa vật chất và ý thức, vai trò quyết định của vật chất đối với ý thức thể hiện ở điểm nào?",
      options: [
        "Vật chất quyết định nguồn gốc, nội dung, bản chất, sự vận động và phát triển của ý thức",
        "Vật chất chỉ tạo ra nguồn gốc ý thức, còn nội dung ý thức hoàn toàn tự sinh ra",
        "Ý thức quyết định sự tồn tại khách quan của giới tự nhiên",
        "Vật chất và ý thức hoàn toàn tách biệt, không tác động qua lại"
      ],
      answer: 0,
      explain: "Chủ nghĩa duy vật biện chứng khẳng định vật chất quyết định nguồn gốc, nội dung, bản chất, sự vận động và phát triển của ý thức."
    },
    {
      id: "TH2-017",
      chapter: 2,
      topic: "Ý thức và mối quan hệ giữa vật chất và ý thức",
      level: "Thông hiểu",
      question: "Tính độc lập tương đối của ý thức và sự tác động trở lại của ý thức đối với vật chất được thực hiện thông qua con đường nào?",
      options: [
        "Tự ý thức biến thành vật chất trực tiếp mà không cần hành động",
        "Thông qua hoạt động thực tiễn của con người",
        "Thông qua suy nghĩ thuần túy trong đầu óc cá nhân",
        "Thông qua sự cầu nguyện tinh thần"
      ],
      answer: 1,
      explain: "Ý thức có tính độc lập tương đối và tác động trở lại thế giới vật chất thông qua hoạt động thực tiễn của con người (chỉ đạo hoạt động thực tiễn đúng hoặc sai)."
    },
    {
      id: "TH2-018",
      chapter: 2,
      topic: "Ý thức và mối quan hệ giữa vật chất và ý thức",
      level: "Vận dụng",
      question: "Nguyên tắc phương pháp luận rút ra từ mối quan hệ biện chứng giữa vật chất và ý thức đòi hỏi trong nhận thức và thực tiễn chúng ta phải làm gì?",
      options: [
        "Chỉ dựa vào ý chí quyết tâm chủ quan, bất chấp điều kiện thực tế",
        "Thụ động chờ đợi hoàn cảnh vật chất tự thay đổi, không cần nỗ lực con người",
        "Tôn trọng tính khách quan kết hợp với phát huy tính năng động chủ quan",
        "Đề cao cảm tính cá nhân hơn quy luật khách quan"
      ],
      answer: 2,
      explain: "Vì vật chất quyết định ý thức nhưng ý thức có thể tác động trở lại vật chất qua thực tiễn, nguyên tắc phương pháp luận đúng đắn là tôn trọng tính khách quan kết hợp phát huy tính năng động chủ quan."
    },
    {
      id: "TH2-019",
      chapter: 2,
      topic: "Ý thức và mối quan hệ giữa vật chất và ý thức",
      level: "Vận dụng",
      question: "Một sinh viên lập kế hoạch ôn thi bằng cách đánh giá đúng năng lực hiện có, thời gian thực tế còn lại, đồng thời chủ động tìm phương pháp học hiệu quả và kiên trì thực hiện. Cách làm đó vận dụng nguyên tắc nào?",
      options: [
        "Chủ nghĩa duy tâm chủ quan",
        "Chủ nghĩa duy vật siêu hình thụ động",
        "Tôn trọng tính khách quan kết hợp phát huy tính năng động chủ quan",
        "Thuyết bất khả tri"
      ],
      answer: 2,
      explain: "Xuất phát từ điều kiện thực tế (năng lực, quỹ thời gian) là tôn trọng tính khách quan; chủ động đổi mới phương pháp và kiên trì thực hiện là phát huy tính năng động chủ quan của ý thức."
    },

    // Topic 3: Phép biện chứng duy vật và hai nguyên lý cơ bản (6 câu: 2 NB, 3 TH, 1 VD)
    {
      id: "TH2-020",
      chapter: 2,
      topic: "Phép biện chứng duy vật và hai nguyên lý cơ bản",
      level: "Nhận biết",
      question: "Trong phép biện chứng duy vật, khái niệm \"biện chứng khách quan\" dùng để chỉ điều gì?",
      options: [
        "Sự phản ánh biện chứng vào trong đầu óc con người",
        "Biện chứng của bản thân thế giới tồn tại khách quan, độc lập với ý thức con người",
        "Nghệ thuật tranh luận logic trong ngôn ngữ học",
        "Phương pháp tách rời các sự vật để quan sát riêng lẻ"
      ],
      answer: 1,
      explain: "Biện chứng khách quan là biện chứng của bản thân thế giới vật chất tồn tại khách quan, độc lập với ý thức con người; còn biện chứng chủ quan (phép biện chứng) là sự phản ánh biện chứng khách quan vào đầu óc con người."
    },
    {
      id: "TH2-021",
      chapter: 2,
      topic: "Phép biện chứng duy vật và hai nguyên lý cơ bản",
      level: "Nhận biết",
      question: "Nguyên lý về mối liên hệ phổ biến khẳng định mối liên hệ có ba tính chất cơ bản nào?",
      options: [
        "Tính chủ quan, tính ngẫu nhiên, tính bất biến",
        "Tính khách quan, tính phổ biến, tính đa dạng phong phú",
        "Tính trừu tượng, tính khép kín, tính đồng nhất",
        "Tính tạm thời, tính cá biệt, tính siêu hình"
      ],
      answer: 1,
      explain: "Theo giáo trình, các mối liên hệ có ba tính chất cơ bản: tính khách quan (vốn có của bản thân sự vật), tính phổ biến (diễn ra ở mọi lĩnh vực tự nhiên, xã hội, tư duy) và tính đa dạng phong phú."
    },
    {
      id: "TH2-022",
      chapter: 2,
      topic: "Phép biện chứng duy vật và hai nguyên lý cơ bản",
      level: "Thông hiểu",
      question: "Từ nguyên lý về mối liên hệ phổ biến, phép biện chứng duy vật rút ra nguyên tắc phương pháp luận nào?",
      options: [
        "Nguyên tắc phiến diện",
        "Nguyên tắc toàn diện",
        "Nguyên tắc cô lập",
        "Nguyên tắc bảo thủ"
      ],
      answer: 1,
      explain: "Vì mọi sự vật, hiện tượng đều tồn tại trong các mối liên hệ ràng buộc, quy định và ảnh hưởng lẫn nhau, nên trong nhận thức và thực tiễn phải tuân thủ nguyên tắc toàn diện."
    },
    {
      id: "TH2-023",
      chapter: 2,
      topic: "Phép biện chứng duy vật và hai nguyên lý cơ bản",
      level: "Thông hiểu",
      question: "Theo nguyên lý về sự phát triển của phép biện chứng duy vật, \"phát triển\" được hiểu đúng nhất là gì?",
      options: [
        "Mọi sự tăng lên hoặc giảm đi thuần túy về mặt số lượng",
        "Sự lặp lại nguyên xi một chu trình cũ khép kín",
        "Quá trình vận động từ thấp đến cao, từ kém hoàn thiện đến hoàn thiện hơn, từ chất cũ đến chất mới ở trình độ cao hơn",
        "Trạng thái đứng im ổn định lâu dài của sự vật"
      ],
      answer: 2,
      explain: "Giáo trình nêu rõ: phát triển là quá trình vận động từ thấp đến cao, từ kém hoàn thiện đến hoàn thiện hơn, từ chất cũ đến chất mới ở trình độ cao hơn."
    },
    {
      id: "TH2-024",
      chapter: 2,
      topic: "Phép biện chứng duy vật và hai nguyên lý cơ bản",
      level: "Thông hiểu",
      question: "Khái niệm \"mối liên hệ\" trong nguyên lý về mối liên hệ phổ biến chỉ điều gì?",
      options: [
        "Sự sắp đặt ngẫu nhiên cạnh nhau về mặt không gian",
        "Các mối ràng buộc tương hỗ, quy định và ảnh hưởng lẫn nhau giữa các yếu tố, bộ phận trong một đối tượng hoặc giữa các đối tượng",
        "Sự giống nhau hoàn toàn về hình thức bên ngoài",
        "Sự tưởng tượng chủ quan của người quan sát"
      ],
      answer: 1,
      explain: "Mối liên hệ dùng để chỉ các mối ràng buộc tương hỗ, quy định và ảnh hưởng lẫn nhau giữa các yếu tố, bộ phận trong một đối tượng hoặc giữa các đối tượng với nhau."
    },
    {
      id: "TH2-025",
      chapter: 2,
      topic: "Phép biện chứng duy vật và hai nguyên lý cơ bản",
      level: "Vận dụng",
      question: "Khi đánh giá kết quả học tập của một sinh viên theo nguyên tắc toàn diện, cách làm nào sau đây là đúng đắn nhất?",
      options: [
        "Chỉ căn cứ vào điểm thi cuối kỳ của một môn duy nhất",
        "Xem xét kết hợp cả quá trình chuyên cần, kiến thức nền, kỹ năng thực hành, phương pháp học và hoàn cảnh khách quan, tránh cái nhìn phiến diện",
        "Đánh đồng mọi yếu tố quan trọng ngang nhau mà không xác định trọng tâm",
        "Chỉ nhìn vào kết quả của học kỳ đầu tiên và kết luận cố định cho cả khóa học"
      ],
      answer: 1,
      explain: "Nguyên tắc toàn diện yêu cầu xem xét sự vật trong tất cả các mặt, các mối liên hệ bên trong và bên ngoài có tính đa dạng, đồng thời tránh cái nhìn phiến diện một chiều hay bảo thủ."
    }
  ];

  global.TRIET_DATA = {
    CHAPTERS: CHAPTERS,
    EXAM_MATRIX: EXAM_MATRIX,
    QUESTIONS: QUESTIONS
  };
})(window);
