---
date: 2026-12-06T12:00:00Z
tag: #ssg #markdown
---

# Phát hành WebC SSG và động cơ Markdown không regex

Hôm nay, chúng tôi chính thức ra mắt động cơ tạo trang tĩnh `@webc.site/site` cùng quy trình kết xuất Markdown / MathML máy trạng thái không regex do chính chúng tôi phát triển.

## Nâng cấp kiến trúc lần này

- Cấu hình khai báo `site.nt` điều khiển xây dựng HTML tĩnh đa ngôn ngữ, trang stub chuyển ngôn ngữ (`< 1.5KB`) và xuất Sitemap / RSS
- Máy trạng thái thuần ký tự phân tích CommonMark, bảng GFM, danh sách tác vụ, GitHub Alert và nhận diện công thức `$...$` / `$$...$$`
- Tự động tạo toàn bộ bộ biểu tượng RealFavicon (tóm tắt bộ nhớ đệm biểu tượng, bỏ qua quá trình raster hóa lặp lại) và đăng ký RSS đa ngôn ngữ theo từng kênh dựa trên `history.csv`
- Thành phần điều hướng phía trên thích ứng `ui/Side` và `ui/NavMenu`, hỗ trợ cả xuất trực tiếp liên kết SEO lẫn tương tác ngăn kéo cử chỉ trên di động
