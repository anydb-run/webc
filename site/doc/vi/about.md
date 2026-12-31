# Về WebC

WebC bao gồm các gói nguyên ngữ cốt lõi `@webc.site/*` và các mô-đun có thể phân phối `ui/`, tuân thủ ranh giới kiến trúc "xuất trực tiếp nội dung tĩnh có thể SEO, khả năng tương tác được thủy hợp theo từng đảo".

## Xác minh kết xuất công thức theo yêu cầu

Trang này chứa công thức toán học, máy chủ xây dựng và phát triển sẽ tự động nhận diện và tiêm theo yêu cầu bảng kiểu phông chữ toán học được cấu hình trong `site.nt` (`m.css` độc lập của `18s`) cùng các thẻ MathML gốc; các trang không chứa công thức sẽ không phát sinh chi phí tải tập lệnh công thức hay phông chữ nào.

Phương trình năng lượng nội dòng $E = mc^2$ và công thức lực nâng $L = \frac{1}{2}\rho v^2 S C_L$, cùng tích phân Gauss:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Phân tầng kiến trúc

| Tầng | Thư mục | Trách nhiệm |
| :--- | :--- | :--- |
| Nguyên ngữ tầng dưới | `pkg/` | Nguyên ngữ Web DOM, i18n thời điểm biên dịch, Rsbuild, công cụ SSG |
| Mô-đun có thể phân phối | `ui/` | Nguyên ngữ kiểu dáng, công cụ JS thuần, thành phần tương tác, Markdown không chính quy và MathML |
| Lắp ráp cụm trang | `site/` | Quy tắc định tuyến `site.nt`, mẫu khung Pug, đảo động nhẹ |
