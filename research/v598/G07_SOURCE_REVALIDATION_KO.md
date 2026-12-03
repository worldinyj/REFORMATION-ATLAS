# V5.98 G07 사료 접근성 재검증 및 편집 감사

상태: 연구 보완 메모 · 전문가 감수 전 · 원 인쇄본 전수 교감 미완료

## 1. 감사 범위와 결론

V5.87의 G07 「1525년 독일 농민전쟁과 종교개혁」을 새로 집필하지 않고, 기존 연구의 사료 접근 수준과 원고 연결, 파일 경로를 재검토했다.

핵심 판단은 다음과 같다.

- 농민 12개조의 요구를 종교적·사회경제적 요소가 결합된 문서로 읽고, 모든 농민의 단일한 견해로 일반화하지 않는 기존 방향은 유지한다.
- 루터의 1525년 대응은 4월의 평화 권고, 5월의 강경 진압 촉구, 이후 공개서한의 자기변호와 영주들의 과도한 보복 비판을 시간순으로 구분한다. 후속 서한을 앞선 강경 입장의 철회로 해석하지 않는다.
- 옥스퍼드 Taylor Editions의 2025년 디지털판은 「Wider die mordischen vnd reubischen Rotten der Pawren」의 원 인쇄본 facsimile와 전사를 제공한다. 기존 V5.87의 F07 접근 상태는 이 판본에 한해 갱신되어야 한다.
- 옥스퍼드 Taylor Editions의 2026년 디지털판은 「Eyn sendebrieff von dem harten büchlin wider die Bawrn」의 facsimile와 외교적 전사를 제공한다. 기존 F09의 부분 전사 확인을 더 높은 접근 수준으로 보완할 수 있다.
- GHDI의 농민 12개조는 현대 영어 번역과 Günther Franz 편집 독일어 원문 출처를 명시한다. 이것은 1525년 초판 자체의 전면 교감과 동일하지 않다.
- 파일 트리의 실제 경로는 `v587/`이다. 일부 JSON의 `research/v587/` 참조는 현재 트리와 불일치한다. 이 감사에서는 원본 파일을 이동하거나 참조를 일괄 변경하지 않는다. 레지스트리·앱 매니페스트·참조 경로를 함께 점검한 뒤 별도 수정해야 한다.

## 2. 사료별 재평가

### A. 슈바벤 농민 12개조

GHDI는 문서의 초안을 세바스티안 로처에게 귀속하고 서문은 크리스토프 샤펠러가 작성했다고 설명한다. 이 문서는 1525년 2월 말~3월 초 메밍겐에서 정리되었고, 발트링겐 농민들의 더 광범위한 요구를 요약하는 성격을 지녔다고 소개한다. GHDI는 수 주 안에 25회 인쇄되었다고 설명하지만, 이를 전체 농민전쟁 지역의 모든 요구가 동일했다는 증거로 사용해서는 안 된다.

영어 번역은 1904~06년 James Harvey Robinson의 선집을 출처로 하며, 독일어 원문 출처는 Günther Franz 편집본(1963)으로 제시된다. 따라서 번역·편집본을 이용한 조항별 해석은 가능하지만, 특정 1525년 초판의 활자·판형·이문을 직접 교감했다고 쓰면 안 된다.

### B. 루터의 평화 권고와 강경 소책자

옥스퍼드 Taylor Editions의 「Wider die mordischen vnd reubischen Rotten der Pawren」은 보들리언 도서관 소장본을 바탕으로 한 facsimile와 전사다. 판본 소개는 1525년 뉘른베르크의 프리드리히 페이푸스 재인쇄본으로 설명하고, 루터가 귀족과 당국에 반란 농민을 강경하게 진압하도록 촉구한 문서라고 밝힌다.

따라서 이 문헌의 제목·저자·인쇄본 및 텍스트 접근은 기존보다 개선되었다. 다만 한 재인쇄본의 확인을 모든 1525년 판본의 문구와 유통 경로에 일반화하지 않는다.

### C. 후속 공개서한

옥스퍼드 Taylor Editions의 「Eyn sendebrieff von dem harten büchlin wider die Bawrn」은 1525년 뉘른베르크 한스 헤르고트 인쇄본의 facsimile와 외교적 전사를 제공한다. 장문 전사에서 루터는 강경 소책자를 변호하면서도 포로·항복자에 대한 자비와 영주들의 지나친 잔혹 행위를 구분한다.

이 자료는 루터가 앞선 강경 입장을 단순히 철회했다고 서술할 수 없다는 기존 판단을 뒷받침한다. 동시에 자기변호 문헌은 저자의 사후 설명이므로, 실제 진압 현장의 행위와 피해를 대신하는 자료로 취급하지 않는다.

## 3. 기존 8권 원고와의 관계

V5.87의 주된 연결 장은 VOL-04의 `L448-04-01`이다. 이 장은 1517년 논쟁이 설교·인쇄·교육·도시 제도로 확산되는 맥락을 다루며, 농민전쟁은 개혁자의 신학과 지역 주민의 사회적 요구가 만나는 후속 사례로 적절하다.

`L448-08-03`은 국가·갈등·공존이라는 비교 질문에서 재참조할 수 있지만, 농민전쟁의 상세한 서술을 본문에 중복 삽입할 근거는 아니다. 따라서 G07은 VOL-04 심화 보충 자료로 유지하고 VOL-08에는 짧은 교차참조만 허용하는 것이 적절하다.

기존 본문을 대체하거나 새 연구 문단을 자동으로 승격하지 않는다.

## 4. 수정이 필요한 메타데이터

- 실제 저장소 트리의 파일 위치: `v587/PEASANTS_WAR_KO.md`, `v587/peasants_war_units.json`, `v587/HISTORY_OVERLAY_KO.md` 등.
- 일부 내부 필드의 위치 표기: `research/v587/...`.
- V5.97 진행표의 G07 참조도 `research/v587/peasants_war_units.json`으로 기록되어 있다.
- 이번 감사에서는 원본 경로를 옮기거나 레지스트리의 경로를 추정해 고치지 않았다. `master_content_registry`, 연구 참조, 패키지 매니페스트의 실제 경로 사용 여부를 함께 조사한 후 수정해야 한다.

## 5. 남은 검증

1. 12개조 독일어 원문과 1525년 초판 facsimile를 조항별로 대조하고, 번역본의 생략·현대화 표현을 기록한다.
2. 루터의 「평화 권고」 독일어 원문 및 WA 비평판과 옥스퍼드 디지털판을 대조한다.
3. 강경 소책자와 후속 공개서한의 판본 계보, 인쇄·유통 지역을 전문 연구로 확인한다.
4. 지역별 봉기·협상·진압 기록과 농민·도시민·영주 측 자료를 교차 검토한다.
5. 사회경제적 원인에 관한 Philipp Roessner(2025)의 논문은 현재 초록 수준으로 확인했으므로 전문 검토 전에는 단일 원인 설명에 사용하지 않는다.
6. 독일 종교개혁사 및 초기근대 사회경제사 전문가 감수를 받는다.

## 6. 편집 결정

- G07 초안: 유지
- VOL-04 본문 통합: 보류
- VOL-08 상세 중복: 금지, 교차참조만 검토
- 원 인쇄면 교감 완료 판정: 보류
- 전문가 감수: 미완료
- 출판·AI Studio 반입·main 병합: 금지

## 참고 출처

- German History in Documents and Images, “Grievances and Demands—The Twelve Articles of the Swabian Peasants (February 27–March 1, 1525)”: https://germanhistorydocs.org/en/from-the-reformations-to-the-thirty-years-war-1500-1648/grievances-and-demands-the-twelve-articles-of-the-swabian-peasants-february-27-march-1-1525
- Oxford Taylor Editions, “Against the attacking peasants”: https://editions.mml.ox.ac.uk/editions/peasants-nuremberg/
- Oxford Taylor Editions, “Eyn sendebrieff von dem harten büchlin wider die Bawrn”: https://editions.mml.ox.ac.uk/editions/peasants-nuremberg-2/
- Lyndal Roper, *Summer of Fire and Blood: The German Peasants’ War* (2025) — 전문 검토 필요.
- Philipp Roessner, “Peasants, Wars, and Evil Coins,” *German History* 43.1 (2025), DOI: 10.1093/gerhis/ghaf016 — 이번 감사에서는 초록 수준만 확인.
