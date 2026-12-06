# Đầu tiêu đề chuyển màu kim loại căn giữa

Dùng cho tổ hợp tiêu đề chính và phụ căn giữa ở đầu trang, với hiệu ứng chuyển màu kim loại tinh tế và bố cục giới thiệu phông chữ nhẹ.

## Ví dụ sử dụng

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Thư viện component đa nền tảng tối giản')
```

## Tham số và giá trị trả về

- `dom`: Node chứa để gắn vào
- `title`: Văn bản tiêu đề chính
- `brief`: Văn bản tiêu đề phụ
- Trả về `[setTitle, setBrief, unmount]`: Hàm cập nhật tiêu đề, cập nhật giới thiệu và dọn dẹp khi gỡ bỏ
