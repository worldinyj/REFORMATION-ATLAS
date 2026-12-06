# G14·G17 원본 정의 회수 및 과거 브랜치 파일명 감사
작성일: 2026-12-06
상태: DEFINITION_RECOVERED / HISTORICAL_BRANCH_CONTENT_SEARCH_PARTIAL

## 1. 확인 대상

- 원본 백로그 파일: `v586/research_backlog.json`
- 동시대 품질평가 파일: `v586/quality_assessment.json`
- 백로그 기준 버전: V5.86
- 비교 브랜치: `research/atlas-v586-quality-assessment`, `research/atlas-v587-peasants-war`
- 작업 브랜치: `planning/atlas-deep-research-masterplan-20261206`

## 2. 원본 G14 정의 확인 결과

V5.86 원본 백로그에서 G14와 G17은 Wave D의 ID 목록에 포함되어 있다. 다만 개별 주제 정의는 백로그 JSON이 아니라 같은 버전의 `quality_assessment.json`에서 회수되었다.

- Wave D 제목: 「후속 심층 연구」
- Wave D 목표: 「교부·사회사·비유럽 지역·인구 자료의 공백을 보강한다.」
- Wave D ID: G02, G03, G06, G11, G13, G14, G17

`v586/quality_assessment.json`의 `content_gaps`에서 다음 정의를 확인했다.

| ID | 주제 | 장 | 우선순위 | 이유 및 제안 연구 |
|---|---|---|---|---|
| G14 | 일본 기독교의 독자적 역사 | VOL-07 | P2 | 중국·인도·한국 비교에서 일본의 수용·금교·잠복 신앙·재접촉을 별도로 다룸. 일본 선교 서신, 금교 문서, 잠복 기독교 공동체 연구 |
| G17 | 세계 기독교의 인구·지역 분포 변화 | VOL-07 | P2 | 지역 교회의 주체성 연구와 신뢰할 수 있는 인구 자료를 구별. 연도·교파 정의·조사 방식이 명시된 인구 연구, 비교 가능한 수치만 사용 |

따라서 G14의 일본 기독교사 매핑은 이제 잠정 가설이 아니라 V5.86 기획·품질평가 기록에서 확인된 주제다. G17도 주제 정의가 회수되었다. 다만 두 항목의 역사적 주장 검증이나 연구 완성도가 확인된 것은 아니다.

V6.05 진행 파일은 G14를 “기존 일본 기독교 관련 내용을 확인”할 다음 항목으로 지정한다. 이는 품질평가에서 확인한 G14 주제와 일치하는 후속 작업 지시다.

## 3. 과거 브랜치 트리 파일명 감사

Git tree recursive 조회 결과:

| 브랜치 | 트리 항목 | 잘림 여부 | G14/Japan 관련 파일명 검색 |
|---|---:|---|---|
| `research/atlas-v586-quality-assessment` | 776 | false | 일본·Japan·Japanese·Kirishitan·G14 문자열이 파일 경로에서 확인되지 않음 |
| `research/atlas-v587-peasants-war` | 784 | false | 일본·Japan·Japanese·Kirishitan·G14 문자열이 파일 경로에서 확인되지 않음 |

두 브랜치에서 확인된 관련 파일은 V5.86 백로그와 V5.87 진행 파일뿐이었다. 이 결과는 해당 브랜치의 **파일명/경로**에 관한 조사이며, 모든 파일 본문 전체에 대한 전수 문자열 검색 결과는 아니다.

현재 작업 브랜치의 기존 감사에서 확인한 RF544-04 및 X1~X6는 일본 관련 선교 자료가 존재함을 보여 준다. 다만 이 자료는 G14의 원본 제목을 증명하지 않는다.

## 4. 판정

1. G14와 G17이 V5.86 Wave D의 실제 백로그 ID라는 점은 확인됨.
2. V5.86 `quality_assessment.json`에서 G14·G17의 주제, VOL-07 매핑, P2 우선순위, 이유 및 제안 연구가 확인됨.
3. G14의 공식 주제명은 「일본 기독교의 독자적 역사」이며, 단순히 일본 관련 내용을 넓게 추가하는 과제가 아니라 수용·금교·잠복 신앙·재접촉을 다루는 지역 교회사 과제임.
4. G17의 공식 주제명은 「세계 기독교의 인구·지역 분포 변화」이며, 통계 수치의 연도·교파 정의·조사 방식이 핵심 검증 조건임.
5. V5.86 품질평가는 24개 장 본문과 170개 연구 기록의 키워드 스캔에 기반한 편집상 우선순위 평가다. 문서 자체가 전면 의미 분석이나 역사적 사실 검증이 아니라고 명시하므로, 연구 완료의 증거로 사용하지 않는다.
6. V5.86·V5.87 브랜치 트리의 파일명 검색에서는 별도의 일본 기독교 연구 패키지가 확인되지 않았음. 이 결과는 파일명/경로에 한정되며 과거 모든 파일 본문에 대한 부재 증명이 아님.
7. G14는 주제 정의 회수 및 기존 자산 중복 감사 단계, G17은 주제 정의 회수 및 독립 연구 산출물 탐색·설계 단계로 관리한다.

## 5. 다음 검증 단계

- [ ] V5.86 품질평가의 검색 방식과 원자료 스캔 범위를 별도 보존
- [ ] G14: RF544-04와 X1~X6의 중복 범위·출처 접근 수준을 항목별 대조
- [ ] G14: 일본 선교 서신·금교 문서·잠복 기독교 공동체 연구의 1차 자료 확보 가능성 조사
- [ ] G17: 장기 시계열·교파 분류·지역 범주·조사 방법을 명시한 인구통계 자료원 후보 조사
- [ ] 두 항목 모두 출처 검증과 전문가 검토 전에는 본문 통합하지 않음

## 6. 관리 상태

`G14.topic_mapping = verified_from_v586_quality_assessment`
`G14.formal_title_verified = true`
`G17.topic_mapping = verified_from_v586_quality_assessment`
`G17.formal_title_verified = true`
`historical_branch_filename_audit = partial`
`full_historical_content_search = pending`
`G14.research_complete = false`
`G17.research_artifact_located = false`
`can_ship = false`
`can_merge_main = false`
`can_import_ai_studio = false`


## 7. 조사 범위의 엄격한 구분

- **정의 회수:** 완료. V5.86 품질평가의 주제·장·우선순위·연구 방향을 확인했다.
- **기존 자료 커버리지:** G14에 대해 V6.06 감사가 수행되었으나, 일본 기독교사 전체의 완전한 자료 목록은 아니다.
- **독립 연구 패키지:** G17은 현재 확인된 기준 트리에서 독립 산출물이 확인되지 않았다.
- **원문 대조·전문가 검토·본문 통합:** 두 항목 모두 미완료.
