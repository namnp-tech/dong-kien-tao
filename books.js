/* ==========================================================================
   DỮ LIỆU CỬA HÀNG SÁCH
   Sửa file này (hoặc dùng trang admin.html) để đổi thông tin và đăng sách.
   Chỉ cần giữ đúng dấu phẩy, ngoặc kép. Lưu file rồi tải lại trang là thấy.
   ========================================================================== */

window.SHOP = {
  name: "Đồng Kiến Tạo",               // Tên cửa hàng (hiện trên logo)
  tagline: "Sách viết kỹ, đọc là làm được",  // Câu ngắn dưới tên
  featuredId: "luan-van-tu-a-den-z",         // id cuốn sách nổi bật ở đầu trang

  // Thông tin nhận chuyển khoản (để tạo mã VietQR tự động)
  bank: {
    bin: "970436",                 // Mã ngân hàng: Vietcombank 970436, Techcombank 970407, MB 970422, ACB 970416, BIDV 970418, VietinBank 970415, TPBank 970423, VPBank 970432, Agribank 970405, Sacombank 970403
    name: "Vietcombank",
    account: "0071004551512",
    holder: "NGUYEN PHUONG NAM"      // Tên chủ tài khoản (in hoa, không dấu)
  },
  orderPrefix: "DKT",              // Mã đơn sẽ có dạng DKT7K2Q9P
  shippingFee: 30000,              // Phí ship cho sách in (0 = miễn phí)

  // Liên hệ
  contact: {
    email: "namnp211083@gmail.com",
    zalo: "0919226505",
    facebook: "https://facebook.com/",
    youtube: "https://youtube.com/",
    website: "https://example.com"
  },

  // Tuỳ chọn: link Google Apps Script để tự ghi đơn hàng vào Google Sheet (xem HUONG-DAN.md)
  orderEndpoint: "",

  // Tác giả
  author: {
    name: "Tên tác giả",
    title: "Giảng viên · Tác giả",
    photo: "",                     // ví dụ "images/tac-gia.jpg"; để trống sẽ hiện chữ cái đầu
    bio: [
      "Viết vài câu giới thiệu về bạn: bạn là ai, dạy gì, đã làm gì.",
      "Một đoạn ngắn nữa về lý do bạn viết những cuốn sách này và người đọc sẽ nhận được gì."
    ],
    stats: [                       // Chỉ ghi số liệu có thật
      { value: "10+", label: "năm giảng dạy" },
      { value: "5.000+", label: "học viên" },
      { value: "4", label: "đầu sách" }
    ],
    links: [
      { label: "Google Scholar", url: "https://scholar.google.com/" },
      { label: "ORCID", url: "https://orcid.org/" }
    ]
  },

  // Quà tặng miễn phí để thu email người đọc (để trống title để ẩn)
  freebie: {
    title: "Tải miễn phí: 10 lỗi hay gặp khi viết luận văn",
    text: "Bản PDF 12 trang. Để lại email, tài liệu sẽ được gửi tới hộp thư của bạn.",
    url: ""                        // link tải trực tiếp (Google Drive...), nếu có
  },

  faq: [
    { q: "Tôi chuyển khoản rồi mà chưa nhận được sách?", a: "Đơn được xác nhận thủ công trong giờ hành chính, thường trong 30 phút. Nếu quá 2 giờ, hãy nhắn Zalo kèm mã đơn của bạn." },
    { q: "Ebook nhận ở đâu, đọc bằng gì?", a: "Link tải được gửi tới email bạn nhập khi mua. Bạn đọc được trên điện thoại, máy tính bảng hoặc máy tính bằng bất kỳ trình đọc PDF nào." },
    { q: "Vì sao trong ebook có tên và email của tôi?", a: "Một vài trang có in mờ tên và email người mua, để bảo vệ bản quyền. Nội dung đọc không bị ảnh hưởng." },
    { q: "Sách in giao trong bao lâu?", a: "Đơn sách in được gửi trong 1 ngày làm việc, nhận hàng sau 2 đến 4 ngày tuỳ tỉnh thành." },
    { q: "Tôi muốn mua số lượng lớn cho lớp học, công ty?", a: "Hãy nhắn Zalo hoặc email để nhận giá ưu đãi và hoá đơn." }
  ]
};

/* --------------------------------------------------------------------------
   DANH SÁCH SÁCH
   Mỗi cuốn là một khối { ... }. Sao chép một khối để thêm sách mới.
   - id: chữ thường không dấu, nối bằng gạch ngang (dùng làm đường dẫn)
   - status: "selling" (đang bán) | "soon" (sắp ra mắt) | "writing" (đang viết)
   - format: "ebook" | "print" (sách in, cần địa chỉ giao hàng)
   - cover: đường dẫn ảnh bìa (vd "images/bia-1.jpg"); để trống sẽ tự vẽ bìa
   - samples: ảnh trang đọc thử; nếu không có ảnh thì dùng sampleText
   - toc: mục lục, dòng bắt đầu bằng "# " là tên phần
   -------------------------------------------------------------------------- */
window.BOOKS = [
  {
    id: "luan-van-tu-a-den-z",
    title: "Viết luận văn thạc sĩ từ A đến Z",
    subtitle: "Từ chọn đề tài đến bảo vệ, kèm 40 mẫu câu học thuật",
    author: "Tên tác giả",
    category: "Nghiên cứu",
    format: "ebook",
    pages: 186,
    price: 199000,
    oldPrice: 400000,
    status: "selling",
    color: "#3b2a7a",
    cover: "",
    badge: "Bán chạy",
    facts: ["24 bài", "40 mẫu câu", "Có checklist"],
    description: "Cuốn sách đi cùng bạn qua từng chặng của một luận văn: chọn đề tài, viết tổng quan, thiết kế nghiên cứu, phân tích, viết kết luận và chuẩn bị bảo vệ. Mỗi bài ngắn, có ví dụ thật và lỗi hay gặp.",
    highlights: [
      { t: "Khái niệm", d: "Giải thích bằng lời thường, không vòng vo." },
      { t: "Khi nào dùng", d: "Đặt đúng chỗ trong luận văn của bạn." },
      { t: "Làm mẫu", d: "Một ví dụ đi xuyên suốt cả cuốn." },
      { t: "Câu mẫu Việt · Anh", d: "Chép là dùng được trong bài viết." },
      { t: "Lỗi hay gặp", d: "Những điều hội đồng hay hỏi." }
    ],
    toc: [
      "# Phần 1. Bắt đầu đúng",
      "Bài 1. Chọn đề tài khả thi",
      "Bài 2. Câu hỏi và mục tiêu nghiên cứu",
      "Bài 3. Đọc và ghi chú tài liệu",
      "# Phần 2. Thiết kế nghiên cứu",
      "Bài 4. Đối tượng và phạm vi",
      "Bài 5. Cỡ mẫu và cách chọn mẫu",
      "Bài 6. Biến số và thang đo",
      "# Phần 3. Viết và bảo vệ",
      "Bài 7. Viết kết quả rõ ràng",
      "Bài 8. Bàn luận không lặp kết quả",
      "Bài 9. Chuẩn bị slide và câu hỏi hội đồng"
    ],
    samples: [],
    sampleText: [
      "Bài 1. Chọn đề tài khả thi\n\nMột đề tài tốt không phải đề tài lớn. Đó là đề tài bạn làm xong được trong thời gian cho phép, với dữ liệu bạn thật sự lấy được.\n\nHãy tự hỏi ba câu: Ai cần câu trả lời này? Tôi lấy dữ liệu ở đâu? Tôi có làm xong trong sáu tháng không?",
      "Câu mẫu\n\n• Nghiên cứu này nhằm xác định...\n  This study aims to determine...\n\n• Kết quả cho thấy...\n  The results indicate that...\n\nLỗi hay gặp\nMục tiêu viết quá rộng, không đo được."
    ]
  },
  {
    id: "excel-phan-tich-du-lieu",
    title: "Phân tích dữ liệu với Excel",
    subtitle: "Cho người bắt đầu, từ bảng tính đến báo cáo",
    author: "Tên tác giả",
    category: "Kỹ năng",
    format: "ebook",
    pages: 142,
    price: 149000,
    oldPrice: 250000,
    status: "selling",
    color: "#0f6b5c",
    cover: "",
    badge: "",
    facts: ["18 bài", "6 file thực hành"],
    description: "Học Excel qua một bộ dữ liệu bán hàng: làm sạch, tổng hợp bằng PivotTable, vẽ biểu đồ và viết báo cáo một trang.",
    highlights: [],
    toc: ["Bài 1. Làm sạch dữ liệu", "Bài 2. Hàm điều kiện", "Bài 3. PivotTable", "Bài 4. Biểu đồ kể chuyện", "Bài 5. Báo cáo một trang"],
    samples: [],
    sampleText: ["Bài 3. PivotTable\n\nPivotTable trả lời câu hỏi \"bao nhiêu, theo nhóm nào\" chỉ bằng kéo thả. Ở bài này, bạn sẽ tính doanh thu theo tháng và theo khu vực trong năm phút."]
  },
  {
    id: "kinh-te-hoc-doi-thuong",
    title: "Kinh tế học đời thường",
    subtitle: "Bản in bìa mềm, 14,5 × 20,5 cm",
    author: "Tên tác giả",
    category: "Kinh tế",
    format: "print",
    pages: 260,
    price: 168000,
    oldPrice: 0,
    status: "selling",
    color: "#b3261e",
    cover: "",
    badge: "Sách in",
    facts: ["260 trang", "Bìa mềm"],
    description: "Những câu chuyện hằng ngày được nhìn bằng con mắt kinh tế học: vì sao cà phê sân bay đắt, vì sao ta trì hoãn, vì sao giảm giá lại bán được nhiều hơn.",
    highlights: [],
    toc: ["Chương 1. Chi phí cơ hội của ly cà phê", "Chương 2. Vì sao ta trì hoãn", "Chương 3. Giá và tâm lý"],
    samples: [],
    sampleText: []
  },
  {
    id: "bai-tap-luan-van",
    title: "Sách bài tập: Luận văn thạc sĩ",
    subtitle: "Đi kèm cuốn Viết luận văn thạc sĩ từ A đến Z",
    author: "Tên tác giả",
    category: "Nghiên cứu",
    format: "ebook",
    pages: 0,
    price: 0,
    oldPrice: 0,
    status: "writing",
    color: "#c77700",
    cover: "",
    badge: "",
    facts: [],
    description: "Bài tập theo từng bài của sách chính, có lời giải chi tiết.",
    highlights: [], toc: [], samples: [], sampleText: []
  }
];
