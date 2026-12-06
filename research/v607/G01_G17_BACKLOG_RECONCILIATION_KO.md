# G01~G17 연구 대기열 정합성 감사
작성일: 2026-12-06
상태: QUEUE_RECONCILIATION_AUDIT / NOT FOR RELEASE
기준 백로그: `v586/research_backlog.json` (V5.86)
최신 진행 기준: `research/v605/backlog_progress.json` (V6.05)
작업 브랜치: `planning/atlas-deep-research-masterplan-20261206`

## 1. 감사 목적과 판정 원칙

이번 감사는 G01~G17의 주제·Wave 배치·저장소 내 연구 산출물·현재 완료 수준을 분리해 정리한다. 백로그에 포함되었다는 사실, 연구 문서가 존재한다는 사실, 1차 사료 대조가 끝났다는 사실, 전문가 검토 및 본문 반영이 끝났다는 사실은 서로 다른 상태다.

상태는 다음 단계로 정규화한다.

- `draft_written_pending_expert_review`: 연구 초안 또는 분석 단위가 존재하나 전문가 검토가 남음
- `research_design_written_pending_primary_source_collation_and_expert_review`: 연구 설계·출처 접근 감사는 있으나 1차 사료 대조와 전문가 검토가 남음
- `pre_research_coverage_audit`: 기존 자료의 커버리지 사전 감사만 존재
- `not_located_or_definition_unverified`: 현재 확인 가능한 기준 자료에서 정의 또는 연구 산출물을 확인하지 못함
- `integrated_into_chapter`, `approved`: 본 감사에서 근거가 확인된 경우에만 사용

**중요:** `draft_written`은 역사적 검증 완료나 전문가 승인 완료를 의미하지 않는다. 이 감사에서는 G01~G17 중 어느 항목도 `approved`로 판정하지 않는다.

## 2. 원본 백로그와 진행 이력의 관계

V5.86 원본 백로그(`v586/research_backlog.json`)는 17개 ID를 네 Wave로 분류한다. 같은 버전의 품질평가(`v586/quality_assessment.json`)는 각 ID의 주제·장·우선순위·연구 방향을 별도 `content_gaps`로 정의한다.

| Wave | 원본 목적 | ID |
|---|---|---|
| A | 종교개혁의 중심 서사 보완 | G07, G08, G09, G10 |
| B | 고대·중세 동방의 역사적 연결 | G01, G04, G05, G12 |
| C | 현대 세계 기독교와 한국 | G15, G16 |
| D | 후속 심층 연구 | G02, G03, G06, G11, G13, G14, G17 |

V5.95의 `next=G02`는 당시 진행 상태의 스냅샷이다. 이후 V6.05는 G02·G03·G06·G11·G13의 선행 작업을 반영하고 `next=G14`로 갱신했다. 따라서 V5.95의 next 값을 현재 우선순위로 사용하면 안 된다.

V5.86 `research_backlog.json` 자체에는 G14·G17의 개별 정의가 없지만, 같은 버전의 `quality_assessment.json`에는 두 항목의 정식 주제·장·우선순위·연구 방향이 기록되어 있다. 따라서 G14의 일본 기독교사 매핑은 잠정 추정이 아니라 V5.86 품질평가에 근거한 주제 확인으로 정정한다. V6.05가 일본 관련 기존 자료 확인을 다음 작업으로 지정한 것은 이 주제와 일치하는 후속 큐 지시다.

## 3. G01~G17 정합성 표

| ID | Wave | 확인된 주제 또는 매핑 | 확인된 산출물·진행 기록 | 정규화 상태 | 다음 필수 관문 |
|---|---|---|---|---|---|
| G01 | B | 예루살렘·안디옥 초기 공동체 | V5.92 연구 단위·주장 검토·history overlay | draft_written_pending_expert_review | 바울 서신·사도행전 해석 쟁점, 그리스어 본문 및 전문가 검토 |
| G02 | D | 이레니우스·오리게네스 초기 성서 해석 | V5.96 연구 보고서·JSON, 8 units·10 claims | draft_written_pending_primary_source_collation_and_expert_review | 그리스어·라틴어 판본 및 오리게네스 텍스트 대조 |
| G03 | D | 아우구스티누스와 도나투스파 논쟁 | V5.97 연구 보고서·JSON, 8 units·9 claims | draft_written_pending_primary_source_collation_and_expert_review | 라틴어 비평판·411년 회의 기록·도나투스파 자료 대조 |
| G04 | B | 이슬람 통치 아래 동방 기독교 | V5.93 연구 보고서·JSON, 6 units | draft_written_pending_primary_source_collation_and_expert_review | 아랍어·시리아어 법률·연대기·파피루스 원문 대조 |
| G05 | B | 슬라브·동유럽 기독교화 | V5.94 연구 보고서·JSON, 7 units·20 claims; VOL-02 후보 | draft_written_pending_primary_source_collation_and_expert_review | 고대 슬라브어·그리스어·라틴어 판본과 연대 논쟁 검토 |
| G06 | D | 십자군의 다차원적 역사 | V5.95 연구 보고서·JSON, 7 units·20 claims; L448-02-03 후보 | draft_written_pending_primary_source_collation_and_expert_review | 라틴·그리스·히브리·아랍 1차 사료 및 지역 피해 사례 대조 |
| G07 | A | 독일 농민전쟁 | V5.87 초안, V5.98 출처 재검증 감사 | draft_written_pending_expert_review | 루터 팸플릿 판본·전사본 대조, 기존 출처 접근 메타데이터 수정, 전문가 검토 |
| G08 | A | 루터와 유대인 | V5.88 초안·claim review, V5.99 출처 재검증 감사 | draft_written_pending_expert_review | 1523·1543년 독일어 판본 및 수용사 검토, 유대-기독교 관계 전문가 감수 |
| G09 | A | 네덜란드 종교개혁·도르트 대회 | V5.89 초안·claim review, V6.00 큐 조정 감사 | draft_written_pending_expert_review | 네덜란드어 원문·도르트 회의록·지역별 교회 자료 대조 |
| G10 | A | 청교도·웨스트민스터 총회 | V5.90 초안·claim review, V6.01 출처·편집 감사 | draft_written_pending_expert_review | 법령·총회 회의록·초판 교리문서·지역 기록 직접 검토 |
| G11 | D | 30년 전쟁과 주민의 생활 | V6.05 연구 설계·출처 접근 감사 | research_design_written_pending_primary_source_collation_and_expert_review | 인구 통계 원출처, 교구 등록부·도시 재정 장부 등 1차 자료 사례 확보 |
| G12 | B | 오스만 통치와 동방교회 | V5.91 연구 보고서·JSON, 6 units·18 claims | draft_written_pending_expert_review | 오스만 문서·법령·교회 기록 및 지역별 사례 원문 대조 |
| G13 | D | 근현대 정교회와 국가의 관계 | V6.04 연구 설계·출처 접근 감사 | research_design_written_pending_primary_source_collation_and_expert_review | 1917~18 공의회 기록, 1918 법령, GARF 문서, 디아스포라 관할권별 자료 확보 |
| G14 | D | 일본 기독교의 독자적 역사 | V5.86 품질평가에서 VOL-07/P2로 정의; V6.06 사전 커버리지 감사 및 RF544-04·X1~X6 확인 | pre_research_coverage_audit | RF544-04 중복 방지, 일본 측 선교 서신·금교 문서·잠복 공동체 자료 확보 및 전문가 검토 |
| G15 | C | 다중 중심 오순절 운동의 기원 | V6.02 연구 설계·JSON, 8 units·8 claims | research_design_written_pending_primary_source_collation_and_expert_review | 아프리카·아시아·라틴아메리카 사례의 지역 1차 자료 및 선교사 중심 서술 편향 검토 |
| G16 | C | 한국교회 일제강점기·해방 이후 | V6.03 연구 설계·JSON, 8 units·8 claims | research_design_written_pending_primary_source_collation_and_expert_review | 신사참배·교단 대응·해방 후 책임 논의의 교단별 원자료와 전문가 검토 |
| G17 | D | 세계 기독교의 인구·지역 분포 변화 | V5.86 품질평가에서 VOL-07/P2로 정의; 별도 연구 산출물은 현재 트리에서 미확인 | definition_recovered_research_artifact_not_located | 비교 가능한 인구통계 원자료·교파 정의·연도·조사 방법 확보 후 설계 및 검토 |

## 4. 현재 진행 상태의 요약

- 초안 및 분석 단위가 존재하지만 전문가 검토가 남은 항목: G01, G04, G05, G07, G08, G09, G10, G12
- 연구 설계·출처 접근 감사 단계: G02, G03, G06, G11, G13, G15, G16
- 사전 커버리지 감사 단계: G14
- 주제 정의는 회수했으나 독립 연구 산출물이 확인되지 않은 항목: G17

위 분류는 완료 점수나 출판 준비율이 아니다. 각 항목의 연구 단계를 식별하기 위한 상태 표준화다. 특히 G07~G10은 초안이 존재하더라도 원문 판본·지역 기록·전문가 검토가 남아 있다. G11·G13·G15·G16은 설계 단계이지 역사적 서술 검증을 마친 연구가 아니다.

## 5. 대기열 관리에서 발견된 위험

1. **스냅샷 혼용:** V5.95의 `next=G02`와 V6.05의 `next=G14`는 서로 다른 시점이다. 최신 진행 파일을 기준으로 관리해야 한다.
2. **원본 파일 간 정의 분산:** V5.86 `research_backlog.json`은 ID와 Wave만 관리하고, 동 버전 `quality_assessment.json`이 개별 주제·장·우선순위·연구 방향을 정의한다. 두 파일을 함께 확인해야 한다.
3. **초안과 검증 완료의 혼동:** 초안 작성, 출처 접근 감사, 원문 대조, 전문가 승인, 본문 반영은 별도 게이트여야 한다.
4. **기존 본문 중복:** G14의 하비에르·안지로·초기 예수회 번역 내용은 RF544-04에 이미 있다. 새 연구에서 중복 집필하지 않는다.
5. **본문 자동 병합 금지:** 모든 연구 패키지는 기존 8권 후보와 별도 overlay로 유지한다. 본문 반영은 장별 편집 검토 후 별도 승인한다.
6. **출처 수준의 과장 금지:** 초록·서지·번역 발췌·기관 해설을 원문 직접 대조로 표기하지 않는다.

## 6. 다음 실행 순서

### P0 — G14·G17 원본 정의 회수 (완료)
- V5.86 `research_backlog.json`의 Wave ID와 동 버전 `quality_assessment.json`의 `content_gaps`를 교차 확인했다.
- G14와 G17의 주제·VOL-07·P2·이유·연구 방향을 회수했다.
- 후속 과제는 정의 회수가 아니라 각 주제의 근거 자료 확보와 연구 설계다.

### P1 — G14 기존 자산 정합성
- RF544-04와 X1~X6의 원본 파일·출처 메타데이터·접근 수준을 대조한다.
- 하비에르 서신의 원문 언어·편집판·번역본 계보를 확인한다.
- 일본 측 문서와 지역 공동체의 자료가 확보 가능한지 조사한 후 연구 설계를 승인한다.

### P2 — G01~G17 공통 검증 레지스터
각 ID별로 `claim_id`, 주장 문장, 근거 출처, 접근 수준, 원문 위치(locator), 반대 근거, 불확실성, 장 매핑, 검토자, 승인 상태를 기록한다. 근거가 없는 칸은 빈칸 또는 `unknown`으로 남긴다.

### P3 — 본문 연결성 검토
각 연구를 24장 본문에 연결할 때 다음 중 하나로 판정한다.
- 본문 보완이 필요한 핵심 공백
- 본문 각주·참고자료 수준으로 충분
- 별도 심화 레이어로 유지
- 기존 내용과 중복되어 추가 집필 불필요

## 7. 배포 및 병합 게이트

현재 이 대기열 감사는 내부 연구 관리 문서다.

- `can_ship=false`
- `can_import_ai_studio=false`
- `can_merge_main=false`
- `expert_signoff_complete=false`
- `chapter_integration_approved=false`

`main` 및 기존 연구 브랜치에는 변경을 가하지 않았다.


## 8. 진행 스냅샷 연속성 추가 확인

V5.87~V5.92 및 V5.96~V5.97의 진행 파일에서 다음 항목 기록을 확인했다.

| 진행 파일 | 기록된 다음 항목 | 해석 |
|---|---|---|
| `v587/backlog_progress.json` | G08 | G07 초안 이후의 다음 작업 스냅샷 |
| `v588/backlog_progress.json` | G09 | G08 이후 |
| `v589/backlog_progress.json` | G10 | G09 이후 |
| `v590/backlog_progress.json` | G12 | P1 후보 우선; G11은 P2로 대기 |
| `v591/backlog_progress.json` | G01 | G12 이후 P1 후보 우선 |
| `v592/backlog_progress.json` | G05 | G04 P1 초안 이후 |
| `research/v596/backlog_progress.json` | G03 | G02 P2 초안 이후 |
| `research/v597/backlog_progress.json` | G07 | G03 초안 이후, 기존 VOL-04 본문 대조 필요 |
| `research/v605/backlog_progress.json` | G14 | G02·G03·G06·G11·G13 이후 남은 P2 Wave D 항목 |

이 기록은 연구 작업의 큐 이동과 당시 선택 사유를 보여 준다. 각 진행 파일의 `next`는 당시 작업 순서이지, 이전 항목의 원문 대조·전문가 승인·본문 통합이 모두 끝났다는 인증이 아니다.

### 정합성 보정 기록

G01~G17 JSON 레지스터 초안에서 V5.87~V5.95 산출물 경로에 `research/` 접두사를 잘못 붙인 항목이 있었다. V5.92 기준 recursive tree에서 실제 경로를 다시 확인하고 JSON 경로를 정정했다. 이 수정은 경로 정합성 보정이며, 역사적 주장 상태나 승인 상태를 상향 변경하지 않는다.


## 9. V5.86 동시대 품질평가에서 G14·G17 정의 회수

V5.86 `quality_assessment.json`은 24개 장 본문과 170개 연구 기록을 명시적 한국어·영어 키워드 목록으로 스캔한 편집상 품질평가다. 이 방법은 전면 의미 분석이나 역사적 사실 검증이 아니라고 문서가 명시한다. 다만 `content_gaps`의 개별 항목을 식별하는 원본 기획 근거로는 사용할 수 있다.

| ID | V5.86 공식 주제 | 장·우선순위 | 원본 이유·연구 방향 |
|---|---|---|---|
| G14 | 일본 기독교의 독자적 역사 | VOL-07 / P2 | 중국·인도·한국 비교에서 일본의 수용·금교·잠복 신앙·재접촉을 별도로 다룸. 일본 선교 서신, 금교 문서, 잠복 기독교 공동체 연구 |
| G17 | 세계 기독교의 인구·지역 분포 변화 | VOL-07 / P2 | 지역 교회의 주체성 연구와 신뢰할 수 있는 인구 자료를 구별. 연도·교파 정의·조사 방식이 명시된 인구 연구, 비교 가능한 수치만 사용 |

G14의 V5.86 `main_body_hits`는 `L448-07-02`의 ‘일본’ 1건이며, `research_hits`는 `wc578-05`와 `RF544-04`다. 이 검색 결과만으로 일본 교회사 서술이 본문에 충분하다고 볼 수 없다. G17은 본문 직접 검색 결과가 없고 `wc578-06`에서 ‘남반구’ 용어가 검색되었다. 이 역시 인구·지역 분포의 체계적 통계 서술이 존재한다는 증거는 아니다.

따라서 G14는 주제 정의가 확인된 상태에서 기존 자산 중복 감사 단계로, G17은 주제 정의가 확인되었으나 독립 연구 산출물이 확인되지 않은 상태로 관리한다. 두 항목 모두 전문가 승인·본문 통합·배포 승인은 완료되지 않았다.
