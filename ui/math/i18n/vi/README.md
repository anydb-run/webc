# math: chuyển đổi LaTeX gọn nhẹ sang MathML gốc và tải phông chữ theo yêu cầu

Trình phân tích và biên dịch công thức toán học LaTeX sang MathML gốc, triển khai hoàn toàn bằng JS không phụ thuộc thư viện, tích hợp sẵn phông chữ Latin Modern Math WOFF2 tự lưu trữ cùng công cụ chèn theo yêu cầu.

## Cách sử dụng

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Chèn @font-face và kiểu định dạng theo yêu cầu ở phía client
mathFontEnsure()

// Khi tạo trang tĩnh (SSG), chỉ chèn thẻ vào phần đầu của các trang có chứa công thức
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Tính năng

- Biên dịch từ vựng và AST xuất ra thẻ gốc `<math>`, `semantics` và `<annotation encoding="application/x-tex">`
- Hỗ trợ chỉ số trên/dưới, phân số, căn thức, ma trận, `cases`, `align`, chữ Hy Lạp và toán tử giải tích
- Tự lưu trữ `font/math.woff2` (Latin Modern Math), kết hợp với `ui/markdown` để tải động theo yêu cầu; trang không chứa công thức không tốn chi phí phông chữ và script
