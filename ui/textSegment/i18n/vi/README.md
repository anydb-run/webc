# Tách văn bản theo từ và grapheme

Bố cục và hoạt ảnh từng ký tự dùng chung quy tắc phân đoạn, giữ nguyên khoảng trắng, dấu câu và vị trí trong văn bản gốc. Chữ viết liền phù hợp để hiển thị theo từ, dấu kết hợp và biểu tượng cảm xúc phù hợp để hiển thị theo grapheme.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Cả hai hàm đều nhận văn bản gốc và nhãn ngôn ngữ tùy chọn, trả về kết quả phân đoạn có thể lặp. `segment` của mỗi đoạn là phần văn bản gốc, `index` là vị trí bắt đầu. Dùng `index + segment.length` để lấy vị trí kết thúc, có thể truyền trực tiếp vào `Range` của nút văn bản. Khi tách theo từ còn có thể đọc `isWordLike` để xác định có phải là từ hay không.

Chuỗi rỗng tạo ra không đoạn nào. Khi nhãn ngôn ngữ rỗng hoặc không hợp lệ, dùng ngôn ngữ mặc định của môi trường chạy. Khi môi trường thiếu `Intl.Segmenter`, trả về `undefined`, do bên gọi quyết định hành vi dự phòng. Ví dụ, điều chỉnh cỡ chữ ngắt dòng theo điểm mã, hoạt ảnh theo từ tách theo khoảng trắng, tránh tách rời chữ viết liền.

Mỗi loại độ chi tiết chỉ tái sử dụng bộ phân tách của ngôn ngữ gần nhất. Việc chuyển ngôn ngữ không làm thay đổi kết quả đã trả về. Thành phần không lưu văn bản gốc, không cần dọn dẹp.
