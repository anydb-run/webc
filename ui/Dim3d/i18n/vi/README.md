# Lớp phủ chú thích kích thước trong vẽ kỹ thuật

Lớp phủ vector hiển thị chú thích giá trị số thời gian thực cùng mặt phẳng vẽ WebGPU. Giữ sắc nét trên màn hình phân giải cao, không phát sinh thêm bộ nhớ hiển thị texture và shader, tự động unmount node sau khi thước co lại.

```js
const [update, unmount] = Dim3d(
  host,
  [
    [40.6, -8.575, 13.85, 0],
    [-40, 37.8, 18, 0, 'Ø ']
  ],
  { span: 128, font_size: 3.1, ink: [0.086, 0.314, 0.761] }
)

update([1, 1], rect.width / 64, 1)
unmount()
```

- `Dim3d(host, spec_li, opt?)`: `host` là container chứa lớp phủ; `spec_li` là mảng bộ ba chú thích `[x, y, value_units, align, prefix]`, trong đó `align` nhận `0` (căn trái), `1` (căn giữa), `2` (căn phải), `prefix` tuỳ chọn (ví dụ ký hiệu đường kính `Ø `).
- Tuỳ chọn `opt`: `span` (chiều dài cạnh khung nhìn, mặc định `128`), `font_size` (cỡ chữ theo đơn vị người dùng SVG, mặc định `3.25`), `ink` (mảng RGB chuẩn hoá), `flip_y` (có lật trục Y để khớp WebGPU lấy hướng lên là dương, mặc định `true`), `count` (có đếm cuộn theo tiến trình hay không, mặc định `true`), `slide` (độ lệch trượt vào, mặc định `1.6`), `decimals` (số chữ số thập phân, mặc định `2`).
- `update(prog_li, unit?, alpha?)`: cập nhật số và vị trí theo tiến độ `0..1` của từng mục và hệ số tỷ lệ thời gian thực; khi tiến độ gần `1` sẽ tự động bám vào giá trị cuối chính xác, bỏ qua ghi DOM khi không có thay đổi; trả về việc khung hình này có cập nhật hay không.
- Điều kiện biên: không hiển thị hậu tố đơn vị, sử dụng chữ số cố định chiều rộng để tránh rung khi đếm; khi độ trong suốt của tất cả chú thích không cao hơn `0.002`, tự động loại bỏ nút `<svg>`; `unmount()` có thể gọi idempotent.
