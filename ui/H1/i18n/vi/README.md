# Tiêu đề căn giữa dập nổi chuyển màu

Dùng cho tổ hợp tiêu đề chính và phụ cỡ lớn căn giữa ở đầu trang, thông qua `background-clip: text` và bóng đổ trong Crisp để tạo chất khắc nổi rõ nét.

## Ví dụ sử dụng

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Thư viện component đa nền tảng tối giản')
```

## Tham số và giá trị trả về

- `dom`: Node chứa để gắn vào
- `title`: Văn bản tiêu đề chính
- `brief`: Văn bản tiêu đề phụ
- Trả về `[setTitle, setBrief, unmount]`: Hàm cập nhật tiêu đề, cập nhật giới thiệu và dọn dẹp khi gỡ bỏ
