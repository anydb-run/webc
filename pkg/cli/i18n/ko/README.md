# @webc.site/cli

`webc` CLI 도구로, 구성 요소 스캐폴드 생성, 핫 리로드 디버깅, 2단계 독립 Web 구성 요소 빌드, Git 및 상대 경로 심볼릭 링크 기반 구성 요소 동기화, 다국어 번역 컴파일 및 정적 데모 사이트 빌드를 담당합니다.

각 하위 명령은 동시에 모듈로서 경로별로 내보내지므로 Node 또는 Bun 스크립트에서 프로그래밍 방식으로 호출할 수 있습니다.

## 설치

전역 명령줄 도구 설치(먼저 [Bun](https://bun.sh/)을 설치해야 함):

```sh
bun i -g @webc.site/cli
```

## 사용법

단일 컴포넌트를 생성 및 미리 보거나 전체 데모 사이트를 표시합니다:

```sh
# ui/Alert 아래에 컴포넌트·스타일·용어·데모 템플릿 생성
webc new Alert

# 전체 라이브러리 데모 사이트 개발 서버 시작
webc dev

# 단일 컴포넌트 디버깅 서버 시작
webc dev Copy
```

2단계로 독립 구성 요소를 빌드하거나, 부모 디렉터리의 `webc` 저장소에서 심볼릭 링크 구성 요소를 동기화합니다.

```sh
# 1단계: ui/를 가독성 높고 상대 경로를 사용하며 npm 의존성이 없는 다운로드 가능한 컴포넌트(dist/dl)로 컴파일
webc dl

# 2단계: dist/dl에서 CDN/npm 배포용 압축 파일 및 온라인 URL import가 가능한 결과물(dist/pub) 생성
webc pub

# 부모 디렉터리에서 ../webc를 클론하거나 업데이트하고, 프로젝트 참조를 스캔하여 구성 요소 및 전달 의존성을 ext/webc에 심볼릭 링크로 연결
webc add

# 특정 구성 요소를 명시적으로 심볼릭 링크하거나, git pull을 건너뛰고 로컬 저장소를 재사용
webc add Copy --no-pull
```

번역 후 데모 사이트 또는 언어 팩 빌드:

```sh
# .nt 구문 검사 및 @i18n.site/sdk를 통해 증분 번역 실행
webc tran

# 언어 팩을 dist/i18n에만 컴파일
webc i18n

# 독립형 데모 사이트 빌드(동시에 /c/ 온라인 컴포넌트 팩과 컴포넌트별 지연 로딩 데모 언어 팩을 내보냄), 로컬 미리보기 시작 가능
webc site --preview
```

## 명령줄 인자

### `new <name>`

첫 글자가 스캐폴딩 유형을 결정합니다. 기존 디렉터리는 덮어쓰지 않습니다.

- `webc new motionCurve`는 camelCase 명명을 사용하여 순수 스크립트 진입점 `_.js`와 게시 보류 상태의 `i18n/<from>/README.md`를 생성합니다.
- `webc new Alert`는 PascalCase 명명을 사용하여 컴포넌트 진입점, 스타일, 설명 문서, 컴포넌트 용어 항목 및 독립 데모를 생성합니다.

- `<name>`：필수 위치 매개변수, 컴포넌트 이름
- --ui-dir: 컴포넌트 라이브러리 루트 디렉터리, 기본값 `ui`
- `--from`: 소스 언어 코드, 기본값 `zh`
- `--cat`: `site/compGroup.js`에 작성할 분류 이름(lowerCamelCase일 경우 기본값은 `cat_js`로 귀속)

### `check`

스타일 단위 검사, 레포지토리 정적 규약 가드, `ext/webc` 심볼릭 링크 검증(존재 시 상위 디렉터리 `../webc/ui` 기준으로 검증), `knip`를 일괄 실행합니다. 예외 발생 시 0이 아닌 상태 코드로 종료합니다.

### `dev [comp]`

단일 컴포넌트 격리 디버깅 또는 데모 사이트 개발 서버를 시작합니다.

- 선택적 구성 요소 이름이며, 생략 시 전체 사이트 표시 서비스를 시작합니다.
- --ui-dir: 컴포넌트 라이브러리 루트 디렉터리, 기본값 `ui`
- `--site-dir`: 사이트 소스 코드 디렉터리를 표시하며, 기본값은 `site`입니다.
- `--conf, -c`: 사이트 설정 파일 경로, 기본값은 `<site-dir>/site.nt`를 읽습니다
- `--from`: 소스 언어 코드, 기본값 `zh`
- `--port`: Web 디버깅 포트, 기본값 `3000`
- `--host`: 리슨할 호스트 주소, 기본값 `127.0.0.1`

### `dl`

첫 번째 단계 빌드: 컴포넌트 디렉터리를 읽기 쉽고 npm 의존성이 없는 독립적인 ESM 디렉터리로 컴파일합니다(`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, 공유 런타임 `_/` 및 `manifest.json`).

- --ui-dir: 컴포넌트 라이브러리 루트 디렉터리, 기본값 `ui`
- `--from`: 소스 언어 코드, 기본값 `zh`
- --out: 출력 디렉터리, 기본값 `dist/dl`
- `--tran`: 빌드 전에 `tran` 증분 번역을 실행하며, 기본값은 `false`입니다.

### `pub`

2단계 빌드: `dl` 출력 디렉터리만 읽어, 루트 디렉터리에 압축된 `<Comp>.js`(인라인 CSS, 중복 제거 후 분리된 `svg/<hash>.js`, 단일 컴포넌트 디렉터리 `i18n/<Comp>/<lang>.js` 포함)와 `dl/` 하위 디렉터리로 구성된 2계층 배포 패키지를 생성합니다.

- `--dl`: 1단계 빌드 결과 디렉터리이며, 기본값은 `dist/dl`입니다.
- `--out`: 배포 패키지 출력 디렉터리이며, 기본값은 `dist/pub`입니다.
- `--name`: 생성되는 `package.json`의 패키지 이름이며, 기본값은 `@webc.site/ui`입니다.
- `--ver`: 패키지 버전 번호를 지정합니다. 생략 시 현재 작업 디렉터리의 `package.json`을 읽거나 `0.1.0`으로 대체합니다.

### `add [comp..]`

호스트 프로젝트의 부모 디렉터리에서 `webc` 저장소를 자동으로 클론하거나 fast-forward로 pull합니다(기본값 `../webc`). 프로젝트 소스 코드와 `site.nt`에서 활성화된 내장 뷰를 스캔한 후, 필요한 구성 요소 및 전달 의존성을 상대 경로 심볼릭 링크로 `ext/webc`에 연결합니다. 워크스페이스에 미커밋된 변경 사항이 있거나 오프라인인 경우 로컬 사본을 유지하고 심볼릭 링크 동기화를 계속합니다.

- `[comp..]`: 선택적 위치 인수; 생략 시 프로젝트 참조를 자동으로 스캔하고, 지정 시 주어진 구성 요소 및 전달 의존성을 기준으로 심볼릭 링크를 생성합니다
- `--ext, --out`: 대상 외부 구성 요소 디렉터리, 기본값 `ext/webc`
- `--from`: 로컬 `ui` 디렉터리를 직접 지정하여 `git clone` 및 `git pull`을 건너뜀
- `--repo`: `webc` 클론 시 사용할 Git 저장소 주소, 기본값 `https://atomgit.com/anydb/webc.git`
- `--site-dir`: 내장 뷰가 활성화된 사이트 설정 및 엔트리 디렉터리를 스캔하는 데 사용, 기본값 `site`
- `--pull` / `--no-pull`: 부모 디렉터리에 `webc` 저장소가 이미 존재할 경우 `git pull`을 실행할지 여부, 기본값 `true`
- `--list`: 심볼릭 링크된 구성 요소 및 상태를 목록으로 표시
- `--check`: dangling, 오류 또는 충돌하는 심볼릭 링크가 있는지 검증하고, 예외 시 0이 아닌 종료 코드로 종료
- `--prune`: 프로젝트 소스 코드나 전달 의존성에서 더 이상 참조되지 않는 심볼릭 링크를 정리

다국어를 사용하는 구성 요소는 상대 경로 import로 `$i18n/_.js`에 의존합니다. `webc dl`은 구성 요소 엔트리, 엔터리가 참조하는 보조 JS 모듈 및 `default.js`의 `$i18n` 매크로를 컴파일합니다. `webc add`는 해당 모듈 및 전달 의존성을 자동으로 연결하며, 단독 연결 시 `webc add '$i18n'`을 사용하고, CDN 게시 후 `$i18n.js`에 해당합니다.

### `site [mode]`

`webc site app`, `webc site page` 또는 `webc site s3`로 빌드 모드를 선택합니다. 생략 시 `page` 모드로 빌드됩니다. 리포지토리 내에서는 `webc site` 대신 `bun site`를 사용할 수 있습니다.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app`은 모바일 WebView에 적합합니다. 진입점은 `#/zh/doc/dev` 형식의 라우팅을 사용합니다. 페이지 데이터, 데모, 용어 및 코드 종속성이 모두 하나의 JS 파일에 포함됩니다. 스타일은 패키지에 내장되며 시스템 글꼴을 사용합니다. 비즈니스 인터페이스는 여전히 애플리케이션에서 제공합니다.
- `page`는 `page/` 전체를 사이트 루트 디렉토리에 배포합니다. 서버는 `/zh/doc/dev`를 `/zh/doc/dev.html`로 매핑해야 합니다. 사이트 내 이동 시 JSON을 필요에 따라 로드합니다. 404, RSS, 사이트맵, 아이콘 및 `/c/` 컴포넌트 패키지는 유지합니다.
- `s3`는 메모리에서만 빌드합니다. 리소스 도메인은 해시 리소스 및 `<hash>.md` 본문을 제공하고, 주 사이트는 웹페이지, 인덱스, 사이트맵을 제공합니다. 리소스 도메인은 주 사이트의 크로스오리진 읽기를 허용해야 합니다. 홈페이지는 `index.html`을 사용하며, 다른 페이지는 `zh`, `zh/doc/dev` 등의 객체 키를 직접 사용합니다. 기존 링크 `/zh/`는 301 리디렉션으로 `/zh`로 이동하며 쿼리 파라미터를 유지합니다.

두 가지 온라인 모드 모두 사이트 루트 디렉터리에 [llms.txt](https://llmstxt.org/)와 `sitemap.xml`을 게시합니다. 모델은 `/llms.txt`에서 언어를 선택한 뒤 `/zh/llms.txt`에서 해당 Markdown 본문을 찾습니다. 검색 엔진은 `/sitemap.xml`만 제출하면 되며, 이 파일에는 각 언어별 gzip 분할 파일이 나열됩니다. `page`의 본문 주소는 `/zh/doc/dev.md`와 같은 형식이며, `s3`의 본문 주소는 `s3.prefix`와 파일명으로 구성됩니다. 본문이 공개적으로 읽힐 수 있도록 보장해야 합니다.

게시 설정을 `site/site.nt`에 기록합니다. 여기서 `url`은 정식 주소 생성 및 인덱스의 절대 링크에 사용됩니다.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out`은 `page`와 `app`의 출력 루트 디렉터리를 지정합니다. `from`은 페이지 스캔 및 번역 시 사용하는 소스 언어를 지정합니다.
- `lang.default`는 방문자 언어가 일치하지 않을 때 사용하는 언어로, 기본값은 `en`이며 사이트가 지원하는 언어여야 합니다. `lang.order`는 언어 메뉴의 우선순위를 지정합니다.
- 게시된 페이지의 번역본이 누락되었거나 비어 있거나 초안으로 표시된 경우, 빌드는 모든 누락 항목을 한 번에 나열하고 이전 게시 디렉토리를 유지합니다.
- `page.prefix`는 리소스 경로를 지정하며 기본값은 `/a/`입니다. `/static/`로 변경하면 리소스도 `page/static/`에 기록됩니다.
- `s3.prefix`에는 독립 리소스 도메인과 경로를 입력합니다. 배포 전에 예시 도메인을 교체해야 합니다. `s3.extensionless`를 `false`로 설정하면 각 파일의 기존 확장자를 유지할 수 있습니다.
- `page`에서 `cdn_out`을 설정하여 별도의 리소스 출력 디렉터리를 지정할 수 있습니다. 출력 디렉터리는 작업 디렉터리 기준으로 상대 경로로 해석되며, 빌드 시 정리되므로 전용 디렉터리를 사용하십시오.
- 최상위 수준에서 `tran: true`를 설정하면 로컬 빌드 전에 증분 번역을 실행할 수 있습니다. S3 모드는 기존 번역본만 읽어옵니다.

`publish.js`와 `site.nt`는 동일한 디렉토리에 위치하며 빌드 시 로드됩니다. 아래 예제에서는 Page가 의존성을 번들링하고 S3가 jsDelivr에서 지정된 버전의 `lang`을 로드하도록 합니다. Page도 동일한 매핑을 사용하는 경우, 내보내기 객체에 `page: { importmap }`를 추가합니다.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- `importmap`의 키는 모듈을 정확하게 일치시키거나, `/`로 끝나는 패키지 접두사로 하위 경로를 일치시킬 수 있습니다. 접두사 매핑의 값도 `/`로 끝나야 합니다. 매핑을 생략하면 로컬 종속성을 패키징합니다. App은 항상 종속성을 패키징합니다.
- `publish.js`에서 `s3.publish(assets, pages)`를 설정합니다. 빌더가 메모리에 전체 매니페스트를 수집하고 배포 콜백 완료 후 대기합니다. 두 객체 그룹 모두 경로를 키로, `[Buffer, MIME 타입]`을 값으로 사용합니다. 콜백이 설정되지 않으면 빌드만 수행합니다.
- S3에서 언어별로 HTML을 생성하고 압축합니다. 페이지는 고정된 `/B.js`를 통해 스타일, import 매핑 및 비즈니스 스크립트를 로드합니다. 다국어 링크를 사이트맵에 기록합니다.
- 배포 시 대상 유형에 따라 `Content-Type`을 설정합니다. 먼저 해시 리소스를 업로드합니다. 최초 연동 시에는 `B.js`를 먼저 작성한 뒤 일반 페이지와 홈 페이지를 작성합니다. 이후 배포 시에는 홈 페이지 이후에 `B.js`로 전환합니다. `/B.js`에 `Cache-Control: no-store`를 설정하고, CDN 및 서비스 워커에서 캐시를 건너뛰도록 합니다.
- `webc site s3 --preview`는 메모리에서 페이지와 정적 리소스를 직접 제공하며 배포 콜백을 건너뜁니다. 루트 경로를 제외하고, 슬래시로 끝나는 주소는 슬래시 없는 주소로 301 리다이렉트되며 쿼리 파라미터는 유지됩니다.
- 리소스 이름은 최종 콘텐츠의 해시에서 생성됩니다. 빌더는 먼저 참조된 파일을 처리한 다음, 참조를 다시 쓰고 상위 파일의 해시를 계산합니다. 청크 간에 순환이 발생하면 빌드가 실패하고 참조 체인을 나열합니다.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` 또는 `-c`로 사이트 구성 파일을 지정하며, 기본적으로 `site/site.nt`를 읽습니다.
- `--preview`는 빌드 후 미리보기 서비스를 시작하며, 리스닝 주소는 `preview.host`와 `preview.port`에 의해 결정됩니다.

### `i18n`

디렉터리 내 모든 구성 요소 항목을 스캔하여 컴파일하고, 개발 모드에서는 구성 요소 모듈별로 또는 프로덕션 모드에서는 콘텐츠 해시로 요약된 언어 팩을 생성합니다.

- `--dir`: 스캔할 디렉터리 배열이며, 기본값은 `['ui']`입니다.
- `--from`: 소스 언어 코드로 되돌리기, 기본값 `zh`
- `--mode`: 컴파일 모드, `prod`와 `dev`를 지원하며 기본값은 `prod`입니다.
- `--suffix`: 빌드된 패키지 파일 이름의 확장자. 빈 문자열로 설정하면 해시 이름만 출력하며, 기본값은 `.js`입니다.
- `--out`: 로컬 출력 디렉터리, 기본값 `dist/i18n`
- `--s3`: 운영 언어 팩을 객체 스토리지에 업로드하고 반환된 링크를 `lang_map`에 기록합니다. 기본값은 `false`입니다.
- `--tran`: 컴파일 전에 `tran`을 호출하여 용어를 번역하며, 기본값은 `false`입니다.
- `--include-demo`：`demo` 디렉터리 내의 항목을 포함할지 여부이며, 기본값은 `false`입니다.

### `tran`

먼저 [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile)로 단일 계층 `.nt` 구문과 보간 변수를 검증한 후, [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk)를 호출하여 용어와 문서를 번역합니다.

- --dir: 번역할 디렉터리 배열. 비어 있고 `i18n.nt`가 존재할 경우 설정 파일 규칙에 따라 실행됨
- 작업 설정 파일 경로를 지정합니다.
- `--from`: 소스 언어 코드를 지정하며, 기본값은 `zh`입니다.
- 대상 언어 코드 배열을 지정합니다. 쉼표로 구분하거나 파라미터를 반복 전달할 수 있습니다.
- `--api-conf`：모델 인터페이스 설정 파일 경로(기본값은 `I18N_API_CONF` 또는 시스템 설정 디렉터리 `i18n.site/api.nt`를 읽어옵니다)
- 전역 번역 동시성 최대 처리량
- `--theirs`: Git 충돌 표시가 있을 경우 병합 측을 우선적으로 사용하며, 기본값은 `false`입니다.
- `--purge`: 대상 디렉터리의 번역 캐시를 지우고 종료하며, 번역 API를 호출하지 않습니다. 기본값은 `false`입니다.
- `--check`: 번역 전에 `.nt` 구조 검사를 실행하며, `--no-check`를 사용하여 건너뛸 수 있습니다. 기본값은 `true`입니다.
- `--plain`: 번역 진행 상황을 줄 단위로 강제로 출력합니다. 기본적으로 터미널에서 진행률 표시줄이 자동으로 새로고침되며, 기본값은 `false`입니다.
- `--quiet`：실시간 번역 진행 상태 출력을 비활성화하며, 기본값은 `false`입니다.
- `--retry`：일부 파일 실패 시 자동 재번역 재시도 횟수, 기본값 `3`

## 프로그래밍 인터페이스

각 하위 명령어 모듈은 `@webc.site/cli/cmd/`에 위치하며, 기본으로 내보내는 함수는 옵션 객체를 받거나 위치 기반 인수로 전달받으며, 파라미터 이름은 해당 명령줄 옵션의 스네이크 케이스 형식입니다.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')`는 컴포넌트 디렉터리를 생성하고 그 절대 경로를 반환합니다.
- `cmd/dev.js`：`dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, 기본값으로 `comp`는 비어 있고 `port`는 `3000`, `host`는 `127.0.0.1`입니다. `{ web, url }`를 반환하며, 전체 사이트 모드에서는 정규화된 `conf`도 포함됩니다.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`는 기본적으로 `dist/dl`에 출력하며, `{ out_dir, comp_li, manifest }`를 반환합니다.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`는 기본적으로 `dist/dl`을 읽어 `dist/pub`에 출력하며, 패키지 이름은 `@webc.site/ui`이고 `{ out_dir, name, version, comp_li }`를 반환합니다.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })` - 부모 디렉터리의 `webc` 저장소를 클론하거나 pull하고 상대 경로 심볼릭 링크로 구성 요소 및 전달 의존성을 연결하며, `{ created, skipped, repo, action }`를 반환; 동시에 `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` 및 상태 상수 `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`을 export합니다.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`는 기본적으로 `['ui']`를 스캔하고 모드는 `prod`, 출력은 `dist/i18n`이며, `{ manifest, lang_map, asset_li, diag_li }`를 반환합니다.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. `clear`가 참이면 `{ cleared }`를 반환하고, 그렇지 않으면 SDK 번역 결과를 반환합니다. `on_progress(ev)`는 진행률 이벤트를 수신하며, 이벤트 필드에는 `kind`, `done`, `total`, `hit`, `fail`, `out`, `msg`가 포함됩니다. 모듈은 또한 `progressRender(plain, out)`를 내보내어 진행률 렌더링 콜백을 반환합니다.
- `cmd/site.js`: `site(cwd)`는 번역 콜백과 컴포넌트 배포 콜백이 구성된 사이트 빌드 작업을 반환하며, 계속 체이닝으로 설정하고 `build()`를 호출할 수 있습니다.

옵션 기본값은 `@webc.site/cli/const.js`에 집중 관리되며, `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` 및 `DEFAULT_RETRY`를 포함합니다.

## 구성 파일

### 번역 작업 구성 `i18n.nt`

`webc tran`을 실행할 때 `--dir`이 지정되지 않으면 작업 디렉터리에서 `i18n.nt`를 찾습니다:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- 스캔할 `i18n` 디렉터리 경로 또는 와일드카드 패턴
- 소스 언어 코드
- 대상 언어 코드 목록이며, 생략 시 지원되는 모든 언어로 번역합니다

모델 API 구성 `api.nt`、용어집 `i18n.term.nt` 및 번역 캐시 메커니즘은 [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk)에서 통합 관리합니다.

### 객체 스토리지 업로드 환경 변수

`webc i18n --s3`를 실행할 때, [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up)를 통해 콘텐츠 해시로 언어 패키지를 업로드하며, `--suffix`를 사용하여 확장자가 있는 객체 또는 확장자가 없는 객체에 기록할지 결정합니다.
