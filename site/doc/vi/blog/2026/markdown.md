---
title: Thiết kế máy trạng thái không regex cho Markdown và MathML theo yêu cầu
date: 2026-12-02T10:00:00Z
---

# Thiết kế máy trạng thái không regex cho Markdown và MathML theo yêu cầu

Để kiểm soát dung lượng gói trang đầu và loại bỏ chi phí quay lui của regex phức tạp, chúng tôi triển khai hoàn toàn việc phân tích cú pháp dựa trên máy trạng thái mã ký tự trong `ui/markdown`, đồng thời tải trễ `ui/math` theo yêu cầu khi có công thức.

## Quy trình cốt lõi

1. Quét dòng đầu và tách các cặp khóa-giá trị Frontmatter, giữ lại tiêu đề và siêu dữ liệu ngày tháng của tài liệu gốc
2. Máy trạng thái cấp khối nhận dạng tiêu đề, bảng GFM, danh sách tác vụ, GitHub Alert và khối công thức `$$...$$`
3. Quét dòng trong nhận dạng mã dấu ngoặc ngược, liên kết, nhấn mạnh và công thức dòng `$...$`, đồng thời xuất ra cờ `has_math`
4. Sau khi làm sạch an toàn XSS và lọc các thẻ cùng thuộc tính giao thức nguy hiểm, tải `ui/math` và phông chữ `math.woff2` tự lưu trữ theo yêu cầu
