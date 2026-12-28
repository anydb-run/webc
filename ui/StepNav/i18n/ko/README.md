# 동일한 컨테이너 내에서 앞으로 이동 및 뒤로 가기

다음 페이지를 열 때마다 이전 페이지의 노드와 리스너를 먼저 정리합니다. 뒤로 갈 때는 지정된 함수를 호출하여 페이지를 다시 생성하며, 비밀번호, 인증 코드 등 폼 내용은 캐시하지 않습니다.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? '상세 정보' : '목록', '목록으로 돌아가기')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, '상세 정보 보기')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)`는 새 페이지를 마운트하고 `[header, un_li]`를 반환합니다. 현재 페이지의 정리 함수를 `un_li`에 추가합니다.
- 제목이 필요한 경우 `header()`를 한 번 호출합니다. `init(title, backLabel)`을 사용하여 텍스트를 업데이트하거나 탭 바를 `head`에 넣습니다. `setBack(fn)`을 호출하여 뒤로 가기 동작을 변경할 수 있으며, `undefined`를 전달하면 뒤로 가기 버튼을 숨깁니다.
- `nav.back()`는 뒤로 가기 버튼을 클릭하는 것과 동일한 역할을 합니다. 컨테이너를 나갈 때는 `nav.unmount()`를 호출합니다.
