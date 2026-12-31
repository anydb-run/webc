---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Thiết kế máy trạng thái không regex cho Markdown và MathML theo yêu cầu

Để kiểm soát dung lượng gói trang đầu và loại bỏ chi phí quay lui của regex phức tạp, chúng tôi triển khai hoàn toàn việc phân tích cú pháp dựa trên máy trạng thái mã ký tự trong `ui/markdown`, đồng thời tải trễ `ui/math` theo yêu cầu khi có công thức.

## Quy trình cốt lõi

1. Quét dòng đầu và tách các cặp khóa-giá trị Frontmatter, giữ lại tiêu đề và siêu dữ liệu ngày tháng của tài liệu gốc
2. Máy trạng thái cấp khối nhận dạng tiêu đề, bảng GFM, danh sách tác vụ, GitHub Alert và khối công thức `$$...$$`
3. Quét dòng trong nhận dạng mã dấu ngoặc ngược, liên kết, nhấn mạnh và công thức dòng `$...$`, đồng thời xuất ra cờ `has_math`
4. Sau khi làm sạch và lọc các thẻ nguy hiểm cùng thuộc tính giao thức để bảo vệ chống XSS, tùy theo nhu cầu hãy nhập `ui/math` để tải động bảng kiểu phông chữ toán học `18s` (có thể cấu hình trong `math.font` của `site.nt`)
