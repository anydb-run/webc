# Hộp chứa giá trị phản ứng tối giản và đăng ký phái sinh

Hộp chứa tín hiệu phản ứng dạng hàm thuần túy, không phụ thuộc, cung cấp hộp chứa trạng thái, tính toán phái sinh và liên kết tác dụng phụ.

## Ví dụ sử dụng

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Giao diện xuất

- `hook(replay = false)`：Tạo bus đăng ký theo mô-đun dựa trên `Set` gồm `[on, emit]`; khi bật `replay`, những người đăng ký sau sẽ ngay lập tức nhận được tham số của lần kích hoạt gần nhất
- `val(init)`: Tạo giá trị phản ứng và trả về `[get, set, sub]`, khi giá trị không thay đổi sẽ tự động bỏ qua thông báo thông qua `Object.is`
- `calc(dep_li, fn)`: Tính toán giá trị phái sinh dựa trên danh sách tín hiệu phụ thuộc, trả về `[get, unmount, sub]`
- `bind(src, fn)`: Thực thi callback ngay lập tức một lần và đăng ký theo dõi thay đổi, trả về hàm hủy đăng ký
