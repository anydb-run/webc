# Cuộn xuống ẩn, cuộn lên hiện

Nghe hướng cuộn của container, kích hoạt trạng thái thu gọn hoặc hiện thanh điều hướng hoặc thanh công cụ nổi với ngưỡng chống rung.

## Ví dụ sử dụng

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Tham số và giá trị trả về

- `scroll_view`: phần tử container cần nghe cuộn
- `onChange(hide)`: hàm gọi lại khi trạng thái thay đổi, cuộn xuống ẩn truyền `true`, cuộn lên hiện truyền `false`
- `offset = 48`: ngưỡng an toàn phía trên, luôn hiển thị khi khoảng cách cuộn không vượt quá giá trị này
- `delta = 6`: ngưỡng bước chống rung, lọc các rung động nhỏ để tránh nhấp nháy liên tục
- Trả về hàm dọn dẹp `unmount()`, dùng để hủy liên kết nghe cuộn
