---
publish: false
---

# Giao diện nhị phân của mã xác minh bay

Chạy `bun run captcha` trong thư mục gốc của WebC để khởi động dịch vụ Bun cục bộ. Bản demo dùng chung một tệp Wasm với máy chủ.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Lấy đề bằng cách gửi POST đến `/captcha`. Phản hồi lần lượt gồm: mã đề 16 byte, độ dài SVG 2 byte, SVG và dữ liệu trò chơi 4333 byte. Dữ liệu trò chơi gồm hạt giống chuyển động 8 byte, phương hướng ban đầu 5 byte và dữ liệu hạt xen kẽ 4320 byte. Mỗi đĩa bay có 288 hạt, mỗi hạt được biểu diễn bằng ba byte cho vị trí ba chiều và độ sáng. Máy chủ phát lại tuần tra, trúng đích liên tục và dịch chuyển dựa trên hạt giống lưu trong vé, máy khách không cần gửi sự kiện vị trí hay dịch chuyển.
- Xác thực gửi mã đề, số thao tác 2 byte, bộ mô tả quỹ đạo 4 byte, thao tác từng khung hình và quỹ đạo đến `/captcha/verify`. Cứng 20 bước mỗi giây, tối đa 500 bước và 63 điểm quỹ đạo. Header 22 byte cộng thao tác và quỹ đạo, toàn gói tối đa 837 byte. Máy khách gửi thân yêu cầu nhị phân không nén, bắt buộc có `Content-Length`. Bit cao nhất của mỗi thao tác biểu diễn bắn, 7 bit còn lại biểu diễn vị trí thanh trượt.
- Số nguyên nhiều byte dùng thứ tự little-endian, kiểu tin nhắn là `application/octet-stream`. Nén phản hồi khi hỗ trợ gzip. Xác thực đạt trả về 204, không đạt trả về 422. Cả hai đều không có thân phản hồi. Nhấn thử lại thì máy khách mới lấy đề lại. Mỗi vé chỉ xác thực một lần.
- Dịch vụ Bun đặt `maxRequestBodySize` là 837. Lộ trình xác thực từ chối yêu cầu thiếu độ dài (411), yêu cầu vượt độ dài (413) và yêu cầu kèm mã hóa nội dung (415). Wasm kiểm tra số bước, thời gian và tổng độ dài trước khi phát lại.
- Máy chủ đọc `{ id, commands, trace, passed }` qua hàm gọi lại tùy chọn `onTrace`. Bản demo lưu phiếu trong tiến trình, chưa kết nối với phiên nghiệp vụ.
