# Trình phân tích Markdown bằng máy trạng thái không dùng chính quy

Trình phân tích và biên dịch Markdown CommonMark / GFM / Frontmatter / Math thành HTML được triển khai bằng máy trạng thái JS thuần, lõi phân tích không dùng biểu thức chính quy, tích hợp sẵn bộ lọc HTML an toàn đồng cấu và nhập động `ui/math` để render công thức khi cần.

## Cách sử dụng

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` và `toHtml(md_text, opt)` dùng chung các tùy chọn kết xuất. Mỗi lần gọi `mdOptions()` sẽ tạo một thực thể độc lập.

- `setBreaks`, `setStripH1`, `setHeadingIds`, `setExtBlank` lần lượt kiểm soát việc xuống dòng, xóa tiêu đề cấp 1, tạo ID cho tiêu đề và mở liên kết ngoài trong cửa sổ mới.
- `setPrefix(href_prefix, src_prefix = '')` thiết lập đồng thời tiền tố cho liên kết và tài nguyên; khi tiền tố tài nguyên trống, hệ thống sẽ tái sử dụng tiền tố liên kết.
- `setHrefResolve(resolve)` thiết lập hàm phân giải liên kết tùy chỉnh với chữ ký `resolve(raw, is_img)`, trong đó `is_img` dùng để phân biệt địa chỉ hình ảnh. Nếu trả về chuỗi khác rỗng, giá trị này sẽ được ưu tiên sử dụng; nếu trả về giá trị rỗng, hệ thống sẽ quay về cách ghép nối bằng tiền tố.
- `setMathRender(render)` chèn hàm kết xuất công thức với chữ ký `render(tex, display)`, trong đó `display` là true khi kết xuất công thức dạng khối. Nếu bị bỏ qua, hệ thống sẽ trả về MathML mặc định.
- `setMathFont(url)` chỉ định bảng kiểu phông chữ cần tải khi kết xuất bất đồng bộ; chuỗi rỗng sẽ tắt việc tải phông chữ.
- `parse(md_text = '')` trả về AST dạng khối, `meta` và `has_math`. `mdBrief(md_text = '')` trả về `[title, body, meta]`. `render(md_text = '', opt?)` và `toHtml(md_text = '', opt?)` trả về `{ html, title, desc, toc_li, meta, has_math }`.

## Tính năng

- Máy trạng thái thuần ký tự không dùng chính quy, tương thích trình duyệt, Node và Bun
- Hỗ trợ Frontmatter (chỉ nhận diện `tag`, `date`, `author`, `publish`, đều có thể lược bỏ; `tag` hỗ trợ `#a #b` hoặc dạng danh sách; trang đánh dấu `publish: false` xem trước như bản nháp ở chế độ phát triển, bỏ qua khi build bản phát hành; tiêu đề chỉ lấy H1 đầu tiên), bảng GFM, hộp kiểm tra tác vụ, khối trích dẫn GitHub Alert, TOC anchor tiêu đề
- Tích hợp bộ lọc XSS bằng máy trạng thái đồng cấu (chặn `javascript:`, `vbscript:`, `data:` không phải ảnh và thẻ/sự kiện nguy hiểm)
- Tự động phân biệt giá `$100` với công thức nội dòng `$E=mc^2$` / `$$...$$`, nhập động `../math/_.js` khi cần
