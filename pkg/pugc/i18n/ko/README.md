# Pug 동형 컴파일 및 증분 DOM 업데이트

Pug 템플릿을 서버 측 HTML 렌더링 함수와 브라우저 측 세분화된 DOM 업데이트 모듈로 컴파일합니다. 브라우저용 결과물에는 Pug 파서가 포함되지 않으며, 경량 런타임에만 의존합니다.

## 사용법

시연 예시는 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js)에서 가져왔습니다.

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// 동일한 Pug 템플릿으로 서버 측 HTML과 브라우저 증분 업데이트 모듈을 동시에 생성합니다.
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['컴포넌트', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## 인터페이스

### ssrCompile

`@webc.site/pugc/ssr.js`에서 `ssrCompile`, `ssrCompileFile`을 임포트합니다.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])`은 Pug 소스를 컴파일하여 `(...args) => html` 렌더링 함수를 반환합니다. `filename`은 상대 `include`를 해석하는 데 사용되며, `basedir`는 포함 경로의 기준 디렉터리, `param_li`는 렌더링 함수의 파라미터 이름을 지정합니다.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])`는 템플릿 파일을 직접 읽어 컴파일하며, `basedir`가 비어 있으면 템플릿이 있는 디렉터리를 사용합니다.
- 기본 파라미터는 `['p', 's', 'c', 'h']`이며, 템플릿에서 `- const [...] = p`를 사용해 페이지 데이터를 가져올 수 있습니다. 동적 텍스트와 속성은 자동으로 이스케이프되며, `!=`는 원시 HTML을 출력합니다. 태그, 속성, 조건, `each`, `include`를 지원합니다.
- 생성된 함수는 런타임 보조 함수에만 의존하며 Pug 모듈을 로드하지 않습니다. 템플릿 파싱에 실패하면 `ERR_PUGC_PARSE`이 발생하고, 아직 지원하지 않는 노드 유형을 만나면 `ERR_PUGC_UNSUPPORTED`이 발생합니다.

### domCompile

기본 진입점인 `@webc.site/pugc`에서 `domCompile`, `domCompileFile`을 임포트합니다.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')`를 독립 ESM 모듈 문자열로 컴파일합니다. `filename`과 `basedir`는 `include`를 해석하는 데 사용되며, `rt_spec`는 런타임 모듈 지정자를 지정하고, `param_sig`는 모듈 기본 내보내기 함수의 매개변수 시그니처를 지정합니다.
- 모듈 기본 내보내기는 `(p, s, c, h) => [frag, node_li, patch, unmount]`입니다. `frag`는 페이지에 직접 삽입할 수 있는 문서 조각이며, `node_li`는 정적 골격 노드입니다. `patch(...args)`는 텍스트, 속성, 조건 및 목록을 제자리에서 업데이트하고, `unmount()`는 자식 노드를 정리합니다.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')`는 템플릿 파일을 읽어 컴파일하며, `basedir`가 비어 있으면 템플릿이 있는 디렉터리를 사용합니다.
- 목록은 컴파일 후 키별로 노드를 재사용합니다. 가상 DOM이 없으며 런타임에는 보조 함수만 가져옵니다.

### pugAstParse 및 pugFileParse

`@webc.site/pugc/parse.js`에서 `pugAstParse`, `pugFileParse`를 가져옵니다.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')`는 소스 코드 문자열을 파싱하고 `pug-load`를 통해 `include`를 전개하여 평탄화된 Pug AST를 반환합니다. 파싱에 실패하면 `[ERR_PUGC_PARSE, filename, message]`를 던집니다.
- `pugFileParse(file_path, basedir = '')`는 템플릿 파일을 읽고 파싱하며, `basedir`가 비어 있으면 `pug-load`가 템플릿이 있는 디렉터리를 사용합니다.

### 속성 및 조건 보조 기능

`@webc.site/pugc/attr.js`에서 다음을 가져옵니다.

- `htmlEsc(val)`: HTML 텍스트 및 속성 값 이스케이프.
- `attrHtml(name, val)`: 단일 HTML 속성 조각을 생성합니다. `null`, `undefined`, `false`는 빈 문자열을 반환하고, `true`는 속성 이름만 출력하며, 그 외 값은 이스케이프한 뒤 큰따옴표에 기록합니다.
- `attrParts(attr_li = [], strip_key = false)`: `{ name, val }` 속성 목록을 정적 조각과 동적 표현식으로 분리하여 `[parts, dynamic_class_li]`를 반환하고 속성 순서를 유지합니다. `strip_key`는 `key` 속성을 건너뜁니다.

`@webc.site/pugc/analyze.js`에서 `condChain(node)`를 가져옵니다. 중첩된 Pug 조건 노드를 `[[test, block], ...]`로 전개하며, 마지막 `else` 분기는 빈 문자열을 테스트 표현식으로 사용합니다.

### 런타임 및 상수

- `@webc.site/pugc/rt.js`는 컴파일 결과물에서 사용되는 `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each`, `$rmBlock`을 제공합니다.
- `$tpl(html)`는 조각 복제 함수를 반환하며, 호출 시 `[frag, node_li]`를 반환합니다. `$f(node)`와 `$n(node)`는 첫 번째 자식 노드와 다음 형제 노드를 읽습니다. `$t(node, val)`는 텍스트를 업데이트하고, `$a(el, key, val)`는 속성을 업데이트하며, `$cls(...parts)`는 클래스 이름을 병합하고, `$c(el, val)`는 `className`을 설정하며, `$h(el, html)`는 신뢰할 수 있는 HTML을 설정합니다.
- `$if(anchor, branch_li)`는 `[update, unmount]`를 반환하며, `update(index, arg_li)`는 원 위치에서 조건 분기를 전환하고 재사용합니다. `branch_li`의 각 항목은 렌더링 인스턴스를 반환하는 함수입니다. `$each(anchor, itemMake, keyFn)`는 `[update, unmount]`를 반환하며, `update(list, outer_li)`는 키를 기반으로 리스트 항목을 재사용합니다. `keyFn(item, index)`를 생략하면 인덱스를 사용합니다. `$rmBlock(node_li, un_li)`는 정리 함수를 순차적으로 실행하고 노드 목록을 제거합니다.
- `@webc.site/pugc/const.js`에서 `ERR_PUGC_UNSUPPORTED`(50), `ERR_PUGC_PARSE`(51), `DEFAULT_RT_SPEC`, `VOID_TAG_SET`을 내보냅니다.
- 컴파일 지시 코드 `OP_TEXT`(1), `OP_ATTR`(2), `OP_CLS`(3), `OP_RAW`(4), `OP_IF`(5), `OP_EACH`(6)은 `analyze.js`와 `dom.js` 사이에서 중간 표현을 전달하는 데 사용됩니다.
