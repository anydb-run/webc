# Thành phần tìm kiếm bảng lệnh toàn cục

Nút tìm kiếm tròn hiệu ứng kính mờ kết hợp bảng lọc bật lên, hỗ trợ phím tắt `/` và `Cmd+K`, tự động cập nhật nguồn dữ liệu tìm kiếm không cần làm mới khi chuyển ngôn ngữ, chọn bằng phím lên/xuống và bố cục tự thích ứng với bàn phím mềm trên thiết bị di động.

## Các điểm tích hợp

Mở bảng điều khiển là có thể nhập. Thành phần đồng thời tải module danh sách tìm kiếm và dữ liệu, khi chờ hiển thị `Load`, sau khi thất bại có thể thử lại. Khi chọn kết quả, `onPick(item)` nhận được mục đầy đủ, ứng dụng quyết định cách điều hướng. Nếu chỉ muốn mở bảng điều khiển một lần, gọi `searchOpen`, lưu lại hàm đóng mà nó trả về.

## Ví dụ sử dụng

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Nếu dữ liệu từ từ điển của thành phần, có thể khởi tạo trực tiếp trong callback của từ điển. Khi ngôn ngữ thay đổi, gọi lại `init`, bảng điều khiển đã mở sẽ dùng danh sách mới để làm mới kết quả, giữ nguyên từ tìm kiếm.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Khi đóng trang, trước tiên gọi `un_i18n()` để hủy đăng ký bên ngoài, sau đó gọi `unmount()` để đóng bảng điều khiển và giải phóng phím tắt.

## Tham số và xuất

- Gọi `Search(dom, pop_dom, onPick?)` để gắn nút tìm kiếm và phím tắt, trả về `[init, unmount]`. Dùng `init(sourceGet)` để thiết lập hoặc thay đổi hàm tải.
- Export có tên `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: mở trực tiếp bảng điều khiển tìm kiếm và trả về hàm đóng
- `sourceGet(lang, signal)` nhận mã ngôn ngữ và tín hiệu hủy tùy chọn, trả về mảng mục hoặc Promise giải quyết thành mảng đó. Mỗi mục là `[name, brief, href?]`, tương ứng là tên, mô tả ngắn và liên kết tùy chọn. Không có kết quả thì trả về `[]`. Khi chuyển ngôn ngữ, đổi nguồn dữ liệu hoặc đóng bảng điều khiển, tín hiệu cũ sẽ bị hủy, kết quả đến muộn sẽ không ghi đè danh sách mới.
- `onPick(item)` nhận mục đầy đủ đã được chọn, không cần giá trị trả về. Thành phần gọi xong sẽ lập tức đóng bảng điều khiển.
