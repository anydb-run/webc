# Thanh tab gạch dưới ngắn

Chạy `webc add TabLine`. Phù hợp để chuyển đổi giữa một số chế độ xem trong cùng một khu vực, chẳng hạn "Đã đọc gần đây" và "Yêu thích của tôi". Tab hiện tại được đánh dấu bằng chữ màu đậm và gạch dưới ngắn. Khi cần bảng nội dung đi kèm hoặc lưu lại lựa chọn, có thể dùng [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Lịch sử đọc', ['Đã đọc gần đây', 'Yêu thích của tôi'])
```

- `TabLine(dom, value_li, active_val, onChange)` gắn các tab theo thứ tự, giá trị có thể là số hoặc chuỗi. Trang tự hiển thị nội dung ban đầu.
- `init(title, label_li)` thiết lập tên hỗ trợ tiếp cận và nội dung của từng tab cùng một lúc. Khi đổi ngôn ngữ, gọi lại hàm này để giữ nguyên mục đã chọn và tiêu điểm.
- Nhấp hoặc nhấn phím mũi tên trái/phải để chuyển tab, phím `Home` và `End` đưa đến tab đầu hoặc cuối. Khi giá trị được chọn thay đổi, hàm `onChange(value, keyboard)` được gọi, không cần trả về giá trị. Tham số `keyboard` cho biết việc chuyển đổi bằng phím mũi tên hay phím đầu/cuối, tiện khi khôi phục tiêu điểm sau khi tạo lại biểu mẫu.
- `setVal('saved')` chủ động chuyển tab, `setVal('saved', false)` chỉ đồng bộ trạng thái đã chọn. Khi rời trang, gọi `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) kết hợp thành phần này với [DropChoice](https://webc.site/zh/ui/DropChoice). Đăng nhập bằng mật khẩu và SMS trên điện thoại dùng chung một tab, menu thả xuống đánh dấu phương thức hiện tại.
