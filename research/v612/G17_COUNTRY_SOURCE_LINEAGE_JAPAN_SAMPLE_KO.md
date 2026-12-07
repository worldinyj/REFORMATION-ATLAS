# G17 국가별 종교인구 출처 계보 표본 — 일본 사례

작성일: 2026-12-07  
상태: COUNTRY_SOURCE_LINEAGE_SAMPLE / JAPAN_CASE_DOCUMENTED  
연결 주제: VOL-07 / G17 「세계 기독교의 인구·지역 분포 변화」

## 1. 목적

G17의 핵심 위험은 Pew·WCD·WRD의 수치를 서로 독립된 세 자료원의 결과로 단순 비교하는 것이다. 이를 피하려면 세계 합계부터 계산하기 전에 국가별로 어떤 원자료가 사용되었고, 어떤 추정 변수에 적용되었는지 추적해야 한다.

이번 단계에서는 공개된 Pew 2025년 2010·2020 종교 구성 방법론 부록과 2026년 2020~2070 전망 방법론 부록에서 일본의 출처 계보를 확인했다. 일본은 세계적 종교 인구 추정에 센서스만을 기계적으로 사용하는 것이 아니라 반복 표본조사와 보조 데이터베이스를 평가해 국가별 기준선을 구성하는 사례다.

## 2. 2025년 2010·2020 추정의 일본 자료 계보

Pew 2025 방법론은 일본의 종교 구성 추정을 위해 총 29개 자료원을 검토했다고 밝힌다. 예시로 다음 자료가 열거된다.

- Pew Research Center Global Attitudes Project(GAP) 조사 11개 파동
- International Social Survey Programme(ISSP) 조사 7개 파동
- Japanese General Social Survey(JGSS) 조사 4개 파동
- Asian Barometer Survey 2012년·2016년 파동
- World Religion Database(WRD)의 2010·2015·2020년 추정치

Pew는 검토한 자료 전체를 동일한 비중으로 평균한 것이 아니라, 최종 일본 추정치는 주로 선별된 GAP 조사 파동을 바탕으로 했다고 설명한다. 즉 “29개 자료를 사용했다”는 말은 29개 자료를 단순 합산했다는 뜻이 아니다.

같은 부록의 국가별 표는 일본의 2010년 기준에 GAP 2010·2011·2012 파동, 2020년 기준에 GAP 2018·2019·2021 파동이 주요 자료로 사용되었음을 제시한다.

## 3. 2026년 2020~2070 전망의 일본 입력 자료

2026년 전망 부록의 국가별 표는 일본에 대해 다음 입력 자료를 분리해 제시한다.

| 변수 | 일본에 사용된 출처 |
|---|---|
| 2020년 종교 구성 기준선 | Pew Spring 2018·2019·2021 Global Attitudes Surveys |
| 종교 집단별 연령·성별 구조 | Pew Spring 2018·2019·2021 Global Attitudes Surveys |
| 종교 집단별 출산력 차이 | Japanese General Social Survey 2012·2015·2017~2018 |
| 이주민 종교 구성 | Pew Research Center, Religious Composition of the World's Migrants (2024) |
| 종교 이동(switching) | Pew Research Center East Asian Societies Survey (2023) |

여기서 2026 전망의 2020 기준선은 2025년에 발표된 추정치를 토대로 한다. 2030~2070 수치는 실제 관측값이 아니라 2020 기준선과 출산·사망·이주·종교 이동 등의 입력을 사용한 전망이다.

## 4. G17 방법론에 주는 함의

1. **국가별 자료 계보가 필요하다.** “Pew 2025”라는 기관명만 기록하지 말고, 국가·기준연도·조사 파동·조사 문항·측정 변수를 함께 기록한다.
2. **검토 자료와 최종 기준 자료를 구분한다.** 일본의 29개 자료원은 검토 집합이고, 최종 추정의 주된 기반은 선별된 GAP 파동이다.
3. **WRD의 역할을 구분한다.** 일본 사례에서는 WRD 추정치가 검토 자료로 언급되지만 최종 추정의 주된 자료라고 쓰여 있지는 않다. 따라서 “Pew 일본 추정치는 WRD 값의 복사”라고 말할 근거는 없다. 반대로 완전히 독립된 교차 검증이라고 단정할 수도 없다.
4. **종교 정체성과 종교 실천을 구분한다.** 일본처럼 신사·불교 의례·가족 의례가 복합적으로 나타날 수 있는 사회에서는 설문 문항의 ‘종교 소속’이 실제 종교적 실천 전체를 포괄하지 않을 수 있다.
5. **추정치의 오차와 비교 가능성을 표시한다.** 2010·2020이 동일한 조사 도구와 표본 설계를 사용했는지, 질문 문구가 달라졌는지, 연령 범위가 같은지 검토해야 한다.
6. **전망의 입력과 결과를 구분한다.** JGSS는 출산력 차이 입력, East Asian Societies Survey는 종교 이동 입력으로 제시된다. 이 둘을 일본 기독교 인구의 직접 계수 자료로 오해하지 않는다.

## 5. 다른 국가로 확장할 때의 등록 필드

| 필드 | 기록 내용 |
|---|---|
| country_or_territory | 국가·지역 |
| baseline_year | 2010 또는 2020 등 기준 연도 |
| source_name | 센서스·조사·DB 명칭 |
| survey_wave_or_year | 조사 파동·조사 연도 |
| variable_role | 종교 구성 / 연령·성별 / 출산 / 이주 / 종교 이동 |
| question_wording | 종교 정체성·소속 측정 질문 |
| population_coverage | 성인·전체 인구·가구 등 |
| sampling_or_census_method | 센서스·표본조사·행정등록 등 |
| source_status | 최종 주자료 / 보조자료 / 검토만 / 대체 추정 |
| dependence_notes | WRD 등 타 데이터베이스와의 자료 중복·인용 관계 |
| uncertainty | 표본오차·추정 불확실성·누락 집단 |
| access_and_reproducibility | 공개 접근·다운로드·재현 가능성 |

## 6. 연구상 주의

- 일본 사례는 국가별 출처 계보를 기록하는 방법론 표본이다. 일본의 세부 수치를 다른 나라에 일반화하지 않는다.
- 2025년 2010·2020 추정과 2026년 2030~2070 전망을 하나의 관측 시계열처럼 연결하지 않는다.
- Pew가 2020 기준선에 활용한 자료가 2026 전망의 출발점이므로, 2025와 2026의 동일 기준선 수치를 독립적인 두 번의 측정으로 계산하지 않는다.
- 이 표본은 기독교를 세계 주요 종교의 하나로 추정하는 자료 계보다. 가톨릭·정교회·개신교·독립교회 등 기독교 내부 교파별 인구 계보는 별도 연구가 필요하다.

## 7. 출처

1. Pew Research Center, “How the Global Religious Landscape Changed From 2010 to 2020: Methodology,” 2025-06-09. 일본의 29개 자료원 검토 및 최종 GAP 자료 선택 설명, 국가별 자료표.  
   https://www.pewresearch.org/religion/2025/06/09/global-religious-change-methodology/
2. Pew Research Center, “Future of World Religions: Methodology,” 2026-11-18. 국가별 2020 기준선·연령·출산·이주·종교 이동 입력 표.  
   https://www.pewresearch.org/religion/2026/11/18/methodology-future-of-world-religions/
3. Pew Research Center, “Appendix A: Sources,” 2025 report PDF.  
   https://www.pewresearch.org/wp-content/uploads/sites/20/2025/06/PR_2025.06.09_global-religious-change_report.pdf
4. Pew Research Center, “Appendix A: Sources,” 2026 projections PDF.  
   https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/pr_2026.11.18_religious-projections_a-a.pdf

## 8. 판정

- 일본 2010·2020 자료 계보의 공개 설명 확인: 완료
- 일본 2020~2070 전망 입력 변수별 출처 확인: 완료
- 일본 원자료 마이크로데이터 재분석: 미수행
- 조사 문항·표본설계의 완전한 파동 간 비교: 미수행
- 다른 국가의 자료 계보 표본 확장: 미수행
- Pew·WCD·WRD 국가별 독립성 판정: 미완료
- G17 인구 수치 재계산 및 전문가 검토: 미수행
- VOL-07 본문 통합 승인: 없음
- can_ship=false
- can_merge_main=false
- can_import_ai_studio=false
