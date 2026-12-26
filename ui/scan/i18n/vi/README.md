# scan Quét và chuyển nghĩa ký tự

Công cụ JS thuần dùng chung cho trình phân tích Markdown và công thức toán học. Nhập theo nhu cầu, không tải trình phân tích, kiểu dáng hay phông chữ.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Chỉ số được tính theo mã nguyên UTF-16 của chuỗi JavaScript, có thể truyền trực tiếp cho `slice`.

- `scanWhile(src, i, match)` bắt đầu từ `i`, trả về vị trí đầu tiên không thỏa mãn `match(mã ký tự)`, khi quét đến cuối thì trả về độ dài chuỗi.
- `skipWs(src, i)` bỏ qua khoảng trắng và tab. `runEnd(src, i, cc)` bắt đầu từ ký tự đã khớp, trả về vị trí kết thúc của các ký tự giống nhau liên tiếp.
- `pairEnd(src, start, left, right, skip, stop)` bắt đầu từ vị trí ngay sau dấu ngoặc trái, trả về vị trí dấu ngoặc phải tương ứng. Hỗ trợ lồng nhau và chuyển nghĩa bằng dấu gạch chéo ngược, nếu thiếu dấu ngoặc phải thì trả về `-1`. Hàm tùy chọn `skip(src, i, cc)` trả về chỉ số cuối cùng cần bỏ qua, `stop(cc)` cho phép kết thúc sớm ở lớp ngoài cùng, nếu kích hoạt trong phần lồng nhau thì trả về `-1`.
- `escHtml(text)` chuyển nghĩa các ký tự đặc biệt trong văn bản HTML.
