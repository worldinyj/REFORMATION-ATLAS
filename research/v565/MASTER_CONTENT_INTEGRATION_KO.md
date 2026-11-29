# V5.65 통합 콘텐츠 운영 지침 — 참조 보강 개정

연구 통합 후보 · can_ship=false · can_import_ai_studio=false · can_merge_main=false

## 활성 파일

- research/data/V545_EIGHT_VOLUME_PATRISTIC_MEDIEVAL_CANDIDATE.json — loaded_and_parsed
- research/v558/synthesis_navigation.json — loaded_and_parsed
- research/v559/theological_synthesis_units.json — loaded_and_parsed
- research/v560/theological_glossary.json — loaded_and_parsed
- research/v562/doctrinal_history_revised.json — loaded_and_parsed
- research/v563/confessional_comparison_revised.json — loaded_and_parsed
- research/v563/confessional_evidence.json — loaded_and_parsed
- research/v565/learning_pathways_revised.json — revised_and_read_back
- research/v546/pietism_revival_units.json — reference_ids_checked
- research/v547/global_missions_units.json — reference_ids_checked
- research/v548/local_church_units.json — reference_ids_checked
- research/v549/modern_theology_units.json — reference_ids_checked
- research/v550/global_theology_units.json — reference_ids_checked
- research/v551/women_church_history_units.json — reference_ids_checked
- research/v552/education_networks_units.json — reference_ids_checked
- research/v553/worship_hymnody_units.json — reference_ids_checked
- research/v565/architecture_units_revised.json — reference_ids_checked
- research/v555/social_care_units.json — reference_ids_checked
- research/v556/political_liberty_units.json — reference_ids_checked
- research/v557/ecumenical_dialogue_units.json — reference_ids_checked

## 관리 규칙

- V5.45 chapters[].bodyMarkdown을 역사 기준 본문으로 사용한다.
- L448-XX-XX 정규 ID 및 atlas-l448-xx-xx 별칭을 유지한다.
- 출처 ID는 모듈 내부 범위에서 해석한다.
- 다음 이전 판본은 보존하며 활성 후보에서는 제외한다.
  - research/v561/doctrinal_history.json → research/v562/doctrinal_history_revised.json
  - research/v562/confessional_comparison.json → research/v563/confessional_comparison_revised.json
  - research/v554/architecture_units.json → research/v565/architecture_units_revised.json
  - research/v564/learning_pathways.json → research/v565/learning_pathways_revised.json
- 활성 후보 지정은 출판 승인이 아니다.

## 구조 검증

- history_24: PASS
- volume_8: PASS
- alias_resolution: PASS
- alias_title_match: PASS
- learning_targets: PASS
- learning_chapter_body: PASS
- release_flags_held: PASS
- deep_units_unique: PASS
- deep_chapter_refs: PASS
- deep_source_refs: PASS
- deep_limits: PASS
- all_chapters_linked: PASS
- revised_learning_chapter_refs: PASS

## 통합 현황

- inventory_files: 20
- parsed_files: 20
- chapters: 24
- body_chars: 60076
- learning_links: 116
- evidence_cells: 11
- total_comparison_cells: 60
- research_units: 78
- research_chapter_links: 338
- research_source_links: 391

## 남은 과제

- 교파 비교 49개 셀의 문헌 검토 기록 보강
- V5.59 종합 해설과 이전 심층 연구 ID 전수 교차검증
- 역사·신학 주장 충돌 및 중복 서술 추가 검토
- 건축사 QC-001 개정본 전문가 감수
- 개정 JSON에 대응하는 독자용 MD 동기화
- 전문가 감수, 독자 평가, 권리 확인 및 앱 E2E

## 한계

- 문헌 검토 판정은 기존 기록 승계, 외부 원문 재검증 없음
- 전문가 감수, 권리 확인, 독자 시험, 앱 E2E 미수행
- 중복 및 신학 불일치 전수 검토 미완료
- 건축사 개정은 논문 공개 초록 및 검색 발췌 비교에 근거; 전체 논증 및 발굴 원자료 미대조
- 심층 연구 참조 ID 검증은 외부 출처의 실제 주장 검증이 아님
