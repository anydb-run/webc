# Thiết lập tài khoản kết hợp theo nhu cầu

Dùng `init(load)` để tạo trang thiết lập, `push` các trường theo thứ tự hiển thị. Mỗi instance được cấu hình độc lập, trường nào chưa thêm sẽ không hiển thị. Cấu hình tối thiểu chỉ cần một trường.

```js
const settings = init(load).push(nameField(rename))
```

Khi mở trang thiết lập, trước tiên hiển thị `Load`, sau khi dữ liệu sẵn sàng thì hiển thị tổng quan. Chỉ tải menu và hộp xác nhận xóa khi mở danh sách liên hệ, trong khi tải hiển thị `Load`. Chỉ tải thành phần nhập số điện thoại, mã xác minh, mật khẩu hoặc cắt ghép ảnh khi vào trang chỉnh sửa. Trong thời gian chờ vẫn có thể quay lại, kết quả đến muộn sẽ không ghi đè trang hiện tại.

Công tắc「Đã có ảnh đại diện」trong demo dùng để so sánh hai lối vào: tải lên và cắt ghép. Tắt rồi bật lại sẽ khôi phục ảnh đại diện đã lưu lần trước. Công tắc chỉ ảnh hưởng đến demo; khi tích hợp thực tế, địa chỉ ảnh đại diện trong hồ sơ sẽ quyết định trạng thái hiển thị.

## Các trường kết hợp

`push(...field_li)` trả về cùng một hàm gắn, hỗ trợ gọi chuỗi. Thêm trường trong khi trang đang mở, các giá trị đã nhập và bộ đếm ngược mã xác minh sẽ được giữ nguyên.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` là `init` của [Auth](https://webc.site/zh/ui/Auth). Cũng có thể gọi trực tiếp `const unmount = settings(dom, uid, onSaved, onBack)`. Khi truyền `onBack`, trang chính hiển thị nút quay lại. Sau khi lưu thành công, gọi `onSaved` (tùy chọn) để thông báo bên ngoài cập nhật danh sách tài khoản. Khi rời trang, gọi `unmount()`.

## Cách chỉnh sửa

- Khi chưa có ảnh đại diện, hiển thị「Ảnh đại diện」, nhấn vào chữ hoặc bút chì để chọn ảnh. Khi đã có ảnh đại diện, nhấn vào ảnh hoặc bút chì để mở [ImgCrop](https://webc.site/zh/ui/ImgCrop), có thể cắt ghép lại hoặc đổi ảnh. Chỉ cập nhật ảnh đại diện sau khi lưu.
- Tên người dùng dùng [InlineEdit](https://webc.site/zh/ui/InlineEdit) để chỉnh sửa tại chỗ. Enter để lưu, Esc để hủy.
- Mật khẩu và thông tin liên hệ được chỉnh sửa trên trang riêng. Khi quay lại sẽ hủy bỏ nội dung chưa gửi. Trang thiết lập chính chỉ hiển thị email chính và số điện thoại chính.

## Đọc hồ sơ

`load(uid, signal)` trả về `[tên người dùng, danh sách email, danh sách số điện thoại, địa chỉ ảnh đại diện, đã đặt mật khẩu hay chưa]`. Mỗi mục liên hệ là `[giá trị, có phải chính]`. Mỗi loại liên hệ có một mục chính, danh sách trống dùng `[]`, không có ảnh đại diện dùng chuỗi rỗng. Không trả về mật khẩu.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` là ID người dùng của hàng được mở thiết lập, có thể khác tài khoản hiện tại. Máy chủ nên kiểm tra trạng thái đăng nhập và quyền thao tác theo ID đó. Tải thất bại có thể thử lại; rời trang thiết lập sẽ hủy tải và bỏ qua kết quả đến muộn.

## Lưu hồ sơ

Hàm callback có thể trả về kết quả trực tiếp hoặc trả về Promise. Ngoài thao tác tải lên và gửi mã xác thực, lưu thành công trả về `1`, từ chối trả về `0`, lỗi yêu cầu sẽ ném trực tiếp. Khi thất bại, giữ nguyên đầu vào. Trong khi đang lưu, cấm gửi trùng lặp. Sau khi trả về hoặc đóng hộp thoại, các thao tác đã gửi vẫn tiếp tục thực thi, sau khi thành công vẫn thông báo cho bên ngoài làm mới.

- `rename(uid, name)` lưu tên người dùng đã bỏ khoảng trắng đầu cuối, tương ứng với tên hiển thị trong danh sách tài khoản.
- `upload(uid, file)` nhận tệp PNG 512 × 512 đã cắt. Thành công trả về địa chỉ avatar có thể hiển thị, thất bại trả về chuỗi rỗng. Có thể dùng `avatarField(upload, renderAvatar)` tùy chỉnh cách hiển thị avatar, `renderAvatar(dom, url)` trả về hàm unmount. Địa chỉ avatar cần có thể được canvas đọc. Nếu giá trị hiển thị là định danh tài nguyên, có thể truyền thêm tham số thứ ba `source(value, container)` trả về địa chỉ ảnh có thể đọc được.
- `avatarField(upload, renderAvatar, source, min_size)` tham số thứ tư cho phép chỉ định cạnh cắt tối thiểu trên ảnh gốc. Mặc định giữ 256 pixel theo 2 lần kích thước hiển thị. Khi dùng render mặc định, có thể viết `avatarField(upload, undefined, undefined, 320)`. Lỗi giải mã ảnh hoặc kích thước không đủ thì không thể lưu.
- `changePassword(uid, current, next)` đổi mật khẩu. Lần đầu đặt mật khẩu thì `current` là chuỗi rỗng. Giao diện xác nhận mật khẩu mới hai lần, phía máy chủ kiểm tra mật khẩu hiện tại và mật khẩu mới.

## Nhiều email và số điện thoại

Hai loại liên hệ dùng chung cùng một bộ thao tác. Lần đầu bấm bút chì sẽ thêm trực tiếp. Khi đã có bản ghi, bấm bút chì để vào danh sách quản lý, nút dấu cộng ở dưới cùng có thể thêm nhiều bản ghi hơn. Mỗi bản ghi đều có thể chỉnh sửa. Menu của các mục khác có thể đặt làm chính hoặc xác nhận xóa. Muốn xóa mục chính, trước tiên hãy đặt mục khác làm chính.

- `send(uid, value, signal)` gửi mã xác thực đến email hoặc số điện thoại mới, trả về số giây chờ để gửi lại. Gửi thất bại sẽ ném ngoại lệ. Huỷ chỉnh sửa sẽ huỷ việc gửi. Số điện thoại bao gồm mã vùng quốc tế, ví dụ `+8613900000000`.
- `save(uid, previous, value, code)` xác thực và thêm hoặc thay thế liên hệ. Khi thêm thì `previous` là chuỗi rỗng, bản ghi đầu tiên tự động trở thành mục chính. Khi thay thế, giữ nguyên trạng thái mục chính như trước.
- `primary(uid, value)` đặt giá trị chỉ định làm mục chính duy nhất cho loại liên hệ đó. Mục chính trước đó được giữ làm mục thường.
- `remove(uid, value)` xoá mục không phải chính.

## Mở rộng

`settings.push(customField)` thêm thành phần tuỳ chỉnh. `customField(dom, uid, profile, onSaved, open)` nhận nút gắn, ID người dùng, hồ sơ hiện tại, callback làm mới và hàm mở trang con. Thành phần có thể kết hợp [EditRow](https://webc.site/zh/ui/EditRow), sau khi lưu thành công gọi `onSaved?.()`, trả về hàm unmount để giải phóng listener và tài nguyên của chính nó.

Gọi `open(view)` để vào trang con. `view(body, setTitle, back)` gắn nội dung vào `body`, gọi `setTitle(text)` để cập nhật tiêu đề, trả về hàm unmount. Lưu thành công hoặc huỷ thì gọi `back()`. Trang nhiều tầng có thể dùng `open(view, previous)` để chỉ định cách tái tạo trang trước, khi bỏ qua thì trở về trang cài đặt chính.
