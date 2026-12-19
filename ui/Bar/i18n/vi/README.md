# Thanh tiến trình làm mới đầu trang hiển thị trễ (hỗ trợ tính đơn thể, lũy đẳng và đếm đồng thời)

Hiển thị thanh tiến trình tải với độ trễ ở đầu viewport, mặc định trễ 200 mili-giây để tránh nhấp nháy do yêu cầu nhanh, nhiều lần gọi đồng thời sẽ tự động hợp nhất thành một thanh tiến trình duy nhất.

## Các điểm chính khi tích hợp

Một tác vụ bất đồng bộ đơn lẻ có thể được giao trực tiếp cho `barRun(fn)`, việc đếm thời gian sẽ dừng lại khi tác vụ hoàn tất hoặc ném ra lỗi. Khi tích hợp thủ công, mỗi lần gọi `barStart()` đều cần lưu lại hàm `done` của riêng nó. Ví dụ, nếu giao `() => barStart()` cho `setOnStart` của [router](https://webc.site/zh/ui/router), router sẽ gọi hàm này khi lần điều hướng hiện tại kết thúc.

## Ví dụ sử dụng

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Tham số và hàm xuất

- `barStart(delay_ms = 200, host = null)`：Khởi tạo một lượt đếm tải và trả về hàm kết thúc `done()` có tính lũy đẳng, việc gọi lại `done()` nhiều lần vẫn an toàn
- `barRun(fn, delay_ms = 200, host = null)`：Bọc một tác vụ bất đồng bộ để tự động khởi động và dừng thanh tiến trình, đồng thời trả về kết quả tác vụ
- `barDone(host)`：Buộc hoàn tất và xóa thanh tiến trình trên host được chỉ định
- `delay_ms`：Số mili-giây trễ trước khi hiển thị, `0` nghĩa là hiển thị ngay lập tức
- `host`：Nút chứa để gắn thanh tiến trình, mặc định là `document.body`
- Hàm xuất mặc định tương đương với `barStart`
