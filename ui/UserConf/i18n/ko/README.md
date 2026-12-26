# 필요에 따라 계정 설정 조합하기

`init(load)`로 설정 페이지를 만들고 표시 순서에 따라 필드를 `push`하세요. 각 인스턴스는 독립적으로 구성되며, 추가하지 않은 필드는 표시되지 않습니다. 최소 구성에는 필드 하나만 있으면 됩니다.

```js
const settings = init(load).push(nameField(rename))
```

설정 페이지를 열 때 먼저 `Load`를 표시하고, 데이터가 준비되면 개요를 보여줍니다. 연락처 목록을 열 때만 메뉴와 삭제 확인창을 로드하며, 로딩 중에는 `Load`를 표시합니다. 편집 페이지로 들어갈 때만 해당 휴대폰 번호 입력, 인증 코드, 비밀번호 또는 이미지 자르기 컴포넌트를 로드합니다. 대기 중에 뒤로 돌아갈 수 있으며, 늦게 도착한 결과가 현재 페이지를 덮어쓰지 않습니다.

데모의 '이미 아바타 있음' 스위치는 업로드와 자르기 두 가지 진입점을 비교하는 용도입니다. 끈 뒤 다시 켜면 마지막으로 저장한 아바타가 복구됩니다. 스위치는 데모에만 영향을 주며, 실제 연동 시에는 데이터의 아바타 주소에 따라 표시 상태가 결정됩니다.

## 필드 조합

`push(...field_li)`는 동일한 마운트 함수를 반환하며 체이닝 호출을 지원합니다. 페이지가 열려 있는 동안 필드를 추가해도 기존 입력과 인증 코드 카운트다운은 유지됩니다.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth`는 [Auth](https://webc.site/zh/ui/Auth)의 `init`입니다. `const unmount = settings(dom, uid, onSaved, onBack)`를 직접 호출할 수도 있습니다. `onBack`을 전달하면 홈 화면에 뒤로 가기 버튼이 표시됩니다. 저장에 성공하면 선택적인 `onSaved`를 호출하여 외부에 계정 목록 새로고침을 알립니다. 페이지를 떠날 때는 `unmount()`를 호출합니다.

## 편집 방식

- 아바타가 없을 때는 '아바타'가 표시되며, 텍스트나 연필을 클릭하면 바로 이미지를 선택할 수 있습니다. 아바타가 있으면 이미지나 연필을 클릭하여 [ImgCrop](https://webc.site/zh/ui/ImgCrop)으로 들어가 다시 자르거나 이미지를 변경할 수 있습니다. 저장한 후에야 아바타가 업데이트됩니다.
- 사용자 이름은 [InlineEdit](https://webc.site/zh/ui/InlineEdit)로 제자리에서 편집합니다. Enter로 저장하고 Esc로 취소합니다.
- 비밀번호와 연락처는 별도 페이지에서 편집합니다. 뒤로 돌아갈 때 제출하지 않은 내용은 버려집니다. 설정 홈 화면에는 주요 이메일과 주요 휴대폰 번호만 표시됩니다.

## 데이터 읽기

`load(uid, signal)`은 `[사용자 이름, 이메일 목록, 휴대폰 번호 목록, 아바타 주소, 비밀번호 설정 여부]`를 반환합니다. 각 연락처는 `[값, 주요 여부]`입니다. 각 연락처 유형마다 주요 항목이 하나씩 있으며, 빈 목록은 `[]`로, 아바타가 없으면 빈 문자열로 표시합니다. 비밀번호는 반환하지 마세요.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid`는 설정을 연 해당 행의 사용자 ID로, 현재 계정과 다를 수 있습니다. 서버는 이 ID로 로그인 상태와 작업 권한을 확인해야 합니다. 로딩에 실패하면 다시 시도할 수 있으며, 설정 페이지를 떠나면 로딩이 취소되고 늦게 도착한 결과는 무시됩니다.

## 데이터 저장

콜백은 결과를 직접 반환하거나 Promise를 반환할 수 있습니다. 업로드와 인증 코드 전송을 제외하고 저장에 성공하면 `1`, 거부하면 `0`을 반환하며, 요청 예외는 직접 발생시킵니다. 실패 시 입력 내용은 유지됩니다. 저장 중에는 중복 제출이 금지됩니다. 팝업으로 돌아가거나 닫은 뒤에도 이미 제출된 작업은 계속 실행되며, 성공하면 여전히 외부에 새로고침을 알립니다.

- `rename(uid, name)`은 앞뒤 공백을 제거한 사용자 이름을 저장하며, 계정 목록의 표시 이름에 해당합니다.
- `upload(uid, file)`은 자른 후의 512 × 512 PNG 파일을 받습니다. 성공하면 표시 가능한 아바타 주소를, 실패하면 빈 문자열을 반환합니다. `avatarField(upload, renderAvatar)`로 아바타 표시를 사용자 정의할 수 있으며, `renderAvatar(dom, url)`은 언마운트 함수를 반환합니다. 아바타 주소는 캔버스에서 읽을 수 있어야 합니다. 표시값이 리소스 식별자인 경우 세 번째 인자 `source(value, container)`를 추가로 전달하여 읽을 수 있는 이미지 주소를 반환할 수 있습니다.
- `avatarField(upload, renderAvatar, source, min_size)`의 네 번째 인자로 원본 이미지에서 최소 자르기 변의 길이를 지정할 수 있습니다. 기본값은 2배 표시 기준으로 256픽셀을 유지합니다. 기본 렌더링을 사용할 때는 `avatarField(upload, undefined, undefined, 320)`처럼 작성할 수 있습니다. 이미지 디코딩에 실패하거나 크기가 부족하면 저장할 수 없습니다.
- `changePassword(uid, current, next)`는 비밀번호를 변경합니다. 처음 비밀번호를 설정할 때 `current`는 빈 문자열입니다. 화면에서 새 비밀번호를 두 번 확인하고, 서버에서 현재 비밀번호와 새 비밀번호를 검증합니다.

## 여러 이메일과 휴대폰 번호

두 유형의 연락처는 동일한 조작 방식을 사용합니다. 연필을 처음 클릭하면 바로 추가됩니다. 기존 기록이 있으면 연필을 클릭하여 관리 목록으로 들어가며, 하단의 더하기 버튼으로 기록을 더 추가할 수 있습니다. 각 항목은 편집할 수 있습니다. 다른 항목의 메뉴에서 주요 항목으로 설정하거나 삭제를 확인할 수 있습니다. 주요 항목을 삭제하려면 다른 항목을 먼저 주요 항목으로 설정하세요.

- `send(uid, value, signal)`은 새 이메일이나 휴대폰 번호로 인증 코드를 보내고, 재전송 대기 초를 반환합니다. 전송에 실패하면 예외가 발생합니다. 편집을 취소하면 전송이 중단됩니다. 휴대폰 번호에는 `+8613900000000`처럼 국제 지역 번호가 포함됩니다.
- `save(uid, previous, value, code)`는 연락처를 검증하고 추가하거나 교체합니다. 추가할 때 `previous`는 빈 문자열이며, 첫 번째 항목은 자동으로 주요 항목이 됩니다. 교체할 때는 기존 주요 상태가 유지됩니다.
- `primary(uid, value)`는 지정한 값을 해당 유형의 유일한 주요 항목으로 설정합니다. 기존 주요 항목은 일반 항목으로 유지됩니다.
- `remove(uid, value)`는 주요 항목이 아닌 항목을 삭제합니다.

## 확장

`settings.push(customField)`로 사용자 정의 컴포넌트를 추가합니다. `customField(dom, uid, profile, onSaved, open)`는 마운트 노드, 사용자 ID, 현재 데이터, 새로고침 콜백, 하위 페이지를 여는 함수를 받습니다. 컴포넌트는 [EditRow](https://webc.site/zh/ui/EditRow)를 조합할 수 있으며, 저장에 성공하면 `onSaved?.()`를 호출하고, 자신의 리스너와 리소스를 해제하는 언마운트 함수를 반환합니다.

`open(view)`를 호출하여 하위 페이지로 들어갑니다. `view(body, setTitle, back)`는 `body` 안에 내용을 마운트하고, `setTitle(text)`를 호출하여 제목을 갱신하며, 언마운트 함수를 반환합니다. 저장에 성공하거나 취소하면 `back()`을 호출합니다. 여러 층의 페이지는 `open(view, previous)`로 이전 페이지를 재구성하는 방법을 지정할 수 있으며, 생략하면 설정 홈 화면으로 돌아갑니다.
