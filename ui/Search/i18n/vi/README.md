# Thành phần tìm kiếm bảng lệnh toàn cục

Nút tìm kiếm kính mờ hình tròn kết hợp với bảng lọc bật lên, hỗ trợ phím tắt `/` và `Cmd+K`, điều hướng bằng phím mũi tên lên/xuống và bố cục tự thích ứng bàn phím mềm trên thiết bị di động.

## Ví dụ sử dụng

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Sao chép thành phần bằng một cú nhấp', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Tham số và xuất

- Xuất mặc định `Search(dom, listGet, pop_dom, onPick)`: gắn nút tìm kiếm và phím tắt toàn cục, trả về `unmount()`
- Xuất có tên `searchOpen(pop_dom, listGet, onPick, onClose)`: bật trực tiếp bảng tìm kiếm và trả về hàm đóng
- `listGet`: hỗ trợ mảng hoặc hàm đồng bộ/dị bộ trả về danh sách `[name, brief, href?]`
