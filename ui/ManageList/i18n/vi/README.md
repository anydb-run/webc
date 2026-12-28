# Danh sách có độ ưu tiên và menu thao tác

Hiển thị theo độ ưu tiên từ cao đến thấp, các mục cùng độ ưu tiên giữ nguyên thứ tự ban đầu. Phù hợp để đặt tài khoản hiện tại hoặc liên hệ chính ở hàng đầu. Danh sách gốc sẽ không bị thay đổi.

```js
const unmount = ManageList(
  dom,
  [['Mira', 2], ['Kai', 1]],
  ([, state]) => state,
  ([name], { row, menu }) => {
    const label = $span(),
      init = menu([[() => select(name)]])
    $txt(label, name)
    $add(row, label)
    init(name, ['Chọn'])
  }
)
```

`render(item, { row, tools, menu, un_li })` được thực thi một lần cho mỗi mục dữ liệu. Gắn nội dung chính vào `row`, gắn avatar hoặc nút bổ sung vào `tools`. Khu vực công cụ sẽ tự động bị lược bỏ nếu trống.

`menu([[pick, iconClass?], ...])` sử dụng [DropMenu](https://webc.site/zh/ui/DropMenu), sau khi chọn sẽ gọi `pick(trigger)`. Hàm `init(title, label_li)` được trả về cho phép cập nhật văn bản tại chỗ. Thêm các hàm lắng nghe bổ sung và hàm dọn dẹp component con vào `un_li`, khi rời trang sẽ gọi `unmount()`.

## Tham số và xuất

`ManageList(dom, item_li, priority, render)` trả về hàm hủy gắn kết.

- `dom` là vùng chứa để gắn kết, `item_li` là mảng dữ liệu gốc, `priority(item)` trả về độ ưu tiên dạng số, sắp xếp ổn định theo thứ tự từ cao đến thấp, mảng gốc sẽ không bị thay đổi.
- `render(item, context)` tạo nội dung cho mỗi mục dữ liệu, `context` bao gồm `row`, `tools`, `menu` và `un_li`. `row` là nút hàng chính, `tools` là nút khu vực công cụ, `un_li` thu thập các hàm lắng nghe và hàm dọn dẹp component con.
- `menu(action_li)` tạo menu thao tác, mỗi mục trong `action_li` là `[pick, iconClass?]`, trả về hàm khởi tạo của DropMenu `init(title, label_li)`.
