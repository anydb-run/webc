# Đọc Markdown trong cửa sổ bật lên

Chạy `webc add BoxMd` để hiển thị thỏa thuận người dùng, tài liệu trợ giúp và trang hướng dẫn. Khi gọi, truyền vào địa chỉ tệp Markdown.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` tái sử dụng [Box](https://webc.site/zh/ui/Box) và [Md](https://webc.site/zh/ui/Md). Mặc định gắn vào nút gốc của trang, khi đóng sẽ khôi phục tiêu điểm ban đầu, `await BoxMd(url)` trả về `false`. Cửa sổ bật lên chỉ dùng để đọc, việc đóng không ghi lại thông tin đồng ý.

- Thành phần dùng yêu cầu `GET` để truy cập địa chỉ tài liệu; khi máy chủ xử lý thành công sẽ trả về trực tiếp văn bản Markdown. Thành phần đọc nội dung chính qua `Response.text()`; nếu gặp lỗi mạng hoặc phản hồi không phải 2xx sẽ hiển thị nút thử lại.
- `$LANG` trong địa chỉ sẽ được thay bằng ngôn ngữ hiện tại, ví dụ `/legal/zh/terms.md`. Khi chuyển ngôn ngữ trong cửa sổ bật lên sẽ tải lại, yêu cầu cũ sẽ bị hủy.
- Tiêu đề H1 ở dòng đầu tiên của tài liệu được hiển thị phía trên nội dung chính. Liên kết tương đối và hình ảnh được tính theo thư mục của tài liệu.
- Cửa sổ bật lên chiếm tối đa 76% chiều cao khung nhìn, vùng cuộn nội dung chính chiếm tối đa 68%. Tài liệu ngắn co lại theo nội dung; tài liệu dài cuộn bằng thanh cuộn ảo của [Scroll](https://webc.site/zh/ui/Scroll), hỗ trợ kéo, con lăn và cảm ứng.
- Khi mở cửa sổ bật lên sẽ hiển thị ngay [Load](https://webc.site/zh/ui/Load), đồng thời gửi yêu cầu tài liệu và tải các thành phần kết xuất, cuộn khi cần. Nếu tải thất bại có thể thử lại. Nhấn `Esc` chỉ đóng cửa sổ bật lên ở lớp trên cùng. Cần đóng thủ công thì dùng xuất có tên `mdDialog(url, dom?)`, trả về `[result, close]`. Gọi `close()` để đóng cửa sổ, `await result` để chờ cửa sổ kết thúc.
