# @webc.site/cli

`webc` 명령줄 도구로, 컴포넌트 스캐폴딩 생성·핫 리로드 디버깅·2단계 독립형 Web 컴포넌트 빌드·npm 없이 컴포넌트 다운로드 및 설치·다국어 번역 컴파일·정적 데모 사이트 빌드를 담당합니다.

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

`webc add api`를 실행하여 사이트 요청, 인증 코드 및 로그인 팝업의 기본 구성을 설치합니다. 초기화에 참여하는 각 모듈은 자체 `default.js`를 유지하며, 로컬에서 수정한 후 다시 설치해도 이러한 변경 사항이 보존됩니다. `--force`를 사용하면 로컬 수정 내용이 덮어씌워집니다. 자세한 내용은 [전체 사이트 초기화](https://webc.site/zh/ui/api)를 참조하세요.

두 단계로 독립적인 구성 요소를 빌드하여 대상 디렉터리로 다운로드합니다.

```sh
# 1단계: ui/를 가독성 높고 상대 경로를 사용하며 npm 의존성이 없는 다운로드 가능한 컴포넌트(dist/dl)로 컴파일
webc dl

# 2단계: dist/dl에서 CDN/npm 배포용 압축 파일 및 온라인 URL import가 가능한 결과물(dist/pub) 생성
webc pub

# 기본 npm CDN에서 Copy 및 종속 구성요소를 src/ui로 다운로드 (package.json 변경 없음)
webc add Copy

# 필요에 따라 특정 언어만 다운로드하고 소스 또는 출력 디렉터리를 사용자 지정할 수 있습니다
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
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

지정된 컴포넌트 디렉터리 아래에 순수 함수형 컴포넌트 스캐폴드를 생성하고, 동시에 `i18n/<from>/README.md`·`i18n/<from>/_.nt`·`demo/_.js`·`demo/_.styl`·`demo/i18n/<from>/_.nt`를 생성합니다.

- `<name>`：필수 위치 매개변수, 컴포넌트 이름
- --ui-dir: 컴포넌트 라이브러리 루트 디렉터리, 기본값 `ui`
- `--from`: 소스 언어 코드, 기본값 `zh`

### `dev [comp]`

단일 컴포넌트 격리 디버깅 또는 데모 사이트 개발 서버를 시작합니다.

- 선택적 구성 요소 이름이며, 생략 시 전체 사이트 표시 서비스를 시작합니다.
- --ui-dir: 컴포넌트 라이브러리 루트 디렉터리, 기본값 `ui`
- `--site-dir`: 사이트 소스 코드 디렉터리를 표시하며, 기본값은 `site`입니다.
- `--conf, -c`: 사이트 설정 파일 경로, 기본값은 `<site-dir>/site.nt`를 읽습니다
- `--from`: 소스 언어 코드, 기본값 `zh`
- `--ext`: 사이트 라우팅 확장자를 덮어씁니다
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

### `add <comp..>`

1단계 `dl` 결과물에서 npm 종속성이 없는 컴포넌트와 전달 종속성을 대상 디렉터리로 다운로드합니다. 호스트의 `package.json`은 수정하지 않으며, 출력 디렉터리에 `cache.csv`를 유지하여 로컬에서 수동으로 수정한 파일을 보호합니다(로컬 수정 사항이 발견되면 기본적으로 건너뛰고 덮어쓰지 않습니다).

- `<comp..>`: 필수 위치 매개변수이며, 컴포넌트 이름(`Copy`), 패키지 한정 이름(`@scope/pkg@ver/Comp`), 또는 온라인 URL을 지원합니다.
- `--from, --src`: 컴포넌트 소스, npm 패키지명·로컬 디렉터리·원격 HTTP 주소 지원, 기본값 `@webc.site/ui`
- `-o, --out`: 대상 쓰기 디렉터리이며, 기본값은 `src/ui`입니다.
- `--lang`: 다운로드할 언어 코드 목록을 지정합니다(소스 언어는 항상 유지됩니다. 생략 시 사용 가능한 모든 언어를 다운로드합니다).
- `--force`: 로컬에서 수동으로 수정한 파일이 존재할 경우 강제로 덮어씁니다. 기본값은 `false`입니다.

다국어를 사용하는 컴포넌트는 상대 임포트로 `$i18n/_.js`에 의존합니다. `webc dl`은 컴포넌트 진입점, 진입점이 참조하는 보조 JS 모듈, 그리고 `default.js`의 `$i18n` 매크로를 컴파일합니다. `webc add`는 해당 모듈을 자동으로 설치하며, 단독으로 설치할 때는 `webc add '$i18n'`을 사용합니다. CDN에 배포된 후에는 `$i18n.js`에 해당합니다.

### `site [mode]`

`webc site app`, `webc site page` 또는 `webc site s3`로 빌드 모드를 선택합니다. 생략 시 `page` 모드로 빌드됩니다. 리포지토리 내에서는 `webc site` 대신 `bun site`를 사용할 수 있습니다.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- `app`은 모바일 WebView에 적합합니다. 진입점은 `#/zh/doc/dev` 형식의 라우팅을 사용합니다. 페이지 데이터, 데모, 용어 및 코드 종속성이 모두 하나의 JS 파일에 포함됩니다. 스타일은 패키지에 내장되며 시스템 글꼴을 사용합니다. 비즈니스 인터페이스는 여전히 애플리케이션에서 제공합니다.
- `page`는 전체 `page/` 디렉터리를 사이트 루트 디렉터리에 배포합니다. 각 라우팅은 기본적으로 해당 디렉터리 내의 `index.html`을 생성하며, `/zh/doc/dev`에 접속하면 미리 렌더링된 문서를 볼 수 있습니다. 사이트 내 이동 시 JSON을 필요에 따라 로드합니다. 404, RSS, 사이트맵, 아이콘 및 `/c/` 구성 요소 패키지를 유지합니다.
- `s3`는 먼저 `assets/` 아래의 객체를 `mime.json`에 명시된 Content-Type에 따라 독립 리소스 도메인으로 업로드한 후 `www/`를 배포합니다. 리소스 도메인은 기본 사이트의 교차 출처 읽기를 허용해야 하며, 기본 사이트 쿠키의 도메인 범위는 리소스 도메인을 제외해야 합니다. HTML 및 SEO 파일은 기본 사이트에 남습니다.

배포 설정을 `site/site.nt`에 기록하고, 모드를 전환할 때는 모드 이름만 전달합니다.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out`은 세 가지 모드에서 공통으로 사용하는 출력 루트 디렉터리입니다. `ui_dir`는 구성 요소 라이브러리 디렉터리를 지정하고, `from`은 소스 언어를 지정합니다.
- `page.prefix`는 리소스 경로를 지정하며 기본값은 `/a/`입니다. `/static/`로 변경하면 리소스도 `page/static/`에 기록됩니다.
- `s3.prefix`에는 독립 리소스 도메인과 경로를 입력합니다. 배포 전에 예시 도메인을 교체해야 합니다. `s3.extensionless`를 `false`로 설정하면 각 파일의 기존 확장자를 유지할 수 있습니다.
- 두 가지 웹 페이지 모드 모두 `ext: .html`을 설정하여 페이지 확장자를 유지할 수 있으며, `cdn_out`을 설정하여 별도의 리소스 출력 디렉터리를 지정할 수 있습니다. 출력 디렉터리는 작업 디렉터리 기준으로 해석되며, 빌드 시 정리되므로 전용 디렉터리를 사용해야 합니다.
- 최상위 수준에서 `tran: true`를 설정하면 빌드 전에 증분 번역을 실행할 수 있으며, 기본적으로 비활성화되어 있습니다.

`publish`는 `site.nt`와 동일한 디렉터리에 있는 JS 구성 파일을 가리키며, 빌드 시 로드됩니다. 아래 예시는 Page가 종속성을 패키징하고 S3가 jsDelivr에서 지정된 버전의 `icode`를 로드하도록 합니다. Page도 동일한 매핑을 사용하는 경우, 내보내기 객체에 `page: { importmap }`을 추가합니다.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- `importmap`의 키는 모듈을 정확하게 일치시키거나, `/`로 끝나는 패키지 접두사로 하위 경로를 일치시킬 수 있습니다. 접두사 매핑의 값도 `/`로 끝나야 합니다. 매핑을 생략하면 로컬 종속성을 패키징합니다. App은 항상 종속성을 패키징합니다.
- 기본적으로 디스크에만 기록됩니다. 빌드 시 업로드하려면 JS 구성의 `s3`에 `async upload(key, buf, mime)`을 추가합니다. `buf`를 `prefix + key`에 해당하는 객체에 그대로 쓰고, Content-Type을 `mime`으로 설정합니다. 빌더는 업로드가 완료될 때까지 기다리며, 업로드에 실패하면 예외를 발생시켜야 합니다. 반환값은 이름 지정에 포함되지 않습니다.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`는 기본적으로 `comp`가 비어 있고 `port`는 `3000`, `host`는 `127.0.0.1`입니다. `{ web, url }`을 반환하며, 전체 사이트 모드에서는 정규화된 `conf`도 포함합니다.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`는 기본적으로 `dist/dl`에 출력하며, `{ out_dir, comp_li, manifest }`를 반환합니다.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`는 기본적으로 `dist/dl`을 읽어 `dist/pub`에 출력하며, 패키지 이름은 `@webc.site/ui`이고 `{ out_dir, name, version, comp_li }`를 반환합니다.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`는 기본 소스가 `@webc.site/ui`이고 출력은 `src/ui`입니다. `fetchFn`은 네트워크 요청을 대체할 수 있으며, `cdn_li`는 CDN 호스트 목록을 지정합니다. `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`를 반환합니다.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`는 기본적으로 `['ui']`를 스캔하고 모드는 `prod`, 출력은 `dist/i18n`이며, `{ manifest, lang_map, asset_li, diag_li }`를 반환합니다.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. `clear`가 참이면 `{ cleared }`를 반환하고, 그렇지 않으면 SDK 번역 결과를 반환합니다. `on_progress(ev)`는 진행률 이벤트를 수신하며, 이벤트 필드에는 `kind`, `done`, `total`, `hit`, `fail`, `out`, `msg`가 포함됩니다. 모듈은 또한 `progressRender(plain, out)`를 내보내어 진행률 렌더링 콜백을 반환합니다.
- `cmd/site.js`: `site(cwd)`는 번역 콜백과 컴포넌트 배포 콜백이 구성된 사이트 빌드 작업을 반환하며, 계속 체이닝으로 설정하고 `build()`를 호출할 수 있습니다.

옵션 기본값은 `@webc.site/cli/const.js`에 집중되어 있으며, `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX`, `DEFAULT_RETRY`가 포함됩니다.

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
