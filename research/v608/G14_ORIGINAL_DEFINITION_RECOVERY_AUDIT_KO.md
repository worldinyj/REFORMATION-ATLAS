# G14 원본 정의 회수 및 과거 브랜치 파일명 감사
작성일: 2026-12-06
상태: DEFINITION_RECOVERY_PARTIAL / TOPIC_UNVERIFIED

## 1. 확인 대상

- 원본 백로그 파일: `research/v586/research_backlog.json`
- 백로그 기준 버전: V5.86
- 비교 브랜치: `research/atlas-v586-quality-assessment`, `research/atlas-v587-peasants-war`
- 작업 브랜치: `planning/atlas-deep-research-masterplan-20261206`

## 2. 원본 G14 정의 확인 결과

V5.86 원본 백로그에서 G14는 Wave D의 ID 목록에 포함되어 있다.

- Wave D 제목: 「후속 심층 연구」
- Wave D 목표: 「교부·사회사·비유럽 지역·인구 자료의 공백을 보강한다.」
- Wave D ID: G02, G03, G06, G11, G13, G14, G17

그러나 JSON에는 G14별 제목, 연구 질문, 기간, 지역, 장 매핑, 출처 목표가 별도 항목으로 존재하지 않는다. 따라서 이 파일만으로 G14가 일본 기독교사를 뜻한다고 확정할 수 없다.

V6.05 진행 파일은 G14를 “기존 일본 기독교 관련 내용을 확인”할 다음 항목으로 지정한다. 이는 일본 관련 기존 자료를 먼저 살피라는 작업 지시를 뒷받침하지만, 원본 G14의 정식 주제명을 명시한 정의 문서와 동일하지 않다.

## 3. 과거 브랜치 트리 파일명 감사

Git tree recursive 조회 결과:

| 브랜치 | 트리 항목 | 잘림 여부 | G14/Japan 관련 파일명 검색 |
|---|---:|---|---|
| `research/atlas-v586-quality-assessment` | 776 | false | 일본·Japan·Japanese·Kirishitan·G14 문자열이 파일 경로에서 확인되지 않음 |
| `research/atlas-v587-peasants-war` | 784 | false | 일본·Japan·Japanese·Kirishitan·G14 문자열이 파일 경로에서 확인되지 않음 |

두 브랜치에서 확인된 관련 파일은 V5.86 백로그와 V5.87 진행 파일뿐이었다. 이 결과는 해당 브랜치의 **파일명/경로**에 관한 조사이며, 모든 파일 본문 전체에 대한 전수 문자열 검색 결과는 아니다.

현재 작업 브랜치의 기존 감사에서 확인한 RF544-04 및 X1~X6는 일본 관련 선교 자료가 존재함을 보여 준다. 다만 이 자료는 G14의 원본 제목을 증명하지 않는다.

## 4. 판정

1. G14가 V5.86 Wave D의 실제 백로그 ID라는 점은 확인됨.
2. G14의 정식 제목·세부 범위는 V5.86 원본 JSON에서 확인되지 않음.
3. V6.05가 일본 관련 기존 자료 확인을 다음 작업으로 지정한 사실은 확인됨.
4. V5.86·V5.87 브랜치 트리의 파일명 검색에서는 별도의 일본 기독교 연구 패키지가 확인되지 않음.
5. 이 파일명 검색만으로 과거 모든 브랜치·파일 본문에 일본 관련 연구가 없었다고 단정하지 않음.
6. 현재의 “일본 기독교사”는 조사 방향을 나타내는 잠정 매핑으로 유지하고, 공식 제목으로 승격하지 않음.

## 5. 다음 검증 단계

- [ ] V5.86 이전의 품질평가·백로그 문서에서 G14의 상위 요구사항 또는 원래 후보 목록 탐색
- [ ] V5.86 백로그를 생성한 커밋의 부모 커밋 및 관련 파일 확인
- [ ] G14가 포함된 과거 문서 본문에서 ID 참조를 검색할 수 있는 범위 확장
- [ ] V6.05의 “일본 기독교 관련 내용” 지시가 어떤 과거 자료를 가리키는지 commit ancestry와 문서 참조로 확인
- [ ] 정식 정의가 회수되기 전에는 일본 기독교사 전체 연구 집필을 시작하지 않음

## 6. 관리 상태

`topic_mapping = provisional`
`formal_title_verified = false`
`historical_branch_filename_audit = partial`
`full_historical_content_search = pending`
`can_ship = false`
`can_merge_main = false`
`can_import_ai_studio = false`
