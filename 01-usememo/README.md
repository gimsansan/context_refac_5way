# 01 — useMemo (Context value 참조 안정화)

> 개념·구조·구현·설계 의도 상세: [`ARTIFACT.md`](./ARTIFACT.md)

## 실행

```bash
npm install
npm run dev
```

→ http://localhost:5173

## 테스트 방법

1. 화면 상단의 **BEFORE — inline value** / **AFTER — useMemo** 토글 중 하나를 선택합니다.
2. `App` 패널의 **counter +1** 버튼을 여러 번 누릅니다. (theme은 건드리지 않음)
3. 아래 **ThemeConsumer** 패널의 "렌더 횟수" 배지를 관찰합니다.

| 모드 | counter +1 을 눌렀을 때 ThemeConsumer 렌더 |
|------|------|
| BEFORE (inline value) | 같이 **증가** ❌ |
| AFTER (useMemo) | **그대로** ✅ |

## 이 동작으로 말하려는 것 (의도)

- `App`은 counter라는 **theme과 무관한 state** 때문에 리렌더됩니다.
- 이때 `value={{ theme, setTheme }}`처럼 객체를 인라인으로 넘기면 **렌더마다 새 객체(새 참조)**가 만들어집니다.
- Context는 value의 **참조가 바뀌면** 구독자를 깨웁니다. 그래서 theme 값이 그대로여도 `ThemeConsumer`가 리렌더됩니다.
- `useMemo(() => ({ theme, setTheme }), [theme])`로 감싸면 theme이 같을 때 **같은 객체를 재사용** → 참조가 유지되어 구독자가 안 깨어납니다.

### 왜 ThemeConsumer를 `React.memo`로 감쌌나

`ThemeConsumer`는 `App`의 직접 자식이라, memo가 없으면 **부모가 리렌더되는 것만으로도** 무조건 같이 리렌더됩니다. 그러면 useMemo 효과가 가려져서 BEFORE/AFTER 차이가 안 보입니다.
`memo`로 감싸 "부모 리렌더로 인한 재렌더"를 막아야, **오직 Context value 참조 변경**만 재렌더 원인으로 남고 useMemo의 효과가 눈에 보입니다.

## 핵심 코드

- `src/App.jsx` — `inlineValue` vs `memoValue` 토글, counter state
- `src/components/ThemeConsumer.jsx` — `memo(ThemeConsumerBase)`

## 주의

- 개발 모드 `StrictMode` 때문에 **리렌더되는 컴포넌트는 카운트가 2씩** 올라갑니다(skip되는 건 그대로). 상대 비교에는 문제 없습니다.
- useMemo는 **렌더 자체를 막는 게 아니라 참조만 안정화**합니다.
