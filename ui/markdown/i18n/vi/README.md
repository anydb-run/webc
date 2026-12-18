# Trình phân tích Markdown bằng máy trạng thái không dùng chính quy

Trình phân tích và biên dịch Markdown CommonMark / GFM / Frontmatter / Math thành HTML được triển khai bằng máy trạng thái JS thuần, lõi phân tích không dùng biểu thức chính quy, tích hợp sẵn bộ lọc HTML an toàn đồng cấu và nhập động `ui/math` để render công thức khi cần.

## Cách sử dụng

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Render bất đồng bộ: chỉ tải động ui/math và phông WOFF2 khi phát hiện có công thức toán
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Phân tích và render đồng bộ
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Tính năng

- Máy trạng thái thuần ký tự không dùng chính quy, tương thích trình duyệt, Node và Bun
- Hỗ trợ Frontmatter (chỉ nhận diện `tag`, `date`, `author`, `publish`, đều có thể bỏ qua; `tag: #a #b` hoặc dạng danh sách, các trang có `publish: false` sẽ bị bỏ qua khi xây dựng, tiêu đề chỉ lấy H1 đầu tiên), bảng GFM, ô đánh dấu tác vụ, khối trích dẫn GitHub Alert, TOC với neo tiêu đề
- Tích hợp bộ lọc XSS bằng máy trạng thái đồng cấu (chặn `javascript:`, `vbscript:`, `data:` không phải ảnh và thẻ/sự kiện nguy hiểm)
- Tự động phân biệt giá `$100` với công thức nội dòng `$E=mc^2$` / `$$...$$`, nhập động `../math/_.js` khi cần
