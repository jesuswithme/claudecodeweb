# Stock Wave Visualization 📊

미국과 한국 증시의 등락을 3D 성운(Nebula) 스타일로 시각화하는 인터랙티브 대시보드입니다.

## 🌟 주요 기능

- **3D 파동 시각화**: Three.js를 사용한 실시간 주식 가격 변동 파동 표현
- **성운 효과**: 입자 시스템을 통한 우주 성운 스타일의 시각 효과
- **다중 마켓 지원**: 미국 시장(S&P 500, NASDAQ)과 한국 시장(KOSPI) 데이터
- **인터랙티브 컨트롤**:
  - 마우스 드래그로 회전
  - 스크롤로 줌
  - 개별 파동 클릭으로 상세 정보 표시
- **실시간 데이터**: 주요 종목들의 가격, 변동률, 거래량 정보

## 🎨 시각화 요소

- **파동 높이**: 주가 변동률 (%)
- **파동 주파수**: 거래량
- **색상**:
  - 🟢 밝은 초록: 강한 상승 (>2%)
  - 🟢 초록: 상승
  - 🔴 빨강: 하락
  - 🔴 진한 빨강: 강한 하락 (<-2%)

## 🛠️ 기술 스택

- **Frontend**: Next.js 15, React 18, TypeScript
- **3D Graphics**: Three.js, React Three Fiber, @react-three/drei
- **Styling**: Tailwind CSS
- **State Management**: React Hooks

## 📦 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

개발 서버 실행 후 [http://localhost:3000](http://localhost:3000)에서 확인할 수 있습니다.

## 🚀 Railway 배포

이 프로젝트는 Railway에 쉽게 배포할 수 있습니다:

1. [Railway](https://railway.app)에 로그인
2. "New Project" 클릭
3. GitHub 저장소 연결
4. 자동으로 감지된 설정 확인 및 배포

Railway는 `railway.json` 설정을 자동으로 인식하여 Next.js 앱을 배포합니다.

## 📁 프로젝트 구조

```
claudecodeweb/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # 루트 레이아웃
│   ├── page.tsx                 # 메인 페이지
│   └── globals.css              # 전역 스타일
├── components/
│   ├── 3d/                      # 3D 시각화 컴포넌트
│   │   ├── StockWave.tsx        # 개별 주식 파동
│   │   ├── NebulaParticles.tsx  # 성운 입자 효과
│   │   └── StockWaveScene.tsx   # Three.js 씬
│   └── dashboard/               # 대시보드 컴포넌트
│       ├── Dashboard.tsx        # 메인 대시보드
│       ├── MarketSelector.tsx   # 마켓 선택기
│       ├── IndexCard.tsx        # 인덱스 카드
│       └── StockInfoPanel.tsx   # 주식 상세 정보
├── lib/
│   ├── mockStockData.ts         # 모의 주식 데이터
│   └── waveGenerator.ts         # 파동 생성 알고리즘
└── types/
    └── stock.ts                 # TypeScript 타입 정의
```

## 🎮 사용 방법

1. **마켓 선택**: 상단의 "United States" 또는 "South Korea" 버튼 클릭
2. **인덱스 선택**: S&P 500, NASDAQ, KOSPI 중 선택
3. **3D 뷰 조작**:
   - 🖱️ 좌클릭 + 드래그: 회전
   - 🖱️ 우클릭 + 드래그: 이동
   - 🖱️ 스크롤: 줌
4. **상세 정보**: 파동 클릭으로 개별 주식 정보 확인

## 📊 데이터 구조

### 지원 마켓
- **미국**: S&P 500, NASDAQ
- **한국**: KOSPI

### 주요 종목 (예시)
- **미국**: AAPL, MSFT, GOOGL, AMZN, NVDA, TSLA, META 등
- **한국**: 삼성전자, SK하이닉스, 현대차, NAVER, 카카오 등

## 🔮 향후 계획

- [ ] 실시간 API 연동 (Alpha Vantage, Yahoo Finance 등)
- [ ] 시간대별 데이터 재생 기능
- [ ] 커스텀 포트폴리오 추적
- [ ] 차트 및 통계 추가
- [ ] 모바일 반응형 개선
- [ ] WebGL 성능 최적화

## 📝 라이선스

MIT License

## 🤝 기여

이슈 및 풀 리퀘스트를 환영합니다!

---

Made with ❤️ using Three.js and Next.js
