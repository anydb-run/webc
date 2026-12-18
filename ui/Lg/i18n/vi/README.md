# Vật liệu cơ bản và token thiết kế cho kính lỏng

Cung cấp bộ token biến CSS `:root` thống nhất về thị giác và bố cục cho toàn trang, cùng lớp bề mặt kính lỏng bán trong suốt `.Lg`, cho phép host ghi đè biến để tùy chỉnh một chạm chủ đề và chiều rộng trang.

## Ví dụ sử dụng

```js
const panel = $div('Lg')
```

## Biến và kiểu dáng tích hợp sẵn

- Token màu sắc: `--c-ink`、`--c-txt`、`--c-sub`、`--c-meta`、`--c-main`、`--c-ok`、`--c-err`、`--c-line`
- Hiệu ứng chuyển màu bề mặt và chất liệu tiêu đề: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, cùng các dải màu chuyển tiếp có thể tái sử dụng được định nghĩa thống nhất là `--bg-ctl` (bề mặt kính cho nút/bộ chọn), `--bg-err` (màu đỏ cảnh báo), `--bg-hint` (lớp phủ nhạt màu chủ đề), `--bg-lift`/`--bg-lift-hot` (bề mặt nâng tông sáng và trạng thái di chuột qua), `--bg-code` (nền mã); các thành phần tham chiếu trực tiếp bằng `var(--bg-*)`, không cần tự viết dải màu chuyển tiếp dự phòng riêng nữa
- Các token bố cục và nhịp điệu: `--w-max` (chiều rộng tối đa container toàn cục, mặc định `1360px`), `--pad-x` (trên desktop `24px` / di động `16px`), `--sp-sec` (khoảng trắng phía trên tiêu đề mục `16px` / di động `14px`), `--nav-top` (độ lệch phía trên của thanh bên cố định `68px`, ở trạng thái thu gọn `:root.NavHide` tự động chuyển thành `16px`)
- Lớp kiểu dáng `.Lg`: nền kính mờ bán trong suốt, viền mảnh và ánh sáng nội tại phía trên
