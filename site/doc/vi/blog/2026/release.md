---
title: Phát hành WebC SSG và động cơ Markdown không regex
date: 2026-12-06T12:00:00Z
---

# Phát hành WebC SSG và động cơ Markdown không regex

Hôm nay, chúng tôi chính thức ra mắt động cơ tạo trang tĩnh `@webc.site/site` cùng quy trình kết xuất Markdown / MathML máy trạng thái không regex do chính chúng tôi phát triển.

## Nâng cấp kiến trúc lần này

- Cấu hình khai báo `site.nt` điều khiển xây dựng HTML tĩnh đa ngôn ngữ, trang stub chuyển ngôn ngữ (`< 1.5KB`) và xuất Sitemap / RSS
- Máy trạng thái thuần ký tự phân tích CommonMark, bảng GFM, danh sách tác vụ, GitHub Alert và nhận diện công thức `$...$` / `$$...$$`
- Tự động tạo bộ biểu tượng RealFavicon đầy đủ (bộ đệm `.favicon.hash` bỏ qua raster hóa trùng lặp) và đăng ký RSS đa kênh theo ngôn ngữ dựa trên `history.csv`
- Thành phần điều hướng phía trên thích ứng `ui/Side` và `ui/NavMenu`, hỗ trợ cả xuất trực tiếp liên kết SEO lẫn tương tác ngăn kéo cử chỉ trên di động
