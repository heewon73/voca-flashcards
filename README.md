# 수능 영단어 플래시카드 (voca-flashcards)

CSV 단어 데이터를 불러와 플래시카드로 보여주는 React(Vite) 웹앱입니다.

## 실행 방법

```bash
cd voca-flashcards
npm install
npm run dev
```

브라우저에서 http://localhost:5199 접속.

배포용 빌드:

```bash
npm run build   # dist/ 폴더 생성
```

## 단어장 바꾸는 법

`public/words.csv` 파일만 교체하면 됩니다. 첫 줄(헤더)은 반드시 아래 4개 필드를 유지하세요:

```csv
단어,수능해석뜻,실전문장,해석
comprehensive,"포괄적인, 종합적인","The report provides a comprehensive analysis.",그 보고서는 포괄적인 분석을 제공한다.
```

- 필드 안에 쉼표(,)가 들어가면 그 필드를 큰따옴표(`"..."`)로 감싸 주세요.
- 인코딩은 UTF-8로 저장하세요. (엑셀에서 저장 시 "CSV UTF-8" 선택)

## 코드 구조

```
voca-flashcards/
├── public/
│   └── words.csv        # 단어 데이터 (이 파일만 바꾸면 단어장 교체)
├── src/
│   ├── main.jsx         # React 진입점
│   ├── App.jsx          # CSV 로딩, 카드 이동/뒤집기 상태 관리
│   ├── Flashcard.jsx    # 카드 앞면/뒷면 UI (3D flip)
│   └── index.css        # 전체 스타일 (아이보리 배경, 카드 그림자, 반응형)
├── index.html
└── vite.config.js
```

## 기능

- 카드 앞면: 단어 + 수능해석뜻 / 뒷면: 실전문장 + 해석
- 카드 클릭(탭)으로 앞뒤 뒤집기 (3D flip 애니메이션)
- 이전/다음 버튼, 현재 위치 표시 (예: 3 / 40), 끝에서 처음으로 순환
- 키보드 지원: Space·Enter = 뒤집기, ←/→ = 이동
- 모바일 반응형 (520px 이하 레이아웃 최적화)
