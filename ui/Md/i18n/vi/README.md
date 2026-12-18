# Thành phần render Markdown nhẹ và an toàn

Render văn bản Markdown thành các nút bố cục liền mạch trên canvas, lọc bỏ các giao thức liên kết nguy hiểm và nhúng khối mã `Code` cùng nút sao chép.

## Ví dụ sử dụng

```js
const [setMd, unmount] = Md(host, '# Tiêu đề\n\nNội dung chính')
```

## Tham số và giá trị xuất

- Xuất mặc định `Md(dom, md_text)`: gắn vào container tài liệu và trả về `[setMd, unmount]`
- Xuất có tên `mdSplit(md_text)`: trích xuất dòng đầu tiên `# ` làm phần giới thiệu, trả về `[brief, body]`
- Xuất có tên `mdRender(host, md_text)`: render trực tiếp nội dung vào nút được chỉ định và trả về hàm dọn dẹp
- Đặt tên và xuất hàm `mdHydrate(root)`: tự động bao bọc các khối mã `pre.MdCode` được render tĩnh bằng một container và gắn nút `Copy` để sao chép, trả về hàm hủy gắn kết
