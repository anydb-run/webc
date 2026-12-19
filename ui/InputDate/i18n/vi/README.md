# Có thể nhập thủ công hoặc chọn ngày, tháng và năm từ lịch

Chọn độ chính xác theo yêu cầu. Ngày khởi hành dùng `InputDate`, tháng lập hóa đơn dùng `InputMonth`, năm tốt nghiệp dùng `InputYear`. Tháng và năm không tự động bổ sung ngày hoặc tháng giả.

```js
const departure = InputDate(form)
departure.init('Ngày khởi hành')
```

## Nhập liệu và lựa chọn

- Nhập `20280229`, `2028/2/29` hoặc `2028-2-29`, sau khi nhấn Enter hoặc rời ô nhập liệu, giá trị được hiển thị thống nhất thành `2028-02-29`. Ngày không hợp lệ giữ nguyên giá trị gốc và hiện thông báo; nhấn Esc để khôi phục giá trị hợp lệ trước đó.
- Nhấp vào lịch bên phải hoặc nhấn ↓ trong ô nhập liệu để mở rộng. Nhấp vào năm hoặc tháng ở đầu để chuyển nhanh, dùng nút trái/phải để lật trang. Mỗi tuần bắt đầu từ thứ Hai.
- Dùng phím mũi tên để di chuyển trong các ô ngày, Page Up và Page Down để lật trang, nhấn Enter hoặc phím cách để chọn. Nhấn Esc để thu gọn; trong khi duyệt, giá trị đã chọn không bị thay đổi.
- Phía dưới có thể xóa trống, hoặc chọn ngày hôm nay, tháng này hoặc năm này theo ngày trên thiết bị.

## Độ chính xác và giá trị trả về

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Tháng lập hóa đơn')
bill.setVal('2026-06')
graduation.init('Năm tốt nghiệp')
graduation.setVal('2024')
```

- Mô-đun này mặc định xuất `InputDate`, và xuất có tên `InputMonth`, `InputYear`. Cả ba điểm đầu vào đều nhận một vùng chứa gắn kết và hàm tùy chọn `onChange(value)`.
- Các giá trị lần lượt là `YYYY-MM-DD`, `YYYY-MM`, `YYYY`, phạm vi năm từ 0001 đến 9999. Khi xóa trống, giá trị là `''`. Chỉ thông báo khi giá trị hợp lệ do người dùng gửi có sự thay đổi.
- `init(label)` cập nhật nhãn nổi. Có thể gọi lại khi chuyển đổi ngôn ngữ mà vẫn giữ nguyên vị trí nhập liệu, lựa chọn và duyệt lịch.
- `setVal(text, notify = false)` ghi và định dạng lại giá trị. Trả về `true` nếu thành công, trả về `false` và giữ nguyên giá trị cũ nếu không hợp lệ. Truyền `true` để thông báo khi giá trị thay đổi.
- `getVal()` trả về giá trị hợp lệ được gửi lần trước. `input` là ô nhập liệu gốc, hỗ trợ thiết lập `name`, `required`, `disabled`. Để đọc giá trị gốc chưa được gửi, dùng `input.value`.
- `unmount()` thu gọn lịch, xóa các nút DOM và các trình lắng nghe sự kiện.
