# Thẻ và danh sách kính mờ liền mạch

Thẻ liên kết/thao tác có hiệu ứng kính mờ bán trong suốt và danh sách lưới tự thích ứng; khi di chuột sẽ hiện mũi tên nhỏ bên phải và hỗ trợ làm nổi bật trạng thái được kích hoạt.

## Ví dụ sử dụng

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Sao chép thành phần bằng một cú nhấp', '/Copy']],
  ([name]) => console.log(name)
)
```

## Tham số và xuất

- Mặc định xuất `Card(dom, item_li, onPick)`: gắn lưới thẻ, mỗi mục là `[name, brief, href?]`, trả về `[setList, setActive, unmount]`
- Xuất có tên `cardOne(dom, name, brief, href, onTap)`: gắn một thẻ duy nhất và trả về `unmount()`
