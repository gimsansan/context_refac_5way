# 04 — Context 분리 (도메인별)

> 개념·구조·구현·설계 의도 상세: [`ARTIFACT.md`](./ARTIFACT.md)

## 실행

```bash
npm install
npm run dev
```

→ http://localhost:5176

## 테스트 방법

1. **BEFORE — AppContext 1개** / **AFTER — Theme / User / Locale 분리** 토글을 선택합니다.
2. **theme 변경 / user 변경 / locale 변경** 버튼을 하나씩 눌러봅니다.
3. **Header(theme) · Profile(user) · Footer(locale)** 패널의 "렌더" 배지를 관찰합니다.

| 모드 | theme 변경 시 | user 변경 시 | locale 변경 시 |
|------|------|------|------|
| BEFORE (1개) | Header·Profile·Footer **전부** ❌ | 전부 ❌ | 전부 ❌ |
| AFTER (분리) | **Header만** ✅ | **Profile만** ✅ | **Footer만** ✅ |

## 이 동작으로 말하려는 것 (의도)

- BEFORE: 하나의 `AppContext`에 `theme + user + locale`이 섞여 있습니다. 그 중 **하나만 바뀌어도 value 객체 전체가 새로** 만들어지므로, 그 Context를 구독하는 **모든 컴포넌트가 리렌더**됩니다. user만 쓰는 `Profile`도 theme 변경 때문에 깨어납니다.
- AFTER: 관심사별로 `ThemeContext` / `UserContext` / `LocaleContext`로 **나눕니다.** 각 컴포넌트는 자기에게 필요한 Context만 구독하므로, 해당 값이 바뀔 때만 리렌더됩니다.

### 왜 소비자를 `React.memo` + Before/After 변형으로 나눴나

- 소비자가 Provider 트리의 직접 자식이면, 부모가 리렌더될 때 memo 없이는 **무조건 같이 리렌더**되어 Context 분리 효과가 가려집니다. 그래서 `HeaderAfter` 등을 `memo`로 감쌌습니다. 그러면 "구독한 Context가 바뀔 때만" 리렌더됩니다.
- 또한 `split ? useTheme() : useAppContext()` 같은 **조건부 훅 호출은 React 규칙 위반**이라, BEFORE/AFTER를 각각 `HeaderBefore`(AppContext 구독) / `HeaderAfter`(ThemeContext 구독)로 분리해 훅을 무조건 호출하도록 했습니다.

## 핵심 코드

- `src/context/contexts.jsx` — `AppContext` + 도메인별 Context들과 훅
- `src/providers/AppProviders.jsx` — split에 따라 단일/분리 Provider 트리 렌더
- `src/components/Header.jsx`·`Profile.jsx`·`Footer.jsx` — `~Before`/`~After`(둘 다 `memo`)

## 주의

- 개발 모드 `StrictMode` 때문에 리렌더되는 컴포넌트는 카운트가 2씩 올라갑니다.
- `theme + setTheme` 정도로 작으면 나눌 필요 없습니다. **서로 무관한 값이 3개 이상** 섞일 때 고려하세요.
