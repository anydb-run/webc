# Ô nhập liệu nhãn nổi dạng thủy tinh lỏng

Ô nhập liệu nhãn nổi được triển khai hoàn toàn bằng CSS; khi chưa nhập, nhãn được căn giữa đóng vai trò gợi ý giữ chỗ, khi tập trung hoặc đã có nội dung, nhãn sẽ thu nhỏ và trôi lên thành nhãn trên cùng một cách mượt mà; đồng thời xuất ra hàm gắn nhẹ để làm mới nhãn và gợi ý tại chỗ khi chuyển ngôn ngữ mà không làm mất nội dung nhập và trạng thái tập trung.

## Các điểm chính khi tích hợp

Việc gắn chỉ cần container. Mặc định sẽ tạo một ô văn bản trống. `init(label, hint?)` thiết lập nhãn nổi và gợi ý khi tập trung chỉ một lần; giá trị nhập, trạng thái bắt buộc và trạng thái vô hiệu hóa được điều khiển trực tiếp thông qua ô nhập gốc. Gọi `unmount()` trước khi xóa biểu mẫu.

Mật khẩu có thể sử dụng [InputPassword](https://webc.site/zh/ui/InputPassword), mã xác minh có thể sử dụng [InputCode](https://webc.site/zh/ui/InputCode). Cả ô mật khẩu và ô mã xác minh liên kết với tài khoản hiện có đều trả về `[input, init, unmount]`.

## Ví dụ sử dụng

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

Trang HTML tĩnh cũng có thể trực tiếp viết cấu trúc sau để tái sử dụng kiểu CSS thuần:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Giao diện và tham số

- `Input(dom, val = '', type = 'text', cls = '')`: Gắn `<label class="Input">` vào `dom` và trả về `[ipt, init, unmount]`
- `ipt`: phần tử `<input>` gốc, có thể trực tiếp đọc/ghi `.value` hoặc đặt `.disabled = true`
- `init(label, hint?)` cập nhật nội dung tại chỗ, giữ nguyên nội dung nhập và tiêu điểm. Khi bỏ qua gợi ý, sẽ xóa gợi ý cũ nhưng vẫn giữ lại khoảng trống cần thiết cho việc chuyển đổi trạng thái CSS.
- `unmount()`: gỡ bỏ nút và dọn dẹp

## Giải thích lớp kiểu và trạng thái

- `.Input`: ô nhập liệu nhãn nổi dạng thủy tinh lỏng cao `52px` mặc định, hỗ trợ định vị logic RTL và vòng hào quang tập trung khi rê chuột
- `.Input.Sm`: phiên bản nhỏ gọn cao `42px` với góc bo `10px`, phù hợp cho thanh công cụ và dòng biểu mẫu kết hợp
- `.Input.Mono`: nội dung nhập chuyển sang phông chữ đơn cách `--font-mono`, nhãn vẫn giữ phông không chân thông thường
- `.Input.Err`: trạng thái xác thực lỗi, viền, vòng hào quang tập trung, con trỏ và nhãn nổi đều chuyển sang màu đỏ cảnh báo
- `input:disabled`: tự động hiển thị nền xám mờ ở trạng thái vô hiệu hóa cùng con trỏ bị vô hiệu

## Ô nhập kết hợp

- `.InputStack` sắp xếp các điều khiển biểu mẫu theo chiều dọc, giúp thông báo lỗi xuất hiện ngay sau ô nhập tương ứng. Có thể thay đổi khoảng cách thông qua `--input-gap`.
- `.InputRow` giúp ô nhập hiển thị ngang hàng với các điều khiển như bộ chọn mã vùng, nút mã xác minh, v.v., trong đó ô nhập chiếm toàn bộ chiều rộng còn lại.
- Mặc định nhập `inputAction` từ `Input/action.js`, sử dụng cùng với [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` trả về `{ input, init, row, button, unmount }`. Truyền tên lớp biểu tượng cho nút, sau đó thiết lập tên hỗ trợ tiếp cận và hành vi nhấp chuột cho nút. Công cụ chuyển đổi hiển thị mật khẩu và bộ chọn ngày đều sử dụng cùng một cấu trúc này.
- Sau khi thêm `.InputGroup` vào hàng kết hợp, thông báo lỗi sẽ được đặt bên dưới toàn bộ hàng. Bộ chọn mã vùng, nút mã xác minh và công cụ chuyển đổi hiển thị mật khẩu sẽ vẫn giữ nguyên vị trí.

## Thông báo lỗi

Ẩn thông báo cũ khi đang nhập. Nội dung đã điền sẽ được kiểm tra định dạng khi mất tập trung; các trường bắt buộc còn trống sẽ được nhắc nhở khi gửi hoặc khi gọi `reportValidity()`. Khi nhiều trường cùng lúc có lỗi, tiêu điểm sẽ quay về trường lỗi đầu tiên. Thông báo được liên kết với ô nhập thông qua `aria-errormessage`, đồng thời giữ nguyên `aria-describedby` đã có.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Tên người dùng không được chứa @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Tên người dùng')
inputRequired(name)
```

- `inputRequired(input)` thiết lập trường bắt buộc. Đối với ô văn bản thông thường không có định dạng tùy chỉnh, nó còn chặn cả nội dung chỉ gồm khoảng trắng. Mật khẩu vẫn giữ lại các khoảng trắng do người dùng nhập.
- `inputValidity(input, message, show?)` cập nhật ngay lập tức xác thực gốc và trả về thông báo hiện đang hiển thị. Truyền `false` khi đang nhập để tạm hoãn hiển thị; truyền `true` trong các trường hợp cần nhắc nhở ngay lập tức như chọn sai tệp. Khi chuyển đổi ngôn ngữ, bỏ qua tham số thứ ba để giữ nguyên trạng thái hiển thị. Chuỗi rỗng sẽ xóa lỗi tùy chỉnh, trong khi các kiểm tra bắt buộc và định dạng gốc vẫn có hiệu lực.
- `Input` tự động liên kết thông báo. Đối với các điều khiển gốc độc lập, có thể gọi `const unbind = inputFeedback(input)` sau khi gắn, ví dụ như bộ chọn tệp ảnh đại diện. Gọi `unbind()` trước khi xóa.
- Kết quả được quyết định bởi nhiều trường có thể sử dụng `errorBox('EditError')` để tạo một nút thông báo cấp biểu mẫu. Biểu mẫu sẽ ghi nội dung vào nút này khi thất bại, và xóa sạch khi nhập lại hoặc thử lại. Lỗi mạng và lỗi lưu không làm thay đổi trạng thái hợp lệ gốc của các trường.
