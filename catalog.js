const catalog = [
  {
    title: "Tốt nghiệp THPT 2025",
    kind: "Đề chính thức", year: 2025, source: "TOANMATH",
    note: "Đề Toán trong kỳ thi tốt nghiệp THPT năm 2025.",
    url: "https://toanmath.com/2025/06/de-chinh-thuc-ky-thi-tot-nghiep-thpt-nam-2025-mon-toan.html",
  },
  {
    title: "Tốt nghiệp THPT 2026 · Mã đề 0101",
    kind: "Đề chính thức", year: 2026, source: "TOANMATH",
    note: "Đề Toán của Bộ GD&ĐT, có đáp án và lời giải.",
    url: "https://toanmath.com/2026/06/de-chinh-thuc-ky-thi-tot-nghiep-thpt-nam-2026-mon-toan.html",
  },
  {
    title: "Đề tham khảo tốt nghiệp THPT từ năm 2025",
    kind: "Đề tham khảo", year: 2025, source: "Cục Quản lý chất lượng",
    note: "Trang công bố của Bộ GD&ĐT. Chọn môn Toán trong danh sách.",
    url: "https://vqa.moet.gov.vn/vi/news/tin-tuc-su-kien/de-thi-tham-khao-ky-thi-tot-nghiep-thpt-tu-nam-2025-159.html",
  },
  {
    title: "Thi thử tốt nghiệp THPT · Sở GD&ĐT Quảng Trị",
    kind: "Đề thi thử", year: 2026, source: "TOANMATH",
    note: "Đề luyện tổng hợp do Sở GD&ĐT Quảng Trị tổ chức.",
    url: "https://toanmath.com/2026/04/de-thi-thu-tot-nghiep-thpt-nam-2026-mon-toan-so-gddt-quang-tri.html",
  },
  {
    title: "Thi thử tốt nghiệp THPT · Sở GD&ĐT An Giang",
    kind: "Đề thi thử", year: 2026, source: "TOANMATH",
    note: "Kèm đáp án cho các mã đề 101, 102, 103 và 104.",
    url: "https://toanmath.com/2026/05/de-thi-thu-tot-nghiep-thpt-nam-2026-mon-toan-so-gddt-an-giang.html",
  },
  {
    title: "Thi thử tốt nghiệp THPT · Sở GD&ĐT Sơn La",
    kind: "Đề thi thử", year: 2026, source: "TOANMATH",
    note: "Đề thi thử lần 1, có đáp án cho tám mã đề.",
    url: "https://toanmath.com/2026/03/de-thi-thu-tot-nghiep-thpt-2026-mon-toan-lan-1-so-gddt-son-la.html",
  },
  {
    title: "Thi thử tốt nghiệp THPT · THPT Ngô Quyền, TP.HCM",
    kind: "Đề thi thử", year: 2026, source: "TOANMATH",
    note: "Kèm đáp án cho các mã đề 1201 đến 1204.",
    url: "https://toanmath.com/2026/05/de-thi-thu-tot-nghiep-thpt-2026-mon-toan-truong-thpt-ngo-quyen-tp-hcm.html",
  },
  {
    title: "Lời giải đề thi thử của các Sở GD&ĐT",
    kind: "Đề thi thử", year: 2025, source: "TOANMATH",
    note: "Tuyển tập các đề thi thử năm 2025 có lời giải chi tiết.",
    url: "https://toanmath.com/2025/05/loi-giai-chi-tiet-de-thi-thu-tot-nghiep-thpt-2025-mon-toan-cua-cac-so-gddt.html",
  },
  {
    title: "130 đề ôn thi tốt nghiệp THPT",
    kind: "Bộ đề ôn tập", year: 2026, source: "TOANMATH",
    note: "Tuyển tập có đáp án do Bùi Tịnh Minh Lâm biên soạn và sưu tầm.",
    url: "https://toanmath.com/2026/01/bo-130-de-on-thi-thpt-quoc-gia-mon-toan-nam-hoc-2025-2026-co-dap-an.html",
  },
  {
    title: "Nguyên hàm, tích phân và ứng dụng",
    kind: "Chuyên đề", year: null, source: "Phan Nhật Linh · TOANMATH",
    note: "Lý thuyết, phương pháp giải và bài tập ứng dụng thực tế.",
    url: "https://toanmath.com/2024/10/chuyen-de-nguyen-ham-tich-phan-va-ung-dung-toan-12-phan-nhat-linh.html",
  },
  {
    title: "Tích phân và các phương pháp tính",
    kind: "Chuyên đề", year: null, source: "Minh Đi Giải Đề · TOANMATH",
    note: "Bài tập phân dạng, có đáp án và hướng dẫn giải.",
    url: "https://toanmath.com/2026/09/chuyen-de-tich-phan-va-cac-phuong-phap-tinh-tich-phan.html",
  },
  {
    title: "Toán thực tế lớp 12",
    kind: "Chuyên đề", year: null, source: "Huỳnh Văn Ánh · TOANMATH",
    note: "Ứng dụng đạo hàm, vectơ, tọa độ Oxyz, xác suất có điều kiện và các chủ đề khác.",
    url: "https://toanmath.com/2025/07/chuyen-de-toan-thuc-te-mon-toan-12-huynh-van-anh.html",
  },
  {
    title: "Ứng dụng đạo hàm để khảo sát và vẽ đồ thị",
    kind: "Chuyên đề", year: null, source: "Lê Minh Kha · TOANMATH",
    note: "Kiến thức, ví dụ và bài tập về cực trị, tính đơn điệu và đồ thị hàm số.",
    url: "https://toanmath.com/2026/06/chuyen-de-ung-dung-dao-ham-de-khao-sat-va-ve-do-thi-ham-so-le-minh-kha.html",
  },
  {
    title: "Vectơ và hệ trục tọa độ trong không gian",
    kind: "Chuyên đề", year: null, source: "Lê Minh Kha · TOANMATH",
    note: "Bài tập về tọa độ, phép toán vectơ và đề ôn tập chương.",
    url: "https://toanmath.com/2026/07/chuyen-de-vecto-va-he-truc-toa-do-trong-khong-gian-toan-12-le-minh-kha.html",
  },
  {
    title: "Xác suất có điều kiện",
    kind: "Chuyên đề", year: null, source: "Lê Bá Bảo · TOANMATH",
    note: "Lý thuyết, đề ôn tập và lời giải về xác suất toàn phần và công thức Bayes.",
    url: "https://toanmath.com/2026/03/he-thong-dang-toan-va-de-on-tap-chuyen-de-xac-suat-co-dieu-kien-toan-12.html",
  },
];

const quizzes = [
  {
    title: "Đạo hàm & khảo sát hàm số",
    questions: [
      { prompt: "Hàm số f(x) = x³ − 3x đồng biến trên khoảng nào?", options: ["(−1; 1)", "(1; +∞)", "(−∞; 1)", "(0; 1)"], correct: 1, explain: "f′(x) = 3(x² − 1) > 0 khi x < −1 hoặc x > 1." },
      { prompt: "Giá trị lớn nhất của g(x) = −x² + 4x + 1 trên [0; 3] là bao nhiêu?", options: ["1", "4", "5", "6"], correct: 2, explain: "g(x) = 5 − (x − 2)² nên giá trị lớn nhất là 5, đạt tại x = 2." },
      { prompt: "Tiệm cận ngang của đồ thị y = (2x − 1)/(x + 3) là đường thẳng nào?", options: ["y = 2", "x = 2", "y = −3", "x = −3"], correct: 0, explain: "Khi x tiến ra vô cực, tỉ số tiến đến 2, là tỉ số các hệ số bậc cao nhất." },
    ],
  },
  {
    title: "Nguyên hàm & tích phân",
    questions: [
      { prompt: "Họ nguyên hàm của f(x) = 6x² − 2 là gì?", options: ["12x + C", "6x³ − 2x + C", "2x³ − 2 + C", "2x³ − 2x + C"], correct: 3, explain: "Lấy nguyên hàm từng hạng tử. Đạo hàm của 2x³ − 2x bằng 6x² − 2." },
      { prompt: "Tích phân của 2x + 1 trên đoạn [0; 2] bằng bao nhiêu?", options: ["2", "4", "6", "8"], correct: 2, explain: "Một nguyên hàm là x² + x. Thay hai cận rồi lấy hiệu, ta được 6 − 0 = 6." },
      { prompt: "Diện tích giữa đồ thị y = x và trục hoành trên đoạn [−1; 1] bằng bao nhiêu?", options: ["0", "1", "2", "1/2"], correct: 1, explain: "Tích phân diện tích dùng |x|. Hai tam giác vuông có cạnh góc vuông dài 1 nên tổng diện tích bằng 1." },
    ],
  },
  {
    title: "Tọa độ Oxyz & xác suất",
    questions: [
      { prompt: "Cho A(1; 2; 0) và B(3; 1; 2). Tọa độ vectơ AB là gì?", options: ["(2; −1; 2)", "(4; 3; 2)", "(−2; 1; −2)", "(2; 1; 2)"], correct: 0, explain: "Lấy tọa độ điểm cuối B trừ tọa độ điểm đầu A theo từng trục." },
      { prompt: "Một vectơ pháp tuyến của mặt phẳng 2x − y + 3z + 4 = 0 là vectơ nào?", options: ["(2; 1; 3)", "(2; −1; 4)", "(2; −1; 3)", "(1; 3; 4)"], correct: 2, explain: "Các hệ số của x, y, z lần lượt là 2, −1 và 3. Hằng số 4 không thuộc vectơ pháp tuyến." },
      { prompt: "Biết P(B) = 0,5 và P(A ∩ B) = 0,2. Xác suất P(A | B) bằng bao nhiêu?", options: ["0,1", "0,25", "0,3", "0,4"], correct: 3, explain: "P(A | B) = P(A ∩ B) / P(B) = 0,2 / 0,5 = 0,4." },
    ],
  },
];
