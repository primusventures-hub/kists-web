# 안전가드 및 운영 정책 (KISTS)

1. 작업 범위 격리: 모든 수정은 $HOME/Projects/ists-web 내부로 한정합니다.
2. 백업·롤백: 파괴적 명령(rm -rf, git reset --hard, git clean -fd)을 금지합니다.
3. 시크릿·개인정보 보호: API 키, 계좌번호, 사업자등록번호, 개인 연락처는 저장소에 하드코딩하지 않으며 .env는 .gitignore로 제외합니다.
4. 크롤링·디텍션 준수: 공공 API/RSS 우선, robots.txt 및 이용약관 준수, Rate Limit·타임아웃 적용, 기본값은 --dry-run 및 스키마 검증으로 운영합니다.
5. 상표·기관명 혼동 방지: KIPRIS·인터넷등기소 선등록 확인 및 국책기관(STEPI, KIET, IITP 등)과의 혼동 방지를 유지합니다.
