# Vật liệu cơ bản và token thiết kế cho kính lỏng

Cung cấp bộ token biến CSS `:root` thống nhất về thị giác và bố cục cho toàn trang, cùng lớp bề mặt kính lỏng bán trong suốt `.Lg`, cho phép host ghi đè biến để tùy chỉnh một chạm chủ đề và chiều rộng trang.

## Các điểm chính khi tích hợp

Trong phần nhập liệu của thành phần sử dụng chất liệu kính, hãy nhập `./ui/Lg/_.js`. Thêm trực tiếp lớp `Lg` vào vùng chứa, hoặc tham chiếu các biến sau trong kiểu của thành phần. Việc ghi đè chủ đề nên đặt trên vùng chứa tương ứng, không cần đăng ký hàm gọi lại JavaScript.

## Ví dụ sử dụng

```js
const panel = $div('Lg')
```

## Biểu tượng chung

Sử dụng `mask-image` để tham chiếu `--ico-chevron` (mũi tên gấp khúc), `--ico-check` (dấu tích) hoặc `--ico-clear` (biểu tượng xóa hình tròn), dùng `currentColor` để màu sắc theo màu chữ. Mũi tên gấp khúc mặc định hướng sang phải. Đặt `scale var(--ico-forward-x) 1` để biểu thị tiến, đặt `scale var(--ico-back-x) 1` để biểu thị lùi. Hướng sẽ theo vùng chứa gần nhất có `dir="rtl"` hoặc `dir="ltr"`.

## Biến và kiểu dáng tích hợp sẵn

- Token màu sắc: `--c-ink`、`--c-txt`、`--c-sub`、`--c-meta`、`--c-main`、`--c-ok`、`--c-err`、`--c-line`
- Hiệu ứng chuyển màu bề mặt và chất liệu tiêu đề: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, cùng các dải màu chuyển tiếp có thể tái sử dụng được định nghĩa thống nhất là `--bg-ctl` (bề mặt kính cho nút/bộ chọn), `--bg-err` (màu đỏ cảnh báo), `--bg-hint` (lớp phủ nhạt màu chủ đề), `--bg-lift`/`--bg-lift-hot` (bề mặt nâng tông sáng và trạng thái di chuột qua), `--bg-code` (nền mã); các thành phần tham chiếu trực tiếp bằng `var(--bg-*)`, không cần tự viết dải màu chuyển tiếp dự phòng riêng nữa
- Các token bố cục và nhịp điệu: `--w-max` (chiều rộng tối đa container toàn cục, mặc định `1360px`), `--pad-x` (trên desktop `24px` / di động `16px`), `--sp-sec` (khoảng trắng phía trên tiêu đề mục `16px` / di động `14px`), `--nav-top` (độ lệch phía trên của thanh bên cố định `68px`, ở trạng thái thu gọn `:root.NavHide` tự động chuyển thành `16px`)
- `.Lg` cung cấp nền kính mờ bán trong suốt, viền mỏng và ánh sáng phía trên.
- `.LgPanel` cung cấp viền, bóng đổ và giới hạn kích thước khung nhìn cho lớp nổi thả xuống. `.LgOption` sử dụng Flex để căn chỉnh tên tùy chọn và văn bản phụ trợ thành hai cột riêng biệt.
- `.LgEllipsis` hiển thị văn bản một dòng vượt quá chiều rộng khả dụng dưới dạng dấu ba chấm. Khi đặt trong vùng chứa Flex lồng nhau, đặt `min-width: 0` cho phần tử cha cần thu gọn.
