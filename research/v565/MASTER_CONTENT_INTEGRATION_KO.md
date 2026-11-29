# V5.65 마스터 콘텐츠 통합 운영 지침

연구 통합 후보 · can_ship=false · can_import_ai_studio=false

## 활성 파일

- research/data/V545_EIGHT_VOLUME_PATRISTIC_MEDIEVAL_CANDIDATE.json — loaded_and_parsed
- research/v558/synthesis_navigation.json — loaded_and_parsed
- research/v559/theological_synthesis_units.json — loaded_and_parsed
- research/v560/theological_glossary.json — loaded_and_parsed
- research/v562/doctrinal_history_revised.json — loaded_and_parsed
- research/v563/confessional_comparison_revised.json — loaded_and_parsed
- research/v563/confessional_evidence.json — loaded_and_parsed
- research/v564/learning_pathways.json — loaded_and_parsed
- research/v546/pietism_revival_units.json — prior_turn_inventory_confirmed; individual links pending
- research/v547/global_missions_units.json — prior_turn_inventory_confirmed; individual links pending
- research/v548/local_church_units.json — prior_turn_inventory_confirmed; individual links pending
- research/v549/modern_theology_units.json — prior_turn_inventory_confirmed; individual links pending
- research/v550/global_theology_units.json — prior_turn_inventory_confirmed; individual links pending
- research/v551/women_church_history_units.json — prior_turn_inventory_confirmed; individual links pending
- research/v552/education_networks_units.json — prior_turn_inventory_confirmed; individual links pending
- research/v553/worship_hymnody_units.json — prior_turn_inventory_confirmed; individual links pending
- research/v554/architecture_units.json — prior_turn_inventory_confirmed; individual links pending
- research/v555/social_care_units.json — prior_turn_inventory_confirmed; individual links pending
- research/v556/political_liberty_units.json — prior_turn_inventory_confirmed; individual links pending
- research/v557/ecumenical_dialogue_units.json — prior_turn_inventory_confirmed; individual links pending

## 관리 규칙

- V5.45 chapters[].bodyMarkdown을 기준 본문으로 선택한다.
- L448-XX-XX를 정규 ID로 하고 atlas-l448-xx-xx를 별칭으로 유지한다.
- V5.61 교리 발전사 및 V5.62 교파 비교 초판은 보존한다.
- 문헌 근거 기록과 전문가 승인 여부를 구별한다.
- 앱 탑재 및 main 병합은 승인되지 않았다.

## 검증

- history_24: PASS
- volume_8: PASS
- alias_resolution: PASS
- alias_title_match: PASS
- learning_targets: PASS
- learning_chapter_body: PASS
- release_flags_held: PASS

## 보완 과제

- 학습 경로 미연결 장 5개
- 문헌 검토 기록 미연결 비교 셀 49개
- 후속 연구 12개 모듈의 참조 정합성
- 두라에우로포스 건축 설명 교차검토
- 전문가 감수, 독자 시험, 권리 확인, 앱 E2E

