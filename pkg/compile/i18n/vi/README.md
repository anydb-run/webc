# @webc.site/compile

Sử dụng OXC để phân tích cú pháp JS, dùng eslint-scope để nhận diện các liên kết được nhập vào, dùng MagicString để sửa đổi mã nguồn và tạo bản đồ nguồn.

Hoàn thành ba tác vụ biên dịch cốt lõi: ghi lại các lệnh gọi `$i18n` bên trong component, xác thực và đóng gói các mục dịch `.nt` thành gói ngôn ngữ nén, quét các phụ thuộc module tương đối và gói của bên thứ ba trong mã nguồn.

## Cách sử dụng

Bản demo lấy từ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempDisposableSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nFile } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/dep_li.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-compile-'))
const cwd = tmp.path,
  dir = join(cwd, 'ui/Demo'),
  file = join(dir, '_.js'),
  src =
    "import { $i18n } from '../$i18n/_.js'\n" +
    'export default (el, name) => $i18n(hello => { el.textContent = hello(name) })'

for (const [lang, text] of [
  ['zh', 'Xin chào,'],
  ['en', 'Hello, ']
]) {
  const folder = join(dir, 'i18n', lang)
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, '_.nt'), 'hello: ' + text + '$[name]\n')
}

await checkNt(['ui'], cwd)
const { manifest, asset_li } = await compileNt(['ui'], { cwd }),
  { code } = await i18nFile(src, file, cwd, 'zh', { mode: 'prod', manifest })

console.log(code, importScan(code, file))
console.log(asset_li.map(({ filename }) => filename))
```

## Giao diện

### i18nFile

Nhập từ `@webc.site/compile`. Trình biên dịch nhận diện `$i18n` được nhập tương đối từ `$i18n/_.js`, hỗ trợ bí danh nhập vào. Trong hàm lồng nhau, các tham số hoặc biến cục bộ cùng tên giữ nguyên. Macro chỉ được gọi trực tiếp và nhận một hàm mũi tên. Gán macro cho biến khác, truyền nhiều đối số thực hoặc dùng tham số giải cấu trúc sẽ kích hoạt `ERR_MACRO_ARG`. Tên tham số phải có mặt trong từ điển nguồn.

- Trong `i18nFile(code, file_path, root, from_lang, options)`, `code` là mã nguồn module, `file_path` là đường dẫn tuyệt đối của module, `root` là thư mục gốc của component, `from_lang` là ngôn ngữ nguồn. `options` chứa `mode`, `manifest` và `demo_manifest`, trong đó `mode` có thể là `dev`, `prod` hoặc `comp`, hai mục sau là manifest do `compileNt` tạo ra. Khi không có macro nào được nhập, hàm trả về `undefined`, bên gọi giữ nguyên văn bản gốc. Khi gặp macro, hàm trả về `{ code, map }`; ở chế độ component độc lập `comp` không tạo source map, `map` là `null`.
- Trình biên dịch tìm từ điển nguồn từ module hiện tại đi lên, cho đến `demo/` hoặc thư mục gốc của dự án thì dừng. Module hỗ trợ tại entry point của component và trong các thư mục con cũng tuân theo cùng quy tắc này.
- Chế độ phát triển `dev` dùng trực tiếp từ điển nguồn để kiểm tra tên khóa, giải cấu trúc theo tên khóa, và tự động nhập `i18nDev` từ `$i18n/dev.js`. Cập nhật nóng có thể điều chỉnh thứ tự các mục từ vựng. `devLangCode` chỉ biên dịch component và ngôn ngữ được yêu cầu.
- Callback ở chế độ production được giải cấu trúc theo chỉ số số trong từ điển nguồn. Nếu chỉ số của `copy` là 0, `failed` là 2, callback `(failed, copy) => …` sẽ được biên dịch thành `({2:failed,0:copy}) => …`.
- Chế độ production `prod` tạo `i18nReg` dựa trên `manifest`, tạo `i18nDemo` cho bản demo trực tuyến dựa trên `demo_manifest`. Chế độ component độc lập `comp` sử dụng `i18nComp(import.meta.url, …)` để định vị gói ngôn ngữ riêng của component.

Hàm hỗ trợ biên dịch ngôn ngữ được nhập từ `@webc.site/compile/intl/compile.js`:

- `devLangCode(comp_dir, from_lang, lang)`: Đọc từ điển nguồn của component và các mục từ vựng của ngôn ngữ được chỉ định, trả về mã module gói ngôn ngữ ở chế độ phát triển. Khi ngôn ngữ đích không có sẵn, dùng ngôn ngữ nguồn làm phương án dự phòng.
- `compRead(dir, from_lang)`: Đọc toàn bộ ngôn ngữ của component, trả về `{ keys, lang_li, fb_li, lang_map }`; khi không có từ điển nguồn thì trả về `undefined`. `keys` là ánh xạ từ tên khóa sang chỉ số số, `lang_map` là ánh xạ từ ngôn ngữ sang đối tượng từ điển.

### Phát hành component độc lập

`webc dl` đọc trực tiếp từ điển riêng của từng component, tái sử dụng `compAssets` để tạo gói ngôn ngữ, tránh quét đệ quy và lẫn mục từ vựng từ thư mục con.

Nhập `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` từ `@webc.site/compile/pub.js`. `code` là mã nguồn module cần phát hành, `comp` là tên component, nếu bỏ qua thì xử lý như khối chia sẻ, `min_css` là văn bản kiểu được nhúng vào lệnh gọi `cssLoad`, `svg_hash_li` là danh sách hash SVG chia sẻ cần nhập ở phần đầu module. Hàm trả về chuỗi mã nguồn đã được thay đổi, chuyển đổi đường dẫn tương đối của bản tải xuống thành đường dẫn CDN, nhúng CSS và SVG chia sẻ, đồng thời trỏ lệnh gọi `i18nComp` đã nhập đến `./i18n/<comp>/`.

Cấu hình mặc định toàn cục của thành phần đặt trong `default.js` cùng thư mục. `webc dl` giữ lại mã nguồn có thể chỉnh sửa và thu thập các phụ thuộc; `webc pub` xuất bản tệp nhập vào thành `tên-thành-phần.default.js`, đồng thời ghi đè các nhập vào tương đối tới `./_.js` và các thành phần khác.

### Công cụ tệp và kiểu dữ liệu

Import từ `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Chuyển đổi thống nhất thành đường dẫn dùng dấu gạch chéo theo chuẩn POSIX, chuỗi rỗng trả về `'.'`.
- `realDir(path_str)`: Chuẩn hóa đường dẫn thư mục thực sau khi phân giải symlink; nếu đường dẫn không tồn tại thì trả về đường dẫn tuyệt đối đã phân giải.
- `isDir(path_str)`: Kiểm tra xem đường dẫn có tồn tại và là thư mục hay không.
- `isPathIn(parent, child)`: Kiểm tra xem `child` có nằm trong `parent` hay trùng với `parent` hay không.
- `dirClean(dir)`: Xóa đệ quy thư mục rồi tạo lại thư mục trống.
- `fileCopy(src, dst)`: Tạo thư mục cha của đích và sao chép tệp.
- `sha(input, len = 12, enc = 'base64url')`: Tính toán bản tóm tắt SHA-256 đã cắt ngắn.
- `csvSplit(li = [])`: Tách danh sách tham số phân tách bằng dấu phẩy, đồng thời loại bỏ trùng lặp và giá trị rỗng.
- `pkgVerRead(dir, fallback = '0.1.0')`: Đọc số phiên bản trong `package.json` tại thư mục đích.

Nhập `attrEsc(val)`, `htmlEsc(val)` và `xmlEsc(val)` từ `@webc.site/compile/escape.js`, lần lượt dùng để escape giá trị thuộc tính, văn bản HTML và văn bản XML. Cả ba đều escape `&`, `<`, `>` và `"`, hai hàm sau lần lượt escape dấu nháy đơn thành `&#39;` và `&apos;`.

Nhập các hàm kiểm tra kiểu `isStr(val)`, `isArr(val)`, `isBuf(val)` và `isObj(val)` từ `@webc.site/compile/type.js`. Chúng xác định kiểu cơ bản theo constructor, không dùng `typeof` hoặc kiểm tra chéo realm.

### Công cụ quét và AST

Nhập từ `@webc.site/compile/scan.js`:

- `dirSubList(dir)`: Trả về danh sách tên thư mục con trong thư mục, sắp xếp theo tên và bỏ qua các mục bắt đầu bằng dấu chấm.
- `walkFiles(dir, skip_name = '')`: Đệ quy trả về toàn bộ đường dẫn tệp trong thư mục, có thể bỏ qua mục cấp cao nhất có tên được chỉ định.
- `compScan(ui_root)`: Quét các thư mục thành phần chứa `_.js` hoặc `_.styl`, trả về danh sách `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`: Hợp nhất mã ngôn ngữ từ các thành phần và thư mục bổ sung, trả về danh sách đã sắp xếp và loại trùng lặp. Có thể truyền kết quả `compScan` có sẵn vào `comp_li` để tái sử dụng.

Nhập từ `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`: Dùng oxc để phân tích cú pháp ESM, trả về AST của chương trình; nếu có lỗi cú pháp sẽ ném `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`: Duyệt AST bằng `Visitor` của oxc, với `handlers` là đối tượng có khóa là loại nút.

### compileNt

Nhập `compileNt` và `checkNt` từ `@webc.site/compile/nt.js`. Danh sách thư mục đặt ở tham số đầu tiên. Mỗi lần gọi đọc cấu hình độc lập, có thể biên dịch đồng thời.

`await compileNt(dir_li, options)` quét các mục `i18n/<ngôn ngữ>/_.nt` trong thư mục được chỉ định và biên dịch thành gói ngôn ngữ qua [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) và [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Có thể bỏ `options`. `cwd` mặc định là thư mục làm việc hiện tại, `from_lang` mặc định là `zh`, `mode` mặc định là `prod`, `suffix` mặc định là `.js`.
- `accept(dir)` quyết định có quét hay không trước khi vào thư mục. Truyền `dict_map` để lưu từ điển đã phân tích theo thư mục, dùng lại cho cùng một lần build. Trang web đặt tên tài nguyên theo byte cuối cùng, đặt `suffix: null` để bỏ qua việc tính hash cho tên tệp trung gian.
- Mặc định bỏ qua demo. Dùng `include_demo: true` để bao gồm demo, hoặc `demo_only: true` để chỉ biên dịch demo. Khi chỉ biên dịch demo, cho phép không có từ điển demo, trả về danh sách trống và danh sách tài nguyên trống. Các chế độ khác sẽ báo lỗi nếu không tìm thấy từ điển nguồn.
- Xuất ra mô-đun ESM, tự động chuyển mã HTML khi cần. Mỗi mục `manifest` bao gồm mã thành phần `id`, ánh xạ từ tên phím đến chỉ mục `keys` và danh sách ngôn ngữ `lang_li`. Từ điển giữ lại toàn bộ phím của ngôn ngữ nguồn, sắp theo thứ tự tệp nguồn.
- `dev` xuất ra đối tượng tên phím theo từng thành phần, hỗ trợ chèn và sắp xếp lại mục từ khi cập nhật nóng. `comp` xuất ra mảng đọc theo chỉ mục cho thành phần độc lập và demo trực tuyến. Đường dẫn tệp của cả hai đều là `<comp_key>/<lang>.js`.
- `prod` tổng hợp mảng thành phần chính theo ngôn ngữ và dùng 12 ký tự base64url đầu của SHA-256 làm tên tệp; mục từ thiếu sẽ tự động điền bằng ngôn ngữ nguồn và ghi vào `diag_li`
- Trả về `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` kiểm tra từ điển thành phần và demo. Bỏ qua thư mục làm việc thì dùng thư mục hiện tại. Bỏ qua ngôn ngữ nguồn thì kiểm tra tất cả ngôn ngữ; khi chỉ định thì chỉ kiểm tra ngôn ngữ đó.

- Bắt buộc mỗi thư mục ngôn ngữ chỉ tồn tại tối đa một tệp `_.nt`, tên khóa tuân thủ quy tắc định danh và giá trị chỉ giới hạn ở chuỗi hoặc mảng chuỗi, đồng thời xác minh tính hợp lệ của các vị trí biến [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Quét và kiểm tra phụ thuộc

Nhập từ `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` trả về đường dẫn tương đối, tên module đầy đủ, có xuất hay không và có xuất mặc định hay không, xác định nhập tĩnh, xuất lại và nhập động dùng chuỗi hoặc mẫu không nội suy.
- `importScan(code, file_path = 'input.js')`: phân tích các lệnh `import` tĩnh và `import()` động dạng literal, trả về `{ rel_li, pkg_li }`, tự động loại bỏ trùng lặp và lọc các giao thức tích hợp sẵn `node:` và `bun:`

Nhập `depGraph` và `depWalk` từ `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` liệt kê các thư mục gốc của thành phần nội bộ và bên ngoài. `alias_root` là thư mục mà `@webc.site/ui/` trỏ đến. Liên kết mềm giữ nguyên đường dẫn logic trong dự án.
- `scan(file)` chỉ phân tích cùng một tệp một lần trong mỗi lần build, giữ lại thông tin tham chiếu và xuất, đồng thời giải phóng cây cú pháp. `expand(spec, follow)` có thể bổ sung các tệp tương ứng với mô-đun ảo và bí danh framework.
- `dependencies(dir, demo = false, entry_li = [])` quét thư mục và các điểm vào bổ sung, trả về ánh xạ từ thư mục thành phần đến đường dẫn trung gian. Mặc định bỏ qua thư mục demo, nhưng các tệp demo được nhập tường minh vẫn tham gia kiểm tra.
- Mỗi khi `depWalk` đến một thư mục mới, nó gọi `check(dir, chain)`. Kết quả được sắp xếp theo thứ tự phụ thuộc đứng trước. Việc quét bao gồm import tĩnh, re-export, import động, địa chỉ tài nguyên, bao gồm style và template. Các import động không phải literal phải được đánh dấu tường minh là tải tại runtime.

### Công cụ tài nguyên SVG

- `@webc.site/compile/svgDataUrl.js` xuất mặc định `svgDataUrl(source)`: Nén khoảng trắng
- `@webc.site/compile/svgShare.js` xuất mặc định `svgShare(css_map, share)`: `css_map` là bản ánh xạ từ khóa tài nguyên đến văn bản CSS; `share(hash, definition, owner_set)` nhận hash của định nghĩa SVG dùng chung, định nghĩa biến `--w_<hash>` và tập hợp khóa tài nguyên sở hữu. Khi một tài nguyên được dùng lại đơn lẻ, định nghĩa sẽ nằm lại trong bảng kiểu của chính nó; định nghĩa dùng chung bởi nhiều tài nguyên sẽ được xử lý qua callback; hàm viết lại `css_map` tại chỗ.

### Mã lỗi và hằng số

Nhập từ `@webc.site/compile/const.js`:

- Mã lỗi số: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Hằng số chế độ: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
