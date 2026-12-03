# V5.85 — AI Studio 콘텐츠 연계 후보

이 디렉터리는 역사·연구·시각·학습 콘텐츠의 독립적인 읽기 전용 검토 패키지다. 운영 앱의 실제 코드는 확보하지 않았다. main, 실제 AI Studio 앱, 배포 설정을 수정하지 않는다.

## 패키지 사용

- manifest.json: 원본 경로, 패키지 상대 경로, Git blob SHA, 후보 상태.
- data/: 최신 역사 원고와 출처, 시각/학습, 신학·교파 비교 보조 데이터의 원본 바이트 복제.
- research_*.json: 137개 독립 및 33개 내장 연구 실제 레코드와 원래 출처.
- assets/: 기존 SVG 23개 복제. 브라우저 검토 미완료, 실제 초상화·원전 사진 아님.
- review_adapter.mjs: 명시적 review 모드 전용의 읽기 모델. 배포 권한이나 접근 제어가 아님.
- integration_contract.json: 경로 매핑 및 이전 학습 참조 73개에 대한 최신 ID 대조.

## 로컬 검토

저장소를 후보 브랜치로 checkout한 뒤 `python3 -m http.server 8000 --bind 127.0.0.1`을 이 디렉터리에서 실행한다. 모듈을 사용하는 별도의 검토 UI에서 `loadReviewPackage(new URL('./', import.meta.url), 'review')`를 호출한다. 이 단계에서는 실 운영 앱 import를 허용하지 않는다. 패키지의 JSON과 SVG는 공개 가능한 연구 후보에 한정되며 검토 모드는 인증 기능이 아니다.

## 승인 전 AI Studio 사전 점검 프롬프트

현재 앱을 변경하지 말고 실제 저장소/브랜치, package.json, 라우터, 데이터 모델과 기존 ID, 상세 컴포넌트, 권한 경계를 확인하라. V5.85 manifest와 실제 앱 ID 간 일치·불일치·신규를 표로 정리하라. 이름만으로 매칭하지 말고 정확한 기존 ID와 자료 의미를 검토하라. 기존 기능, CSS, 라우트, DB, 배포에 변경을 가하지 마라. 전문가 승인 및 사용자 승인 전 콘텐츠를 운영 앱에 import하지 마라.

## 남은 승인 조건

역사 전문가 검토, 외부 문헌 및 이미지 권리 검토, 실제 독자 평가, SVG 모바일 렌더링 QA, 실제 호스트 ID 대조·빌드·E2E, 두 누락 초상화 복구 또는 제외 확정. can_ship=false / can_import_ai_studio=false / can_merge_main=false.
