# Thanh điều hướng gắn trần nổi trong suốt

Thanh điều hướng trong suốt, không viền, có khe cắm hai bên, hỗ trợ tự động thu gọn khi cuộn container xuống và nổi lên khi cuộn lên.

## Ví dụ sử dụng

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Tham số và giá trị trả về

- `dom`: Nút chủ để gắn
- `scroll_view`: Container tùy chọn để theo dõi cuộn, nếu truyền vào sẽ kích hoạt thu gọn khi cuộn xuống và hiện ra khi cuộn lên
- Trả về `[left, right, unmount]`: Container khe cắm trái, phải và hàm dọn dẹp khi hủy gắn
