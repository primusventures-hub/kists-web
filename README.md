# 과학기술전략연구원 (Institute for Science and Technology Strategy, ISTS)

- 정체성: 기술·정책·사업화·평가 및 R&D 전략을 다루는 독립 연구·자문 트랙 (Est. 2026)
- 리더십: 원장 박대한 (공학박사)
- 브랜드 분리: 기존 상가운영/부동산 브랜드(프라이머스, 무아스터디카페 등)와 완전 분리

## 디렉터리 구조
- src/ : index.html, styles/tokens.css, scripts/main.js, scripts/grants-ui.js
- scripts/ : fetch_grants.mjs (과제 디텍션·스코어링 파이프라인)
- assets/ : brand/, media/, docs/, data/grants.json
- docs/ : 기획·CI·과제·원페이저·출범 체크리스트 문서
- dist/ : 배포용 산출물 (gitignored)

## 로컬 실행
cd "$HOME/Projects/ists-web" && python3 -m http.server 8000
브라우저 접속: http://localhost:8000/src/
