# Thành phần render Markdown nhẹ và an toàn

Render văn bản Markdown thành các nút bố cục liền mạch trên canvas, lọc bỏ các giao thức liên kết nguy hiểm và nhúng khối mã `Code` cùng nút sao chép.

## Các điểm chính khi tích hợp

Chỉ cần truyền vào container và văn bản Markdown là có thể hiển thị nội dung chính; các khối mã và nút sao chép sẽ được gắn bởi component. Nếu bên gọi đã tạo sẵn HTML tĩnh, hãy sử dụng `mdHydrate(root)` để tiếp quản các khối mã, tránh render lại nội dung chính.

## Ví dụ sử dụng

```js
const [setMd, unmount] = Md(host, '# Tiêu đề\n\nNội dung chính')
```

Văn bản mã sẽ được hiển thị ngay lập tức. Khi gặp khối mã, hệ thống sẽ tải `Code` và `Copy`; trong thời gian chờ, góc trên bên phải sẽ hiển thị chữ `Load` cỡ nhỏ. Ngay cả khi tải thất bại, người dùng vẫn có thể chọn văn bản thủ công. Tạo tùy chọn render thông qua `mdOptions()` của [markdown](https://webc.site/zh/ui/markdown) và truyền vào tham số thứ tư. Gọi `setMd(next_md, next_opt)` để cập nhật nội dung; khi gỡ bỏ, gọi `unmount()`.

## Tham số và giá trị xuất

- Hàm xuất mặc định `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: gắn container tài liệu và trả về `[setMd, unmount]`. `setMd(next_md, next_opt)` dùng để thay thế nội dung chính và các tùy chọn.
- `codeMount(host, code, lang)` cho phép tùy chỉnh khối mã. `host` là nút giữ chỗ cho khối mã, `code` là văn bản mã, và `lang` là định danh ngôn ngữ của fence. Phần tử thứ hai trong giá trị trả về được dùng làm hàm gỡ bỏ. Nếu bỏ qua, hệ thống sẽ sử dụng `Code` và nút sao chép tích hợp sẵn.
- `opt` chấp nhận các tùy chọn render của [markdown](https://webc.site/zh/ui/markdown), bao gồm `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` và `font_url`.
- Hàm callback tùy chọn `onTitle(title)` sẽ nhận được tiêu đề cấp một của dòng đầu tiên mỗi khi render lần đầu hoặc mỗi khi thay thế nội dung chính. Nếu không có tiêu đề, hàm sẽ nhận một chuỗi rỗng. Có thể dùng trực tiếp để cập nhật tiêu đề của hộp thoại.
- Nếu chỉ cần đọc tiêu đề và siêu dữ liệu, hãy nhập `mdBrief` từ `@webc.site/ui/markdown.js` để tránh tải các kiểu dáng của component.
- Hàm xuất có tên `mdSplit(md_text = '')`: trích xuất tiêu đề `# ` đầu tiên làm phần tóm tắt, trả về `[brief, body, meta]`.
- Hàm xuất có tên `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: render trực tiếp nội dung vào nút được chỉ định và trả về hàm dọn dẹp.
- Đặt tên và xuất hàm `mdHydrate(root)`: tự động bao bọc các khối mã `pre.MdCode` được render tĩnh bằng một container và gắn nút `Copy` để sao chép, trả về hàm hủy gắn kết
