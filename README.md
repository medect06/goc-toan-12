# Góc Toán 12

Thư viện đề ôn thi tốt nghiệp THPT và tài liệu lớp 12. Mục ôn theo chương bám vào sáu chương của SGK Toán 12 Kết nối tri thức với cuộc sống. Mỗi chương có lý thuyết, công thức, dạng bài, một đề bài chọn lọc và lời giải. Học sinh có thể lọc tài liệu theo loại, năm thi, tìm bằng từ khóa không dấu và làm bài luyện có chấm điểm. Web chạy trực tiếp trong trình duyệt, không cần tài khoản, máy chủ ứng dụng hay bước build.

## Chạy trên máy

Mở `index.html` trong trình duyệt. Có thể phục vụ qua HTTP để kiểm tra đường dẫn như trên GitHub Pages.

```powershell
python -m http.server 8000
```

Truy cập `http://localhost:8000`. Kiểm tra cú pháp JavaScript bằng `node --check catalog.js` và `node --check app.js`.

## Bổ sung đề

Mỗi mục trong `catalog.js` có tên, loại, năm thi (hoặc `null`), nguồn, mô tả ngắn và URL công khai. Đề và tài liệu được mở trên trang nguồn. Các PDF sưu tầm trong thư mục làm việc không nằm trong kho mã. Các câu hỏi thuộc mục luyện nhanh có 4 lựa chọn, chỉ số đáp án bắt đầu từ 0 và lời giải.

## Triển khai

Trong repository GitHub, mở **Settings → Pages**. Chọn **Deploy from a branch**, nhánh `main` và thư mục `/(root)`. GitHub hiển thị URL chia sẻ sau khi hoàn tất. [Hướng dẫn chính thức](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Nguồn tham khảo thiết kế

- Hệ thống giao diện cho nội dung học tập và cách dùng các thành phần. [Khan Academy Design System Guidelines](https://github.com/Khan/design-system-guidelines)
- Bố cục linh hoạt trên điện thoại, nhãn tìm kiếm và khả năng truy cập. [U.S. Web Design System](https://github.com/uswds/uswds)
- Ví dụ về điều hướng bàn phím, ngữ nghĩa và trạng thái focus. [W3C ARIA Authoring Practices](https://github.com/w3c/aria-practices)
