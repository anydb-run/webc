# math: chuyển đổi LaTeX gọn nhẹ sang MathML gốc và tải phông chữ theo yêu cầu

Dùng JS thuần để biên dịch công thức LaTeX thành MathML gốc. Chia sẻ với [Markdown](../../../markdown/i18n/zh/README.md) logic quét ký tự, ghép cặp dấu ngoặc và xử lý ký tự thoát của [scan](../../../scan/i18n/zh/README.md), không phụ thuộc thư viện phân tích cú pháp bên thứ ba.

## Các điểm chính khi tích hợp

Gọi tối thiểu `mathml(tex)` để trả về chuỗi HTML của công thức trong dòng. Nếu cần công thức đứng riêng một dòng, truyền `true` làm tham số thứ hai. Ở phía trình duyệt có thể dùng `mathFontEnsure(url)` để tải phông chữ; đối với trang tĩnh, dùng `mathHeadHtml(url)` để tạo nội dung phần đầu trang.

## Cách sử dụng

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Tạo trang tĩnh (SSG): chỉ các trang chứa công thức mới chèn thẻ phần đầu trang theo cấu hình site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Tính năng

- Phân tích và xuất ra từng biểu thức cấp cao nhất, giữ lại mã nguồn công thức trong `<annotation encoding="application/x-tex">`
- Hỗ trợ chỉ số trên/dưới, phân số, căn thức, ma trận, `cases`, `align`, chữ Hy Lạp và toán tử giải tích
- Khi nhập mô-đun, `18s@0.2.26/m.css` được tải động tự động. Trang web có thể ghi đè cấu hình thông qua `math.font` trong `site.nt`; các trang không chứa công thức sẽ không phát sinh chi phí phông chữ hay tập lệnh.

## Tham số và xuất

- Xuất mặc định `mathml(tex, block = false)`: `tex` là mã nguồn LaTeX, khi `block` có giá trị `true` sẽ thêm `display="block"`, trả về chuỗi MathML gốc.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: chèn bảng kiểu phông chữ và quy tắc định dạng cơ bản vào tài liệu. Nếu thiếu `doc`, hàm trả về `false`. Lần chèn đầu tiên trả về `true`; nếu đã tồn tại hoặc đã có bảng kiểu cùng nội dung thì trả về `false`. Khi truyền `css_url` khác, địa chỉ liên kết hiện có sẽ được cập nhật.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: tạo chuỗi `<link data-webc-math>` và `<style data-webc-math>` nội tuyến dùng cho phần đầu trang tĩnh.
- Xuất các hằng số `MATH_CSS`, `MATH_CSS_URL` và `MATH_FONT_FAMILY`, lần lượt cung cấp quy tắc định dạng cơ bản, địa chỉ phông chữ mặc định và tên họ phông chữ `m`.
