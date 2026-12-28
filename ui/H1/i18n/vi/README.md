# Tiêu đề căn giữa dập nổi chuyển màu

Dùng cho tổ hợp tiêu đề chính và phụ cỡ lớn căn giữa ở đầu trang, thông qua `background-clip: text` và bóng đổ trong Crisp để tạo chất khắc nổi rõ nét.

## Các điểm chính khi tích hợp

Sau khi gắn, gọi `init(title, brief?)` để đồng thời thiết lập tiêu đề và phụ đề. Bỏ qua tham số thứ hai thì xóa phụ đề. Khi chuyển ngôn ngữ, giữ nguyên nút gốc; khi hủy trang, gọi `unmount()`.

## Ví dụ sử dụng

```js
const [init, unmount] = H1(host)
init('WebC', 'Thư viện component đa nền tảng tối giản')
```

## Tham số và giá trị trả về

- `dom`: Node chứa để gắn vào
- `title`: Văn bản tiêu đề chính
- `brief`: Văn bản tiêu đề phụ
- Trả về `[init, unmount]`, dùng để cập nhật nội dung và gỡ component
