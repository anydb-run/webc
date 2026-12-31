# Menu thao tác thả xuống

Sử dụng nút hình tam giác để mở thao tác. Menu hiển thị ở lớp trên cùng của trình duyệt, có thể đặt trong hộp thoại hoặc danh sách cuộn. Nhấp vào bên ngoài menu hoặc cuộn danh sách sẽ tự động thu gọn.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Thêm thao tác', ['Đổi tên', 'Tạo bản sao'])
```

- `DropMenu` phù hợp cho thao tác dạng chữ. Mục đơn: biểu tượng và chữ căn giữa cùng nhau. Menu nhiều mục: chiều rộng xác định theo dòng dài nhất, chữ căn lề trái.
- Mỗi mục menu là `[hàm gọi lại, tên lớp kiểu biểu tượng?]`. Khi truyền tên lớp, có thể dùng `.tênLớp > .Ico` để đặt biểu tượng.
- Tham số thứ ba là tên lớp kiểu của nút kích hoạt. `DropMenu` mặc định dùng `BtnIco`.
- Trong hàm gọi lại `$i18n`, gọi `init(tên menu, danh sách văn bản mục menu)` để chuyển ngôn ngữ. Nút và menu dùng chung một tên hỗ trợ tiếp cận, không hiện bong bóng khi trỏ chuột.
- Nhấn phím mũi tên lên/xuống để mở menu hoặc di chuyển tiêu điểm, nhấn Enter để thực thi, nhấn Esc để thu gọn và quay về nút kích hoạt.
- Gọi `unmount()` để gỡ bỏ thành phần và trình lắng nghe.

## Điểm chính khi tích hợp

Trước tiên cung cấp hàm gọi lại khi nhấp mỗi mục, sau đó dùng `init(trigger, label_li)` đặt tên nút và mục menu theo cùng thứ tự. Khi chỉ đổi ngôn ngữ, chỉ cần đặt lại nhãn. Khi gỡ, gọi `unmount()`.

## Tham số và xuất

- Xuất mặc định `DropMenu(dom, item_li, cls = 'BtnIco')`, trả về `[init, unmount]`. Mỗi mục là `[pick, iconClass?]`, `cls` là tên lớp kiểu của nút kích hoạt.
- Xuất có tên `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)`, trả về `[init, buttons, unmount]`. `panel_cls` thêm lớp kiểu panel, `fit(menu, width, height)` điều chỉnh bố cục lớp nổi, `nextRow(buttons, index, delta)` xử lý di chuyển phím mũi tên trong lưới nhiều hàng.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` nhận vào nút mục menu đã được tạo, trả về `[init, unmount]`. Sau khi chọn, menu sẽ được thu gọn trước, sau đó gọi `onPick(index)`, đồng thời giữ nguyên hành vi chuyển hướng gốc của liên kết. Menu liên kết ngoài có thể sử dụng trực tiếp [LinkMenu](https://webc.site/zh/ui/LinkMenu).

Panel biểu tượng dùng [DropGrid](https://webc.site/zh/ui/DropGrid), nút tự động thu gọn dùng [DropBar](https://webc.site/zh/ui/DropBar), khi cần đánh dấu mục hiện tại dùng [DropChoice](https://webc.site/zh/ui/DropChoice).
