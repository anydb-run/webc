# Đợi người dùng xác nhận trước khi thực hiện thao tác

Áp dụng cho các thao tác cần xác nhận lại như làm mới token, xóa bản ghi. Nhấp vào nút xác nhận trả về `true`, hủy bỏ, nhấn Esc, nhấp vào lớp phủ hoặc nút đóng bên dưới đều trả về `false`. Sau khi hộp thoại đóng và khôi phục tiêu điểm ban đầu, bên gọi quyết định có gửi yêu cầu hay không.

```js
if (await Confirm('Làm mới token?')) await refresh()
```

## Đặt tên nút theo thao tác

```js
const accepted = await Confirm(
  'Xóa token?',
  'Sau khi xóa không thể khôi phục, các ứng dụng liên quan sẽ mất quyền truy cập.',
  'Xóa token',
  'Giữ lại'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` trả về `Promise<boolean>`. Tiêu đề là bắt buộc, phần giải thích mặc định bị ẩn, các nút mặc định hiển thị là「Xác nhận」và「Hủy bỏ」.
- Tất cả nội dung văn bản được hiển thị dưới dạng văn bản thuần túy. Khi mở, tiêu điểm nằm ở nút hủy bỏ, nhấn Tab để chuyển đổi giữa các nút, nhấn Enter hoặc phím cách để thực hiện thao tác hiện tại.
- Mỗi lần gọi đều chờ độc lập. Khi mở chồng lên nhau, Esc chỉ hủy bỏ lớp trên cùng.

## Cập nhật văn bản và đóng sớm

```js
const [result, init, close] = confirmOpen('Xóa token?')
init('Xóa token?', 'Sau khi xóa không thể khôi phục.', 'Xóa', 'Giữ lại')
```

- Trong hàm gọi lại `$i18n` của trang, gọi `init(title, detail?, accept?, cancel?)` để cập nhật văn bản tại chỗ và giữ nguyên tiêu điểm. Văn bản nút mặc định được cập nhật theo ngôn ngữ.
- Khi trang được gỡ bỏ, gọi `close()` để chỉ hủy bỏ lần xác nhận này, gọi lặp lại không có tác dụng. Giá trị trả về của `await result` giống với `await Confirm(...)`.
- Khi tùy chỉnh bố cục [Box](https://webc.site/zh/ui/Box), `confirmMount(card, done)` trả về `[init, unmount]`. Nhấp vào nút sẽ gọi `done(true)` hoặc `done(false)`, việc đóng và gỡ bỏ do lớp ngoài quản lý.
