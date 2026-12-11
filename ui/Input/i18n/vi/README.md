# Ô nhập liệu nhãn nổi dạng thủy tinh lỏng

Ô nhập liệu nhãn nổi được triển khai hoàn toàn bằng CSS; khi chưa nhập, nhãn được căn giữa đóng vai trò gợi ý giữ chỗ, khi tập trung hoặc đã có nội dung, nhãn sẽ thu nhỏ và trôi lên thành nhãn trên cùng một cách mượt mà; đồng thời xuất ra hàm gắn nhẹ để làm mới nhãn và gợi ý tại chỗ khi chuyển ngôn ngữ mà không làm mất nội dung nhập và trạng thái tập trung.

## Ví dụ sử dụng

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

Trang HTML tĩnh cũng có thể trực tiếp viết cấu trúc sau để tái sử dụng kiểu CSS thuần:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Giao diện và tham số

- `Input(dom, val = '', type = 'text', cls = '')`: gắn `<label class="Input">` vào `dom` và trả về `[ipt, set, unmount]`
- `ipt`: phần tử `<input>` gốc, có thể trực tiếp đọc/ghi `.value` hoặc đặt `.disabled = true`
- `set(label, hint?)`: cập nhật văn bản nhãn nổi tại chỗ; khi truyền `hint` sẽ đồng thời cập nhật gợi ý phụ khi tập trung (nếu không truyền hoặc giá trị rỗng thì tự động giữ `' '` để kích hoạt chuyển đổi trạng thái CSS)
- `unmount()`: gỡ bỏ nút và dọn dẹp

## Giải thích lớp kiểu và trạng thái

- `.Input`: ô nhập liệu nhãn nổi dạng thủy tinh lỏng cao `52px` mặc định, hỗ trợ định vị logic RTL và vòng hào quang tập trung khi rê chuột
- `.Input.Sm`: phiên bản nhỏ gọn cao `42px` với góc bo `10px`, phù hợp cho thanh công cụ và dòng biểu mẫu kết hợp
- `.Input.Mono`: nội dung nhập chuyển sang phông chữ đơn cách `--font-mono`, nhãn vẫn giữ phông không chân thông thường
- `.Input.Err`: trạng thái xác thực lỗi, viền, vòng hào quang tập trung, con trỏ và nhãn nổi đều chuyển sang màu đỏ cảnh báo
- `input:disabled`: tự động hiển thị nền xám mờ ở trạng thái vô hiệu hóa cùng con trỏ bị vô hiệu
