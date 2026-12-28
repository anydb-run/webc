# @webc.site/compile

OXC로 JS를 파싱하고, eslint-scope로 임포트 바인딩을 식별하며, MagicString으로 소스 코드를 수정하고 소스 맵을 생성합니다.

세 가지 핵심 컴파일 작업을 수행합니다: 컴포넌트 내 `$i18n` 호출 재작성, `.nt` 번역 항목 검증 및 압축 언어 팩 패키징, 소스 코드 상대 경로 및 서드파티 패키지 의존성 스캔.

## 사용

데모는 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js)에서 가져왔습니다:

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
  ['zh', '안녕하세요,'],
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

## 인터페이스

### i18nFile

`@webc.site/compile`에서 임포트합니다. 컴파일러는 `$i18n/_.js`로부터 상대 임포트된 `$i18n`을 인식하며, 임포트 별칭을 지원합니다. 내부 함수에서 동일한 이름의 매개변수나 지역 변수는 그대로 유지됩니다. 매크로는 직접 호출만 가능하며, 화살표 함수를 하나의 인수로 받습니다. 매크로를 다른 변수에 할당하거나, 여러 실제 인수를 전달하거나, 구조 분해 형식을 사용하면 `ERR_MACRO_ARG`이 발생합니다. 매개변수 이름은 반드시 소스 사전에 있어야 합니다.

- `i18nFile(code, file_path, root, from_lang, options)`의 `code`는 모듈 소스 코드, `file_path`는 모듈 절대 경로, `root`는 컴포넌트 루트 디렉터리, `from_lang`은 소스 언어입니다. `options`에는 `mode`, `manifest`, `demo_manifest`가 포함되며, `mode`는 `dev`, `prod` 또는 `comp`가 될 수 있습니다. 뒤의 두 항목은 `compileNt`에서 생성된 목록입니다. 매크로 임포트가 없을 경우 `undefined`를 반환하며, 호출 측에서 원문을 유지합니다. 매크로에 일치하면 `{ code, map }`을 반환하며, 독립 컴포넌트 모드 `comp`에서는 소스 맵을 생성하지 않으므로 `map`은 `null`이 됩니다.
- 컴파일러는 현재 모듈에서 위로 소스 사전을 검색하며, `demo/` 또는 프로젝트 루트 디렉터리까지 찾습니다. 컴포넌트 진입점과 하위 디렉터리의 보조 모듈도 동일한 규칙을 따릅니다.
- 개발 모드 `dev`에서는 소스 사전으로 키 이름을 직접 검증하고, 키 이름에 따라 구조 분해하며, `$i18n/dev.js`에서 `i18nDev`를 자동으로 임포트합니다. 핫 업데이트 시 항목 순서를 조정할 수 있습니다. `devLangCode`는 요청된 컴포넌트와 언어만 컴파일합니다.
- 프로덕션 콜백은 소스 사전의 숫자 인덱스에 따라 구조 분해합니다. `copy`의 인덱스가 0이고 `failed`가 2일 경우, 콜백 `(failed, copy) => …`는 `({2:failed,0:copy}) => …`로 컴파일됩니다.
- 프로덕션 모드 `prod`는 `manifest`에 따라 `i18nReg`를 생성하고, `demo_manifest`에 따라 온라인 데모용 `i18nDemo`를 생성합니다. 독립 컴포넌트 모드 `comp`는 `i18nComp(import.meta.url, …)`를 사용하여 컴포넌트 자체의 언어 팩 위치를 찾습니다.

`@webc.site/compile/intl/compile.js`에서 임포트한 언어 컴파일 보조 함수:

- `devLangCode(comp_dir, from_lang, lang)`: 컴포넌트 소스 사전과 지정된 언어 항목을 읽어 개발 모드 언어 팩 모듈 코드를 반환합니다. 대상 언어가 없는 경우 소스 언어로 롤백합니다.
- `compRead(dir, from_lang)`: 컴포넌트의 모든 언어를 읽어 `{ keys, lang_li, fb_li, lang_map }`을 반환하며, 소스 사전이 없는 경우 `undefined`를 반환합니다. `keys`는 키 이름에서 숫자 인덱스로의 매핑이고, `lang_map`은 언어에서 사전 객체로의 매핑입니다.

### 독립 컴포넌트 배포

`webc dl`은 각 컴포넌트 자체의 사전을 직접 읽고 `compAssets`를 재사용하여 언어 팩을 생성하므로, 재귀적 스캔과 하위 디렉터리 항목의 혼입을 방지합니다.

`@webc.site/compile/pub.js`에서 `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])`를 임포트합니다. `code`는 배포 대상 모듈 소스 코드, `comp`는 컴포넌트 이름으로, 생략 시 공유 블록으로 처리됩니다. `min_css`는 `cssLoad` 호출에 인라인되는 스타일 텍스트이고, `svg_hash_li`는 모듈 헤더에서 임포트해야 하는 공유 SVG 해시 목록입니다. 이 함수는 수정된 소스 코드 문자열을 반환하며, 다운로드 버전의 상대 경로를 CDN 경로로 수정하고, CSS와 공유 SVG를 주입하며, 임포트된 `i18nComp` 호출을 `./i18n/<comp>/`로 가리키도록 변경합니다.

컴포넌트의 전역 기본 설정은 같은 디렉터리의 `default.js`에 있습니다. `webc dl`은 편집 가능한 소스 코드를 보존하고 그 종속성을 수집하며, `webc pub`은 진입점을 `컴포넌트명.default.js`로 게시하고 `./_.js` 및 다른 컴포넌트에 대한 상대 임포트를 동시에 재작성합니다.

### 파일 및 타입 도구

`@webc.site/compile/fs.js`에서 가져오기:

- `posNorm(path_str)`: 경로를 POSIX 정슬래시 형식으로 통일하며, 빈 문자열은 `'.'`을 반환합니다.
- `realDir(path_str)`: 심볼릭 링크를 정규화하여 해석한 실제 디렉터리 경로를 반환하며, 경로가 존재하지 않을 경우 해석된 절대 경로를 반환합니다.
- `isDir(path_str)`: 경로가 존재하고 디렉터리인지 판단합니다.
- `isPathIn(parent, child)`: `child`가 `parent` 내에 있거나 `parent`와 동일한지 판단합니다.
- `dirClean(dir)`: 디렉터리를 재귀적으로 삭제한 후 빈 디렉터리를 다시 생성합니다.
- `fileCopy(src, dst)`: 대상 부모 디렉터리를 생성하고 파일을 복사합니다.
- `sha(input, len = 12, enc = 'base64url')`: 잘린 SHA-256 다이제스트를 계산합니다.
- `csvSplit(li = [])`: 쉼표로 구분된 매개변수 목록을 분할하고 중복 및 빈 항목을 제거합니다.
- `pkgVerRead(dir, fallback = '0.1.0')`: 대상 디렉터리의 `package.json` 버전 번호를 읽어옵니다.

`@webc.site/compile/escape.js`에서 `attrEsc(val)`, `htmlEsc(val)`, `xmlEsc(val)`을 임포트하며, 각각 속성 값, HTML 텍스트, XML 텍스트의 이스케이프에 사용됩니다. 세 함수 모두 `&`, `<`, `>`, `"`를 이스케이프하며, 뒤의 두 함수는 작은따옴표를 각각 `&#39;`와 `&apos;`로 이스케이프합니다.

`@webc.site/compile/type.js`에서 타입 판별 함수 `isStr(val)`, `isArr(val)`, `isBuf(val)`, `isObj(val)`를 가져옵니다. 이 함수들은 `typeof`나 리얼름 간 검사를 사용하지 않고 생성자를 기준으로 기본 타입을 판별합니다.

### 스캔 및 AST 도구

`@webc.site/compile/scan.js`에서 다음을 임포트합니다:

- `dirSubList(dir)`: 디렉터리 내 항목 중 이름순으로 정렬하고 점으로 시작하는 항목을 무시한 하위 디렉터리 이름 목록을 반환합니다.
- `walkFiles(dir, skip_name = '')`: 디렉터리 내 모든 파일 경로를 재귀적으로 반환하며, 지정된 이름의 최상위 항목을 건너뛸 수 있습니다.
- `compScan(ui_root)`：`_.js` 또는 `_.styl`을 포함하는 컴포넌트 디렉터리를 스캔하여 `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }` 목록을 반환합니다.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`：컴포넌트와 추가 디렉터리 내의 언어 코드를 병합하여 정렬되고 중복이 제거된 목록을 반환합니다. `comp_li`에는 기존 `compScan` 결과를 전달하여 재사용할 수 있습니다.

`@webc.site/compile/ast.js`에서 다음을 가져옵니다.

- `jsParse(code, file_path = 'input.js', range = false)`：oxc를 사용하여 ESM을 파싱하고 프로그램 AST를 반환합니다. 구문 오류 발생 시 `[ERR_MACRO_ARG, file_path, message]`를 발생시킵니다.
- `astVisit(program, handlers)`：oxc `Visitor`를 사용하여 AST를 순회하며, `handlers`는 노드 유형을 키로 사용합니다.

### compileNt

`@webc.site/compile/nt.js`에서 `compileNt`와 `checkNt`를 가져옵니다. 디렉터리 목록을 첫 번째 파라미터로 전달합니다. 호출할 때마다 설정을 독립적으로 읽어 동시 컴파일이 가능합니다.

`await compileNt(dir_li, options)`는 지정된 디렉터리 내의 `i18n/<언어>/_.nt` 항목을 스캔하고 [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) 및 [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)를 통해 언어 팩으로 컴파일합니다.

- `options`는 생략할 수 있습니다. `cwd`는 기본값으로 현재 작업 디렉터리를 사용하고, `from_lang`은 기본값으로 `zh`를, `mode`는 기본값으로 `prod`를, `suffix`는 기본값으로 `.js`를 사용합니다.
- `accept(dir)`는 디렉터리에 진입하기 전에 스캔할지 여부를 결정합니다. `dict_map`을 전달하면 디렉터리별 파싱된 사전을 저장하여 동일한 빌드에서 재사용할 수 있습니다. 사이트는 최종 바이트를 기준으로 리소스에 이름을 부여하며, `suffix: null`로 설정하면 중간 파일명의 해시 계산을 건너뜁니다.
- 기본적으로 데모는 건너뜁니다. `include_demo: true`를 사용하여 데모를 포함하거나, `demo_only: true`를 사용하여 데모만 컴파일합니다. 데모만 컴파일할 때는 데모 사전어가 없어도 허용되며, 빈 목록과 빈 리소스 목록을 반환합니다. 다른 모드에서는 소스 사전어를 찾지 못하면 오류가 발생합니다.
- ESM 모듈을 출력하며, 필요에 따라 HTML 이스케이프를 내장합니다. 각 `manifest` 항목에는 컴포넌트 번호 `id`, 키 이름에서 인덱스로의 매핑 `keys`, 언어 목록 `lang_li`가 포함됩니다. 사전은 모든 소스 언어 키를 보존하며 소스 파일 순서대로 정렬합니다.
- `dev`는 컴포넌트별로 키 이름 객체를 출력하며, 핫 업데이트 시 항목 삽입 및 재배열을 지원합니다. `comp`는 독립 컴포넌트와 온라인 데모를 위해 인덱스로 읽는 배열을 출력합니다. 두 경우 모두 파일 경로는 `<comp_key>/<lang>.js`입니다.
- `prod`는 언어별로 메인 컴포넌트 배열을 통합하고 SHA-256 앞 12자리를 base64url로 인코딩하여 파일명으로 사용하며, 누락된 항목은 자동으로 소스 언어로 폴링하여 채우고 `diag_li`에 기록합니다
- `{ manifest, asset_li, diag_li }` 반환

### checkNt

`await checkNt(dir_li, cwd, from_lang)`는 컴포넌트와 데모 사전어를 검사합니다. 작업 디렉터리가 생략되면 현재 디렉터리를 사용합니다. 소스 언어가 생략되면 모든 언어를 검사하고, 지정된 경우 해당 언어만 검사합니다.

- 각 언어 디렉터리 내 단일 `_.nt` 파일만 존재하도록 강제하고, 키 이름은 식별자 규격을 충족하며 값은 문자열 또는 문자열 배열로만 제한하고, [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) 변수 슬롯 유효성을 검증

### 종속성 스캔 및 검사

`@webc.site/compile/dep_li.js`에서 가져오기:

- `specScan(code, file_path)`는 상대 경로, 전체 모듈 이름, 내보내기 유무, 기본 내보내기 유무를 반환하며 정적 가져오기, 재내보내기, 문자열 또는 보간 없는 템플릿을 사용한 동적 가져오기를 식별합니다.
- `importScan(code, file_path = 'input.js')`：정적 `import`와 리터럴 동적 `import()`를 파싱하여 `{ rel_li, pkg_li }`를 반환합니다. 자동으로 중복을 제거하고 `node:` 및 `bun:` 내장 프로토콜을 필터링합니다

`@webc.site/compile/source.js`에서 `depGraph`와 `depWalk`를 가져옵니다.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li`에 로컬 및 외부 컴포넌트 루트 디렉터리가 나열됩니다. `alias_root`는 `@webc.site/ui/`가 가리키는 디렉터리입니다. 심볼릭 링크는 프로젝트 내의 논리적 경로를 유지합니다.
- `scan(file)`은 매 빌드마다 동일한 파일을 한 번만 파싱하고, 참조 및 내보내기 정보를 유지한 뒤 구문 트리를 해제합니다. `expand(spec, follow)`는 가상 모듈 및 프레임워크 별칭에 해당하는 파일을 추가로 보충할 수 있습니다.
- `dependencies(dir, demo = false, entry_li = [])`는 디렉터리와 추가 진입점을 스캔하여 컴포넌트 디렉터리에서 중간 경로로의 매핑을 반환합니다. 기본적으로 데모 디렉터리는 건너뛰지만, 명시적으로 가져온 데모 파일은 검사에 여전히 포함됩니다.
- `depWalk`는 새 디렉터리에 도달할 때마다 `check(dir, chain)`을 호출합니다. 결과는 의존성이 앞선 순서대로 정렬됩니다. 스캔은 정적 가져오기, 재내보내기, 동적 가져오기, 리소스 주소, 스타일 및 템플릿 포함을 포괄합니다. 리터럴이 아닌 동적 가져오기는 런타임 로드로 명시적으로 표시해야 합니다.

### SVG 리소스 도구

- `@webc.site/compile/svgDataUrl.js`는 기본적으로 `svgDataUrl(source)`를 내보냅니다. 단순한 SVG의 공백과 따옴표를 압축하여 CSS에 직접 삽입할 수 있는 `data:image/svg+xml,` 주소를 반환합니다. 텍스트, CDATA 또는 혼합된 따옴표가 포함된 경우 원본 구조를 유지합니다.
- `@webc.site/compile/svgShare.js`는 기본적으로 `svgShare(css_map, share)`를 내보냅니다. `css_map`은 리소스 키를 CSS 텍스트에 매핑한 것이고, `share(hash, definition, owner_set)`는 공유 SVG 정의의 해시, `--w_<hash>` 변수 정의 및 소유 리소스 키 집합을 받습니다. 단일 리소스에서 반복 사용되는 경우 자신의 스타일시트에 유지되고, 여러 리소스에서 공유되는 정의는 콜백에 의해 처리되며, 이 함수는 `css_map`을 제자리에서 수정합니다.

### 오류 코드 및 상수

`@webc.site/compile/const.js`에서 가져오기:

- 수치 오류 코드: `ERR_NT_NESTED`(1), `ERR_NT_KEY`(2), `ERR_NT_VAR`(3), `ERR_MACRO_ARG`(4), `ERR_KEY_MISSING`(5), `ERR_NT_MULTI`(6), `ERR_NT_EMPTY`(7)
- 모드 상수: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
